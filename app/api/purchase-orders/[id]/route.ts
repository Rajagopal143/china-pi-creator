import { NextResponse } from "next/server";
import {
  deletePurchaseOrder,
  getPurchaseOrder,
  updatePurchaseOrder,
} from "@/lib/purchaseOrders";
import type { PurchaseOrderData } from "@/lib/types";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { id } = await params;
  try {
    const order = await getPurchaseOrder(id);
    if (!order) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(order);
  } catch (err) {
    console.error(`GET /api/purchase-orders/${id} failed:`, err);
    return NextResponse.json(
      { error: "Failed to load purchase order" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, { params }: Params) {
  const { id } = await params;
  try {
    const body = (await request.json()) as PurchaseOrderData;
    const updated = await updatePurchaseOrder(id, body);
    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (err) {
    console.error(`PUT /api/purchase-orders/${id} failed:`, err);
    return NextResponse.json(
      { error: "Failed to update purchase order" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const { id } = await params;
  try {
    const ok = await deletePurchaseOrder(id);
    if (!ok) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(`DELETE /api/purchase-orders/${id} failed:`, err);
    return NextResponse.json(
      { error: "Failed to delete purchase order" },
      { status: 500 }
    );
  }
}
