// Backend-generated types matching Motoko canister interface

export interface DailyMenuItem {
  id: bigint;
  name: string;
  description: [] | [string];
}

export type AdminResult = { ok: string } | { err: string };

// Frontend-friendly version with normalized description
export interface DailyMenuItemView {
  id: bigint;
  name: string;
  description: string | null;
}

export function toDailyMenuItemView(item: DailyMenuItem): DailyMenuItemView {
  return {
    id: item.id,
    name: item.name,
    description:
      item.description.length > 0 ? (item.description[0] ?? null) : null,
  };
}

// Nav link definition
export interface NavLink {
  label: string;
  href: string;
}

// Menu plan type
export interface MenuPlan {
  title: string;
  titleGu: string;
  price: string;
  description: string;
  items: string[];
  highlight: boolean;
}

// Gallery image
export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}
