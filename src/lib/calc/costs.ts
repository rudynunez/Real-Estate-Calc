import type { CostLineItem } from "@/lib/schemas/cost";

/**
 * Default cost catalog.
 *
 * The backbone of the app's core idea: every outflow is pre-classified by
 * category, necessity (unavoidable vs discretionary), and frequency. Amounts
 * are 0 here — the catalog defines *what* costs exist and *how they're
 * classified*; the engine fills in amounts from borrower/property/loan inputs.
 *
 * Notable classifications:
 *  - Principal & interest → financing / unavoidable
 *  - CapEx reserve        → reserve / discretionary
 */
export const DEFAULT_COST_CATALOG: readonly CostLineItem[] = [
  // --- Financing (recurring debt service) ---
  {
    key: "principal_interest",
    label: "Principal & interest",
    amount: 0,
    category: "financing",
    necessity: "unavoidable",
    frequency: "monthly",
  },
  {
    key: "pmi",
    label: "Private mortgage insurance (PMI)",
    amount: 0,
    category: "financing",
    necessity: "unavoidable",
    frequency: "monthly",
  },

  // --- Operating (carrying costs of ownership) ---
  {
    key: "property_taxes",
    label: "Property taxes",
    amount: 0,
    category: "operating",
    necessity: "unavoidable",
    frequency: "annual",
  },
  {
    key: "insurance",
    label: "Insurance",
    amount: 0,
    category: "operating",
    necessity: "unavoidable",
    frequency: "annual",
  },
  {
    key: "hoa",
    label: "HOA dues",
    amount: 0,
    category: "operating",
    necessity: "unavoidable",
    frequency: "monthly",
  },
  {
    key: "property_management",
    label: "Property management",
    amount: 0,
    category: "operating",
    necessity: "discretionary",
    frequency: "monthly",
  },
  {
    key: "utilities",
    label: "Utilities",
    amount: 0,
    category: "operating",
    necessity: "discretionary",
    frequency: "monthly",
  },

  // --- Reserves (set-asides for future spend) ---
  {
    key: "capex_reserve",
    label: "CapEx reserve",
    amount: 0,
    category: "reserve",
    necessity: "discretionary",
    frequency: "monthly",
  },
  {
    key: "maintenance_reserve",
    label: "Maintenance reserve",
    amount: 0,
    category: "reserve",
    necessity: "discretionary",
    frequency: "monthly",
  },
  {
    key: "vacancy_reserve",
    label: "Vacancy reserve",
    amount: 0,
    category: "reserve",
    necessity: "discretionary",
    frequency: "monthly",
  },

  // --- Closing (one-time at acquisition) ---
  {
    key: "down_payment",
    label: "Down payment",
    amount: 0,
    category: "closing",
    necessity: "unavoidable",
    frequency: "one_time",
  },
  {
    key: "closing_costs",
    label: "Closing costs",
    amount: 0,
    category: "closing",
    necessity: "unavoidable",
    frequency: "one_time",
  },
  {
    key: "points",
    label: "Discount points",
    amount: 0,
    category: "closing",
    necessity: "discretionary",
    frequency: "one_time",
  },
];

/** Return a fresh, mutable copy of the default catalog (safe to seed inputs). */
export function getDefaultCosts(): CostLineItem[] {
  return DEFAULT_COST_CATALOG.map((c) => ({ ...c }));
}
