import type { Scheme } from "../types/scheme";

export function normalizeDocs(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((d: unknown) =>
    typeof d === "string" ? d : (d as {name?: string}).name ?? String(d)
  );
}

export function eligibilitySummary(criteria: unknown): string {
  if (!criteria) return "Check guidelines";
  if (typeof criteria === "string") return criteria;
  if (Array.isArray(criteria) && criteria.length > 0) return String(criteria[0]);
  if (typeof criteria === "object") {
    const vals = Object.values(criteria as Record<string, unknown>);
    return vals.length > 0 ? String(vals[0]) : "Check guidelines";
  }
  return String(criteria);
}

export function schemeKeyPoints(scheme: Scheme | null): string[] {
  if (!scheme) return ["No benefits information available."];
  const pts: string[] = [];
  if (scheme.benefit_text) pts.push(scheme.benefit_text);
  const c = scheme.eligibility_criteria;
  if (c && typeof c === "object" && !Array.isArray(c)) {
    Object.entries(c as Record<string, unknown>).forEach(([k, v]) => pts.push(`${k}: ${v}`));
  } else if (Array.isArray(c)) {
    c.forEach((x: unknown) => { if (typeof x === "string") pts.push(x); });
  }
  return pts.length > 0 ? pts : ["No benefits information available."];
}
