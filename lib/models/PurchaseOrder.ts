import { Schema, model, models, type Model } from "mongoose";
import type { PurchaseOrderData } from "../types";

const ItemSchema = new Schema(
  {
    description: { type: String, default: "" },
    hsnSac: { type: String, default: "" },
    quantity: { type: Number, default: 0 },
    uom: { type: String, default: "PCS" },
    rate: { type: Number, default: 0 },
  },
  { _id: false }
);

const PurchaseOrderSchema = new Schema<PurchaseOrderData>(
  {
    companyName: { type: String, default: "" },
    companyAddress: { type: String, default: "" },
    companyPhone: { type: String, default: "" },
    companyEmail: { type: String, default: "" },
    companyWebsite: { type: String, default: "" },
    cin: { type: String, default: "" },
    pan: { type: String, default: "" },
    gstin: { type: String, default: "" },

    poNumber: { type: String, default: "", index: true },
    poDate: { type: String, default: "" },

    vendorName: { type: String, default: "" },
    vendorAddress: { type: String, default: "" },
    vendorContactPerson: { type: String, default: "" },
    vendorPhone: { type: String, default: "" },

    paymentTerms: { type: String, default: "" },
    deliveryDate: { type: String, default: "" },
    destination: { type: String, default: "" },

    billingName: { type: String, default: "" },
    billingAddress: { type: String, default: "" },
    billingGstin: { type: String, default: "" },
    billingState: { type: String, default: "" },

    deliveryName: { type: String, default: "" },
    deliveryAddress: { type: String, default: "" },
    deliveryGstin: { type: String, default: "" },
    deliveryState: { type: String, default: "" },

    items: { type: [ItemSchema], default: [] },

    currency: { type: String, enum: ["CNY", "INR"], default: "CNY" },
    taxAmount: { type: Number, default: 0 },

    totalQty: { type: Number, default: 0 },
    subTotal: { type: Number, default: 0 },
    grandTotal: { type: Number, default: 0 },
    amountInWords: { type: String, default: "" },
  },
  { timestamps: true }
);

export const PurchaseOrderModel: Model<PurchaseOrderData> =
  (models.PurchaseOrder as Model<PurchaseOrderData>) ||
  model<PurchaseOrderData>("PurchaseOrder", PurchaseOrderSchema);
