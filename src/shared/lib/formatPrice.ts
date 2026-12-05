const priceFormatter = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

/** 1289.5 → "$1,290" */
export function formatPrice(value: number): string {
  return priceFormatter.format(value).replace("MX", "").trim();
}

export function formatViews(value: number): string {
  if (value >= 1000) return `${Math.round(value / 1000)} mil`;
  return String(value);
}
