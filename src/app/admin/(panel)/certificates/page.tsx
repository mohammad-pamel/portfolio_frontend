import type { Metadata } from "next";
import { CertificationsAdmin } from "@/components/admin/resources";

export const metadata: Metadata = { title: "Certificates" };

export default function Page() {
  return <CertificationsAdmin />;
}
