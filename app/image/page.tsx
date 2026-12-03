import type { Metadata } from "next";
import Image from "next/image";
import staticArchitecture from "../assets/static-architecture.png";
import { ImageTelemetry } from "./ImageTelemetry";

export const metadata: Metadata = {
  title: "Image Optimization",
};

const REMOTE_IMAGE_URL =
  "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png";

export default function ImageOptimizationPage() {
  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-medium text-sky-800">
            IMAGE · next/image
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            Endpoint: /_next/image
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          Image Optimization
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          Demonstrates Next.js{" "}
          <code className="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
            next/image
          </code>{" "}
          automatic resizing, responsive{" "}
          <code className="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
            srcSet
          </code>{" "}
          generation, and WebP/AVIF content negotiation across remote URLs, static ES
          imports, and{" "}
          <code className="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
            public/
          </code>{" "}
          relative paths.
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-3">
        <article className="flex flex-col rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              01 · Remote Image
            </span>
            <span className="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
              remotePatterns
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            External HTTPS PNG (1004 × 986) authorized via{" "}
            <code className="font-mono">images.remotePatterns</code> and resized on demand
            through <code className="font-mono">/_next/image</code>.
          </p>
          <div className="mt-3 overflow-hidden rounded-xs border border-[var(--border)] bg-[var(--bg)] aspect-[16/10] flex items-center justify-center">
            <Image
              id="img-remote"
              src={REMOTE_IMAGE_URL}
              alt="Remote PNG image optimized by Next.js"
              width={502}
              height={493}
              quality={75}
              sizes="(max-width: 1024px) 100vw, 320px"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-auto">
            <ImageTelemetry targetId="img-remote" />
          </div>
        </article>

        <article className="flex flex-col rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              02 · Static Import
            </span>
            <span className="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
              placeholder=&quot;blur&quot;
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            Imported from{" "}
            <code className="font-mono">app/assets/static-architecture.png</code> (1280 ×
            800). Dimensions, content hash, and blurDataURL are computed at build time.
          </p>
          <div className="mt-3 overflow-hidden rounded-xs border border-[var(--border)] bg-[var(--bg)] aspect-[16/10]">
            <Image
              id="img-static"
              src={staticArchitecture}
              alt="Statically imported architectural study optimized by Next.js"
              placeholder="blur"
              quality={75}
              sizes="(max-width: 1024px) 100vw, 320px"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-auto">
            <ImageTelemetry targetId="img-static" />
          </div>
        </article>

        <article className="flex flex-col rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              03 · Relative Path
            </span>
            <span className="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
              public/
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            Referenced via site-relative path{" "}
            <code className="font-mono">/images/public-horizon.png</code> (1280 × 800) with
            explicit dimensions and runtime optimization.
          </p>
          <div className="mt-3 overflow-hidden rounded-xs border border-[var(--border)] bg-[var(--bg)] aspect-[16/10]">
            <Image
              id="img-relative"
              src="/images/public-horizon.png"
              alt="Public relative path horizon study optimized by Next.js"
              width={640}
              height={400}
              quality={75}
              sizes="(max-width: 1024px) 100vw, 320px"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-auto">
            <ImageTelemetry targetId="img-relative" />
          </div>
        </article>
      </section>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          Optimization Matrix
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border)] text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                <th className="py-2 pr-4">Source Type</th>
                <th className="py-2 pr-4">Input</th>
                <th className="py-2 pr-4">Endpoint</th>
                <th className="py-2">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[var(--ink-secondary)]">
              <tr>
                <td className="py-2.5 pr-4 font-medium text-[var(--ink)]">Remote URL</td>
                <td className="py-2.5 pr-4 font-mono">zos.alipayobjects.com/...</td>
                <td className="py-2.5 pr-4 font-mono">/_next/image</td>
                <td className="py-2.5">Validated against images.remotePatterns</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-medium text-[var(--ink)]">Static Import</td>
                <td className="py-2.5 pr-4 font-mono">app/assets/static-architecture.png</td>
                <td className="py-2.5 pr-4 font-mono">/_next/image</td>
                <td className="py-2.5">Hashed /_next/static/media asset + blur placeholder</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-medium text-[var(--ink)]">Relative Path</td>
                <td className="py-2.5 pr-4 font-mono">/images/public-horizon.png</td>
                <td className="py-2.5 pr-4 font-mono">/_next/image</td>
                <td className="py-2.5">Served from public/ and transcoded on demand</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
