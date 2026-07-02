import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CostRow } from "@/components/compare/cost-row";
import { formatCurrency } from "@/lib/format";
import type {
  CostLineItem,
  LoanProductType,
  OccupancyStrategy,
  ScenarioResult,
} from "@/types";
import { OCCUPANCY_STRATEGY_LABELS, LOAN_PRODUCT_LABELS } from "@/lib/schemas/loan";

export interface ComparisonColumnProps {
  strategy: OccupancyStrategy;
  loanProduct: LoanProductType;
  costs: CostLineItem[];
  result?: ScenarioResult;
}

/**
 * ComparisonColumn — one side-by-side column representing a single
 * (occupancy strategy × loan product) combination. Renders its classified
 * cost line items via CostRow and a placeholder result summary.
 */
export function ComparisonColumn({
  strategy,
  loanProduct,
  costs,
  result,
}: ComparisonColumnProps) {
  return (
    <Card className="min-w-72 flex-1">
      <CardHeader>
        <CardTitle className="text-base">
          {OCCUPANCY_STRATEGY_LABELS[strategy]}
        </CardTitle>
        <CardDescription>{LOAN_PRODUCT_LABELS[loanProduct]}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-0.5">
          {costs.map((item) => (
            <CostRow key={item.key} item={item} />
          ))}
        </div>

        <div className="border-t pt-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Monthly cash flow</span>
            <span className="tabular-nums font-medium">
              {formatCurrency(result?.monthlyCashFlow ?? 0)}
            </span>
          </div>
          {result?.isPlaceholder !== false && (
            <p className="mt-1 text-xs text-muted-foreground">
              Not yet computed — calculation engine is stubbed.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
