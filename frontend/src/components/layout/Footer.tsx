import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "./Navbar";
import { DISCLAIMER_TEXT, SUPPORT_EMAIL, SUPPORT_PHONE, SUPPORT_PHONE_HREF } from "@/lib/constants";

const cols: { title: string; items: [string, string][] }[] = [
  { title: "Explore", items: [["Housing & Loan Schemes", "/schemes"], ["Eligibility Checker", "/eligibility"], ["Guides & Articles", "/guides"], ["Maharashtra Property Rules", "/maharashtra"]] },
  { title: "Tools & Services", items: [["EMI Calculator", "/housing/home-loan-emi-calculator"], ["Property", "/property"], ["Sell Your Property", "/property/sell"], ["Post a Property", "/property/post"], ["Loans", "/loans"], ["Buy / Sell / Rent Documents", "/housing/documents"]] },
  { title: "About", items: [["About Us", "/about"], ["Contact", "/contact"], ["Correction Policy", "/correction-policy"]] },
  { title: "Legal", items: [["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms"], ["Disclaimer", "/disclaimer"]] },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-navy-900 text-blue-100">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <div className="[&_span]:!text-white [&_span>span]:!text-emerald-400 [&_a>span:first-child]:!bg-white/10"><Logo /></div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-blue-200">Find Maharashtra housing and home loan schemes, check eligibility, and understand how to buy, sell or rent a home, in plain language.</p>
            <div className="mt-6">
              <h3 className="text-sm font-bold text-white">Contact Us</h3>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li><a href={SUPPORT_PHONE_HREF} className="inline-flex items-center gap-2.5 text-blue-200 transition-colors hover:text-white"><Phone size={16} aria-hidden="true" className="shrink-0" />{SUPPORT_PHONE}</a></li>
                <li><a href={`mailto:${SUPPORT_EMAIL}`} className="inline-flex items-center gap-2.5 break-all text-blue-200 transition-colors hover:text-white"><Mail size={16} aria-hidden="true" className="shrink-0" />{SUPPORT_EMAIL}</a></li>
              </ul>
            </div>
            <p className="mt-6 max-w-sm rounded-xl border border-amber-300/30 bg-amber-300/10 p-4 text-xs leading-relaxed text-amber-100">{DISCLAIMER_TEXT}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {cols.map((c) => (
              <div key={c.title}>
                <h3 className="text-sm font-bold text-white">{c.title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {c.items.map(([l, h]) => (<li key={h}><Link href={h} className="text-blue-200 transition-colors hover:text-white">{l}</Link></li>))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        {/* Social links: add your real account URLs here once the accounts exist. */}
        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-blue-300 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} PMHousing.com. All rights reserved.</p>
          <p>Official source links and last-verified dates are shown on every scheme page.</p>
        </div>
      </div>
    </footer>
  );
}
