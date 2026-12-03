"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/ssg", label: "SSG" },
  { href: "/isr", label: "ISR" },
  { href: "/ssr", label: "SSR" },
  { href: "/streaming", label: "Streaming" },
  { href: "/image", label: "Image" },
  { href: "/api-demo", label: "API" },
  { href: "/actions", label: "Server Actions" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--ink)] no-underline"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-[var(--ink)] font-mono text-[11px] font-bold text-white">
              ESA
            </span>
            <span className="truncate">Next.js Hybrid</span>
          </Link>
          <span className="hidden whitespace-nowrap rounded-sm border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--ink-muted)] md:inline-block">
            Next.js 16.4
          </span>
        </div>

        <nav aria-label="Primary" className="flex items-center gap-1 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[var(--ink)] text-white"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
