import type { SelectOption } from "./select.interface";

export const GLASS_BG = "rgba(255,255,255,0.85)";
export const GLASS_BORDER = "rgba(0,0,0,0.06)";
export const FONT = '"Inter Tight", -apple-system, system-ui, sans-serif';

export function filterOptions(options: SelectOption[], query: string, searchable: boolean): SelectOption[] {
  if (!searchable || !query) return options;
  return options.filter((o) =>
    o.label.toLowerCase().includes(query.toLowerCase()),
  );
}

export function toggleMultiValue(current: string[], value: string): string[] {
  return current.includes(value)
    ? current.filter((x) => x !== value)
    : [...current, value];
}

export function resolveTriggerBorder(error: string | undefined, open: boolean): string {
  if (error) return "rgba(248,113,113,.5)";
  if (open)  return "rgba(16,185,129,.5)";
  return GLASS_BORDER;
}
