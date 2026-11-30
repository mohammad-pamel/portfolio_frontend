import type { Metadata } from "next";
import EmailCenter from "@/components/admin/email-center";

export const metadata: Metadata = { title: "Emails" };

export default function Page() {
  return <EmailCenter />;
}
