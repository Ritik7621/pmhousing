import { adminGet } from "@/lib/api";

// Admin panel data. Every call needs the admin login cookie; the backend answers 404 to anybody else.
export type DashboardCounts = {
  schemes: number; published: number; demo: number; stale: number; rules: number; articles: number;
  updates: number; subs: number; newMsgs: number; pendingProps: number; oldSample: number;
};

export const adminDashboard = () => adminGet<DashboardCounts>("/api/admin/dashboard");
export const adminSchemes = (p: { q?: string; status?: string; page?: number }) =>
  adminGet<{ rows: any[]; total: number; page: number; pages: number }>("/api/admin/schemes", p);
export const adminScheme = (id: string) => adminGet<{ scheme: any; rules: any[] }>(`/api/admin/schemes/${encodeURIComponent(id)}`);
export const adminProperties = (status?: string) => adminGet<any[]>("/api/admin/properties", { status });
export const adminMessages = () => adminGet<any[]>("/api/admin/messages");
export const adminEnquiries = () => adminGet<any[]>("/api/admin/enquiries");
