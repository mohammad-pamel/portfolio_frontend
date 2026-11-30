import type { Metadata } from "next";
import PasswordForm from "@/components/admin/password-form";

export const metadata: Metadata = { title: "Password" };

export default function Page() {
  return <PasswordForm />;
}
