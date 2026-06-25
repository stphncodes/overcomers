/* Small, dependency-free formatting helpers (stable across SSR/CSR). */

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-06-21" -> "June 21, 2026" (parsed as UTC to avoid TZ drift). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/** "2026-06-21" -> { day: 21, month: "Jun", weekday: "Sun" } */
export function dateParts(iso: string): {
  day: number;
  month: string;
  weekday: string;
} {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][
    date.getUTCDay()
  ];
  return { day: d, month: MONTHS[m - 1].slice(0, 3), weekday };
}

/** 67 -> "1h 07m", 48 -> "48 min" */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${String(m).padStart(2, "0")}m`;
}

/** 27500000 -> "₦27,500,000" */
export function formatNaira(value: number): string {
  return `₦${value.toLocaleString("en-NG")}`;
}
