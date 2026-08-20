"use client";

import { useExperiences } from "@/hooks/useExperiences";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import ExperienceCard from "@/components/ExperienceCard";

export default function ExperiencesContent() {
  const {
    results,
    search,
    setSearch,
    category,
    setCategory,
    destination,
    setDestination,
    destinations,
    clearFilters,
  } = useExperiences();

  const hasActiveFilters = Boolean(search || category || destination);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <header className="mb-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-rust">
          The explorer
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          100 experiences, sorted your way
        </h1>
      </header>

      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-paper-raised p-4 sm:p-5">
        <SearchBar value={search} onChange={setSearch} />
        <FilterBar
          category={category}
          onCategoryChange={setCategory}
          destination={destination}
          onDestinationChange={setDestination}
          destinations={destinations}
        />
      </div>

      <div className="mt-5 flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-wide text-ink-soft">
          {results.length} {results.length === 1 ? "result" : "results"}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="font-mono text-xs uppercase tracking-wide text-rust underline underline-offset-4 hover:text-ink"
          >
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-2 rounded-2xl border border-dashed border-line py-20 text-center">
          <p className="font-display text-xl text-ink">
            No se encontraron resultados
          </p>
          <p className="max-w-sm text-sm text-ink-soft">
            Try a different search term, or clear your filters to see the
            full catalog.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      )}
    </div>
  );
}
