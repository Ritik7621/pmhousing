"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Search, ChevronRight, ChevronDown, Home, Landmark, Building2, Banknote, ClipboardCheck, FileText, BookOpen, Bell, Info, Mail, LogIn, LogOut, User, ShieldCheck, type LucideIcon } from "lucide-react";

type Item = { href: string; label: string; Icon: LucideIcon };
const main: Item[] = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/schemes", label: "Schemes", Icon: Landmark },
  { href: "/property", label: "Property", Icon: Building2 },
  { href: "/loans", label: "Loans", Icon: Banknote },
  { href: "/eligibility", label: "Eligibility", Icon: ClipboardCheck },
  { href: "/services", label: "Services", Icon: FileText },
];
const more: Item[] = [
  { href: "/guides", label: "Guides & Articles", Icon: BookOpen },
  { href: "/updates", label: "Latest Updates", Icon: Bell },
  { href: "/about", label: "About Us", Icon: Info },
  { href: "/contact", label: "Contact Us", Icon: Mail },
];

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-2.5" aria-label="PMHousing.com home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-navy-900 shadow-sm sm:h-10 sm:w-10">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 11.5 12 4l9 7.5" stroke="#fff" /><path d="M5.5 10v9.5h13V10" stroke="#fff" /><path d="M10 19.5V14h4v5.5" stroke="#34d399" />
        </svg>
      </span>
      <span className="text-[17px] font-extrabold tracking-tight text-navy-900 sm:text-xl">PMHousing<span className="font-semibold text-emerald-600">.com</span></span>
    </Link>
  );
}

type Me = { name?: string; email: string; role: string; isAdmin?: boolean } | null;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [me, setMe] = useState<Me>(null);
  const path = usePathname();
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); setMoreOpen(false); setUserOpen(false); }, [path]);
  useEffect(() => {
    const load = () => fetch("/api/auth/me", { cache: "no-store" }).then((r) => r.json()).then((j) => setMe(j.user)).catch(() => setMe(null));
    load();
    window.addEventListener("pm-auth", load);
    return () => window.removeEventListener("pm-auth", load);
  }, []);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) { setMoreOpen(false); setUserOpen(false); } };
    document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h);
  }, []);

  const active = (h: string) => (h === "/" ? path === "/" : path === h || path.startsWith(h + "/"));
  const moreActive = more.some((m) => active(m.href)) || (!!me?.isAdmin && path.startsWith("/admin"));
  async function logout() { await fetch("/api/auth/logout", { method: "POST" }); setMe(null); setUserOpen(false); router.push("/"); router.refresh(); }
  const cls = (on: boolean) => `flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-semibold transition-colors ${on ? "bg-blue-50 text-blue-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`;
  const first = me?.name?.split(" ")[0] ?? me?.email.split("@")[0];

  return (
    <>
      <div className="bg-navy-900 px-4 py-1.5 text-center text-xs text-blue-100">Independent information portal. Not affiliated with the Government of India.</div>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-3 px-4" ref={box}>
          <Logo />
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {main.map(({ href, label, Icon }) => (
              <Link key={href} href={href} aria-current={active(href) ? "page" : undefined} className={cls(active(href))}><Icon size={16} className={active(href) ? "text-blue-700" : "text-blue-600"} />{label}</Link>
            ))}
            <div className="relative">
              <button onClick={() => { setMoreOpen(!moreOpen); setUserOpen(false); }} aria-expanded={moreOpen} className={cls(moreActive || moreOpen)}>More <ChevronDown size={15} className={`transition ${moreOpen ? "rotate-180" : ""}`} /></button>
              {moreOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
                  {more.map(({ href, label, Icon }) => <Link key={href} href={href} className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold ${active(href) ? "bg-blue-50 text-blue-800" : "text-slate-700 hover:bg-slate-50"}`}><Icon size={16} className="text-blue-600" />{label}</Link>)}
                  {me?.isAdmin && (
                    <div className="mt-1 border-t border-slate-100 pt-1">
                      <Link href="/admin" className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold ${path.startsWith("/admin") ? "bg-blue-50 text-blue-800" : "text-slate-700 hover:bg-slate-50"}`}><ShieldCheck size={16} className="text-emerald-600" />Admin Panel</Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/search" aria-label="Search" className="rounded-xl p-2.5 text-slate-600 hover:bg-slate-100 xl:hidden"><Search size={20} /></Link>
            <div className="relative hidden xl:block">
              {me ? (
                <>
                  <button onClick={() => { setUserOpen(!userOpen); setMoreOpen(false); }} aria-expanded={userOpen} className="flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"><User size={16} className="text-blue-600" />{first}<ChevronDown size={14} /></button>
                  {userOpen && (
                    <div className="absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
                      <Link href="/property/post" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"><Building2 size={16} className="text-blue-600" />Post a property</Link>
                      <button onClick={logout} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50"><LogOut size={16} />Log out</button>
                    </div>
                  )}
                </>
              ) : (
                <Link href="/login" className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-600 hover:text-blue-700"><LogIn size={16} />Login</Link>
              )}
            </div>
            <Link href="/eligibility" className="hidden whitespace-nowrap rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 sm:inline-flex">Find My Schemes</Link>
            <button className="rounded-xl p-2.5 text-slate-700 hover:bg-slate-100 xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {open && (
          <nav className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-100 bg-white px-4 py-3 shadow-lg xl:hidden" aria-label="Mobile">
            {[...main, ...more].map(({ href, label, Icon }) => (
              <Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-3.5 text-[15px] font-semibold ${active(href) ? "bg-blue-50 text-blue-800" : "text-slate-800"}`}>
                <Icon size={18} className="text-blue-600" /><span className="flex-1">{label}</span><ChevronRight size={18} className="text-slate-400" />
              </Link>
            ))}
            {me?.isAdmin && <Link href="/admin" className="flex items-center gap-3 rounded-xl px-3 py-3.5 text-[15px] font-semibold text-slate-800"><ShieldCheck size={18} className="text-emerald-600" /><span className="flex-1">Admin Panel</span><ChevronRight size={18} className="text-slate-400" /></Link>}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
              {me ? (<>
                <Link href="/property/post" className="rounded-xl bg-slate-50 px-3 py-3 text-center text-sm font-semibold text-slate-700">Post property</Link>
                <button onClick={logout} className="rounded-xl bg-red-50 px-3 py-3 text-sm font-semibold text-red-700">Log out ({first})</button>
              </>) : (<>
                <Link href="/login" className="rounded-xl border border-slate-300 px-3 py-3 text-center text-sm font-semibold text-slate-800">Login</Link>
                <Link href="/register" className="rounded-xl bg-slate-50 px-3 py-3 text-center text-sm font-semibold text-slate-700">Register</Link>
              </>)}
            </div>
            <Link href="/eligibility" className="mt-3 flex w-full items-center justify-center rounded-xl bg-blue-700 py-3.5 text-sm font-semibold text-white">Find My Schemes</Link>
          </nav>
        )}
      </header>
    </>
  );
}
