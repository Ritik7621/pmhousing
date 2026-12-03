import { Home, Wheat, Users, GraduationCap, HeartPulse, Briefcase, FileText, Landmark, HandCoins, Shield, BookOpen, type LucideIcon } from "lucide-react";

export type CatStyle = { Icon: LucideIcon; bg: string; fg: string };
const blue = { bg: "bg-blue-50", fg: "text-blue-700" };
const green = { bg: "bg-emerald-50", fg: "text-emerald-700" };
const sky = { bg: "bg-sky-50", fg: "text-sky-700" };
const indigo = { bg: "bg-indigo-50", fg: "text-indigo-700" };
const teal = { bg: "bg-teal-50", fg: "text-teal-700" };
const slate = { bg: "bg-slate-100", fg: "text-slate-700" };

const CAT: Record<string, CatStyle> = {
  housing: { Icon: Home, ...blue },
  farmers: { Icon: Wheat, ...green },
  "women-family": { Icon: Users, ...sky },
  education: { Icon: GraduationCap, ...indigo },
  students: { Icon: GraduationCap, ...indigo },
  healthcare: { Icon: HeartPulse, ...teal },
  employment: { Icon: Briefcase, ...sky },
  "jobs-skills": { Icon: Briefcase, ...sky },
  "financial-assistance": { Icon: HandCoins, ...green },
  "social-welfare": { Icon: Shield, ...slate },
  "government-schemes": { Icon: Shield, ...blue },
  "citizen-services": { Icon: FileText, ...indigo },
  "financial-guides": { Icon: Landmark, ...green },
  "latest-updates": { Icon: BookOpen, ...slate },
};
export const catStyle = (slug?: string): CatStyle => CAT[slug ?? ""] ?? { Icon: BookOpen, ...slate };
