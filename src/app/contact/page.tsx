import type { Metadata } from "next";
import { ContactPageView } from "@/components/contact/contact-page-view";

export const metadata: Metadata = {
  title: "Contact Us · 24/7 Enquiries & Visits",
  description:
    "Call or WhatsApp PG Hub 24/7 for Girls PG in Rohini and Boys PG in Rani Bagh. Clickable Google Maps addresses and instant visit scheduler.",
};

export default function ContactPage() {
  return <ContactPageView />;
}
