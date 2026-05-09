import type { InputBorderState } from "./input.interface";

export const GLASS_BG = "rgba(255,255,255,0.85)";
export const GLASS_BORDER = "rgba(0,0,0,0.06)";
export const FONT = '"Inter Tight", -apple-system, system-ui, sans-serif';

export function resolveInputBorder(error: string | undefined, focus: boolean): InputBorderState {
  if (error) {
    return {
      borderColor: "rgba(248,113,113,.5)",
      ringColor: "rgba(248,113,113,.5)",
    };
  }
  return {
    borderColor: focus ? "rgba(16,185,129,.5)" : GLASS_BORDER,
    ringColor: "rgba(16,185,129,.5)",
  };
}
