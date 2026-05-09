// ── Option types ──────────────────────────────────────────────────────────────

export type ToastVariant = "success" | "error" | "warning" | "info";

// ── Component props ───────────────────────────────────────────────────────────

export interface ToastContainerProps {
  // no props — reads from the singleton store
}

// ── Service types ─────────────────────────────────────────────────────────────

export interface ToastItem {
  id: number;
  variant: ToastVariant;
  message: string;
  action?: { label: string; onClick: () => void };
  duration: number;
}

export interface ToastOptions {
  action?: ToastItem["action"];
  duration?: number;
}

export interface ToastVariantConfig {
  icon: string | string[];
  color: string;
  bar: string;
  ring: string;
}
