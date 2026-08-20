export type ExperienceCategory =
  | "Adventure"
  | "Culture"
  | "Food"
  | "Wellness"
  | "Nature";

export interface Experience {
  id: string;
  title: string;
  description: string;
  category: ExperienceCategory;
  destination: string; // "City, Country"
  price: number; // USD
  rating: number; // 1.0 - 5.0
  durationHours: number;
  imageUrl: string;
}
