import { ComparisonColumn } from "@/components/compare/comparison-column";
import { getDefaultCosts } from "@/lib/calc/costs";
import type { LoanProductType, OccupancyStrategy } from "@/types";

/**
 * COMPARISON PLACEHOLDER.
 *
 * Renders several (occupancy strategy × loan product) combinations side by
 * side, each seeded with the default classified cost catalog. This proves the
 * core UX primitive early: every column visibly distinguishes unavoidable vs
 * discretionary cost rows. Amounts are 0 until the engine is implemented.
 */
const COMBOS: Array<{
  strategy: OccupancyStrategy;
  loanProduct: LoanProductType;
}> = [
  { strategy: "owner_occupied", loanProduct: "conventional" },
  { strategy: "buy_and_hold", loanProduct: "conventional" },
  { strategy: "house_hack", loanProduct: "heloc" },
];

export default function ComparePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Compare</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Side-by-side strategy and financing combinations. Green rows are
          unavoidable costs; amber rows are discretionary.
        </p>
      </div>

      <div className="flex flex-wrap gap-4">
        {COMBOS.map((combo) => (
          <ComparisonColumn
            key={`${combo.strategy}-${combo.loanProduct}`}
            strategy={combo.strategy}
            loanProduct={combo.loanProduct}
            costs={getDefaultCosts()}
          />
        ))}
      </div>
    </div>
  );
}
