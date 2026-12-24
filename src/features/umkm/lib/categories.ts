import {
  Dish01Icon,
  Leaf01Icon,
  PaintBrush01Icon,
  Sofa01Icon,
  Store01Icon,
  ToolsIcon,
} from "@hugeicons/core-free-icons";

const categoryIcons = new Map([
  ["Kuliner", Dish01Icon],
  ["Kriya", PaintBrush01Icon],
  ["Furnitur", Sofa01Icon],
  ["Jasa", ToolsIcon],
  ["Pertanian", Leaf01Icon],
]);

export const suggestedCategories = [...categoryIcons.keys()];

/** Finds the category that differs from this one only in capitals, so both share one filter. */
export function matchCategory(category: string, existing: string[]) {
  const key = category.toLowerCase();
  return (
    [...suggestedCategories, ...existing].find((name) => name.toLowerCase() === key) ?? category
  );
}

/** Admins can type their own category, which gets the general store icon. */
export function getCategoryIcon(category: string) {
  return categoryIcons.get(category) ?? Store01Icon;
}
