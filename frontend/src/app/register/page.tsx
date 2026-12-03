import type { Metadata } from "next";
import AuthForm from "@/components/forms/AuthForm";
export const metadata: Metadata = { title: "Create account", robots: { index: false } };
export default function RegisterPage() { return <AuthForm mode="register" />; }
