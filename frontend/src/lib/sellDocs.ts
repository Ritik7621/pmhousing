// Papers a seller can say they have. Keys are stored in the database (Property.documents).
export const SELL_DOCS: { key: string; label: string }[] = [
  { key: "sale-deed", label: "Sale deed / title deed" },
  { key: "encumbrance-certificate", label: "Encumbrance certificate" },
  { key: "property-tax-receipt", label: "Property tax receipts" },
  { key: "utility-bills", label: "Electricity / water bills (no dues)" },
  { key: "society-noc", label: "Society or builder NOC" },
  { key: "occupancy-certificate", label: "Occupancy / completion certificate" },
  { key: "building-plan", label: "Approved building plan" },
  { key: "mutation-records", label: "Mutation / khata / khatauni records" },
  { key: "loan-noc", label: "Loan closure letter / bank NOC" },
  { key: "owner-id", label: "Owner ID and PAN" },
];
export const sellDocLabel = (key: string) => SELL_DOCS.find((d) => d.key === key)?.label ?? key;
