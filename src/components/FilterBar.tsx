"use client";

import { ALL_CATEGORIES } from "@/hooks/useExperiences";
import { ExperienceCategory } from "@/types/experience";

export default function FilterBar({
  category,
  onCategoryChange,
  destination,
  onDestinationChange,
  destinations,
}: {
  category: string;
  onCategoryChange: (value: string) => void;
  destination: string;
  onDestinationChange: (value: string) => void;
  destinations: string[];
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <button
          type="button"
          onClick={() => onCategoryChange("")}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors ${
            category === ""
              ? "border-ink bg-ink text-paper"
              : "border-line bg-paper-raised text-ink-soft hover:border-ink"
          }`}
        >
          All
        </button>
        {ALL_CATEGORIES.map((cat: ExperienceCategory) => (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange(category === cat ? "" : cat)}
            aria-pressed={category === cat}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors ${
              category === cat
                ? "border-rust bg-rust text-paper"
                : "border-line bg-paper-raised text-ink-soft hover:border-rust"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <label className="flex items-center gap-2 text-sm text-ink-soft">
        <span className="font-mono text-xs uppercase tracking-wide">
          Destination
        </span>
        <select
          value={destination}
          onChange={(e) => onDestinationChange(e.target.value)}
          className="rounded-full border border-line bg-paper-raised px-3 py-1.5 text-sm text-ink outline-none focus:border-gold-deep"
        >
          <option value="">All destinations</option>
          {destinations.map((dest) => (
            <option key={dest} value={dest}>
              {dest}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
