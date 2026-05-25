import Link from "next/link";
import { listPurchaseOrders } from "@/lib/purchaseOrders";
import { CURRENCY_SYMBOL, type PurchaseOrder } from "@/lib/types";
import DeleteButton from "@/components/DeleteButton";

export const dynamic = "force-dynamic";

function formatDate(iso: string): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString();
}

export default async function PurchaseOrdersPage() {
  let orders: PurchaseOrder[] = [];
  let error: string | null = null;

  try {
    orders = await listPurchaseOrders();
  } catch (err) {
    console.error(err);
    error =
      "Could not connect to MongoDB. Check that MONGODB_URI is set in .env.local and the database is reachable.";
  }

  return (
    <div className="po-page-wrap h-screen">
      <div className="po-toolbar no-print">
        <div className="po-controls-left">
          <strong style={{ fontSize: 16 }}>Purchase Orders</strong>
        </div>
        <Link href="/purchase-orders/new" className="po-btn po-btn-add">
          ➕ New Purchase Order
        </Link>
      </div>

      <div
        style={{
          margin: "0 auto",
          background: "#fff",
          borderRadius: 6,
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          padding: 20,
        }}
      >
        {error ? (
          <p style={{ color: "#e74c3c" }}>{error}</p>
        ) : orders.length === 0 ? (
          <p style={{ color: "#666" }}>
            No purchase orders yet.{" "}
            <Link href="/purchase-orders/new" style={{ color: "#3498db" }}>
              Create your first one
            </Link>
            .
          </p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "2px solid #000" }}>
                <th style={{ padding: 8 }}>PO No</th>
                <th style={{ padding: 8 }}>Vendor</th>
                <th style={{ padding: 8 }}>PO Date</th>
                <th style={{ padding: 8, textAlign: "right" }}>Grand Total</th>
                <th style={{ padding: 8 }}>Created</th>
                <th style={{ padding: 8, textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((po) => (
                <tr key={po._id} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={{ padding: 8, fontWeight: "bold" }}>
                    {po.poNumber || "—"}
                  </td>
                  <td style={{ padding: 8 }}>{po.vendorName || "—"}</td>
                  <td style={{ padding: 8 }}>{po.poDate || "—"}</td>
                  <td style={{ padding: 8, textAlign: "right" }}>
                    {CURRENCY_SYMBOL[po.currency]} {po.grandTotal.toFixed(2)}
                  </td>
                  <td style={{ padding: 8, color: "#666" }}>
                    {formatDate(po.createdAt)}
                  </td>
                  <td style={{ padding: 8, textAlign: "center", whiteSpace: "nowrap" }}>
                    <Link
                      href={`/purchase-orders/${po._id}`}
                      className="po-btn po-btn-print"
                      style={{ padding: "4px 10px", fontSize: 12 }}
                    >
                      View
                    </Link>{" "}
                    <Link
                      href={`/purchase-orders/${po._id}/edit`}
                      className="po-btn po-btn-edit"
                      style={{ padding: "4px 10px", fontSize: 12 }}
                    >
                      Edit
                    </Link>{" "}
                    <DeleteButton
                      id={po._id}
                      className="po-btn po-btn-danger"
                      label="Delete"
                      style={{ padding: "4px 10px", fontSize: 12 }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
