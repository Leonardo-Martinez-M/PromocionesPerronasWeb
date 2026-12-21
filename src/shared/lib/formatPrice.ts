const priceFormatter = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

/** 1289.5 → "$1,290" */
export function formatPrice(value: number): string {
  return priceFormatter.format(value).replace("MX", "").trim();
}

const parsedThreshold = Number(process.env.NEXT_PUBLIC_VIRAL_VIEWS_THRESHOLD);
/** Views threshold to label a product as viral (configurable via NEXT_PUBLIC_VIRAL_VIEWS_THRESHOLD). */
export const VIRAL_VIEWS_THRESHOLD =
  Number.isFinite(parsedThreshold) && parsedThreshold > 0 ? parsedThreshold : 5000;

export function isViral(views: number): boolean {
  return views >= VIRAL_VIEWS_THRESHOLD;
}

const checkedDateFormatter = new Intl.DateTimeFormat("es-MX", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

/** "2026-12-04" → "4 dic" */
export function formatCheckedDate(isoDate: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return null;
  return checkedDateFormatter.format(date).replace(/\.$/, "");
}

export function buildTikTokVideoUrl(profileUrl: string, postId: string): string {
  return `${profileUrl.replace(/\/$/, "")}/video/${postId}`;
}
