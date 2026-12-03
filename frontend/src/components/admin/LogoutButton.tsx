"use client";
import { useRouter } from "next/navigation";
export default function LogoutButton() {
  const router = useRouter();
  return <button onClick={async () => { await fetch("/api/auth/logout", { method: "POST" }); router.push("/"); router.refresh(); }} className="rounded-lg px-3 py-2 text-left text-sm font-medium text-red-700 hover:bg-red-50">Log out</button>;
}
