import { apiGet, apiGetOrNull } from "@/lib/api";

export type SchemeQuery = { q?: string; category?: string; level?: string; state?: string; page?: number; perPage?: number };
export type SearchHit = { type: "scheme" | "guide" | "update"; title: string; summary: string; href: string; category?: string };
type Paged = { items: any[]; total: number; page: number; pages: number };

export const getCategories = () => apiGet<any[]>("/api/categories");
export const getStates = () => apiGet<any[]>("/api/states");
export const listSchemes = (p: SchemeQuery) => apiGet<Paged>("/api/schemes", p);
export const getScheme = (slug: string) => apiGetOrNull<any>(`/api/schemes/${encodeURIComponent(slug)}`);
export const listArticles = (opts: { category?: string; kind?: string; limit?: number; q?: string } = {}) => apiGet<any[]>("/api/articles", opts);
export const getArticle = (slug: string) => apiGetOrNull<any>(`/api/articles/${encodeURIComponent(slug)}`);
export const listUpdates = (limit = 20) => apiGet<any[]>("/api/updates", { limit });
export const searchAll = async (q: string, type?: string, limit = 30) =>
  (await apiGet<{ results: SearchHit[] }>("/api/search", { q, type, limit })).results;
