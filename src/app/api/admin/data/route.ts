import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  readPgStore,
  resetPgStore,
  sanitizeStoreInput,
  writePgStore,
} from "@/lib/pg-store";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(readPgStore(), {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PUT(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const cleaned = sanitizeStoreInput(body);
    if (!cleaned) {
      return NextResponse.json(
        { error: "Invalid PG store payload." },
        { status: 400 },
      );
    }

    const saved = writePgStore(cleaned);
    revalidatePath("/");
    revalidatePath("/girls-pg");
    revalidatePath("/boys-pg");
    revalidatePath("/contact");

    return NextResponse.json(saved);
  } catch {
    return NextResponse.json(
      { error: "Failed to save changes." },
      { status: 500 },
    );
  }
}

export async function DELETE() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const reset = resetPgStore();
  revalidatePath("/");
  revalidatePath("/girls-pg");
  revalidatePath("/boys-pg");
  revalidatePath("/contact");
  return NextResponse.json(reset);
}
