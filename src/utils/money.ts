import type { CurrencyCode } from "../types";

export function formatMoney(amountCents: number, currency: CurrencyCode): string {
  const amount = amountCents / 100;
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}
