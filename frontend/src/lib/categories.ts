import { Home, Landmark, BookOpen, type LucideIcon } from "lucide-react";

export type CatStyle = { Icon: LucideIcon; bg: string; fg: string };
const blue = { bg: "bg-blue-50", fg: "text-blue-700" };
const green = { bg: "bg-emerald-50", fg: "text-emerald-700" };
const slate = { bg: "bg-slate-100", fg: "text-slate-700" };

const CAT: Record<string, CatStyle> = {
  housing: { Icon: Home, ...blue },
  "home-loans": { Icon: Landmark, ...green },
  "financial-guides": { Icon: Landmark, ...green },
};
export const catStyle = (slug?: string): CatStyle => CAT[slug ?? ""] ?? { Icon: BookOpen, ...slate };
