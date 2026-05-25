# China PI Creator — Purchase Order Manager

A Next.js (App Router) app that turns the standalone `PO.html` purchase-order
template into a database-backed tool: create a purchase order, **store it in
MongoDB**, then **view and print** any saved order on demand.

## Setup

1. Install dependencies (already done if `node_modules` exists):

   ```bash
   npm install
   ```

2. Add your MongoDB connection string to `.env.local`:

   ```bash
   # .env.local
   MONGODB_URI="mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/china-pi-creator?retryWrites=true&w=majority"
   ```

   A local default (`mongodb://127.0.0.1:27017/china-pi-creator`) is already in
   `.env.local` — replace it with your own Atlas/remote URL.

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Open <http://localhost:3000> — it redirects to `/purchase-orders`.

## How it works

| Route | Purpose |
| --- | --- |
| `/purchase-orders` | List every saved PO (view / edit / delete) |
| `/purchase-orders/new` | Create a PO with the editable template, then **Save to Database** |
| `/purchase-orders/[id]` | Read-only PO, with a **🖨️ Save as PDF / Print** button |
| `/purchase-orders/[id]/edit` | Edit an existing PO |

### Storage

- **Driver:** Mongoose, with a connection cached across hot reloads
  (`lib/mongodb.ts`).
- **Model:** `lib/models/PurchaseOrder.ts` — company, vendor, billing/delivery
  addresses, line items, currency, tax, and derived totals.
- **Data access:** `lib/purchaseOrders.ts` recomputes totals server-side on every
  save (so they can't be spoofed) and serializes documents to plain objects.

### Print

The document layout in `components/PurchaseOrderDocument.tsx` is ported from the
original `PO.html`, including the A4 sizing, currency switch (CNY ¥ / INR ₹),
live line-item totals, and number-to-words (`lib/numberToWords.ts`). A `@media
print` block in `app/globals.css` hides the toolbar and editing chrome so the
browser's print/PDF output is the clean purchase order only.

## API

| Method | Endpoint | Action |
| --- | --- | --- |
| `GET` | `/api/purchase-orders` | List all |
| `POST` | `/api/purchase-orders` | Create |
| `GET` | `/api/purchase-orders/:id` | Fetch one |
| `PUT` | `/api/purchase-orders/:id` | Update |
| `DELETE` | `/api/purchase-orders/:id` | Delete |
