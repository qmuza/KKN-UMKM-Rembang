const categoryStyles = new Map([
  ["Kuliner", "bg-amber-50 text-amber-700 ring-amber-200"],
  ["Kriya", "bg-rose-50 text-rose-700 ring-rose-200"],
  ["Furnitur", "bg-sky-50 text-sky-700 ring-sky-200"],
  ["Jasa", "bg-violet-50 text-violet-700 ring-violet-200"],
  ["Pertanian", "bg-lime-50 text-lime-700 ring-lime-200"],
]);

export const suggestedCategories = [...categoryStyles.keys()];

export function categoryStyle(kategori: string) {
  return categoryStyles.get(kategori) ?? "bg-slate-50 text-slate-700 ring-slate-200";
}
