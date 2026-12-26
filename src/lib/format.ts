export const SITE_URL =
  process.env.SITE_URL?.replace(/\/$/, "") || "YOUR_SITE_URL_HERE";

export function buildPhoneHref(phone: string): string {
  return `tel:${phone}`;
}

export function buildWhatsAppHref(
  whatsappNumber: string,
  message: string,
): string {
  const digits = whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Replaces default "PG Hub" brand mentions dynamically when owner renames the PG */
export function applyBrandName(text: string, brandName: string): string {
  if (!brandName || brandName === "PG Hub") return text;
  return text.replaceAll("PG Hub", brandName);
}

export function formatInr(amount: number): string {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export function splitBrandName(brandName: string): {
  first: string;
  rest: string;
} {
  const parts = brandName.trim().split(/\s+/);
  return {
    first: parts[0] || "PG",
    rest: parts.slice(1).join(" "),
  };
}
