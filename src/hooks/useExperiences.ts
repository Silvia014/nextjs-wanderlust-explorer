"use client";

/**
 * Encapsulates the explorer's filtering logic: search term, category, and
 * destination all live in local useState (seeded from the URL on first
 * render) and are mirrored back into the URL's query string with
 * useRouter + usePathname whenever they change, so a filtered view is
 * always a shareable link.
 */

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { experiences } from "@/data/experiences";
import { Experience, ExperienceCategory } from "@/types/experience";

export const ALL_CATEGORIES: ExperienceCategory[] = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
];

export function useExperiences() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [destination, setDestination] = useState(
    searchParams.get("destination") ?? ""
  );

  // Keep the URL's query params in sync with the active filters so the
  // view is always shareable and reloadable.
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (destination) params.set("destination", destination);

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, category, destination, pathname]);

  const filtered = useMemo(() => {
    const titleRegex = search ? new RegExp(search, "i") : null;

    return experiences.filter((experience: Experience) => {
      const matchesSearch = titleRegex
        ? titleRegex.test(experience.title)
        : true;
      const matchesCategory = category ? experience.category === category : true;
      const matchesDestination = destination
        ? experience.destination === destination
        : true;
      return matchesSearch && matchesCategory && matchesDestination;
    });
  }, [search, category, destination]);

  const destinations = useMemo(
    () => Array.from(new Set(experiences.map((e) => e.destination))).sort(),
    []
  );

  const clearFilters = useCallback(() => {
    setSearch("");
    setCategory("");
    setDestination("");
  }, []);

  return {
    results: filtered,
    search,
    setSearch,
    category,
    setCategory,
    destination,
    setDestination,
    destinations,
    clearFilters,
  };
}
