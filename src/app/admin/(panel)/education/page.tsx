import type { Metadata } from "next";
import { EducationAdmin } from "@/components/admin/resources";

export const metadata: Metadata = { title: "Education" };

export default function Page() {
  return <EducationAdmin />;
}
