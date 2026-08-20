import Link from "next/link";
import { experiences } from "@/data/experiences";

export default function Home() {
  const categoryCount = new Set(experiences.map((e) => e.category)).size;
  const destinationCount = new Set(experiences.map((e) => e.destination)).size;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          viewBox="0 0 1200 600"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M40 520 C 260 380, 420 480, 610 300 S 940 120, 1160 60"
            stroke="var(--color-gold)"
            strokeWidth="2"
            strokeDasharray="2 10"
            strokeLinecap="round"
          />
          <circle cx="40" cy="520" r="4" fill="var(--color-gold)" />
          <circle cx="610" cy="300" r="4" fill="var(--color-gold)" />
          <circle cx="1160" cy="60" r="4" fill="var(--color-gold)" />
        </svg>

        <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-5 py-20 sm:px-8 sm:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
            100 curated departures · 5 categories · 30 destinations
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.05] sm:text-6xl">
            Chase the shape of{" "}
            <span className="italic text-gold">somewhere new.</span>
          </h1>
          <p className="max-w-xl text-base text-paper/80 sm:text-lg">
            Wanderlust Explorer collects the tours, tables, and trails worth
            rearranging a trip for — from sunrise paragliding above Queenstown
            to a dumpling-folding kitchen in Hanoi. Search it, filter it,
            save what speaks to you.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/experiences"
              className="rounded-full bg-gold px-7 py-3 font-mono text-sm font-semibold uppercase tracking-wide text-ink shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-gold-deep"
            >
              Start exploring →
            </Link>
            <span className="font-mono text-xs text-paper/60">
              {categoryCount} categories · {destinationCount} destinations
            </span>
          </div>
        </div>

        <div className="airmail-edge h-1.5 w-full" />
      </section>

      {/* Category strip */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Five ways to travel
        </h2>
        <p className="mt-2 max-w-xl text-sm text-ink-soft">
          Every experience in the catalog falls into one of five stamps —
          pick a mood, or browse them all at once.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {[
            { name: "Adventure", blurb: "Get the pulse up" },
            { name: "Culture", blurb: "Go slow, look closer" },
            { name: "Food", blurb: "Eat like a local" },
            { name: "Wellness", blurb: "Unplug and reset" },
            { name: "Nature", blurb: "Find the quiet wild" },
          ].map((cat) => (
            <Link
              key={cat.name}
              href={`/experiences?category=${encodeURIComponent(cat.name)}`}
              className="group rounded-2xl border border-line bg-paper-raised p-4 transition-colors hover:border-rust"
            >
              <p className="font-mono text-[11px] uppercase tracking-wide text-rust">
                {cat.name}
              </p>
              <p className="mt-2 text-sm text-ink-soft group-hover:text-ink">
                {cat.blurb}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
