import type { Metadata } from "next";
import { TestimonialsAdmin } from "@/components/admin/resources";

export const metadata: Metadata = { title: "Testimonials" };

export default function Page() {
  return <TestimonialsAdmin />;
}
