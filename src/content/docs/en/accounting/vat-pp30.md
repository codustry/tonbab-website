---
title: "VAT and PP30: Output and Input Tax Reports"
description: "Prepare your PP30 VAT return in Tonbab with output and input VAT reports, CSV downloads, mark-as-filed and PP36 for foreign services."
section: accounting
order: 5
updated: 2026-12-30
---

The **Tax filings** page gathers the figures for your PP30 VAT return from the month's sales documents and purchase bills, with output and input VAT reports. The VAT tabs only appear for VAT-registered companies.

> **Plans:** Accounting is included in every plan. See [Accounting overview](/en/docs/accounting/accounting-overview).

## Open the PP30 page

1. Go to **Cash & tax** › **Tax filings**.
2. Choose the month with **Previous month** / **Next month**.
3. Open the **ภ.พ.30 (VAT)** tab.

## The figures

- **Sales** and output VAT, from tax invoices issued in the month
- **Purchases with claimable VAT** and input VAT, from bills whose **Input VAT claim month** is this month
- The result: **VAT to pay** or **VAT credit to carry forward**

What else goes in:

- Petty cash receipts with VAT, in the month of the petty cash voucher
- Service VAT on bills marked **Service: the supplier issues the tax invoice when paid**, in the month of each payment (shown as **VAT due on payment**)
- VAT on customer deposits, in the month the deposit was received
- Import VAT paid to customs, shown with its customs value

## Tax reports

- **Output VAT report**
- **Input VAT report**

Download each as CSV (UTF-8) to open in Excel. These are figures to prepare the filing, not a file to upload to the Revenue Department directly.

## Mark as filed and post the VAT settlement

After filing on the Revenue Department's system, come back to the **ภ.พ.30 (VAT)** tab:

1. Check **Excess tax carried forward (item 10)**. Tonbab fills it from last month's PP30, or from the VAT refundable balance in your books if last month wasn't settled in Tonbab. You can change it.
2. If you filed late, fill in **Filed late? Surcharge and penalty**.
3. If there's excess tax, choose **Carry it to next month** or **Ask for a cash refund**.
4. Leave **Post the VAT settlement** ticked. It clears output VAT against input VAT and moves the difference to VAT payable or VAT refundable. Untick it if you post this voucher yourself.
5. If there's tax to pay, choose **Paid from**: a bank account posts the payment on the filing date, or pick **Paid outside Tonbab (no payment voucher)**.
6. Click **Mark as filed** (or **Mark as filed and paid**).

Items 10 to 16 also print on the PP30 PDF. The settlement needs three posting accounts (VAT payable, VAT refundable, tax penalties). If one is missing, the page lists it with a link to set it.

If documents change after filing, Tonbab warns you. If you marked it by mistake, click **Undo**, which reverses the settlement and the payment.

You can also jump to this form from the tax rows in the accounting home's to-do list with **Mark as filed**.

PP30 is due by the 15th of the following month, with 8 more days for online filing.

## PP36 for foreign services

If you pay for services from an overseas provider (such as software or online ads), enter the PP36 base when paying, then see the totals on the **ภ.พ.36** tab of the tax filings page.

## Lock the period after filing

After filing PP30, lock that month under **Posting periods** › **Lock** so nobody changes documents behind figures you've already filed. If you must change something, use **Reopen**.

## Check before filing

1. Every tax invoice in the month is issued, with no drafts left.
2. Bills with tax invoices have the right input VAT claim month.
3. Credit and debit notes for the month are issued.
4. Compare with the output and input VAT accounts in the **Trial balance**.

For an overview of all taxes, see [Thai tax and labour compliance](/en/docs/thai-compliance/thai-tax-and-labour-compliance).
