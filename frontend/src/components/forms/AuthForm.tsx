"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PasswordInput from "@/components/ui/PasswordInput";

const f = "h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100";
export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const router = useRouter();
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const r = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setErr(j.error ?? "Something went wrong."); setBusy(false); return; }
      const next = new URLSearchParams(window.location.search).get("next");
      const safe = next && next.startsWith("/") && !next.startsWith("//") ? next : j.isAdmin ? "/admin" : "/";
      window.dispatchEvent(new Event("pm-auth"));
      router.push(safe); router.refresh();
    } catch { setErr("Network error. Please try again."); setBusy(false); }
  }
  const reg = mode === "register";
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="text-3xl font-extrabold tracking-tight text-navy-900">{reg ? "Create your account" : "Welcome back"}</h1>
      <p className="mt-2 text-slate-600">{reg ? "Save time when you post a property or send enquiries." : "Log in to post properties and manage your listings."}</p>
      <form onSubmit={submit} className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
        {reg && <div><label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Full name</label><input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" className={f} /></div>}
        <div><label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email</label><input id="email" name="email" type="email" required autoComplete="email" className={f} /></div>
        <div><label htmlFor="password" className="mb-1.5 block text-sm font-semibold">Password{reg && <span className="font-normal text-slate-500"> (at least 8 characters)</span>}</label><PasswordInput id="password" name="password" required minLength={reg ? 8 : 1} autoComplete={reg ? "new-password" : "current-password"} className={f} /></div>
        {reg && <div><label htmlFor="role" className="mb-1.5 block text-sm font-semibold">I am a</label><select id="role" name="role" className={f}><option value="user">Visitor</option><option value="buyer">Buyer / tenant</option><option value="owner">Property owner</option><option value="agent">Agent</option></select></div>}
        {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{err}</p>}
        <button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy ? "Please wait..." : reg ? "Create account" : "Log in"}</button>
        {reg && <p className="text-xs text-slate-500">By creating an account you agree to our <Link href="/terms" className="font-semibold text-blue-700">Terms</Link> and <Link href="/privacy-policy" className="font-semibold text-blue-700">Privacy Policy</Link>.</p>}
      </form>
      <p className="mt-5 text-center text-sm text-slate-600">{reg ? "Already have an account?" : "New here?"} <Link href={reg ? "/login" : "/register"} className="font-semibold text-blue-700 hover:underline">{reg ? "Log in" : "Create an account"}</Link></p>
    </div>
  );
}
