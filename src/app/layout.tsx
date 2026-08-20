import type { Metadata } from "next";
import "./globals.css";
import { FavoritesProvider } from "@/hooks/useFavorites";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Wanderlust Explorer",
  description:
    "Discover, search, and save one-of-a-kind travel experiences around the world.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <FavoritesProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
        </FavoritesProvider>
      </body>
    </html>
  );
}
