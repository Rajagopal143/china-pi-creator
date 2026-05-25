import { NextResponse } from "next/server";
import {
  createPurchaseOrder,
  listPurchaseOrders,
} from "@/lib/purchaseOrders";
import type { PurchaseOrderData } from "@/lib/types";

export async function GET() {
  try {
    const orders = await listPurchaseOrders();
    return NextResponse.json(orders);
  } catch (err) {
    console.error("GET /api/purchase-orders failed:", err);
    return NextResponse.json(
      { error: "Failed to load purchase orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as PurchaseOrderData;
    const created = await createPurchaseOrder(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("POST /api/purchase-orders failed:", err);
    return NextResponse.json(
      { error: "Failed to create purchase order" },
      { status: 500 }
    );
  }
}
