import { z } from "zod";

/** Broad property type categories relevant to financing and rent modeling. */
export const PropertyTypeSchema = z.enum([
  "single_family",
  "multi_family",
  "condo",
  "townhouse",
  "other",
]);
export type PropertyType = z.infer<typeof PropertyTypeSchema>;

/**
 * TargetProperty — the property being analyzed for acquisition.
 *
 * Holds the purchase economics plus carrying inputs (taxes, insurance, HOA)
 * and rent assumptions used by the rental / house-hack strategies.
 */
export const TargetPropertySchema = z.object({
  /** Purchase price / contract price. */
  purchasePrice: z.number().min(0).default(0),

  /** Free-form address for display. */
  address: z.string().trim().max(240).optional(),

  propertyType: PropertyTypeSchema.default("single_family"),

  /** Expected gross monthly rent (for buy_and_hold / house_hack). */
  expectedMonthlyRent: z.number().min(0).default(0),

  /** Annual property taxes. */
  annualPropertyTaxes: z.number().min(0).default(0),

  /** Annual hazard/landlord insurance premium. */
  annualInsurance: z.number().min(0).default(0),

  /** Monthly HOA dues, if any. */
  monthlyHoa: z.number().min(0).default(0),

  /** Expected vacancy rate as a fraction (0.05 = 5%). */
  expectedVacancyRate: z.number().min(0).max(1).default(0.05),
});

export type TargetProperty = z.infer<typeof TargetPropertySchema>;
