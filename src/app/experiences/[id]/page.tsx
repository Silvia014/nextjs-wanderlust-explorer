"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/hooks/useFavorites";

export default function ExperienceDetailPage() {
  const params = useParams<{ id: string }>();
  const experience = experiences.find((e) => e.id === params.id);
  const { isFavorite, toggleFavorite } = useFavorites();

  // Keep the document title in sync with whichever experience is open.
  useEffect(() => {
    document.title = experience
      ? `${experience.title} · Wanderlust Explorer`
      : "Experience not found · Wanderlust Explorer";
  }, [experience]);

  if (!experience) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
        <p className="font-display text-2xl text-ink">
          We couldn&apos;t find that experience.
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          It may have been removed from the catalog, or the link is off.
        </p>
        <Link
          href="/experiences"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-2.5 font-mono text-xs uppercase tracking-wide text-paper"
        >
          Back to the explorer
        </Link>
      </div>
    );
  }

  const favorite = isFavorite(experience.id);

  return (
    <article className="mx-auto max-w-4xl px-5 py-10 sm:px-8">
      <Link
        href="/experiences"
        className="font-mono text-xs uppercase tracking-wide text-ink-soft hover:text-rust"
      >
        ← Back to explorer
      </Link>

      <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-paper-raised">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={experience.imageUrl}
          alt={experience.title}
          className="h-64 w-full object-cover sm:h-96"
        />

        <div className="airmail-edge h-1.5 w-full" />

        <div className="px-6 py-8 sm:px-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="stamp inline-block px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-rust">
                {experience.category}
              </span>
              <h1 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
                {experience.title}
              </h1>
              <p className="mt-2 font-mono text-sm uppercase tracking-wide text-ink-soft">
                {experience.destination}
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleFavorite(experience.id)}
              aria-pressed={favorite}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wide transition-colors ${
                favorite
                  ? "border-rust bg-rust text-paper"
                  : "border-line bg-paper text-ink-soft hover:border-rust"
              }`}
            >
              <span>{favorite ? "♥" : "♡"}</span>
              {favorite ? "Saved" : "Save"}
            </button>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">
            {experience.description}
          </p>

          {/* Boarding-pass style data strip — the fields that actually
              belong together like a ticket: price, rating, duration. */}
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-dashed border-line pt-6 sm:max-w-md">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">
                Price
              </dt>
              <dd className="mt-1 font-mono text-lg font-semibold text-ink">
                ${experience.price}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">
                Rating
              </dt>
              <dd className="mt-1 font-mono text-lg font-semibold text-gold-deep">
                ★ {experience.rating.toFixed(1)}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">
                Duration
              </dt>
              <dd className="mt-1 font-mono text-lg font-semibold text-ink">
                {experience.durationHours}h
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}
