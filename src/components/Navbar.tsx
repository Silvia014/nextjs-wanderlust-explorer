"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFavorites } from "@/hooks/useFavorites";

const links = [
  { href: "/", label: "Home" },
  { href: "/experiences", label: "Explore" },
  { href: "/favorites", label: "Favorites" },
  { href: "/profile", label: "Profile" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { favoriteIds } = useFavorites();

  return (
    <header className="sticky top-0 z-40 bg-ink text-paper">
      <div className="airmail-edge h-1.5 w-full" />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight italic"
        >
          Wanderlust <span className="not-italic text-gold">Explorer</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors sm:px-4 ${
                  isActive
                    ? "bg-paper text-ink"
                    : "text-paper/80 hover:text-paper hover:bg-white/10"
                }`}
              >
                {link.label}
                {link.href === "/favorites" && favoriteIds.length > 0 && (
                  <span className="ml-1.5 font-mono text-[11px] text-rust">
                    {favoriteIds.length}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
