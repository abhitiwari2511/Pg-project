import type { Metadata } from "next";
import { PropertyDetailView } from "@/components/property/property-detail-view";

export const metadata: Metadata = {
  title: "Girls PG in Rohini, Delhi",
  description:
    "Safe, sunlit Girls PG accommodation in Rohini with ghar jaisa khana, high-speed Wi-Fi, daily maid service, CCTV security and 24/7 availability.",
};

export default function GirlsPgPage() {
  return <PropertyDetailView propertyId="girls-rohini" />;
}
