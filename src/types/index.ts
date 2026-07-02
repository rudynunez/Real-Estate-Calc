/**
 * Shared TypeScript types for the app.
 *
 * Types are derived from the Zod schemas via `z.infer` (single source of
 * truth) and re-exported here so app code can import from `@/types` without
 * reaching into individual schema files.
 */

export type { BorrowerProfile } from "@/lib/schemas/borrower";
export type {
  TargetProperty,
  PropertyType,
} from "@/lib/schemas/property";
export type {
  LoanProduct,
  LoanProductType,
  OccupancyStrategy,
} from "@/lib/schemas/loan";
export type {
  CostLineItem,
  CostCategory,
  CostNecessity,
  CostFrequency,
} from "@/lib/schemas/cost";
export type {
  Scenario,
  ScenarioInput,
  ScenarioResult,
} from "@/lib/schemas/scenario";
