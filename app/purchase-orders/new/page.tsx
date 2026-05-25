import PurchaseOrderForm from "@/components/PurchaseOrderForm";
import { defaultPurchaseOrder } from "@/lib/types";

export default function NewPurchaseOrderPage() {
  return <PurchaseOrderForm initial={defaultPurchaseOrder()} />;
}
