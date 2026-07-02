/** Formatting helpers shared across the UI. */

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** Format a number as whole-dollar USD (e.g. 1234 → "$1,234"). */
export function formatCurrency(value: number): string {
  return currency.format(value);
}

/** Format a fraction as a percentage (e.g. 0.065 → "6.5%"). */
export function formatPercent(value: number, fractionDigits = 1): string {
  return `${(value * 100).toFixed(fractionDigits)}%`;
}
