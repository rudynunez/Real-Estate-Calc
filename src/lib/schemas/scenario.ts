import { z } from "zod";
import { BorrowerProfileSchema } from "./borrower";
import { TargetPropertySchema } from "./property";
import {
  LoanProductSchema,
  OccupancyStrategySchema,
} from "./loan";
import { CostLineItemSchema } from "./cost";

/**
 * ScenarioInput — the raw combination the calculation engine consumes.
 * A borrower + target property + one occupancy strategy + one loan product,
 * plus the resolved cost line items for that combination.
 */
export const ScenarioInputSchema = z.object({
  borrower: BorrowerProfileSchema,
  property: TargetPropertySchema,
  strategy: OccupancyStrategySchema,
  loanProduct: LoanProductSchema,
  /** Cost line items in effect for this scenario (seeded from the catalog). */
  costs: z.array(CostLineItemSchema).default([]),
});
export type ScenarioInput = z.infer<typeof ScenarioInputSchema>;

/**
 * ScenarioResult — the computed output shape. Defined now so the comparison UI
 * and the future math implementation share a stable contract. Values are
 * placeholders (zeroed) until the engine is implemented.
 */
export const ScenarioResultSchema = z.object({
  /** Total cash required to close (down payment + closing costs). */
  cashToClose: z.number(),

  /** Monthly principal & interest. */
  monthlyPrincipalInterest: z.number(),

  /** All-in monthly outflow (PITI + HOA + operating + reserves). */
  monthlyOutflow: z.number(),

  /** Monthly outflow counting only unavoidable line items. */
  monthlyOutflowUnavoidable: z.number(),

  /** Monthly income (rent net of vacancy) attributable to the strategy. */
  monthlyIncome: z.number(),

  /** Monthly income minus monthly outflow. */
  monthlyCashFlow: z.number(),

  /** Capitalization rate as a fraction. */
  capRate: z.number(),

  /** Cash-on-cash return as a fraction. */
  cashOnCashReturn: z.number(),

  /** Debt-service coverage ratio. */
  dscr: z.number(),

  /** Flag set by the stub so the UI can show "not yet computed". */
  isPlaceholder: z.boolean().default(true),
});
export type ScenarioResult = z.infer<typeof ScenarioResultSchema>;

/**
 * Scenario — a saved analysis persisted in the `scenarios` collection.
 * Wraps the input, the computed result, and light metadata.
 */
export const ScenarioSchema = z.object({
  /** Mongo `_id` as a string when read back out; absent on create. */
  id: z.string().optional(),

  /** User-facing name for the saved analysis. */
  name: z.string().trim().min(1).max(160).default("Untitled analysis"),

  input: ScenarioInputSchema,
  result: ScenarioResultSchema.optional(),

  createdAt: z.iso.datetime().optional(),
  updatedAt: z.iso.datetime().optional(),
});
export type Scenario = z.infer<typeof ScenarioSchema>;
