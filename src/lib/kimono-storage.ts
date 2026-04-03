import type { KimonoItem } from "./kimono-types";

const STORAGE_KEY = "kimono-items";

export function loadItems(): KimonoItem[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveItems(items: KimonoItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addItem(item: KimonoItem): void {
  const items = loadItems();
  items.push(item);
  saveItems(items);
}

export function removeItem(id: string): void {
  const items = loadItems().filter((i) => i.id !== id);
  saveItems(items);
}
