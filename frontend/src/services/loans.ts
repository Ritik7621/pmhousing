import { apiGet } from "@/lib/api";

// Published loan information (managed in the admin panel under Loan information).
// If the backend cannot be reached (for example while it is being updated), show an empty list instead of an error page.
export const getLoans = async (): Promise<any[]> => {
  try { return await apiGet<any[]>("/api/loans"); } catch { return []; }
};
