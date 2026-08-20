"use client";

import Link from "next/link";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/hooks/useFavorites";
import ExperienceCard from "@/components/ExperienceCard";

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const favorites = experiences.filter((e) => favoriteIds.includes(e.id));

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <header className="mb-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-rust">
          Saved
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Your favorites
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          {favorites.length === 0
            ? "Nothing saved yet — favorites live only for this session."
            : `${favorites.length} experience${favorites.length === 1 ? "" : "s"} saved for this session.`}
        </p>
      </header>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line py-20 text-center">
          <p className="font-display text-xl text-ink">
            Your favorites list is empty
          </p>
          <p className="max-w-sm text-sm text-ink-soft">
            Tap the heart on any experience in the explorer to save it here.
          </p>
          <Link
            href="/experiences"
            className="mt-3 rounded-full bg-ink px-6 py-2.5 font-mono text-xs uppercase tracking-wide text-paper"
          >
            Browse experiences
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      )}
    </div>
  );
}
