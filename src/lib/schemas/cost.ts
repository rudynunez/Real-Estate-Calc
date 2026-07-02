import { z } from "zod";

/**
 * CostLineItem — the key domain concept.
 *
 * Every dollar of outflow is modeled as a line item that is explicitly
 * classified by:
 *  - `category`   — where in the deal the cost sits.
 *  - `necessity`  — whether it is unavoidable or a discretionary choice.
 *                   This drives the core comparison UX (e.g. CapEx reserve is
 *                   discretionary; principal & interest is unavoidable).
 *  - `frequency`  — cadence, so monthly/annual/one-time costs can be normalized.
 */

export const CostCategorySchema = z.enum([
  "financing",
  "closing",
  "operating",
  "reserve",
]);
export type CostCategory = z.infer<typeof CostCategorySchema>;

export const CostNecessitySchema = z.enum(["unavoidable", "discretionary"]);
export type CostNecessity = z.infer<typeof CostNecessitySchema>;

export const CostFrequencySchema = z.enum(["one_time", "monthly", "annual"]);
export type CostFrequency = z.infer<typeof CostFrequencySchema>;

export const CostLineItemSchema = z.object({
  /** Stable machine key (e.g. "principal_interest", "capex_reserve"). */
  key: z.string().min(1),

  /** Human-readable label for display. */
  label: z.string().min(1),

  /** Amount in currency, in the unit implied by `frequency`. */
  amount: z.number().min(0).default(0),

  category: CostCategorySchema,
  necessity: CostNecessitySchema,
  frequency: CostFrequencySchema,
});

export type CostLineItem = z.infer<typeof CostLineItemSchema>;
