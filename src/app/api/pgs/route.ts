import { NextResponse } from "next/server";
import { readPgStore } from "@/lib/pg-store";

export async function GET(request: Request) {
  const store = readPgStore();
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  if (type) {
    const match = store.properties.find(
      (p) => p.id === type || p.slug === type,
    );
    if (!match) {
      return NextResponse.json(
        { error: "Property not found. Use 'girls-rohini' or 'boys-ranibagh'." },
        { status: 404 },
      );
    }
    return NextResponse.json(
      {
        brand: store.siteConfig.brandName,
        contact: {
          phone: store.siteConfig.phoneDisplay,
          whatsapp: store.siteConfig.whatsappDisplay,
          availability: store.siteConfig.availability,
        },
        property: match,
        amenities: store.amenities,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  return NextResponse.json(
    {
      brand: store.siteConfig.brandName,
      siteConfig: store.siteConfig,
      contact: {
        phone: store.siteConfig.phoneDisplay,
        whatsapp: store.siteConfig.whatsappDisplay,
        availability: store.siteConfig.availability,
      },
      properties: store.properties,
      amenities: store.amenities,
      mealHighlights: store.mealHighlights,
      weeklyMenu: store.weeklyMenu,
      faqs: store.faqs,
      updatedAt: store.updatedAt,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
