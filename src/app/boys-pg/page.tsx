import type { Metadata } from "next";
import { PropertyDetailView } from "@/components/property/property-detail-view";

export const metadata: Metadata = {
  title: "Boys PG in Rani Bagh, Delhi",
  description:
    "Modern, comfortable Boys PG accommodation in Rani Bagh with ghar jaisa khana, high-speed Wi-Fi, daily maid service, CCTV security and 24/7 availability.",
};

export default function BoysPgPage() {
  return <PropertyDetailView propertyId="boys-ranibagh" />;
}
