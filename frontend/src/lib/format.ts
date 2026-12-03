export function fmtDate(d?: string | Date | null) {
  if (!d) return "Not yet verified";
  return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
export const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
export const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export const plain = <T = any>(x: unknown): T => JSON.parse(JSON.stringify(x));

export function priceLabel(price: number, purpose: string) {
  if (purpose === "rent") return `${inr(price)} / month`;
  if (price >= 1e7) return `Rs ${(price / 1e7).toFixed(2).replace(/\.?0+$/, "")} Cr`;
  if (price >= 1e5) return `Rs ${(price / 1e5).toFixed(2).replace(/\.?0+$/, "")} Lakh`;
  return inr(price);
}
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
