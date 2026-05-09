'use client';

import { useEffect, useState } from "react";
import { toastStore } from "./toast.service";
import { ToastItem } from "./components/toast.item";
import type { ToastItem as ToastItemType } from "./toast.interface";

export function ToastContainer() {
  const [list, setList] = useState<ToastItemType[]>([]);

  useEffect(() => toastStore.subscribe(setList), []);

  return (
    <div style={{
      position: "fixed", bottom: 20, right: 20, zIndex: 1000,
      display: "flex", flexDirection: "column", gap: 10,
      alignItems: "flex-end", pointerEvents: "none",
    }}>
      {list.map((t) => (
        <div key={t.id} style={{ pointerEvents: "auto" }}>
          <ToastItem item={t} onDismiss={(id) => toastStore.remove(id)} />
        </div>
      ))}
    </div>
  );
}

ToastContainer.displayName = "ToastContainer";
