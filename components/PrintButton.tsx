"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      className="po-btn po-btn-print"
      onClick={() => window.print()}
    >
      🖨️ Save as PDF / Print
    </button>
  );
}
