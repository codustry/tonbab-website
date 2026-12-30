---
title: "Sales Documents and Tax Invoices"
description: "Issue quotations, invoices, tax invoices, receipts, cash sales, and credit and debit notes in Tonbab Accounting, then take payment."
section: accounting
order: 2
updated: 2026-12-30
---

All sales documents are under **Receivables** in Accounting. They link in a chain, from quotation to invoice or tax invoice to receipt, and Tonbab posts to the books automatically when a document is issued.

> **Plans:** Accounting is included in every plan. See [Accounting overview](/en/docs/accounting/accounting-overview).

## Document types

| Document | Use it to |
|---|---|
| Quotation | Quote a customer (issued only here, one numbering series). New quotations hold their price for 30 days by default |
| Billing note | Collect amounts due for billing |
| Invoice / tax invoice | Bill the customer; a tax invoice for VAT-registered companies. Numbers start with IV |
| Receipt | Record payment received |
| Cash sale | Sell and get paid in one document |
| Credit note / debit note | Correct an invoice already issued |

## Issue a document

1. Open the menu for that document type and click **New {type}**, for example **New cash sale**.
2. Pick the customer and enter lines, prices and VAT.
3. Click **Save and issue**, or **Issue and post** for types that post to the books.

Drafts can be removed with **Delete draft**. Issued documents have **Send**, **Print**, **PDF** and **Void** (which needs a reason and a reversal date). Print, PDF and send sit right above the document. A document that already has follow-on documents can't be edited or voided.

Dates are typed as dd/mm/yyyy, or picked from the calendar. Type **t** for today.

### Document numbers

- A voided document keeps its number for good.
- A deleted draft quotation gives its number back only if it was the latest in its series. Otherwise the gap stays.
- Tax and accounting documents can't be deleted once they have a number.
- Invoices brought in from FlowAccount as INV… are renumbered IV…. The old number shows as **Previous system no.** and still finds the invoice in search.

### Lines link to your products

A line with a product links to it: click it to **Open the product and its stock**. Imported text lines are matched by the barcode typed in the line, when exactly one product has that barcode. Each line shows the stock on hand and how much is free.

## Full tax invoice checklist

On VAT invoices, credit notes and debit notes, a **Full tax invoice** checklist sits beside the totals. It lists **What the Revenue Code (s. 86/4) requires** and updates as you type:

- **Seller (your company)**: name, address, tax ID and branch, from your company details
- **Buyer**: name and address. Tax ID and head office or branch are needed when the customer is VAT-registered
- **Document**: date, and every line has a description and a quantity

Each gap has a **Fix** button that jumps to the field. Once nothing is missing, the panel folds to **Complete**. If required items are missing, Tonbab won't issue the tax invoice. It saves the draft and tells you what to fill in.

### Look up a customer by tax ID

When you type a valid 13-digit tax ID for a new customer, Tonbab checks the Revenue Department's VAT register. If it finds the business, it shows **Found in the VAT register** with the name, branch and address. Click **Fill in these details** or **Not now**. You can also click **Look up by tax ID** yourself.

## From quotation to payment

On a quotation the customer hasn't declined:

- record the outcome with **Customer accepted** or **Customer declined**
- **Create billing note**
- **Invoice / deposit** or **Create tax invoice** (VAT companies); you can bill in instalments
- **Receive payment / receipt** straight away

**Billing progress** shows how much has been billed and how much is left.

## Take payment and issue a receipt

1. On an unpaid invoice, click **Receive payment / issue receipt**.
2. Choose **Received into** and the **Method**, and enter any **Bank / gateway fee deducted**.
3. If the customer withheld tax, enter it under **Tax withheld by the customer**.
4. Click **Receive and post**, then **Print receipt**.

If the customer pays more than the invoices, enter the full **Amount received**. The extra is kept as a credit for that customer (see Customer deposits and credits below).

Payment statuses: Unpaid, Partly paid, Paid and Overdue. An open invoice with no due date counts as due on its document date. See everything outstanding under **Receivables / payables ageing**.

## Find invoices fast

The invoice and cash sale lists open on **Unpaid**. The other views are **Overdue**, **Paid** and **All**, with **Partly paid** under **More**.

- **Filters**: customer, branch, salesperson, **Overdue by** (1–30, 31–60, 61–90, over 90 days), due date, amount, VAT, withholding tax and **Source** (made in Tonbab or imported)
- **Sort**: document date, due date, outstanding, amount, customer or document number
- Applied filters show as chips. Click **Clear all** to reset.

Tonbab remembers your view, filters and sort for each list. The CSV export follows the same filters.

## Customer deposits and credits

Go to **Customer deposits & credits** (under **Advances & reimbursements**).

### Take a deposit before delivery

1. Click **Receive deposit**.
2. Pick the customer and, if you like, the quotation under **For quotation**.
3. Choose whether it's for **Goods** or **Services**, the amount, and **Received into**.
4. Tick **Charge VAT 7% on this deposit** if the deposit is part of the price. Leave it off for a security deposit that isn't.
5. Click **Post deposit**. It prints as a deposit receipt, with a tax invoice when VAT is charged.

On the final draft tax invoice, open the **Customer deposits** panel and click **Deduct**. The deposit comes off before VAT, so VAT is charged only once. A VAT deposit can only be taken off a draft tax invoice. To give one back, issue a credit note.

### Overpayments and unused credit notes

Overpayments and the unused part of credit notes are listed on the same page. Open one and choose:

- **Set against invoice**: use it on another open invoice of the same customer
- **Refund**: pay it back, with a reason

Every use can be undone with **Undo**, which posts a reversal. Receivables ageing and the customer statement show the credits you still hold for each customer.

## Credit and debit notes

Credit and debit notes are created from the invoice they correct. Open the invoice and click **Credit note** or **Debit note**. A credit note can't exceed the invoice.

## Quotations from CRM and approval

Sales staff create quotations from a deal with **Create numbered quotation**. The validity is filled in from **Quotation validity (ยืนราคา)** under **Document settings** (30 days unless you change it), and you can still change it on each quotation. Lapsed quotations no longer count as waiting for the customer. Below sales manager, the quotation waits for approval, and an approver clicks **Approve and issue**. Import past quotations with **Import** on the quotations list.

## Document language

Choose Thai or English per document, to issue English documents to foreign customers.

## Not yet supported

Electronic tax invoices (e-Tax Invoice) sent to the Revenue Department aren't supported yet.

Output VAT from these documents flows into the [PP30](/en/docs/accounting/vat-pp30) reports.
