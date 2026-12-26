import { cacheLife } from "next/cache";

const user = "abdigunasetiawan";

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response;
}

/**
 * The calendar on the profile page. GitHub's API only gives it to a signed-in token, so this reads the public page
 * fragment, and throws if the markup is no longer what it expects.
 */
async function getCalendar() {
  const html = await (await get(`https://github.com/users/${user}/contributions`)).text();
  const counts = {};
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)</g)) counts[id] = parseInt(text.replace(/,/g, ""), 10) || 0;
  const days = [...html.matchAll(/<td[^>]*\bdata-date="[^>]*>/g)]
    .map(([tag]) => {
      const read = (name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
      return { date: read("data-date"), level: Number(read("data-level")), count: counts[read("id")] };
    })
    .sort((a, b) => (a.date < b.date ? -1 : 1));
  if (days.length < 300 || days.some((day) => day.count === undefined || Number.isNaN(day.level))) throw new Error("The GitHub calendar has changed");
  return {
    start: days[0].date,
    counts: days.map((day) => day.count),
    levels: days.map((day) => day.level),
    total: days.reduce((sum, day) => sum + day.count, 0),
  };
}

async function getLatest() {
  const repos = await (await get(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=10`)).json();
  // The repo named after the account only holds the profile text.
  const repo = repos.find(({ name, fork }) => !fork && name !== user);
  return repo ? { name: repo.name, href: repo.html_url, language: repo.language, pushed: repo.pushed_at } : null;
}

/** Refreshed about once an hour. Null when GitHub can't be read, so the homepage can leave the section out. */
export async function getGitHub() {
  "use cache";
  const [calendar, latest] = await Promise.allSettled([getCalendar(), getLatest()]);
  if (calendar.status === "rejected") {
    cacheLife("minutes");
    console.error(calendar.reason);
    return null;
  }
  cacheLife("hours");
  return { ...calendar.value, latest: latest.value ?? null };
}
