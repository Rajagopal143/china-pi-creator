"use client";

import {
  CURRENCY_SYMBOL,
  emptyItem,
  type Currency,
  type POItem,
  type PurchaseOrderData,
} from "@/lib/types";
import { computeTotals, lineAmount } from "@/lib/numberToWords";
import Image from "next/image";

interface Props {
  value: PurchaseOrderData;
  editable?: boolean;
  onChange?: (next: PurchaseOrderData) => void;
}

// Keys whose values are plain editable strings.
type StringKey = {
  [K in keyof PurchaseOrderData]: PurchaseOrderData[K] extends string ? K : never;
}[keyof PurchaseOrderData];

export default function PurchaseOrderDocument({
  value,
  editable = false,
  onChange,
}: Props) {
  const sym = CURRENCY_SYMBOL[value.currency];
  const totals = computeTotals(value.items, value.taxAmount, value.currency);

  const update = (patch: Partial<PurchaseOrderData>) =>
    onChange?.({ ...value, ...patch });

  const setItem = (index: number, patch: Partial<POItem>) => {
    const items = value.items.map((it, i) =>
      i === index ? { ...it, ...patch } : it
    );
    update({ items });
  };

  const addItem = () => update({ items: [...value.items, emptyItem()] });
  const deleteItem = (index: number) =>
    update({ items: value.items.filter((_, i) => i !== index) });

  /** Inline string field — input when editable, plain text otherwise. */
  const Text = ({ field }: { field: StringKey }) =>
    editable ? (
      <input
        className="po-editable"
        value={value[field]}
        onChange={(e) => update({ [field]: e.target.value } as Partial<PurchaseOrderData>)}
      />
    ) : (
      <span>{value[field]}</span>
    );

  return (
    <>
      {editable && (
        <div className="po-toolbar no-print">
          <div className="po-controls-left">
            <button type="button" className="po-btn po-btn-add" onClick={addItem}>
              ➕ Add New Item
            </button>
            <div>
              <label style={{ fontWeight: "bold", fontSize: 13, marginRight: 6 }}>
                Select Currency:
              </label>
              <select
                className="po-select"
                value={value.currency}
                onChange={(e) =>
                  update({ currency: e.target.value as Currency })
                }
              >
                <option value="CNY">CNY (¥) - Chinese Yuan</option>
                <option value="INR">INR (₹) - Indian Rupee</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="po-container" id="poPage">
        <div className="po-header-title">PURCHASE ORDER</div>

        {/* Company info */}
        <table>
          <tbody>
            <tr>
              <td style={{ width: "65%" }}>
                <strong style={{ fontSize: 14 }}>{value.companyName}</strong>
                <br />
                <Text field="companyAddress" />
                <br />
                Ph.No: <Text field="companyPhone" /> Email:{" "}
                <Text field="companyEmail" />
                <br />
                Website: <Text field="companyWebsite" />
                <br />
                CIN No: <Text field="cin" /> PAN No: <Text field="pan" />
                <br />
                GSTIN: <Text field="gstin" />
                <br />
                <br />
                <strong>PO No:</strong> <Text field="poNumber" />
                &nbsp;&nbsp;&nbsp;&nbsp;
                <strong>PO Date:</strong> <Text field="poDate" />
              </td>
              <td
                style={{
                  width: "35%",
                  textAlign: "center",
                  verticalAlign: "middle",
                }}
              >
                <Image
                  src="https://dn9ubxf6abll.cloudfront.net/uploads/oem_profile/fe390298-b555-429d-8217-000e1cb23bc9.jpg"
                  alt="Logo"
                  width={200}
                  height={200} 
                />
              </td>
            </tr>
          </tbody>
        </table>

        {/* Vendor & delivery */}
        <table>
          <tbody>
            <tr>
              <th style={{ width: "50%" }}>Vendor Details</th>
              <th style={{ width: "50%" }}>Delivery &amp; Payment Terms</th>
            </tr>
            <tr>
              <td>
                Vendor Name: <Text field="vendorName" />
                <br />
                Address: <Text field="vendorAddress" />
                <br />
                Contact Person: <Text field="vendorContactPerson" /> Phone:{" "}
                <Text field="vendorPhone" />
              </td>
              <td>
                Payment Terms: <Text field="paymentTerms" />
                <br />
                Delivery Date: <Text field="deliveryDate" />
                <br />
                Destination: <Text field="destination" />
              </td>
            </tr>
            <tr>
              <th>Billing Address</th>
              <th>Delivery Address</th>
            </tr>
            <tr>
              <td>
                <strong>{value.billingName}</strong>
                <br />
                <Text field="billingAddress" />
                <br />
                GSTIN: <Text field="billingGstin" />
                <br />
                State Name: <Text field="billingState" />
              </td>
              <td>
                <strong>{value.deliveryName}</strong>
                <br />
                <Text field="deliveryAddress" />
                <br />
                GSTIN: <Text field="deliveryGstin" />
                <br />
                State Name: <Text field="deliveryState" />
              </td>
            </tr>
          </tbody>
        </table>

        {/* Items */}
        <table>
          <thead>
            <tr>
              <th style={{ width: "4%" }} className="po-text-center">
                S.No
              </th>
              <th style={{ width: "36%" }}>Description of Goods</th>
              <th style={{ width: "14%" }} className="po-text-center">
                HSN/SAC
              </th>
              <th style={{ width: "10%" }} className="po-text-center">
                Quantity
              </th>
              <th style={{ width: "8%" }} className="po-text-center">
                UOM
              </th>
              <th style={{ width: "12%" }} className="po-text-right">
                Rate ({sym})
              </th>
              <th style={{ width: "12%" }} className="po-text-right">
                Amount ({sym})
              </th>
              {editable && <th style={{ width: "4%" }} className="po-text-center" />}
            </tr>
          </thead>
          <tbody>
            {value.items.map((item, i) => (
              <tr key={i}>
                <td className="po-text-center">{i + 1}</td>
                <td>
                  {editable ? (
                    <input
                      className="po-cell-input"
                      value={item.description}
                      onChange={(e) =>
                        setItem(i, { description: e.target.value })
                      }
                    />
                  ) : (
                    item.description
                  )}
                </td>
                <td className={editable ? undefined : "po-text-center"}>
                  {editable ? (
                    <input
                      className="po-cell-input po-num-input"
                      value={item.hsnSac}
                      onChange={(e) => setItem(i, { hsnSac: e.target.value })}
                    />
                  ) : (
                    item.hsnSac
                  )}
                </td>
                <td className="po-text-center">
                  {editable ? (
                    <input
                      type="number"
                      className="po-cell-input po-num-input"
                      value={item.quantity}
                      onChange={(e) =>
                        setItem(i, { quantity: Number(e.target.value) })
                      }
                    />
                  ) : (
                    item.quantity
                  )}
                </td>
                <td className="po-text-center">
                  {editable ? (
                    <input
                      className="po-cell-input po-num-input"
                      value={item.uom}
                      onChange={(e) => setItem(i, { uom: e.target.value })}
                    />
                  ) : (
                    item.uom
                  )}
                </td>
                <td className="po-text-right">
                  {editable ? (
                    <input
                      type="number"
                      className="po-cell-input"
                      style={{ textAlign: "right" }}
                      value={item.rate}
                      onChange={(e) =>
                        setItem(i, { rate: Number(e.target.value) })
                      }
                    />
                  ) : (
                    item.rate.toFixed(2)
                  )}
                </td>
                <td className="po-text-right">{lineAmount(item).toFixed(2)}</td>
                {editable && (
                  <td className="po-text-center">
                    <button
                      type="button"
                      className="po-btn-delete"
                      onClick={() => deleteItem(i)}
                      aria-label="Delete row"
                    >
                      ❌
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="po-foot-row">
              <td colSpan={3} className="po-text-right">
                Total:
              </td>
              <td className="po-text-center">{totals.totalQty}</td>
              <td colSpan={2} />
              <td className="po-text-right">
                {sym} {totals.subTotal.toFixed(2)}
              </td>
              {editable && <td />}
            </tr>
          </tfoot>
        </table>

        {/* Totals & amount in words */}
        <table style={{ marginTop: 10 }}>
          <tbody>
            <tr>
              <td style={{ width: "55%" }}>
                <strong>Amount in Words:</strong>
                <div className="po-amount-words">{totals.amountInWords}</div>
              </td>
              <td style={{ width: "45%", padding: 0 }}>
                <table style={{ margin: 0, border: "none", width: "100%" }}>
                  <tbody>
                    <tr>
                      <td style={{ border: "none", borderBottom: "1px solid #000", padding: 4 }}>
                        Total Value:
                      </td>
                      <td
                        style={{ border: "none", borderBottom: "1px solid #000", padding: 4 }}
                        className="po-text-right"
                      >
                        {sym} {totals.subTotal.toFixed(2)}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ border: "none", borderBottom: "1px solid #000", padding: 4 }}>
                        Tax Amount:
                      </td>
                      <td
                        style={{ border: "none", borderBottom: "1px solid #000", padding: 4 }}
                        className="po-text-right"
                      >
                        {sym}{" "}
                        {editable ? (
                          <input
                            type="number"
                            value={value.taxAmount}
                            onChange={(e) =>
                              update({ taxAmount: Number(e.target.value) })
                            }
                            style={{
                              textAlign: "right",
                              width: 80,
                              border: "none",
                              background: "#fffde7",
                            }}
                          />
                        ) : (
                          value.taxAmount.toFixed(2)
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ border: "none", padding: 4 }}>
                        <strong>Grand Total:</strong>
                      </td>
                      <td style={{ border: "none", padding: 4 }} className="po-text-right">
                        <strong>
                          {sym} {totals.grandTotal.toFixed(2)}
                        </strong>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>

        {/* Signatures */}
        <table className="po-sign-table" style={{ border: "none" }}>
          <tbody>
            <tr style={{ height: 70 }}>
              <td
                style={{ border: "1px solid #000", width: "33%", verticalAlign: "bottom", paddingBottom: 5 }}
                className="po-text-center"
              >
                Seller Signature
              </td>
              <td
                style={{ border: "1px solid #000", width: "34%", verticalAlign: "bottom", paddingBottom: 5 }}
                className="po-text-center"
              >
                Broker Signature
              </td>
              <td
                style={{ border: "1px solid #000", width: "33%", verticalAlign: "bottom", paddingBottom: 5 }}
                className="po-text-center"
              >
                Authorized Signature
              </td>
            </tr>
          </tbody>
        </table>

        <div className="po-generated">This is a Computer Generated Document</div>
      </div>
    </>
  );
}
