import Link from "next/link";
import { notFound } from "next/navigation";
import UserActions from "@/components/admin/UserActions";
import { fmtDateSafe } from "@/lib/adminFmt";
import { adminUsers } from "@/services/admin";

export const dynamic = "force-dynamic";

type SP = { q?: string; role?: string; page?: string };

export default async function AdminUsers({ searchParams }: { searchParams: SP }) {
  const data = await adminUsers({ q: searchParams.q, role: searchParams.role, page: Number(searchParams.page) || 1 });
  if (!data) notFound();
  const { rows, total, page, pages } = data;
  const link = (p: number) => `/admin/users?${new URLSearchParams({ ...(searchParams.q ? { q: searchParams.q } : {}), ...(searchParams.role ? { role: searchParams.role } : {}), page: String(p) })}`;
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy-900">Users</h1>
      <p className="mt-1 text-sm text-slate-500">{total} {total === 1 ? "account" : "accounts"}. A disabled user cannot log in or post a property.</p>
      <form className="mt-4 grid gap-2 sm:grid-cols-[1fr_10rem_auto]">
        <input name="q" defaultValue={searchParams.q ?? ""} placeholder="Search by name or email" aria-label="Search users" className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm" />
        <select name="role" defaultValue={searchParams.role ?? ""} aria-label="Role" className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm capitalize"><option value="">All roles</option>{["user", "buyer", "owner", "agent", "admin"].map((r) => <option key={r}>{r}</option>)}</select>
        <button className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800">Filter</button>
      </form>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full text-left text-sm"><thead className="bg-slate-50 text-slate-600"><tr><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Status</th><th className="p-3">Joined</th><th className="p-3">Last login</th><th className="p-3">Manage</th></tr></thead>
          <tbody>{rows.map((u) => (
            <tr key={u._id} className="border-t border-slate-100">
              <td className="p-3 font-medium">{u.name}</td>
              <td className="p-3 break-all">{u.email}</td>
              <td className="p-3"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${u.disabled ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"}`}>{u.disabled ? "disabled" : "active"}</span></td>
              <td className="p-3 whitespace-nowrap text-xs">{fmtDateSafe(u.createdAt)}</td>
              <td className="p-3 whitespace-nowrap text-xs">{u.lastLoginAt ? fmtDateSafe(u.lastLoginAt) : "Never"}</td>
              <td className="p-3"><UserActions id={u._id} email={u.email} role={u.role} disabled={!!u.disabled} /></td>
            </tr>))}
            {rows.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-slate-500">No users found.</td></tr>}</tbody></table>
      </div>
      {pages > 1 && <div className="mt-4 flex items-center gap-3 text-sm">{page > 1 && <Link href={link(page - 1)} className="rounded-lg border px-3 py-1.5">Previous</Link>}<span>Page {page} of {pages}</span>{page < pages && <Link href={link(page + 1)} className="rounded-lg border px-3 py-1.5">Next</Link>}</div>}
    </div>
  );
}
