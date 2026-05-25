"use client";

import { useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";

interface Props {
  id: string;
  /** Where to go after a successful delete. Defaults to the list page. */
  redirectTo?: string;
  className?: string;
  label?: string;
  style?: CSSProperties;
}

export default function DeleteButton({
  id,
  redirectTo = "/purchase-orders",
  className = "po-btn po-btn-danger",
  label = "🗑️ Delete",
  style,
}: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleDelete() {
    if (!window.confirm("Delete this purchase order? This cannot be undone.")) {
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(`/api/purchase-orders/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      router.push(redirectTo);
      router.refresh();
    } catch {
      setBusy(false);
      window.alert("Failed to delete purchase order.");
    }
  }

  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={handleDelete}
      disabled={busy}
    >
      {busy ? "Deleting…" : label}
    </button>
  );
}
