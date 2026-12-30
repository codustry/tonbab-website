---
title: "Import purchase orders: overseas suppliers, currency and exchange rates"
description: "How to raise a purchase order to an overseas supplier in Tonbab: set the supplier's country, pick the currency and exchange rate, the delivery term (Incoterm), estimate import costs and record the supplier bill in its own currency."
section: trade
order: 2
updated: 2026-12-30
---

An import PO uses the same screens as any purchase order. The difference is the **Foreign Supplier / Import Cost** section and the **Delivery** tab. How to create, issue and print a PO in general is in [Purchase orders](/en/docs/operation/purchase-orders).

## 1. Set the supplier's country

Tonbab uses the supplier's country to decide whether a PO is an import.

1. Open the supplier in **Business Partners** and set its country.
2. If it is not set, Tonbab asks **Which country is {name} in?** when a quote is chosen or a PO is issued, with the reason for its guess, such as a Thai 13-digit tax ID or a quote in another currency.
3. Click **Save country**.

A supplier you pay in Hong Kong can ship from China. The goods' origin is set separately on the shipment and on each item.

## 2. Currency and exchange rate

On the PO edit page, in **Foreign Supplier / Import Cost**:

| Field | What it does |
|---|---|
| **Currency** | Set in the order header; it follows the supplier. |
| **FX Rate (1 unit → THB)** | Type it, or click **Auto FX** to fetch the latest Bank of Thailand selling rate. |
| **FX Source** and **FX Rate Date** | Record where the rate came from and its date. |

If you pay the supplier an advance and drop the bank transfer slip on the **Delivery** tab, Tonbab AI can read the rate from the slip. The PO then shows the slip rate for the paid part and the PO rate for the unpaid part. When a slip rate exists, Tonbab asks whether to **Use the slip rate**.

## 3. Delivery and Incoterm

Pick one of the two **Delivery** options:

- **Import (you clear customs)**: with a customs declaration, duty, import VAT and import charges.
- **Delivered duty paid** (DDP): the seller has paid the duty. No declaration, no import taxes. You can add one line for freight billed separately.

Then fill in:

- **Trade Term / Incoterm** and **Incoterms Location**, for example Port of Bangkok. If the term does not include insurance, Tonbab suggests adding an insurance line.
- **Country of Origin**, **Contract / Quote #** and **AWB / B/L #** if you have them.

## 4. Estimate the import costs

In the **Landed-cost charges** part of the edit page, add estimates one by one with **Add charge**, such as freight, forwarder fees and bank fees.

- Enter amounts before VAT. Recoverable input VAT is not counted in landed cost.
- Choose the **Freight Allocation Basis**: **Value**, **Weight** or **Both (50/50)**.
- Set **Packing Auto %** if the supplier charges packing as a percent of the invoice value.
- **Import parties** (optional): the customs broker, exporter of record or payment intermediary, when they differ from the PO vendor.

Estimates are edited on the PO edit page while the PO is a draft. Actual charges replace them later. See [Landed cost and duty](/en/docs/trade/landed-cost-and-customs-duty).

To compare quotes by landed cost before you order, see [RFQ price comparison](/en/docs/operation/rfq-price-comparison).

## 5. Send the PO to the supplier

- **PDF language** defaults to English for an overseas supplier or a foreign currency. You can switch it to Thai.
- Click **Send to supplier** to email the PO with its PDF.
- When the supplier replies, click **Record confirmation**, or **Paste supplier reply** and let Tonbab AI read the dates and quantities. Check every field, then save.

## 6. Origin per item and the CO request

On the **Delivery** tab, in **Origin & duty savings**, set each item's origin, the agreement you expect to use, and tick **CO requested** once you have asked the supplier, so the CO ships with the goods. Details are in [CO and FTA preferences](/en/docs/trade/certificates-of-origin-and-fta).

## 7. The supplier bill in a foreign currency

When the goods invoice arrives, click **Record supplier invoice** on the PO.

- The goods bill is in the PO currency at the PO rate, so its baht value matches the value received into stock.
- When you pay and enter the baht actually paid, Tonbab posts the exchange gain or loss.
- If the rate's date differs from the goods receipt date, the bill form shows a note to check it.

For payments, see [Purchases and payments](/en/docs/accounting/purchases-and-payments).
