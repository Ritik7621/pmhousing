import type { Metadata } from "next";
import AdminLoginForm from "@/components/admin/AdminLoginForm";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default function AdminLoginPage() {
  return (
    <div className="bg-gradient-to-br from-yellow-100 via-yellow-50 to-white px-4 py-16">
      <AdminLoginForm />
    </div>
  );
}
