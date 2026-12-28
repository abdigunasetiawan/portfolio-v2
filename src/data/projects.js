// `demo`, `download` and `source` are left out when there is no real link to show. `alt` is for pictures that aren't screenshots.
// `image` is the picture's file name when it isn't the slug. A new name gets a replaced picture past browser caches.
export const projects = [
  {
    slug: "zandor",
    name: "Zandor",
    kind: "Desktop app for Windows",
    summary:
      "A desktop app for coding and everyday work with any AI. Chat, documents, tools and a browser sit side by side in one window, across several projects at once.",
    stack: ["Rust"],
    source: "https://github.com/abdigunasetiawan/zandor",
    download: "https://github.com/abdigunasetiawan/zandor/releases/latest",
    image: "zandor-app",
    alt: "Zandor open on a laptop, with its name above",
    featured: true,
  },
  {
    slug: "epbb-binjai",
    name: "SiBijak",
    kind: "Internship project, CV. Infotek Andalas Metrodata",
    summary:
      "The city of Binjai’s tax portal, where residents can check their property tax payments. I developed and maintained it during my internship.",
    stack: ["Laravel", "React", "MySQL"],
    demo: "https://epbb.binjaikota.go.id/",
    featured: true,
  },
  {
    slug: "ampfix",
    name: "AmpFix",
    kind: "Command-line tool for Windows",
    summary:
      "Finds out why Apache or MySQL won’t start in XAMPP, then walks you through the fix. It runs from a single PowerShell command, in Indonesian or English.",
    stack: ["Go", "Astro", "TypeScript"],
    source: "https://github.com/abdigunasetiawan/ampfix",
    demo: "https://ampfix.vercel.app/",
    download: "https://github.com/abdigunasetiawan/ampfix/releases/latest",
    featured: true,
  },
  {
    slug: "forum-programmer-kaputama",
    name: "Forum Programmer Kaputama",
    kind: "Website for a campus organization",
    summary:
      "I made this site on my own for a campus programming community. Visitors can look through its learning programs, events and projects made by members, and sign up to join.",
    stack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React", "Next.js"],
    demo: "https://www.forumprogrammerkaputama.my.id/",
    image: "fpk-2026",
    featured: true,
  },
  {
    slug: "falling-words",
    name: "Falling Words",
    kind: "Final project, Hacktiv8 × IBM SkillsBuild",
    summary:
      "A typing game for focus and accuracy: type each word before it reaches the bottom.",
    stack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React"],
    source: "https://github.com/abdigunasetiawan/falling-words",
    demo: "https://falling-words-abdi.vercel.app/",
    featured: true,
  },
  {
    slug: "skin-expert",
    name: "Skin Expert",
    kind: "Group project, Expert Systems course",
    summary:
      "Enter your symptoms and get a prediction of the likely skin condition, worked out with Naive Bayes classification. Full stack, with accounts and a database behind it.",
    stack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React", "Next.js", "Clerk", "Prisma", "PostgreSQL", "Neon"],
    demo: "https://sistem-pakar-estetika-kulit.vercel.app/",
  },
  {
    slug: "magazza-gift",
    name: "Magazza Gift",
    kind: "Group project, Accounting Information Systems course",
    summary:
      "A promotional site for a local small business that sells flower bouquets and gift packages, with the products up front on every screen size.",
    stack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React"],
    source: "https://github.com/abdigunasetiawan/umkm-magazza-gift",
    demo: "https://buket-binjai.vercel.app/",
  },
  {
    slug: "jadwalku",
    name: "JadwalKu",
    kind: "Android app, Mobile Programming course",
    summary: "Helps students organize their study schedule and track progress on each subject.",
    stack: ["Java", "SQLite", "Material Design 2"],
    source: "https://github.com/abdigunasetiawan/JadwalKu",
  },
  {
    slug: "spk-laptop",
    name: "SPK Pemilihan Laptop",
    kind: "Final project, Decision Support Systems course",
    summary: "Ranks laptops against several criteria with the COPRAS method to find the best option.",
    stack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "PHP", "MySQL", "Flowbite"],
  },
  {
    slug: "storx-react",
    name: "Storx React",
    kind: "Single-page store",
    summary: "Storx rebuilt in React, with React Router handling navigation without page reloads.",
    stack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React"],
    source: "https://github.com/abdigunasetiawan/storx-react",
    demo: "https://storx-react.vercel.app/",
  },
  {
    slug: "storx",
    name: "Storx",
    kind: "Single-page store",
    summary: "Data fetching and page routing in plain JavaScript, split into modules and no framework.",
    stack: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
    source: "https://github.com/abdigunasetiawan/storx",
    demo: "https://storx-abdi.vercel.app/",
  },
  {
    slug: "dressly",
    name: "Dressly",
    kind: "Design-to-code practice",
    summary: "A fashion storefront built from a UI design, with responsive layouts and smooth animation.",
    stack: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
    source: "https://github.com/abdigunasetiawan/dressly",
    demo: "https://abdigunasetiawan.github.io/dressly/",
  },
  {
    slug: "skilline",
    name: "Skilline",
    kind: "Design-to-code practice",
    summary: "An online learning landing page matched closely to its design with Tailwind CSS.",
    stack: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
    source: "https://github.com/abdigunasetiawan/online-learning-landing-page",
    demo: "https://online-learning-landing-page-abdi.vercel.app/",
  },
  {
    slug: "design-agency",
    name: "Design Agency",
    kind: "Design-to-code practice",
    summary: "An agency landing page laid out in plain CSS, no framework.",
    stack: ["HTML", "CSS", "JavaScript"],
    source: "https://github.com/abdigunasetiawan/design-agency-landing-page",
    demo: "https://design-agency-landing-page.vercel.app/",
  },
  {
    slug: "jadoo",
    name: "Jadoo",
    kind: "Design-to-code practice",
    summary: "A travel agency landing page, fully responsive and written in plain CSS.",
    stack: ["HTML", "CSS", "JavaScript"],
    source: "https://github.com/abdigunasetiawan/jadoo-travel-agency",
    demo: "https://jadoo-travel-agency-abdi.vercel.app/",
  },
].map((project) => ({ ...project, image: `/projects/${project.image ?? project.slug}.webp` }));

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);

// [{ name, count }], most used first.
export const stackCounts = Object.entries(
  projects
    .flatMap((p) => p.stack)
    .reduce((counts, name) => ({ ...counts, [name]: (counts[name] ?? 0) + 1 }), {}),
)
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => b.count - a.count);
