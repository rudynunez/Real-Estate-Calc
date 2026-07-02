import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getDb } from "@/lib/db/mongodb";
import { formatCurrency } from "@/lib/format";

export const dynamic = "force-dynamic";

interface SavedScenario {
  id: string;
  name: string;
  createdAt?: string;
  result?: { monthlyCashFlow?: number };
}

/** Load saved scenarios; return an empty list (never throw) if DB is down. */
async function loadScenarios(): Promise<{
  scenarios: SavedScenario[];
  error: string | null;
}> {
  try {
    const db = await getDb();
    const docs = await db
      .collection("scenarios")
      .find({})
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();
    const scenarios = docs.map((d) => ({
      id: d._id.toString(),
      name: (d.name as string) ?? "Untitled analysis",
      createdAt: d.createdAt as string | undefined,
      result: d.result as SavedScenario["result"],
    }));
    return { scenarios, error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return { scenarios: [], error: message };
  }
}

export default async function DashboardPage() {
  const { scenarios, error } = await loadScenarios();

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Analyze a target property across occupancy strategies and financing
            products.
          </p>
        </div>
        <Link href="/property" className={buttonVariants()}>
          New analysis
        </Link>
      </div>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          Saved scenarios
        </h2>

        {error && (
          <p className="text-sm text-destructive">
            Could not reach MongoDB: {error}
          </p>
        )}

        {!error && scenarios.length === 0 && (
          <Card>
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              No saved scenarios yet. Start a{" "}
              <Link href="/property" className="underline">
                new analysis
              </Link>
              .
            </CardContent>
          </Card>
        )}

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((s) => (
            <Card key={s.id}>
              <CardHeader>
                <CardTitle className="text-base">{s.name}</CardTitle>
                {s.createdAt && (
                  <CardDescription>
                    {new Date(s.createdAt).toLocaleDateString()}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Monthly cash flow:{" "}
                <span className="tabular-nums">
                  {formatCurrency(s.result?.monthlyCashFlow ?? 0)}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
