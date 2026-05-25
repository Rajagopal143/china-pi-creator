import { connectToDatabase } from "./mongodb";
import { PurchaseOrderModel } from "./models/PurchaseOrder";
import { computeTotals } from "./numberToWords";
import type { PurchaseOrder, PurchaseOrderData } from "./types";
import { isValidObjectId } from "mongoose";

type RawDoc = Record<string, unknown> & {
  _id: unknown;
  createdAt?: Date;
  updatedAt?: Date;
};

/** Convert a lean Mongo document into a plain, client-safe object. */
function serialize(doc: RawDoc): PurchaseOrder {
  const { _id, createdAt, updatedAt, ...rest } = doc;
  return {
    ...(rest as unknown as PurchaseOrderData),
    _id: String(_id),
    createdAt: createdAt ? new Date(createdAt).toISOString() : "",
    updatedAt: updatedAt ? new Date(updatedAt).toISOString() : "",
  };
}

/** Recompute the derived totals server-side so they can never be spoofed. */
function withTotals(data: PurchaseOrderData): PurchaseOrderData {
  const totals = computeTotals(data.items ?? [], data.taxAmount ?? 0, data.currency);
  return { ...data, ...totals };
}

export async function listPurchaseOrders(): Promise<PurchaseOrder[]> {
  await connectToDatabase();
  const docs = await PurchaseOrderModel.find()
    .sort({ createdAt: -1 })
    .lean()
    .exec();
  return docs.map((d) => serialize(d as unknown as RawDoc));
}

export async function getPurchaseOrder(
  id: string
): Promise<PurchaseOrder | null> {
  if (!isValidObjectId(id)) return null;
  await connectToDatabase();
  const doc = await PurchaseOrderModel.findById(id).lean().exec();
  return doc ? serialize(doc as unknown as RawDoc) : null;
}

export async function createPurchaseOrder(
  data: PurchaseOrderData
): Promise<PurchaseOrder> {
  await connectToDatabase();
  const created = await PurchaseOrderModel.create(withTotals(data));
  return serialize(created.toObject() as unknown as RawDoc);
}

export async function updatePurchaseOrder(
  id: string,
  data: PurchaseOrderData
): Promise<PurchaseOrder | null> {
  if (!isValidObjectId(id)) return null;
  await connectToDatabase();
  const updated = await PurchaseOrderModel.findByIdAndUpdate(
    id,
    withTotals(data),
    { new: true, runValidators: true }
  )
    .lean()
    .exec();
  return updated ? serialize(updated as unknown as RawDoc) : null;
}

export async function deletePurchaseOrder(id: string): Promise<boolean> {
  if (!isValidObjectId(id)) return false;
  await connectToDatabase();
  const res = await PurchaseOrderModel.findByIdAndDelete(id).exec();
  return Boolean(res);
}
