// Rule-based churn scoring and CSV parsing.
export function parseCsv(text: string): Record<string, string>[] {
  const lines = text.replace(/^﻿/, '').split(/\r?\n/).filter((l) => l.trim());
  // Split on commas, keeping commas that are inside double quotes.
  const split = (line: string) =>
    line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((v) => v.trim().replace(/^"|"$/g, '').replace(/""/g, '"'));
  if (lines.length < 2) return [];
  const keys = split(lines[0]).map((k) => k.toLowerCase());
  return lines.slice(1).map((line) => {
    const values = split(line);
    return Object.fromEntries(keys.map((k, i) => [k, values[i] ?? '']));
  });
}

export function scoreCustomer(daysInactive: number, tickets: number) {
  const score = Math.min(95, 10 + Math.min(daysInactive, 60) + Math.min(tickets, 5) * 5);
  const level =
    score >= 80 ? ('critical' as const)
    : score >= 60 ? ('at-risk' as const)
    : score >= 30 ? ('monitor' as const)
    : ('healthy' as const);
  return { score, level };
}
