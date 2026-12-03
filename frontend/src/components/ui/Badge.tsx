import clsx from "clsx";
import { fmtDate } from "@/lib/format";

export function DataBadge({ status, verifiedAt }: { status?: string; verifiedAt?: string }) {
  if (status === "editorial") return <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">Explainer guide</span>;
  const verified = status === "verified";
  return (
    <span className={clsx("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
      verified ? "bg-emerald-50 text-emerald-800" : "bg-amber-100 text-amber-900")}>
      {verified ? `Verified ${fmtDate(verifiedAt)}` : "Demo data - not verified"}
    </span>
  );
}
export function Pill({ children, tone = "blue" }: { children: React.ReactNode; tone?: "blue" | "green" | "slate" }) {
  const t = { blue: "bg-blue-50 text-blue-800", green: "bg-emerald-50 text-emerald-800", slate: "bg-slate-100 text-slate-700" }[tone];
  return <span className={clsx("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", t)}>{children}</span>;
}
