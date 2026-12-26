import { notFound } from "next/navigation";
import LoanForm from "@/components/admin/LoanForm";
import { adminLoan } from "@/services/admin";

export const dynamic = "force-dynamic";

export default async function EditLoan({ params }: { params: { id: string } }) {
  const l = await adminLoan(params.id);
  if (!l) notFound();
  return (<div><h1 className="mb-6 text-2xl font-extrabold text-navy-900">Edit loan information</h1><LoanForm id={params.id} initial={l} /></div>);
}
