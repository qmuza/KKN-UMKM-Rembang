import { BrandMark } from "@/components/brand-mark";

export function Brand({ name }: { name: string }) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <BrandMark className="w-7" />
      <span className="truncate font-heading text-lg font-semibold tracking-tight">{name}</span>
    </span>
  );
}
