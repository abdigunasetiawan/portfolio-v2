"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./Language";
import Logo from "./Logo";
import { languageCookie, localPath, plainPath } from "@/text/helpers";

const links = [
  { name: "work", href: "/#work" },
  { name: "about", href: "/#about" },
  { name: "projects", href: "/projects" },
  { name: "certificates", href: "/certificates" },
];

function applyTheme(next) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

function toggleTheme(event) {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applyTheme(next);
    return;
  }
  const button = event.currentTarget.getBoundingClientRect();
  root.style.setProperty("--switch-x", `${button.left + button.width / 2}px`);
  root.style.setProperty("--switch-y", `${button.top + button.height / 2}px`);
  // A second click cuts the first transition short; only the latest one may clear the flag.
  const id = String(performance.now());
  root.dataset.switching = id;
  document.startViewTransition(() => applyTheme(next)).finished.finally(() => {
    if (root.dataset.switching === id) delete root.dataset.switching;
  });
}

function remember(language) {
  document.cookie = `${languageCookie}=${language}; path=/; max-age=31536000; samesite=lax`;
}

/**
 * ID and EN with the current one lit. Opens this same page in the other language.
 * A plain link on purpose: going from one language to the other inside the Next.js router (16.5) leaves it preloading
 * /projects over and over, because English addresses are rewritten to /en.
 */
function LanguageLink({ path }) {
  const { lang, text } = useLanguage();
  const other = lang === "en" ? "id" : "en";
  const href = localPath(other, path);

  // Keeps the filter on the projects page, and the place on the page (see the script in the layout).
  function change(event) {
    remember(other);
    event.currentTarget.href = href + window.location.search;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    try {
      sessionStorage.setItem("scroll", window.scrollY);
    } catch {}
  }

  return (
    <a href={href} hrefLang={other} onClick={change} onAuxClick={(event) => event.button === 1 && remember(other)} className="group flex items-center gap-1.5 rounded-full p-2.5 text-xs text-muted">
      <span className="sr-only" lang={other}>
        {text.header.language}
      </span>
      {["id", "en"].map((name) => (
        <span key={name} aria-hidden="true" className={`uppercase transition-colors ${name === lang ? "text-text" : "group-hover:text-text"}`}>
          {name}
        </span>
      ))}
    </a>
  );
}

function CurrentLanguageLink() {
  return <LanguageLink path={plainPath(usePathname())} />;
}

/** Three lines that fold into a cross while the menu is open. */
function MenuIcon() {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="menu-icon">
      <path d="M2 3.5h12" />
      <path d="M2 8h12" />
      <path d="M2 12.5h12" />
    </svg>
  );
}

/** The links on wide screens. One soft pill sits behind the hovered link and slides along to the next. */
function MainLinks() {
  const { text, to } = useLanguage();
  const pill = useRef(null);

  function show(link) {
    const { style, dataset } = pill.current;
    // Coming from outside, it fades in on the spot instead of sliding over from the last link.
    style.transitionProperty = dataset.shown ? "translate, width, opacity" : "opacity";
    style.width = `${link.offsetWidth}px`;
    style.translate = `${link.offsetLeft}px`;
    dataset.shown = "true";
  }

  function hide() {
    delete pill.current.dataset.shown;
  }

  return (
    <nav aria-label={text.header.nav} onPointerLeave={hide} className="relative flex max-lg:hidden">
      <span
        ref={pill}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-text/10 opacity-0 duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] data-shown:opacity-100 motion-reduce:duration-0"
      />
      {links.map((link) => (
        <Link
          key={link.href}
          href={to(link.href)}
          onPointerEnter={(event) => event.pointerType !== "touch" && show(event.currentTarget)}
          onFocus={(event) => event.currentTarget.matches(":focus-visible") && show(event.currentTarget)}
          onBlur={hide}
          className="relative rounded-full px-4 py-2 text-muted transition-colors hover:text-text focus-visible:text-text"
        >
          {text.header[link.name]}
        </Link>
      ))}
    </nav>
  );
}

export default function Header() {
  const { text, to } = useLanguage();
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const listeners = new AbortController();
    const { signal } = listeners;
    const closeOutside = (event) => {
      if (!header.current.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current.focus();
    };
    document.addEventListener("pointerdown", closeOutside, { signal });
    document.addEventListener("focusin", closeOutside, { signal });
    document.addEventListener("keydown", closeOnEscape, { signal });
    // The header stays in place between pages, so going back has to close the menu too.
    window.addEventListener("popstate", () => setOpen(false), { signal });
    return () => listeners.abort();
  }, [open]);

  return (
    <header ref={header} className="site-header sticky top-3 z-40 mx-auto w-full max-w-[84rem] px-2 sm:px-4">
      <div className="flex h-13 items-center justify-between rounded-full border border-line bg-paper/75 pr-1.5 pl-4 text-sm sm:pl-6 font-medium backdrop-blur-xl lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href={to("/")} onClick={close} className="flex items-center gap-2.5 justify-self-start text-[0.9375rem] tracking-tight">
          <Logo className="size-5" />
          abdi.dev
        </Link>
        <MainLinks />
        <div className="flex items-center gap-1 justify-self-end">
          {/* The address is only known in the browser on pages that don't exist. */}
          <Suspense fallback={<LanguageLink path="/" />}>
            <CurrentLanguageLink />
          </Suspense>
          <button type="button" onClick={toggleTheme} aria-label={text.header.theme} className="rounded-full p-2.5 text-muted transition-colors hover:text-text">
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" className="theme-icon">
              <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
            </svg>
          </button>
          <Link href={to("/#contact")} className="btn btn-solid min-h-10 px-4 text-sm max-lg:hidden">
            {text.header.contact}
          </Link>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={text.header.menu}
            aria-expanded={open}
            aria-controls="site-menu"
            className="grid size-10 place-items-center rounded-full lg:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
      <nav
        id="site-menu"
        aria-label={text.header.nav}
        data-open={open}
        className="site-menu absolute inset-x-2 top-full mt-2 rounded-3xl border border-line bg-card p-2 font-medium shadow-[0_1rem_2.5rem_rgb(0_0_0/0.28)] sm:right-4 sm:left-auto sm:w-72 lg:hidden"
      >
        {links.map((link) => (
          <Link key={link.href} href={to(link.href)} onClick={close} className="block rounded-2xl px-4 py-3 transition-colors hover:bg-raised">
            {text.header[link.name]}
          </Link>
        ))}
        <Link href={to("/#contact")} onClick={close} className="btn btn-solid mt-2 flex min-h-11">
          {text.header.contact}
        </Link>
      </nav>
    </header>
  );
}
