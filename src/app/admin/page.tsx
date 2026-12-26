import type { Metadata } from "next";
import { AdminPanel } from "@/components/admin/admin-panel";

export const metadata: Metadata = {
  title: "Owner Admin Panel",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPanel />;
}
