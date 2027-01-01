---
title: "Full Tax Invoice Requests by QR"
description: "Customers scan the QR on their receipt to ask for a full tax invoice and choose email, post or pickup. Accounting approves each request in an inbox, then emails the PDF or records the post tracking number."
section: commerce
order: 5.5
updated: 2027-01-02
---

A customer who paid at your shop and needs a full tax invoice (ใบกำกับภาษีเต็มรูป) can ask for it themselves. They don't have to call the shop or wait at the counter. They scan the QR on the receipt, fill in the buyer's details, and your accounting team approves the request.

> **Plan:** every plan. Your company must be VAT-registered, and full tax invoice requests must be on.

## What the customer sees

1. The receipt (printed 58 mm / 80 mm slip or e-receipt) has a QR and a short code. Scanning it opens the order page. No login is needed.
2. They tap **Need a full tax invoice?** and fill in:
   - **Individual** or **Company**. A company needs its 13-digit tax ID. Tonbab checks the check digit, and **Look up by tax ID** can fill in the name and address. An individual may leave the ID empty.
   - Name, branch (head office or branch number), the address for the invoice, and email.
3. They choose how to get the invoice:
   - **Email (PDF)**: sent to the email above once approved. The email is then required.
   - **By post**: the paper invoice is mailed, to the invoice address or to another name, phone and address.
   - **Pick up at the shop**.
4. After sending, the same page shows the status: request received → invoice issued → emailed / posted (with the Thailand Post tracking link) / picked up.

The form is open for **30 days** after the sale by default, until the end of that day in Bangkok time. Change it under **Commerce › Commerce Settings › Order tracking page** (1–90 days). Each order can have only one open request. The page limits how often one phone or one order can send, to stop spam. When bot protection (Cloudflare Turnstile) is switched on for your Tonbab service, the customer may be asked to tick a box before sending. If the check can't load, the request still goes through.

## The accounting inbox

Go to **Accounting › Sales › Invoices & cash sales › Tax invoice requests**. Commerce users open the same list from **Commerce › Tax invoice requests**.

| Tab | What's in it |
|---|---|
| Pending | New requests waiting for approval |
| To deliver | Issued invoices not yet emailed, posted or picked up |
| Issued / Rejected / All | History |

Open a request to see the buyer exactly as it will print, the delivery choice, the sale (with the abbreviated invoice number and sale date), and any earlier requests for the same order.

Only people with **Approve tax-invoice requests** (accounting, by default) see the approve and reject buttons. Sales and other staff can open the request and follow its status.

- **Approve and issue** creates the full tax invoice with your next tax invoice number, linked to the original sale. An order never gets two full tax invoices. If it already has one, approving links that invoice and no new number is used.
- **Reject** asks for a reason, which the customer sees. They can then send a corrected request.

### Dates and VAT months

A full tax invoice that replaces an abbreviated one is **dated on the original sale date** (Revenue Department Por. 86/2542 item 25). The printed invoice shows that date, **Replaces abbreviated invoice** with its number, and **Issued on** with the day accounting actually issued it. The invoice number is the next one in your tax invoice sequence on the day it is issued.

In the VAT report:

- The VAT stays in the **sale month**, and the amount doesn't change.
- The sales report of the month you **issued** the invoice gets a note line with no amount: "Abbreviated tax invoice … cancelled; full tax invoice … issued, dated …".

If the ภ.พ.30 for the sale month is already marked as filed, Tonbab asks you to tick a confirmation before issuing. Check with your accountant.

## Delivering the invoice

On an issued request:

- **Send PDF by email**: sends the full tax invoice PDF (with your company logo) to the buyer's email, or to another address you type. You can send it again.
- **Record as posted**: enter the carrier (Thailand Post by default), the tracking number and the date. The customer sees the tracking link on their order page. You can correct it later.
- **Record as picked up**: when the customer collected the paper invoice.

Nothing is emailed automatically unless you turn on auto-approve (below).

## Auto-approve (off by default)

Under **Commerce › Commerce Settings › Order tracking page**, **Approve requests automatically** issues the invoice as soon as a request arrives, and emails the PDF if the customer chose email. It is set per company. A sale in a month whose ภ.พ.30 is already filed always waits for accounting.

## Who can do what

| Permission | Can |
|---|---|
| See tax-invoice requests | See the inbox and requests |
| Deliver tax-invoice requests | Email the PDF, record post and pickup |
| Approve tax-invoice requests | Approve (issue) or reject a request |

By default, **Approve** is held by admins and accountants only. **See** and **Deliver** are held by admins, managers, accountants, sales and sales support. Change them under **Settings › Roles**.

## API and AI assistants

The Tonbab API and MCP connector can list and read requests (`list_tax_invoice_requests`, `get_tax_invoice_request`). Approving and emailing stay in the app, behind a person's click.
