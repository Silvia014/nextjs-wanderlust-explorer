"use client";

import { useFavorites } from "@/hooks/useFavorites";
import { experiences } from "@/data/experiences";

const user = {
  name: "Amara Solano",
  handle: "@amara.wanders",
  memberSince: "2023",
  homeBase: "Lisbon, Portugal",
  bio: "Collects sunrise hikes and night markets in equal measure. Currently plotting a slow trip through the Balkans.",
};

export default function ProfilePage() {
  const { favoriteIds } = useFavorites();
  const favoriteCategories = new Set(
    experiences
      .filter((e) => favoriteIds.includes(e.id))
      .map((e) => e.category)
  ).size;

  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-rust">
        Profile
      </p>

      <div className="mt-4 overflow-hidden rounded-3xl border border-line bg-paper-raised">
        <div className="bg-ink px-6 py-10 text-paper sm:px-10">
          <div className="flex items-center gap-4">
            <div className="stamp flex h-16 w-16 items-center justify-center bg-paper font-display text-2xl font-semibold text-ink">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div>
              <h1 className="font-display text-2xl font-semibold">
                {user.name}
              </h1>
              <p className="font-mono text-xs text-gold">{user.handle}</p>
            </div>
          </div>
        </div>

        <div className="airmail-edge h-1.5 w-full" />

        <div className="px-6 py-8 sm:px-10">
          <p className="text-sm leading-relaxed text-ink-soft">{user.bio}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-dashed border-line pt-6 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">
                Home base
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {user.homeBase}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">
                Member since
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {user.memberSince}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">
                Favorites saved
              </dt>
              <dd className="mt-1 font-mono text-lg font-semibold text-rust">
                {favoriteIds.length}
              </dd>
            </div>
          </dl>

          {favoriteIds.length > 0 && (
            <p className="mt-4 text-xs text-ink-soft">
              Spanning {favoriteCategories}{" "}
              {favoriteCategories === 1 ? "category" : "categories"} so far
              this session.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
