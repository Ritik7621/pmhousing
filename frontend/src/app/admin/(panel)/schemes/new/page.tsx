import SchemeForm, { emptyScheme } from "@/components/admin/SchemeForm";
import { getCategories, getStates } from "@/services/data";

export default async function NewScheme() {
  const [categories, states] = await Promise.all([getCategories(), getStates()]);
  return (<div><h1 className="mb-6 text-2xl font-extrabold text-navy-900">Add scheme</h1><SchemeForm initial={emptyScheme} categories={categories} states={states} /></div>);
}
