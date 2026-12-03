import { apiGet, apiGetOrNull } from "@/lib/api";

export type PropertyQuery = { q?: string; purpose?: string; type?: string; bhk?: string; min?: string; max?: string; page?: number; perPage?: number };

export const listProperties = (p: PropertyQuery) =>
  apiGet<{ items: any[]; total: number; page: number; pages: number }>("/api/properties", p);
export const getProperty = (slug: string) => apiGetOrNull<any>(`/api/properties/${encodeURIComponent(slug)}`);
export const featuredProperties = (n = 3) => apiGet<any[]>("/api/properties/featured", { n });
