"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import PasswordInput from "@/components/ui/PasswordInput";

const field = "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

export default function AdminLoginForm() {
  const [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const router = useRouter();
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const r = await fetch("/api/auth/admin-login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { router.push("/admin"); router.refresh(); return; }
      setErr(j.error ?? "Could not sign in.");
    } catch { setErr("Network error. Please try again."); }
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-md space-y-4 rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-yellow-900/5">
      <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-900 text-white"><Lock size={20} /></span><div><h1 className="text-xl font-extrabold text-navy-900">Admin sign in</h1><p className="text-xs text-slate-500">Authorised staff only</p></div></div>
      <div><label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-800">Email</label><input id="email" name="email" type="email" required autoComplete="username" className={field} /></div>
      <div><label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-slate-800">Password</label><PasswordInput id="password" name="password" required autoComplete="current-password" className={field} /></div>
      {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{err}</p>}
      <button disabled={busy} className="w-full rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">{busy ? "Signing in..." : "Sign in"}</button>
      <p className="text-center text-xs text-slate-500">After 5 wrong attempts you must wait a few minutes. The session ends automatically after 8 hours.</p>
    </form>
  );
}
