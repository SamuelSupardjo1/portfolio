"use client";

import { useSyncExternalStore } from "react";
import { currentMonthIndex, formatAgo, formatDuration, monthsBetween, toMonthIndex } from "@/lib/duration";

/**
 * Month-based labels computed from the visitor's clock, not the build date.
 * The server snapshot is the build-time month (no empty flash); after hydration the browser's
 * month takes over, re-checked every hour so an open tab rolls over at a new month.
 */
const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 60 * 60 * 1000);
  return () => clearInterval(id);
};
const BUILD_MONTH = currentMonthIndex();
const useMonthIndex = () => useSyncExternalStore(subscribe, () => currentMonthIndex(), () => BUILD_MONTH);

/** Month index -> a Date in that month, for monthsBetween(). */
const toDate = (index: number) => new Date(Math.floor(index / 12), index % 12, 1);

export function Ago({ ym }: { ym: string }) {
  return <time dateTime={ym}>{formatAgo(ym, useMonthIndex())}</time>;
}

export function Duration({ start, end }: { start: string; end: string }) {
  return <span>{formatDuration(monthsBetween(start, end, toDate(useMonthIndex())))}</span>;
}

/** Progress through a programme: "Year 4 of 4" plus a bar, or "Graduated" once the end month has passed. */
export function StudyProgress({ start, end }: { start: string; end: string }) {
  const now = useMonthIndex();
  const [s, e] = [toMonthIndex(start), toMonthIndex(end)];
  const total = e - s + 1;
  const done = Math.min(total, Math.max(0, now - s + 1));
  const years = Math.ceil(total / 12);
  const year = Math.min(years, Math.floor((now - s) / 12) + 1);
  const label = now > e ? "Graduated" : now < s ? "Starting soon" : `Year ${year} of ${years}`;
  const pct = Math.round((done / total) * 100);
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="tabular-nums text-ink-2">{pct}%</span>
      </div>
      <div className="mt-2 h-2 border border-line bg-paper-2" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Progress through the degree">
        <div className="study-bar h-full bg-pen" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
