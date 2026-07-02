import type { ScenarioInput, ScenarioResult } from "@/lib/schemas/scenario";

/**
 * computeScenario — the calculation engine contract.
 *
 * STUB ONLY. This defines the stable input → output shape that the comparison
 * UI and future math will both build against. No real finance is implemented
 * yet: it returns a zeroed, `isPlaceholder: true` result.
 *
 * TODO (future phases): amortization schedule, monthly cash flow, cap rate,
 * cash-on-cash return, DSCR, PMI drop-off, tax handling, and per-strategy
 * income modeling (owner-occupied vs buy-and-hold vs house-hack).
 */
export function computeScenario(input: ScenarioInput): ScenarioResult {
  // Intentionally unused until the math lands; referenced so the contract is
  // explicit and lint doesn't flag the parameter.
  void input;

  return {
    cashToClose: 0,
    monthlyPrincipalInterest: 0,
    monthlyOutflow: 0,
    monthlyOutflowUnavoidable: 0,
    monthlyIncome: 0,
    monthlyCashFlow: 0,
    capRate: 0,
    cashOnCashReturn: 0,
    dscr: 0,
    isPlaceholder: true,
  };
}
