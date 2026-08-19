import { CURRENCY } from "./shopify";

export function formatPrice(amount, currency = CURRENCY) {
  if (amount == null || isNaN(amount)) return "";
  return new Intl.NumberFormat("en-MT", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function discountPercent(price, compareAt) {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
