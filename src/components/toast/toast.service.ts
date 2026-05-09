import type { ToastItem, ToastVariant, ToastOptions, ToastVariantConfig } from "./toast.interface";

export const TOAST_VARIANTS: Record<ToastVariant, ToastVariantConfig> = {
  success: {
    icon: ["M22 11.08V12a10 10 0 1 1-5.93-9.14", "M22 4L12 14.01l-3-3"] as string[],
    color: "#10b981", bar: "#059669", ring: "rgba(16,185,129,.2)",
  },
  error: {
    icon: [
      "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z",
      "M12 9v4", "M12 17h.01",
    ] as string[],
    color: "#f87171", bar: "#ef4444", ring: "rgba(239,68,68,.2)",
  },
  warning: {
    icon: [
      "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z",
      "M12 9v4", "M12 17h.01",
    ] as string[],
    color: "#fbbf24", bar: "#f59e0b", ring: "rgba(245,158,11,.2)",
  },
  info: {
    icon: [
      "M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10z",
      "M12 16v-4", "M12 8h.01",
    ] as string[],
    color: "#22d3ee", bar: "#06b6d4", ring: "rgba(6,182,212,.2)",
  },
};

export const FONT = '"Inter Tight", -apple-system, system-ui, sans-serif';

// Singleton store — module-level so it survives re-renders
const createToastStore = () => {
  let toasts: ToastItem[] = [];
  const listeners = new Set<(t: ToastItem[]) => void>();
  let idc = 0;
  const emit = () => listeners.forEach((l) => l(toasts));

  return {
    subscribe(fn: (t: ToastItem[]) => void) {
      listeners.add(fn);
      fn(toasts);
      return () => { listeners.delete(fn); };
    },
    add(variant: ToastVariant, message: string, opts: ToastOptions = {}) {
      const id = ++idc;
      const item: ToastItem = { id, variant, message, duration: opts.duration ?? 4500, action: opts.action };
      toasts = [...toasts, item].slice(-5);
      emit();
      if (item.duration > 0) setTimeout(() => this.remove(id), item.duration);
      return id;
    },
    remove(id: number) { toasts = toasts.filter((t) => t.id !== id); emit(); },
    clearAll() { toasts = []; emit(); },
  };
};

export const toastStore = createToastStore();

export const toast = {
  success: (msg: string, opts?: ToastOptions) => toastStore.add("success", msg, opts),
  error:   (msg: string, opts?: ToastOptions) => toastStore.add("error",   msg, opts),
  warning: (msg: string, opts?: ToastOptions) => toastStore.add("warning", msg, opts),
  info:    (msg: string, opts?: ToastOptions) => toastStore.add("info",    msg, opts),
};
