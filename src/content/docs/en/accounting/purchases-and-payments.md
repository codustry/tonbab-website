---
title: "Expenses, Vendor Bills and Payments"
description: "Record vendor bills, pay many vendors at once with withholding tax, and manage supplier advances and vendor credit notes in Tonbab."
section: accounting
order: 3
updated: 2026-12-30
---

The **Payables** group in Accounting records vendor bills and expenses, then pays them one at a time or many at once. Tonbab withholds tax and issues the 50 tawi certificate when you pay.

> **Plans:** Accounting is included in every plan. See [Accounting overview](/en/docs/accounting/accounting-overview).

## Record a bill or expense

1. Go to **Payables** › **Expenses and supplier invoices** and create a new one.
2. Pick the vendor and enter the vendor's invoice number, lines and VAT.
3. Choose the **Input VAT claim month**.
4. Issue it.

For a service where the vendor issues the tax invoice only when paid, tick **Service: the supplier issues the tax invoice when paid**. The VAT then waits as input VAT not yet due, and is claimed in the month of each payment. There's no claim month to choose.

On an issued bill, click **Pay** to pay now, or **Vendor credit note** if the vendor gives you credit.

The bill list opens on **Unpaid**, with **Overdue**, **Paid** and **All** views, filters (supplier, due date, amount, VAT, withholding tax) and sorting. A bill with no due date counts as due on its document date.

## Three-way match: bill, purchase order and receipt

A bill recorded from a purchase order is checked line by line against the order and what actually arrived. The bill page shows a **Three-way match (PO · receipt · bill)** panel.

- Goods lines compare the billed quantity (this bill plus earlier bills for the same line) with the quantity received, less vendor returns. The unit price is compared with the PO price.
- Service lines compare the billed amount with the accepted amount on the ใบตรวจรับงาน.
- Each line gets a status: **Matched**, **Within tolerance**, **Mismatch**, **No goods receipt**, **No acceptance (ใบตรวจรับงาน)** or **Not from the PO** (for example freight).

When you record a bill from a purchase order, each goods line starts at what was received and not yet billed, not the ordered quantity.

Set the rules under **Settings** › **Procurement** › **Three-way match**:

- **Quantity tolerance (%)**, **Price tolerance (%)** and **Or up to (THB)**. 0 means it must match exactly.
- **Block posting and payment of mismatched bills**. Off by default, so a mismatch is only a warning. When it's on, a mismatched bill, or one with nothing received, can't be posted or paid until someone with accounting manager rights uses **Override with a reason**. The override is logged.

**GRNI open items** under Reports has a **Match** column, so you can see which purchase orders have bills that don't match.

## Prepare payments (pay many bills at once)

1. Go to **Prepare payments**. Unpaid bills are grouped by vendor.
2. Filter by **All unpaid**, **Due or overdue** or **Due within 7 days**.
3. Tick the bills to pay, or **Select all shown**.
4. Click **Pay {n} vendors and post**. Tonbab posts one payment voucher per vendor.

Withholding tax on a bill is deducted when that bill is paid in full here.

## Pay one at a time

On the **Payments** screen:

1. Choose **Paid from**.
2. Enter any **Bank fee on top**.
3. If you withhold tax, fill in **Tax withheld from the vendor**. See [Withholding tax](/en/docs/accounting/withholding-tax-50-tawi).
4. For services from abroad, enter the PP36 base.
5. Click **Pay and post**, then **Print voucher**.

## Supplier advances

For deposits or payments made before you receive the bill:

1. Go to **Supplier advances**, click **Pay advance**, optionally link a purchase order, then **Record advance payment**.
2. When the bill arrives, open the advance and click **Apply advance** against it.
3. If applied by mistake, click **Undo**.

The **Not yet used** tab shows advances not yet applied to any bill. Only an unused advance can be voided. Set the advance account under **Posting accounts** first.

## Vendor credit notes

Create one from an issued bill to reduce what you owe after a return or discount. The physical return is recorded separately on the goods receipt with **Return to vendor**. See [Goods receipt](/en/docs/operation/goods-receipt).

## What you owe

**Receivables / payables ageing** under Reports shows outstanding payables by age.

## Staff expense claims

Expenses paid by staff go through **My expenses** in People and are approved under **Expenses** in Operation.

## Petty cash

Receipts paid from **Petty cash** (under **Cash & tax**) that carry VAT or withholding tax are included in the PP30 input VAT report and the PND3 / PND53 attachments, in the month of the voucher.

Input VAT from these bills flows into the [PP30](/en/docs/accounting/vat-pp30) reports.
