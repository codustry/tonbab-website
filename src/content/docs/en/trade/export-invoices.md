---
title: "Proforma and commercial invoices for export"
description: "Add export details to a quotation or invoice: Incoterm, ports, consignee and notify party, payment terms, shipping marks, T/T bank details, and HS code, origin and weights per line. Print a proforma invoice or a commercial invoice in English or Thai."
section: trade
order: 9.5
updated: 2026-12-31
---

An overseas buyer needs more than a normal invoice. They need the Incoterm, the ports, who receives the goods, and the HS code and weight of each line. In Tonbab you add these on the **Export** card of the sales document, then print the same document as a proforma invoice or a commercial invoice.

> **Plans:** Business and Enterprise (Export). On a smaller plan the card explains what Business adds, and the invoice still works as usual. 0% VAT is on **every plan**. A document that already has export details keeps them after a downgrade. See [Exporting in Tonbab](/en/docs/trade/export-overview).

## Where the Export card appears

The **Export** card sits under the customer on a **quotation**, **invoice**, **credit note** or **debit note**. It opens by itself when the customer's country isn't Thailand or the currency isn't THB. A Thai customer billed in baht sees nothing new.

New cards start with the defaults from **Export settings**: usual Incoterm, port of loading, transport and bank details for T/T. The destination country comes from the customer.

## What you fill in

- **Incoterm** and **Named place**, for example FOB Laem Chabang
- **Shipped by**: sea, air, land, courier or multimodal
- **Terms of payment** and **Payment details**
- **Buyer's order no.**
- **Port of loading**, **Port of discharge**, **Final destination**, **Country of destination** and **Country of origin**
- **Ship from** and **Ship by**: on a quotation only
- **Consignee** and **Notify party**: **Pick a company**, or type a name and address
- **Shipping marks**
- **Bank details for T/T**: printed instead of your usual bank accounts list
- **Declaration**
- **VAT 0% wording**: leave it blank to print the standard wording for exports of goods (Revenue Code section 80/1(1))

Under **HS codes, origin and weights**, each line has **HS code**, **Origin**, **Net kg** and **Gross kg**, with **Total weight (kg)** at the bottom. **Fill from products** copies them from each product. Weights follow the line's unit and quantity until you type over them. If Tonbab can't convert a unit, the weight stays blank rather than guessed. Products without an HS code get a link: **Suggest HS codes with Tonbab AI**.

Tonbab warns you about a sea-only Incoterm (such as FOB) used with air freight, about EXW (FCA usually works better for exporters), about gross weight below net weight, and about lines with no HS code.

## Proforma invoice

On a quotation, tick **Print as a proforma invoice**. Buyers use it for their import permit, a letter of credit or an advance payment. It keeps the quotation number, posts nothing and is not a tax invoice. When you ship, raise the invoice from the quotation. The export details come along.

## Commercial invoice

An invoice, credit note or debit note with export details prints as a commercial invoice. A VAT invoice prints as **COMMERCIAL INVOICE / TAX INVOICE**. Each line shows its HS code, origin and net and gross weight, and item rows don't split across pages.

Print with the usual **Print** or **PDF** buttons. The paper follows the document's **Language** setting (English or Thai, Thai with the Buddhist year) and shows your company logo.

Export details also carry over when you copy a document or raise one from a quotation or proforma. An invoice raised from a delivery note takes the buyer's PO from the delivery note and the line details from the products.

## 0% VAT

When a VAT document goes to a foreign customer and still has 7% lines, Tonbab suggests 0%: **This looks like an export sale: VAT 0% may apply**. Nothing changes until you click **Set the lines to VAT 0%**. Please verify with your accountant or customs broker.

## Export shipment

In the **Export shipment** section, choose **Add to a shipment** to put the invoice on an open [export shipment](/en/docs/trade/export-shipments). The vessel, B/L number and export declaration then print on the commercial invoice.

## Who can edit

Anyone who can edit the document can edit its export details, and so can staff with **Manage export shipments and documents** who can see the document. Export fields and HS codes can still be corrected after the document is issued. Amounts and VAT stay locked.

## Not yet

- Proforma works on quotations only.
- The standard 0% wording is waiting for a CPA review. You can change it on each document.

## Related guides

- [Exporting in Tonbab](/en/docs/trade/export-overview)
- [Packing lists and shipping marks](/en/docs/trade/packing-lists)
- [Sales documents](/en/docs/accounting/sales-documents)
- [VAT refunds](/en/docs/accounting/vat-refunds)
