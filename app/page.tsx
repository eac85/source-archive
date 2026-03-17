import Link from "next/link";
import BagCard from "./components/BagCard";
import { bags } from "../data/bags";
import type { Bag } from "./types";

export default function Home() {
  const featured = (bags as unknown as Bag[]).slice(0, 3);
  return (
    <div className="py-12 sm:py-16">
      <section className="relative overflow-hidden rounded-3xl border border-line bg-white/40 px-6 py-14 shadow-sm sm:px-10 sm:py-18">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(14,14,15,0.08),transparent_70%)]" />
        <div className="relative">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Curated vintage handbags
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Luxury, lived-in beautifully—handpicked for your everyday archive.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Source Archive is a small vintage boutique for timeless pieces with
            character: patina, provenance, and that perfect “found it” feeling.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream shadow-sm transition hover:bg-ink-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25"
            >
              Browse the Collection
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-line bg-white/30 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25"
            >
              Our story
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-14 sm:mt-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              Featured Bags
            </h2>
            <p className="mt-2 text-sm text-muted">
              Three favorites, freshly sourced.
            </p>
          </div>
          <Link
            href="/shop"
            className="hidden text-sm font-medium text-ink underline-offset-4 hover:underline sm:inline"
          >
            View all
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((bag, idx) => (
            <BagCard key={bag.id} bag={bag} priority={idx === 0} />
          ))}
        </div>
      </section>
    </div>
  );
}
