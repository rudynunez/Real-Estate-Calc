import { NextResponse } from "next/server";
import { getDb } from "@/lib/db/mongodb";

// Always run on the server at request time (never statically cached).
export const dynamic = "force-dynamic";

/** GET /api/health — pings MongoDB and reports connectivity. */
export async function GET() {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return NextResponse.json({ ok: true, db: db.databaseName });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 503 });
  }
}
