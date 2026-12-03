import { EmptyState } from "@/components/ui/States";
export default function NotFound() {
  return <div className="mx-auto max-w-2xl px-4 py-24"><EmptyState title="Page not found" text="The page you are looking for does not exist or is not published yet." href="/" cta="Go to home" /></div>;
}
