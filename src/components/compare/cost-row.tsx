import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/format";
import type { CostLineItem } from "@/types";

const FREQUENCY_SUFFIX: Record<CostLineItem["frequency"], string> = {
  one_time: "once",
  monthly: "/mo",
  annual: "/yr",
};

/**
 * CostRow — renders a single cost line item and, crucially, distinguishes
 * unavoidable vs discretionary costs (the app's core classification concept).
 * Unavoidable costs are emphasized; discretionary costs are visually softened
 * and marked with an amber badge.
 */
export function CostRow({ item }: { item: CostLineItem }) {
  const isDiscretionary = item.necessity === "discretionary";

  return (
    <div
      data-necessity={item.necessity}
      className={cn(
        "flex items-center justify-between gap-3 border-l-2 py-1.5 pl-3 text-sm",
        isDiscretionary
          ? "border-l-amber-400 text-muted-foreground"
          : "border-l-emerald-500",
      )}
    >
      <div className="flex items-center gap-2">
        <span className={cn(!isDiscretionary && "font-medium")}>
          {item.label}
        </span>
        <Badge
          variant="outline"
          className={cn(
            "capitalize",
            isDiscretionary
              ? "border-amber-400 text-amber-700 dark:text-amber-400"
              : "border-emerald-500 text-emerald-700 dark:text-emerald-400",
          )}
        >
          {item.necessity}
        </Badge>
      </div>
      <span className="tabular-nums">
        {formatCurrency(item.amount)}
        <span className="ml-1 text-xs text-muted-foreground">
          {FREQUENCY_SUFFIX[item.frequency]}
        </span>
      </span>
    </div>
  );
}
