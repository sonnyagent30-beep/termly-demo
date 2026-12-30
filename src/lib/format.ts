const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Naira with thousands separators. Rounded to whole naira — school fees are. */
export function naira(value: number): string {
  return `₦${Math.round(value).toLocaleString("en-US")}`;
}

export function pct(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  return `${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)}%`;
}

/** "2026-10-09" → "9 Oct 2026". Avoids locale and timezone drift. */
export function shortDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
