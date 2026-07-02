import { z } from "zod";

/**
 * BorrowerProfile — the person/entity acquiring the property.
 *
 * Captures the financial picture a lender underwrites against: liquid assets,
 * other assets, liabilities, credit score, and income. `netWorth` may be
 * entered directly or derived later from assets - liabilities.
 */
export const BorrowerProfileSchema = z.object({
  /** Optional human label to distinguish borrowers in the UI. */
  name: z.string().trim().max(120).optional(),

  /** Cash and cash-equivalents readily available (checking, savings). */
  liquidCash: z.number().min(0).default(0),

  /** Non-cash liquid investments (brokerage, stocks) usable toward the deal. */
  investments: z.number().min(0).default(0),

  /** Other assets not readily liquid (retirement, vehicles, other property). */
  otherAssets: z.number().min(0).default(0),

  /** Total outstanding liabilities (loans, credit cards, other debt). */
  liabilities: z.number().min(0).default(0),

  /** FICO-style credit score. */
  creditScore: z.number().int().min(300).max(850).optional(),

  /** Gross annual income used for DTI / affordability. */
  grossAnnualIncome: z.number().min(0).default(0),

  /**
   * Net worth. Entered directly for now; a future helper can derive it as
   * (liquidCash + investments + otherAssets) - liabilities.
   */
  netWorth: z.number().optional(),
});

export type BorrowerProfile = z.infer<typeof BorrowerProfileSchema>;
