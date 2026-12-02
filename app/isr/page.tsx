import type { Metadata } from "next";
import { ElapsedClock } from "../components/ElapsedClock";

export const revalidate = 10;

export const metadata: Metadata = {
  title: "ISR · Incremental Static Regeneration",
};

export default function IsrPage() {
  const generatedAt = new Date().toISOString();
  const generationId = crypto.randomUUID().slice(0, 8);

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-800">
            ISR · 10s TTL
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            export const revalidate = 10
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          Incremental Static Regeneration
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          This route uses time-based background revalidation with a 10-second window.
          Requests within 10 seconds receive the cached HTML snapshot. Once the window
          expires, the next incoming request triggers regeneration automatically.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            Cached Snapshot (UTC)
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {generatedAt}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            Generation ID
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {generationId}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            Revalidate Interval
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            10 seconds
          </div>
        </div>
      </section>

      <ElapsedClock generatedAt={generatedAt} revalidateSeconds={10} />

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          How to Verify Time-Based ISR
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-xs leading-relaxed text-[var(--ink-secondary)]">
          <li>
            Note the <strong className="text-[var(--ink)]">Generation ID</strong> and{" "}
            <strong className="text-[var(--ink)]">Cached Snapshot</strong> timestamp above.
          </li>
          <li>
            Reload within 10 seconds on a production build (or deployed ESA Pages URL):
            both values remain unchanged.
          </li>
          <li>
            Wait until the progress bar passes 10 seconds, then reload once to trigger
            background regeneration and reload again to observe the refreshed snapshot.
          </li>
        </ol>
        <p className="mt-4 border-t border-[var(--border)] pt-3 text-xs text-[var(--ink-muted)]">
          Revalidation follows time-based TTL policy only. In local{" "}
          <code className="font-mono">next dev</code>, Next.js renders every request
          fresh by design; run <code className="font-mono">npm run build &amp;&amp; npm start</code>{" "}
          to test full cache behavior locally.
        </p>
      </section>
    </div>
  );
}
