import Link from "next/link";
import { QuickApiProbe } from "./components/QuickApiProbe";

export const dynamic = "force-static";

const ROUTES = [
  {
    path: "/ssg",
    mode: "SSG",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
    directive: 'dynamic = "force-static"',
    summary:
      "Pre-rendered once at build time. HTML timestamp remains fixed across reloads.",
  },
  {
    path: "/isr",
    mode: "ISR",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    directive: "revalidate = 10",
    summary:
      "Served from cache and automatically regenerated on the first request after 10 seconds.",
  },
  {
    path: "/ssr",
    mode: "SSR",
    badgeClass: "bg-blue-50 text-blue-800 border-blue-200",
    directive: 'dynamic = "force-dynamic"',
    summary:
      "Rendered on the server for every request with live headers, query params, and request ID.",
  },
  {
    path: "/streaming",
    mode: "Streaming",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    directive: "React <Suspense>",
    summary:
      "Flushes the document shell immediately while async Server Components stream in progressively.",
  },
  {
    path: "/image",
    mode: "Image",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    directive: "next/image (/_next/image)",
    summary:
      "Tests runtime image resizing and format negotiation for remote URLs, static imports, and public paths.",
  },
  {
    path: "/api-demo",
    mode: "API Routes",
    badgeClass: "bg-zinc-100 text-zinc-800 border-zinc-200",
    directive: "app/api/*/route.ts",
    summary:
      "Interactive client bench for GET /api/time and POST /api/echo with latency and SHA-256 verification.",
  },
  {
    path: "/actions",
    mode: "Server Actions",
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
    directive: '"use server" + cookies()',
    summary:
      "Next.js App Router form mutations with React 19 useActionState and server-side cookie persistence.",
  },
];

export default function HomePage() {
  const builtAt = new Date().toISOString();

  return (
    <div className="space-y-10">
      <section className="border-t-2 border-[var(--ink)] pt-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--ink-muted)]">
          <span>ALIBABA CLOUD ESA PAGES</span>
          <span aria-hidden>/</span>
          <span>HYBRID RENDERING REFERENCE</span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
          ESA Next.js Hybrid Rendering Template
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          A minimal verification workbench built with Next.js 16 App Router and React 19.
          Each route isolates one rendering strategy so you can inspect timestamps, cache
          windows, HTTP streaming, API Route Handlers, and Server Actions independently.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--ink-muted)]">
          <span>Index Mode: Static (SSG)</span>
          <span>Built UTC: {builtAt}</span>
          <span>Framework: Next.js 16.4 / React 19</span>
        </div>
      </section>

      <section aria-labelledby="matrix-heading">
        <div className="mb-3 flex items-baseline justify-between">
          <h2
            id="matrix-heading"
            className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
          >
            Route Matrix
          </h2>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {ROUTES.length} routes configured
          </span>
        </div>

        <div className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  <th className="px-4 py-3">Route</th>
                  <th className="px-4 py-3">Mode</th>
                  <th className="px-4 py-3">Configuration</th>
                  <th className="px-4 py-3">Behavior</th>
                  <th className="px-4 py-3 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {ROUTES.map((route) => (
                  <tr
                    key={route.path}
                    className="transition-colors hover:bg-[var(--bg)]"
                  >
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-[var(--ink)]">
                      {route.path}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <span
                        className={`inline-block rounded-xs border px-2 py-0.5 font-mono text-[11px] font-medium ${route.badgeClass}`}
                      >
                        {route.mode}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-[var(--ink-secondary)]">
                      {route.directive}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {route.summary}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right">
                      <Link
                        href={route.path}
                        className="font-mono text-xs font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline"
                      >
                        Open →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <QuickApiProbe />
    </div>
  );
}
