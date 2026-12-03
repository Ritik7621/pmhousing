import { notFound } from "next/navigation";

// The admin logs in on the normal /login page. This address is intentionally hidden.
export default function Hidden() { notFound(); }
