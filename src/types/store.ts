export type CategoryId = "all" | "grains" | "produce" | "bakery" | "dairy" | "pantry";

export type PaletteTone =
  | "winter-fern"
  | "submerged"
  | "frosted-teal"
  | "sage-leaf"
  | "silver-moss";

export interface GroceryItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, "all">;
  price: number;
  originalPrice?: number;
  unit: string;
  origin: string;
  harvestedAt: string;
  rating: number;
  badge: string;
  tone: PaletteTone;
  image: string;
  tags: string[];
}

export interface CategoryTile {
  id: Exclude<CategoryId, "all">;
  title: string;
  tagline: string;
  itemCount: number;
  image: string;
  tone: PaletteTone;
  bgHex: string;
}

export interface CartEntry {
  item: GroceryItem;
  quantity: number;
}
