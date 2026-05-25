import Link from "next/link";
import { notFound } from "next/navigation";
import { getPurchaseOrder } from "@/lib/purchaseOrders";
import PurchaseOrderDocument from "@/components/PurchaseOrderDocument";
import PrintButton from "@/components/PrintButton";
import DeleteButton from "@/components/DeleteButton";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function ViewPurchaseOrderPage({ params }: Props) {
  const { id } = await params;
  const order = await getPurchaseOrder(id);

  if (!order) notFound();

  return (
    <div className="po-page-wrap">
      <div className="po-toolbar no-print">
        <div className="po-controls-left">
          <Link href="/purchase-orders" className="po-btn po-btn-muted">
            ← Back
          </Link>
          <strong style={{ fontSize: 14 }}>
            {order.poNumber || "Purchase Order"}
          </strong>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Link
            href={`/purchase-orders/${order._id}/edit`}
            className="po-btn po-btn-edit"
          >
            ✏️ Edit
          </Link>
          <DeleteButton id={order._id} />
          <PrintButton />
        </div>
      </div>

      <PurchaseOrderDocument value={order} />
    </div>
  );
}
