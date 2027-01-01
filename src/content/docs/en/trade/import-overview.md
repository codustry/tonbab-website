---
title: "Importing in Tonbab: overview and flow"
description: "The import flow in Tonbab, from a purchase order to an overseas supplier through inbound shipments, customs declarations and landed cost, to certificates of origin (CO), FTA preferences and duty refunds."
section: trade
order: 1
updated: 2027-01-01
---

This page sums up importing in Tonbab and where each step happens. If you buy from overseas suppliers, read this page first, then open the page for each step.

## How Tonbab knows a purchase is an import

Tonbab looks at **the country of the supplier you pay**, not at the currency.

- The supplier is registered outside Thailand: the PO is an import PO and shows on the **Imports** page.
- A Thai supplier quoting in USD is a local purchase in a foreign currency, with no import costs.

If the supplier has no country yet, Tonbab asks before a quote is chosen or a PO is issued.

## The import flow in 9 steps

1. **Prepare the data.** Set the supplier's country in **Business Partners** and add HS codes to the products you import.
2. **Issue the import PO.** Pick the currency, exchange rate, delivery term (Incoterm) and estimated import costs.
3. **Set the origin and ask for the CO.** Say where each item comes from and which FTA applies, and tick that you asked the supplier for a CO.
4. **Create an inbound shipment.** Plan the journey, carrier, tracking numbers, weight and volume. Several POs can travel as one shipment.
5. **Record the actual charges.** Freight, forwarder fees, duty, bank fees. Drop the documents and let Tonbab AI draft the charges.
6. **Add the customs declaration.** Entry number, customs exchange rate, CIF value, HS lines, duty, import VAT and the customs receipt. Then link the CO to the declaration lines.
7. **Receive the goods.** Stock goes in at the estimated landed cost.
8. **Bill and close the costs.** Create a bill for each payee, then close the costs. Stock moves only by the difference between actual and estimated cost.
9. **Check missed preferences and claim refunds.** Use the Preference missed report and track refund filing deadlines.

## Where each step lives

| Step | Where | Guide |
|---|---|---|
| Supplier country | **Business Partners** (company record) | [Import purchase orders](/en/docs/trade/import-purchase-orders) |
| HS code | **Products** › **Customs tariff (HS code)** section | [Customs declarations](/en/docs/trade/import-declarations) |
| PO, currency, estimates | **Operation** › **Purchasing** › **Purchase Orders** | [Import purchase orders](/en/docs/trade/import-purchase-orders) |
| Shipments, receiving | **Operation** › **Purchasing** › **Imports** | [Inbound shipments](/en/docs/trade/inbound-shipments) |
| Actual charges, cost close | PO › **Delivery** tab | [Landed cost and duty](/en/docs/trade/landed-cost-and-customs-duty) |
| Customs declaration | PO › **Delivery** tab › **Customs declaration (ใบขน)** | [Customs declarations](/en/docs/trade/import-declarations) |
| Origin, CO, FTA | PO › **Origin & duty savings** and **Imports** › **Certificates of origin** | [CO and FTA preferences](/en/docs/trade/certificates-of-origin-and-fta) |
| Duty refunds | **Imports** › **Refund claims** | [Duty refund claims](/en/docs/trade/duty-refund-claims) |
| BOI privileges | Declaration line › **Privilege** | [BOI privileges on declarations](/en/docs/trade/boi-privileges) |

## The Imports page

Go to **Operation** › **Purchasing** › **Imports**. The page has two views.

- **Shipments**: a board of inbound shipments by stage, plus the POs that **Need a shipping plan**.
- **Purchase orders**: every import PO by stage, **Ordered** › **Shipped** › **Arrived / customs** › **Received** › **Costs closed**, with **Needs attention** filters such as **No customs entry**, **No forwarder bill** and **Not closed**.

People who can see foreign cost also get the **Duty savings** links to **Certificates of origin**, **Preference missed** and **Refund claims**.

## Permissions

- The Imports page needs permission to view purchase orders.
- Landed cost, COs, the Preference missed report and refund claims also need permission to see foreign cost. Without it, cost figures are hidden.
- Adding or changing charges needs the import cost permission. Closing costs also needs the accounting post permission.

See [Users, roles and permissions](/en/docs/getting-started/users-roles-permissions).

## Plans

Importing is on **every plan**, Starter included: import POs and inbound shipments, landed cost, the customs receipt with duty and taxes, the import certificate of origin register, duty refund claims and the missed FTA savings report.

Exporting is different: the Export pages are on Business and Enterprise, while the export tax side (0% VAT, ภ.พ.30 line 2, foreign-currency invoices and VAT refund tracking) stays on every plan. See [Exporting in Tonbab](/en/docs/trade/export-overview).

Not available yet: the BOI certificate register (it will be on Business and up) and BOI raw-material stock tracking (it will be an add-on). See [Plans and billing](/en/docs/getting-started/plans-and-billing).

## What Tonbab does not do

- **It does not file declarations with Thai Customs.** Tonbab is not connected to the Customs systems. You or your forwarder file as usual, then record the entry number and figures in Tonbab.
- **It has no built-in tariff table.** Duty rates come from what you confirm or from your company's past declarations. Tonbab links to the official lookups.
- **Some legal points are still to verify.** Where the app shows **to verify**, confirm with your forwarder or customs broker first.
