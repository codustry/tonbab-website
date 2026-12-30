---
title: "Purchase Orders (PO) for Goods and Services in Tonbab"
description: "Create purchase orders from a PR or as a spot buy, get them approved, send them to the supplier by email, record the supplier's confirmation and track late orders."
section: operation
order: 3
updated: 2026-12-30
---

A purchase order (PO) is the document you send to a supplier. Tonbab recommends creating POs from approved purchase requests, so the price, supplier and approval stay linked, but you can also create a spot-buy PO. One PO can hold goods lines, service lines and fee lines.

## Create a purchase order

**Recommended:** on an approved purchase request, click **Generate POs**. Tonbab creates one draft PO per supplier. Each line keeps the need-by date from the PR, and the PO's **Expected Delivery** starts on the earliest line date (or today plus the supplier's lead time when no line has a date). Every date stays optional and you can change it.

**Spot buy:**

1. Go to **Operation** › **Purchasing** › **Purchase Orders** and click **New PO** (or choose **Source from a Purchase Request (recommended)**).
2. Pick the supplier and set **VAT Type** to **VAT 7%** or **Non-VAT**.
3. Pick the **Department / Cost center**. A PO from a PR starts on the PR's department.
4. Add lines, then click **Create PO (Draft)**.

## Goods, service and fee lines

- **Goods** have a product code and go into stock when received.
- **Service / labor** lines, such as installation or contracted work, have no product code and don't go into stock. Their cost is recorded when they are received.
- **Fee** lines (**Add fee**) are for shipping, delivery, installation or another fee on a baht PO. Pick the **Fee type**. Fee lines are never received into stock. Import fees are recorded on the shipment instead.
- Tick **Free item (FOC)** when the supplier gives a line at no charge (for example buy 10, get 1 free). It enters stock at cost 0. A line at 0 that isn't ticked counts as having no price, and the PO can't be sent for approval or issued until it is priced.

If a service line isn't linked to a job, Tonbab warns that its cost won't be attributed to any job. See [Job costing](/en/docs/operation/job-control-costing).

With cost access, each line shows **Last paid** for that product from that supplier, and how much the price changed against the previous purchase.

## Approval

On every plan, a PO made from an approved PR can be issued under that PR's approval. A buyer who can create or edit POs may issue it too, as long as every line comes from the approved PR and still matches it. The PO shows **You can issue this PO: every line is covered by an approved purchase request.**

The PO goes back to an approver when it goes beyond what the PR approved: a different item, a line not from the PR, more quantity, or a higher price. Lowering a quantity or price is fine, and so are changes to dates, warehouse or notes. The PO lists the reasons under **Needs approval again because:**.

When a PO needs approval:

1. Click **Send for approval**. The PO stays a draft and can't be edited, received or billed while it waits.
2. The approver approves or rejects it (a rejection needs a reason) from the PO or the **Approvals** page.
3. To change it, click **Withdraw**, edit, and send it again.

Nobody approves their own PO, except the owner and admins when the company allows it. See [Purchase requests](/en/docs/operation/purchase-requests).

### Approval by amount and price tolerance

> **Plans:** Business and Enterprise. Standard can add approval rules as an add-on.

In **Settings** › **Procurement**:

- **PO approval threshold (THB, excl. VAT)**: a PO below it is issued without approval and marked **Auto-approved under {threshold}**. At or above it, an approver approves first, unless the PR approval already covers it. Leave it empty for no PO approval.
- Fee lines on a PO from an approved PR don't need extra approval while the total fees are below this threshold.
- **PO price tolerance against the approved PR**: lets a PO from an approved PR be issued when prices went up only a little. Set **Total increase allowed (%)**, an optional **Total increase allowed (฿)** cap (the lower of the two applies) and a **Per-line limit (%)**. The increase is counted across every PO from the same PR lines. 0% turns it off. More quantity, a different item or a line not from the PR always needs approval. A PO issued within the tolerance shows **Covered by the PR approval within the price tolerance**.

## Issue and print the order

1. Check the draft. Change it with **Edit**.
2. Click **Issue PO**. The status becomes **Issued**.
3. Click **Print / PDF** to print it or save a PDF.

**PDF language** picks Thai or English. It starts on Thai for a supplier in Thailand and English for a supplier abroad.

Before the first PO to a supplier is issued, the supplier needs a country. If it's missing, Tonbab asks for it right on the PO.

## Send the PO to the supplier

1. On an issued PO, click **Send to supplier**.
2. Pick a supplier contact with an email, or choose **Another address…** (up to 5).
3. Tick **Attach the PO as a PDF** (on by default) and add a **Message (optional)**.
4. Click **Send**.

The email goes from no-reply@tonbab.com in your company's name. You are copied, and replies come to you. Every send is listed in the **Supplier timeline**. You can **Send again** later.

## Supplier confirmation and late orders

When the supplier confirms, click **Record confirmation** and enter the **Supplier confirmed date**, and per line the confirmed quantity and date if you have them. Or click **Paste supplier reply**: paste the supplier's email and Tonbab AI fills in the form (1 AI credit, not charged if nothing usable is found). Nothing is saved until you click **Save confirmation**.

The PO shows **Confirmed** or **Not confirmed**. An open PO past its due date (the supplier's confirmed date, else the expected delivery date) shows a **Late {n} d** badge on the PO and the PO list. No reminder is sent.

## PO statuses

| Status | Meaning |
|---|---|
| Draft | Still editable (or waiting for approval) |
| Issued | Sent to the supplier, waiting for goods |
| Partially Received | Some goods have arrived |
| Fully Received | Every line received |
| Closed / Cancelled | Finished or cancelled |

Cancel a PO with **Cancel** and undo that with **Revert Cancel**. To change an issued PO, use **Revert to Draft**, or **Request Revert** if you can't do it yourself.

## Receive goods into stock

Click **Receive into stock** on the PO to open a goods receipt with the lines filled in. See [Goods receipt](/en/docs/operation/goods-receipt).

## Supplier bank accounts

The supplier's page has **Bank accounts**, where you record the accounts you pay. The form follows the bank's country (for example Thai bank and account number, IBAN and BIC, or US routing number) and checks the format.

- **Add from document**: drop a payment-information sheet, invoice or photo, or paste the text of an email or chat. Tonbab AI fills in the form (1 AI credit) and flags what the document doesn't show. You check it and click **Save bank account**.
- Every change is recorded, and everyone who pays suppliers is notified. People who can't pay suppliers see only the last 4 digits.
- When a supplier bill is read by Tonbab AI and its bank account differs from the record, the bill shows **Bank details on this document differ from the supplier record**. For 30 days after an account is added or changed, the payment screens remind you to confirm with the supplier on a number you already know.

## Import purchase orders

A PO set to **Import (you clear customs)**, or one on an inbound shipment, has a **Delivery** tab for the shipment, the customs declaration, import charges and the cost close. See [Importing in Tonbab](/en/docs/trade/import-overview) for the whole flow.

Other POs from an overseas vendor have an **Actual Import Costs** section for the freight, duty and clearance you actually pay.

1. Click **Add actual charge** for each invoice as it arrives.
2. When all charges are in, click **Finalize cost card**.
3. To change it later, click **Re-open cost card**.

Tonbab uses these figures for the landed cost of the goods received. The estimate made during sourcing is on [RFQ price comparison](/en/docs/operation/rfq-price-comparison).

## Document chain lock

A later document locks the one before it. Once goods are received on a PO, the PO can't be edited until those receipts are reversed or cancelled. Undo in this order: goods receipt › purchase order › purchase request.

## Subcontract service POs

A production order set to **Subcontract** creates a **Subcontract service PO** automatically. You can't edit it directly, and it is received through the production order. See [Production orders and BOM](/en/docs/operation/work-orders-and-bom).
