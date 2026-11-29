import { test } from "node:test";
import assert from "node:assert/strict";
import { monthsBetween, formatDuration, formatMonth } from "./duration.ts";

test("inclusive month count matches LinkedIn", () => {
  const now = new Date(2026, 10, 28); // Nov 2026
  assert.equal(monthsBetween("2026-08", "present", now), 4);
  assert.equal(monthsBetween("2025-03", "present", now), 21);
  assert.equal(monthsBetween("2023-11", "2026-01"), 27);
  assert.equal(monthsBetween("2024-09", "2024-09"), 1);
});

test("formatting", () => {
  assert.equal(formatDuration(21), "1 yr 9 mos");
  assert.equal(formatDuration(12), "1 yr");
  assert.equal(formatDuration(1), "1 mo");
  assert.equal(formatMonth("2026-08"), "Aug 2026");
  assert.equal(formatMonth("present"), "Present");
});
