/**
 * Formats a number as currency using Intl.NumberFormat.
 * @param value - The numeric value to format
 * @param currency - ISO 4217 currency code (default: "USD")
 * @returns Formatted currency string
 */
export function formatPrice(value: number, currency = "USD"): string {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    minimumFractionDigits: 2
  }).format(value);
}
