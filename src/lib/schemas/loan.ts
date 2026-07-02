import { z } from "zod";

/**
 * How the borrower intends to occupy the property. First-class domain concept:
 * strategies are compared side-by-side in the UI.
 */
export const OccupancyStrategySchema = z.enum([
  "owner_occupied",
  "buy_and_hold",
  "house_hack",
]);
export type OccupancyStrategy = z.infer<typeof OccupancyStrategySchema>;

/** Human-friendly labels for occupancy strategies. */
export const OCCUPANCY_STRATEGY_LABELS: Record<OccupancyStrategy, string> = {
  owner_occupied: "Owner-occupied",
  buy_and_hold: "Buy & hold rental",
  house_hack: "House hack",
};

/**
 * The financing product used to acquire the property (or tap equity).
 * Compared side-by-side alongside occupancy strategies.
 */
export const LoanProductTypeSchema = z.enum([
  "conventional",
  "owner_occupied",
  "heloc",
  "home_equity_loan",
  "cash_out_refi",
]);
export type LoanProductType = z.infer<typeof LoanProductTypeSchema>;

/** Human-friendly labels for loan products. */
export const LOAN_PRODUCT_LABELS: Record<LoanProductType, string> = {
  conventional: "Conventional",
  owner_occupied: "Owner-occupied financing",
  heloc: "HELOC",
  home_equity_loan: "Home equity loan",
  cash_out_refi: "Cash-out refinance",
};

/**
 * LoanProduct — a concrete financing configuration to evaluate.
 */
export const LoanProductSchema = z.object({
  type: LoanProductTypeSchema.default("conventional"),

  /** Annual interest rate as a fraction (0.065 = 6.5%). */
  interestRate: z.number().min(0).max(1).default(0),

  /** Amortization / draw term in years. */
  termYears: z.number().int().min(0).max(50).default(30),

  /** Down payment amount in currency. */
  downPayment: z.number().min(0).default(0),

  /**
   * Loan-to-value ratio as a fraction (0.8 = 80%). May be entered directly or
   * derived from downPayment / purchasePrice later.
   */
  ltv: z.number().min(0).max(1).optional(),

  /** Discount points paid at closing (in points, e.g. 1 = 1%). */
  points: z.number().min(0).default(0),

  /** Whether private mortgage insurance applies. */
  hasPmi: z.boolean().default(false),
});

export type LoanProduct = z.infer<typeof LoanProductSchema>;
