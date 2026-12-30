---
title: "Customs declarations: duty, import VAT and HS codes"
description: "How to record an import declaration (ใบขนสินค้าขาเข้า) in Tonbab: entry number, customs exchange rate, CIF value, HS lines, duty, excise, import VAT, the customs receipt for the VAT return (ภ.พ.30), and one declaration covering several POs."
section: trade
order: 5
updated: 2026-12-30
---

The customs declaration in Tonbab is the one place for the entry number, customs exchange rate, CIF value and HS lines. One declaration can cover several POs.

Tonbab does not file the declaration with Thai Customs. You or your forwarder file as usual, then enter the figures from the declaration and receipt here, or drop the customs receipt in **Documents** and let Tonbab AI read it.

## Add a declaration

1. Open the import PO, **Delivery** tab, **Customs declaration (ใบขน)** section.
2. Click **Add a declaration** when customs releases the goods.
3. Fill in the header.

| Field | What to enter |
|---|---|
| **Entry no.** | The number on the import declaration. |
| **Entry passed date** | The date the entry passed customs. |
| **Customs FX rate** | The rate Customs used on the declaration. |
| **Customs value (THB)** | The CIF value in baht. |
| **Import VAT (THB)** | The import VAT on the receipt. |
| **Customs receipt no.** and **Receipt date** | The receipt is the tax invoice for import VAT. |

4. Under **Taxes on the declaration**, enter **Import duty (THB)**, **Excise tax (THB)**, **Interior tax (THB)** and **Other taxes and fees in the VAT base (THB)**. A blank field uses the total of the HS lines.
5. Add **HS lines** with **Add a line**. Each line has **HS code**, **Description**, **Quantity**, **CIF (THB)**, **Duty %**, **Duty (THB)**, **VAT (THB)**, **Excise** and **Interior tax**.
6. Click **Save**.

## Import VAT check

Tonbab checks the import VAT against 7% of the base.

**Import VAT base = CIF + import duty + excise + interior tax + other taxes and fees**

- Within 1 baht: **The import VAT matches 7% of the base.**
- More than that: Tonbab shows the difference and asks you to check the CIF value, duty and taxes against the declaration.
- Without a CIF value or import VAT, it asks you to enter them first.

The check is a warning. It does not block saving.

## Import VAT on the purchase-tax report (ภ.พ.30)

- The customs receipt is the tax invoice for import VAT. The customs bill takes the receipt number and date, or the entry number and date if there is no receipt.
- The purchase-tax report shows the receipt number and uses the base stored on the declaration, when the declaration's VAT matches the VAT on the bill.
- Claimable import VAT is not part of the goods cost.

See [VAT and ภ.พ.30](/en/docs/accounting/vat-pp30).

## One declaration, several POs

- On the other PO, use **Link an existing declaration by its entry number** and click **Link**.
- Enter **This order's share %** and click **Save share**. The card shows how many orders the declaration covers and this order's percent. Shares cannot add up to more than 100%.
- **Remove from this order** takes the declaration off the PO without deleting it.

## HS codes on products

Put the HS code on the product, so duty can be estimated before the goods arrive.

1. Open the product, **Customs tariff (HS code)** section.
2. Enter the **HS code (พิกัดศุลกากร)**: 8 digits (AHTN), for example 8215.20.00, with an optional statistical suffix.
3. Enter the **Default duty rate (%)**, **Tariff description** and **FTA privilege (สิทธิ FTA)** (a note, such as ACFTA Form E).

Help to find codes:

- **Tonbab AI: suggest HS code** on a product, or **Suggest HS codes for all** on the product list. It uses AI credits and saves nothing until you pick a code. Check with your shipping agent or Customs before filing.
- When a declaration used a different code, Tonbab suggests **Customs entry {ref} used {code}**. Click **Use it** or **Dismiss**.

Only goods you import and clear through customs yourself need a code. DDP goods don't.

## Next

After the declaration, set the origin, CO and duty rates of each HS line in [CO and FTA preferences](/en/docs/trade/certificates-of-origin-and-fta).
