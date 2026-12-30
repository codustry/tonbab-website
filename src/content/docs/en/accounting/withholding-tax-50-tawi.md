---
title: "Withholding Tax, 50 Tawi, PND3 and PND53"
description: "Withhold tax when paying vendors; Tonbab numbers and prints the 50 tawi certificate and builds the monthly PND3, PND53 and PND54 attachments for filing."
section: accounting
order: 4
updated: 2026-12-30
---

In Tonbab you withhold tax when you record a payment to a vendor. Tonbab issues the withholding tax certificate (50 tawi) with its number and gathers the items into each month's PND3, PND53 or PND54 attachment.

> **Plans:** Accounting is included in every plan. See [Accounting overview](/en/docs/accounting/accounting-overview). Employee 50 tawi certificates from payroll are covered in [Payroll](/en/docs/people/payroll).

## Withhold tax when paying

1. Pay the bill under **Payments** or **Prepare payments**.
2. Under **Tax withheld from the vendor**, enter:
   - **On amount**: the tax base
   - **Filed on**: **ภ.ง.ด.3 (individuals)**, **ภ.ง.ด.53 (companies)** or **ภ.ง.ด.54 (paid abroad)**
   - **Type of income paid**, such as service, contract, professional, commission, rent, advertising, transport, insurance, royalty, interest, dividend, prize, or **Other (type your own)**
3. Post the payment.

The vendor needs a tax ID and address, or posting is blocked, with an **Edit vendor** button to fill them in. The tax base is required, and the tax withheld can't be more than the base.

## Print the 50 tawi

After posting, the certificate is numbered automatically. Click **Withholding tax certificate (50 ทวิ)** to print it or save a PDF for the vendor.

## See all withholding

**Withholding tax** › **WHT issued (50 ทวิ)** lists every payment that withheld tax. To withhold on something you pay on the spot, click **Create withholding tax**, which opens a new bill set to be paid immediately.

## Print or send many certificates at once

1. On **WHT issued (50 ทวิ)**, tick the certificates, up to 100 at a time.
2. Choose the **Paper size**: A4, or A5 (the same form scaled down).
3. Pick what to do:
   - **Print / PDF**: every certificate in one print run, so saving as PDF gives one file
   - **ZIP**: one PDF per certificate, named by certificate number and vendor
   - **One PDF**: all of them in one file
   - **Email vendors ({n})**: one email per vendor with that vendor's certificates as a PDF. Replies come to you.

Vendors without an email are shown on their row and in the confirm dialog, with an **Add email** link. They aren't sent anything. Certificates missing the vendor's tax ID or address are flagged before printing.

## Monthly filing

Go to **Tax filings**, pick the month and open the **ภ.ง.ด.3**, **ภ.ง.ด.53** or **ภ.ง.ด.54** tab.

- View the attachment for that form and download the CSV.
- For PND3 and PND53, click **e-Filing file** to download a file in the Revenue Department's Format กลาง V2.0, ready to upload in the RD's e-Filing.
- File on the Revenue Department's system.
- Come back and click **Mark as filed**, entering the filing date, amount paid and receipt reference.

Before you download, the **File for e-Filing** panel lists rows the RD would reject, such as a missing or invalid tax ID, a person's ID on PND53 (or a company's on PND3), no income type, or an address with no district, province or postcode. Fix them first. Characters the RD doesn't accept are replaced, and fields that are too long are cut, both with a warning.

Withholding on petty cash receipts is included in the PND3 / PND53 attachments in the month of the petty cash voucher.

The deadline is the 7th of the following month, with 8 more days for online filing. The CSV gives you the figures to check the filing; the upload file is the e-Filing file. If documents change after you mark a form filed, Tonbab warns you.

## Tax customers withheld from you

When a customer withholds tax from a payment to you, enter it on the receipt under **Tax withheld by the customer**. The total shows in the **Tax withheld from you** card on the tax filings page, for your corporate income tax filing.

### Track 50 tawi certificates from customers

You need the customer's certificate to credit this tax in your year-end PND50. **Withholding tax** › **WHT received from customers** lists receipts whose certificate hasn't come in yet:

- Cards for **Not yet received**, **Over 60 days**, and what's still missing for the accounting period you pick (PND50)
- Age chips: 0–30, 31–60, 61–90 and over 90 days
- Two views: **Receipts**, or **By customer**, with a **Copy request** button that copies a polite Thai request to send the customer your usual way. Nothing is sent from Tonbab.
- **Export** the list as CSV

When a certificate arrives, click **Record** and enter the **Certificate no.**, book number, date and, optionally, a PDF or photo.

## Tips

- Complete vendor details before paying, especially tax ID and branch.
- Lock the accounting period after filing so the figures don't change. See [Year-end close](/en/docs/accounting/year-end-close).
