import { notFound } from "next/navigation";
import { getPurchaseOrder } from "@/lib/purchaseOrders";
import PurchaseOrderForm from "@/components/PurchaseOrderForm";
import type { PurchaseOrderData } from "@/lib/types";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditPurchaseOrderPage({ params }: Props) {
  const { id } = await params;
  const order = await getPurchaseOrder(id);

  if (!order) notFound();

  // Strip the persisted metadata; the form only edits the data fields.
  const { _id, createdAt, updatedAt, ...data } = order;
  void _id;
  void createdAt;
  void updatedAt;

  return <PurchaseOrderForm id={id} initial={data as PurchaseOrderData} />;
}
