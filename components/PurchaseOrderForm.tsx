"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PurchaseOrderDocument from "./PurchaseOrderDocument";
import type { PurchaseOrderData } from "@/lib/types";

interface Props {
  /** When provided, the form updates an existing PO; otherwise it creates one. */
  id?: string;
  initial: PurchaseOrderData;
}

export default function PurchaseOrderForm({ id, initial }: Props) {
  const router = useRouter();
  const [value, setValue] = useState<PurchaseOrderData>(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEdit = Boolean(id);

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(
        isEdit ? `/api/purchase-orders/${id}` : "/api/purchase-orders",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(value),
        }
      );
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Save failed");
      }
      const saved = await res.json();
      router.push(`/purchase-orders/${saved._id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
      setSaving(false);
    }
  }

  return (
    <div className="po-page-wrap">
      <div className="po-toolbar no-print">
        <div className="po-controls-left">
          <Link href="/purchase-orders" className="po-btn po-btn-muted">
            ← Back
          </Link>
          <strong style={{ fontSize: 14 }}>
            {isEdit ? "Edit Purchase Order" : "New Purchase Order"}
          </strong>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {error && <span style={{ color: "#e74c3c" }}>{error}</span>}
          <button
            type="button"
            className="po-btn po-btn-save"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving…" : "💾 Save to Database"}
          </button>
        </div>
      </div>

      <PurchaseOrderDocument value={value} editable onChange={setValue} />
    </div>
  );
}
