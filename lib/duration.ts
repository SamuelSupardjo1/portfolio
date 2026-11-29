// Pure helpers for "YYYY-MM" dates. No Node or Next imports, so node --test can run them directly.

export function toMonthIndex(ym: string): number {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
}

/** Inclusive month count, same as LinkedIn: Aug 2026 to Nov 2026 is 4 months. */
export function monthsBetween(start: string, end: string, now: Date = new Date()): number {
  const endIndex = end === "present" ? now.getFullYear() * 12 + now.getMonth() : toMonthIndex(end);
  return Math.max(1, endIndex - toMonthIndex(start) + 1);
}

export function formatDuration(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ");
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatMonth(ym: string): string {
  if (ym === "present") return "Present";
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

export function currentMonthIndex(now: Date = new Date()): number {
  return now.getFullYear() * 12 + now.getMonth();
}

/** "This month", "3 mos ago", "1 yr 2 mos ago", or "Upcoming" for a future month. */
export function formatAgo(ym: string, nowIndex: number = currentMonthIndex()): string {
  const diff = nowIndex - toMonthIndex(ym);
  if (diff < 0) return "Upcoming";
  if (diff === 0) return "This month";
  return `${formatDuration(diff)} ago`;
}
