"use client";

import Link from "next/link";
import { Experience } from "@/types/experience";
import { useFavorites } from "@/hooks/useFavorites";

const categoryColor: Record<string, string> = {
  Adventure: "text-rust",
  Culture: "text-ink",
  Food: "text-gold-deep",
  Wellness: "text-pine",
  Nature: "text-pine",
};

export default function ExperienceCard({
  experience,
}: {
  experience: Experience;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(experience.id);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-paper-raised shadow-[0_1px_0_var(--color-line)] ring-1 ring-line transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
      {/* Rubber-stamp category badge */}
      <span
        className={`stamp absolute left-3 top-3 z-10 bg-paper-raised/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
          categoryColor[experience.category] ?? "text-ink"
        }`}
      >
        {experience.category}
      </span>

      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          toggleFavorite(experience.id);
        }}
        aria-pressed={favorite}
        aria-label={
          favorite
            ? `Remove ${experience.title} from favorites`
            : `Add ${experience.title} to favorites`
        }
        className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ink/70 text-lg text-paper backdrop-blur transition-colors hover:bg-ink"
      >
        <span className={favorite ? "text-rust" : "text-paper"}>
          {favorite ? "♥" : "♡"}
        </span>
      </button>

      <Link href={`/experiences/${experience.id}`} className="flex flex-1 flex-col">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={experience.imageUrl}
          alt={experience.title}
          className="h-44 w-full object-cover"
          loading="lazy"
        />

        <div className="tear-line flex flex-1 flex-col gap-2 px-4 pt-4 pb-4">
          <h3 className="font-display text-lg font-semibold leading-snug text-ink">
            {experience.title}
          </h3>
          <p className="font-mono text-xs uppercase tracking-wide text-ink-soft">
            {experience.destination}
          </p>
          <p className="line-clamp-2 text-sm text-ink-soft">
            {experience.description}
          </p>

          <div className="mt-auto flex items-center justify-between pt-2">
            <span className="font-mono text-xs text-gold-deep">
              ★ {experience.rating.toFixed(1)}
            </span>
            <span className="font-mono text-sm font-semibold text-ink">
              ${experience.price}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
