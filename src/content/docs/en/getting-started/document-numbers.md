---
title: "Document numbers: the 2027 standard and your own prefixes"
description: "From 1 January 2027 every running document number in Tonbab is PREFIX + year + month + running number, such as PO2027010001. Older documents keep their numbers. Each company can change prefixes and digits in Settings › Document numbers."
section: getting-started
order: 4.5
updated: 2027-01-01
---

From **1 January 2027**, every running document number in Tonbab follows one pattern: **PREFIX + year + month + running number**. The first purchase order dated in January 2027 is **PO2027010001**, the next is PO2027010002, and February starts again at PO2027020001.

## How a number is built

| Part | Example | Meaning |
|---|---|---|
| Prefix | PO | The document type. 1 to 5 capital letters |
| Year and month | 202701 | Taken from the **document's own date**, not from the day you typed it |
| Running number | 0001 | Starts again at 1 every month. 4 digits by default (stock movements use 5) |

- Each document type has its own counter for each month.
- A number is never given twice. Numbers already used are skipped, even after an import.
- A document dated in a month that is closed in accounting can't get a new number. Reopen the month or pick another date. HR, payroll and POS documents are not affected.
- Once a purchase request, purchase order, goods receipt, delivery note, stock adjustment or stock transfer has a number (and is no longer a draft), it can't move to another month. To move it, cancel it and create a new one.

## Documents from before 2027 keep their numbers

No existing number changes. A document dated before 1 January 2027 keeps its old number, such as PO202600042, and credit notes and other papers that quote it still match.

Accounting documents (quotations, invoices, receipts, bills and the rest) already used year + month numbering, such as IV2026120013, so for them the change is small: only some prefixes change.

## New default prefixes from 2027

These are the defaults for documents dated from 1 January 2027. Each company can change them.

| Document | Before | From 2027 |
|---|---|---|
| Vendor return | VRTN | VR |
| Stock transfer | XFR | TR |
| Delivery note | DN | DO |
| Customer return | RT | SR |
| Retention | RT | RET |
| Commerce shipment | SHIP | SH |
| Commerce tax invoice | TAXINV | TX |
| POS shift | SHIFT | SFT |
| Expense claim | PEX | EX |
| Service order | SVC | SO |
| Billing note | BN | BL |
| Supplier credit note | PC | SC |

Petty cash stays **PC**, bills stay **PB** and receipts stay **RC**. So DN now always means a debit note, and PC always means petty cash.

**POS receipts are not part of this change.** Short tax invoices from a POS register (ภ.พ.06) keep their own running number per register, which never resets, as the Revenue Department's POS rules require.

## Change prefixes and digits

Go to **Settings** › **Document numbers**. The page lists every numbered document type, grouped by module (Accounting, Procurement, Import, Export, Inventory, Sales & logistics and so on). For each type you see the **Prefix**, the **Digits** and the first numbers in the new format.

1. Use **Search document types** to find the type, then click **Edit**.
2. Type the prefix: 1 to 5 capital letters A–Z. Each document type needs its own prefix.
3. Choose 4, 5 or 6 digits. 4 digits allow up to 9,999 documents a month.
4. Check the preview, then click **Save**. **Use default** puts the standard prefix back.

A change applies to new numbers only. Numbers already given never change. Only company admins can change prefixes; everyone else can open the page and read it. Every change is kept in the activity log with the old and new value.

If a month runs out of numbers, Tonbab stops and asks an admin to add a digit on this page. It never starts again from 1 in the same month.

The **Switch date** card at the top shows when the new format started, 1 January 2027. The switch has happened, so the date can no longer change.

## Note for accountants

- Tax invoice numbers only have to run in sequence. The Revenue Department allows numbering that starts again each month, and using more than one series at the same time. Old numbers are never renamed.
- Credit and debit notes must quote the original invoice number exactly. That is why documents dated before 2027 keep their old numbers.
- A short note in your VAT file that says the numbering format changed on 1 January 2027 makes the change easy to follow in an audit.
- POS short tax invoices (ภ.พ.06) keep their per-register numbers, as before.

## Related guides

- [Users, roles and permissions](/en/docs/getting-started/users-roles-permissions)
- [Sales documents](/en/docs/accounting/sales-documents)
- [VAT and PP30](/en/docs/accounting/vat-pp30)
