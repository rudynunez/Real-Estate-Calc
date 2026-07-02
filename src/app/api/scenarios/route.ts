import { NextResponse } from "next/server";
import type { WithId, Document } from "mongodb";
import { getDb } from "@/lib/db/mongodb";
import { computeScenario } from "@/lib/calc/engine";
import { ScenarioInputSchema } from "@/lib/schemas/scenario";
import { z } from "zod";

// Always run at request time.
export const dynamic = "force-dynamic";

const COLLECTION = "scenarios";

/** Body accepted when creating a scenario. */
const CreateScenarioBody = z.object({
  name: z.string().trim().min(1).max(160).default("Untitled analysis"),
  input: ScenarioInputSchema,
});

/** Shape a Mongo document into the API's `{ id, ... }` form. */
function serialize(doc: WithId<Document>) {
  const { _id, ...rest } = doc;
  return { id: _id.toString(), ...rest };
}

/** GET /api/scenarios — list saved scenarios (newest first). */
export async function GET() {
  try {
    const db = await getDb();
    const docs = await db
      .collection(COLLECTION)
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    return NextResponse.json({ scenarios: docs.map(serialize) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}

/** POST /api/scenarios — create a scenario (runs the stubbed engine). */
export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = CreateScenarioBody.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.issues },
      { status: 422 },
    );
  }

  try {
    const now = new Date().toISOString();
    const result = computeScenario(parsed.data.input);
    const doc = {
      name: parsed.data.name,
      input: parsed.data.input,
      result,
      createdAt: now,
      updatedAt: now,
    };

    const db = await getDb();
    // insertOne mutates `doc` by adding `_id`; build the response explicitly so
    // we return a clean `id` field rather than leaking the raw ObjectId.
    const { insertedId } = await db.collection(COLLECTION).insertOne(doc);
    const { _id, ...rest } = doc as typeof doc & { _id?: unknown };
    void _id;
    return NextResponse.json(
      { scenario: { id: insertedId.toString(), ...rest } },
      { status: 201 },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
