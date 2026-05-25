export type Currency = "CNY" | "INR";

export interface POItem {
  description: string;
  hsnSac: string;
  quantity: number;
  uom: string;
  rate: number;
}

export interface PurchaseOrderData {
  // Issuing company
  companyName: string;
  companyAddress: string;
  companyPhone: string;
  companyEmail: string;
  companyWebsite: string;
  cin: string;
  pan: string;
  gstin: string;

  // PO meta
  poNumber: string;
  poDate: string;

  // Vendor
  vendorName: string;
  vendorAddress: string;
  vendorContactPerson: string;
  vendorPhone: string;

  // Delivery & payment terms
  paymentTerms: string;
  deliveryDate: string;
  destination: string;

  // Billing address
  billingName: string;
  billingAddress: string;
  billingGstin: string;
  billingState: string;

  // Delivery address
  deliveryName: string;
  deliveryAddress: string;
  deliveryGstin: string;
  deliveryState: string;

  // Line items
  items: POItem[];

  // Currency & tax
  currency: Currency;
  taxAmount: number;

  // Computed snapshots (stored for convenience on view/list)
  totalQty: number;
  subTotal: number;
  grandTotal: number;
  amountInWords: string;
}

export interface PurchaseOrder extends PurchaseOrderData {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export const CURRENCY_SYMBOL: Record<Currency, string> = {
  CNY: "¥",
  INR: "₹",
};

export function emptyItem(): POItem {
  return { description: "", hsnSac: "", quantity: 0, uom: "PCS", rate: 0 };
}

/** Default content pre-filled from the original PO template. */
export function defaultPurchaseOrder(): PurchaseOrderData {
  return {
    companyName: "Maa Laxmi E-Vehicles Private Limited",
    companyAddress: "HSIDC, Delhi Pull, Sirsa -125055",
    companyPhone: "02125285555",
    companyEmail: "info@yakuza.com",
    companyWebsite: "://yakuzavehicles.com",
    cin: "",
    pan: "AANCM0950F",
    gstin: "06AANCM0950F1ZK",

    poNumber: "PO/IM/26-27/00",
    poDate: "00/04/2026",

    vendorName: "JIPIN MOTOR CYCLE (WUXI) CO., LTD.",
    vendorAddress:
      "No. 301 BLOCK B ARIA E, HARER CHUANGZ HI VALLEY , ANZHEN  Wuxi City, China",
    vendorContactPerson: "",
    vendorPhone: "+8613771005079",

    paymentTerms: "TT 30% PREPAYMENT 70% OA 60 DAYS",
    deliveryDate: "NA",
    destination: "Haryana",

    billingName: "Maa Laxmi E-Vehicles Private Limited",
    billingAddress: "HSIDC, Delhi Pull, Sirsa -125055",
    billingGstin: "06AANCM0950F1ZK",
    billingState: "Haryana State Code: 06",

    deliveryName: "Haryana Warehouse-2B",
    deliveryAddress: "HSHDC, Delhi Pull Industrial Area, Sirsa, Haryana 125055",
    deliveryGstin: "06AANCM0950F1ZK",
    deliveryState: "Haryana State Code: 06",

    items: [
      {
        description: "Scooter spare parts",
        hsnSac: "87116010",
        quantity: 1500,
        uom: "SET",
        rate: 1580,
      },
    ],

    currency: "CNY",
    taxAmount: 0,

    totalQty: 0,
    subTotal: 0,
    grandTotal: 0,
    amountInWords: "",
  };
}
