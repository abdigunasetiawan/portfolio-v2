"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const layouts = [
  { name: "Panel", href: "/labs/home" },
  { name: "Tengah", href: "/labs/home/2" },
  { name: "Obrolan", href: "/labs/home/3" },
];

export default function Picker() {
  const path = usePathname();
  return (
    <nav lang="id" aria-label="Pilih susunan" className="fixed bottom-3 left-1/2 z-30 -translate-x-1/2 rounded-full border border-line bg-paper/80 p-1 backdrop-blur-xl">
      <ul className="flex">
        {layouts.map(({ name, href }, index) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={path === href ? "page" : undefined}
              className="flex h-9 items-center rounded-full px-4 text-sm whitespace-nowrap text-muted transition-colors hover:text-text aria-[current=page]:bg-raised aria-[current=page]:text-text"
            >
              {index + 1}. {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
