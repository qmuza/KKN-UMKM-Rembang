import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-emerald-700 text-white hover:bg-emerald-800",
  outline: "border border-slate-200 text-slate-600 hover:bg-slate-50",
};

const sizes = {
  sm: "h-9 rounded-lg px-3 text-xs",
  md: "h-10 rounded-xl px-4 text-sm",
  lg: "h-11 rounded-xl px-5 text-sm",
};

export function buttonClass(variant: keyof typeof variants, size: keyof typeof sizes) {
  return cn(
    "inline-flex items-center justify-center font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
  );
}
