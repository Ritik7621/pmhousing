import { apiGet } from "@/lib/api";

// Published loan information (managed in the admin panel under Loan information)
export const getLoans = () => apiGet<any[]>("/api/loans");
