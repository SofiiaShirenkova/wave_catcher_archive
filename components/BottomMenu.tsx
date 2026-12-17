"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Wave Catcher" },
  { href: "/about", label: "О проекте" },
  { href: "/concept", label: "Концепция" },
  { href: "/sources", label: "Источники изображений" },
];

export default function BottomMenu() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white z-50 mb-12 px-16">
      <div className="flex items-center gap-6 py-3 w-full">
        {links?.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={
              pathname === href
                ? "underline underline-offset-4 decoration-yellow-400"
                : ""
            }
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
