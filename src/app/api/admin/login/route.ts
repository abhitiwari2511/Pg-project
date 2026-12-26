import { NextResponse } from "next/server";
import { setAdminSessionCookie, verifyPin } from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { pin?: string };
    const pin = typeof body?.pin === "string" ? body.pin : "";
    if (!pin || !verifyPin(pin)) {
      return NextResponse.json(
        { error: "Incorrect owner PIN. Check CUSTOMIZE.md or ADMIN_PIN env." },
        { status: 401 },
      );
    }
    await setAdminSessionCookie();
    return NextResponse.json({ authenticated: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
