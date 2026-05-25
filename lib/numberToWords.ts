import type { Currency, POItem } from "./types";

const ONES = [
  "", "One ", "Two ", "Three ", "Four ", "Five ", "Six ", "Seven ", "Eight ",
  "Nine ", "Ten ", "Eleven ", "Twelve ", "Thirteen ", "Fourteen ", "Fifteen ",
  "Sixteen ", "Seventeen ", "Eighteen ", "Nineteen ",
];
const TENS = [
  "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty",
  "Ninety",
];

/** Indian Lakh / Crore numbering system (ported from PO.html `inrWords`). */
export function inrWords(num: number): string {
  if (num === 0) return "Zero";
  const matched = ("000000000" + num)
    .slice(-9)
    .match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
  if (!matched) return "";
  const n = matched;
  let str = "";
  str += Number(n[1]) !== 0 ? (ONES[Number(n[1])] || TENS[Number(n[1][0])] + " " + ONES[Number(n[1][1])]) + "Crore " : "";
  str += Number(n[2]) !== 0 ? (ONES[Number(n[2])] || TENS[Number(n[2][0])] + " " + ONES[Number(n[2][1])]) + "Lakh " : "";
  str += Number(n[3]) !== 0 ? (ONES[Number(n[3])] || TENS[Number(n[3][0])] + " " + ONES[Number(n[3][1])]) + "Thousand " : "";
  str += Number(n[4]) !== 0 ? (ONES[Number(n[4])] || TENS[Number(n[4][0])] + " " + ONES[Number(n[4][1])]) + "Hundred " : "";
  str += Number(n[5]) !== 0 ? (str !== "" ? "and " : "") + (ONES[Number(n[5])] || TENS[Number(n[5][0])] + " " + ONES[Number(n[5][1])]) : "";
  return str.trim();
}

/** International Million / Billion numbering (ported from PO.html `internationalWords`). */
export function internationalWords(num: number): string {
  if (num === 0) return "Zero";

  const helper = (value: number): string => {
    let str = "";
    let n = value;
    if (n >= 100) {
      str += ONES[Math.floor(n / 100)] + "Hundred ";
      n %= 100;
    }
    if (n >= 20) {
      str += TENS[Math.floor(n / 10)] + " ";
      n %= 10;
    }
    if (n > 0) {
      str += ONES[n] + " ";
    }
    return str;
  };

  let str = "";
  let n = num;
  if (Math.floor(n / 1_000_000_000) > 0) {
    str += helper(Math.floor(n / 1_000_000_000)) + "Billion ";
    n %= 1_000_000_000;
  }
  if (Math.floor(n / 1_000_000) > 0) {
    str += helper(Math.floor(n / 1_000_000)) + "Million ";
    n %= 1_000_000;
  }
  if (Math.floor(n / 1_000) > 0) {
    str += helper(Math.floor(n / 1_000)) + "Thousand ";
    n %= 1_000;
  }
  if (n > 0) {
    str += helper(n);
  }
  return str.trim();
}

export function amountToWords(amount: number, currency: Currency): string {
  const rounded = Math.round(amount);
  return currency === "CNY"
    ? `${internationalWords(rounded)} Chinese Yuan Only`
    : `${inrWords(rounded)} Rupees Only`;
}

export interface POTotals {
  totalQty: number;
  subTotal: number;
  grandTotal: number;
  amountInWords: string;
}

/** Single source of truth for line-item maths, mirroring `calculateTotal()`. */
export function computeTotals(
  items: POItem[],
  taxAmount: number,
  currency: Currency
): POTotals {
  let totalQty = 0;
  let subTotal = 0;
  for (const item of items) {
    const qty = Number(item.quantity) || 0;
    const rate = Number(item.rate) || 0;
    totalQty += qty;
    subTotal += qty * rate;
  }
  const tax = Number(taxAmount) || 0;
  const grandTotal = subTotal + tax;
  return {
    totalQty,
    subTotal,
    grandTotal,
    amountInWords: amountToWords(grandTotal, currency),
  };
}

export function lineAmount(item: POItem): number {
  return (Number(item.quantity) || 0) * (Number(item.rate) || 0);
}
