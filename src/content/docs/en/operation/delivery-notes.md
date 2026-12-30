---
title: "Delivery Notes (DN): Issue Stock and Ship to Customers"
description: "Create delivery notes, pack, issue stock and ship, create backorders, confirm delivery with proof, print customer part codes and record customer returns."
section: operation
order: 7
updated: 2026-12-30
---

A delivery note (DN) ships goods to a customer and takes them out of stock. If you ship less than ordered, Tonbab creates a backorder automatically. Delivery notes also drive the [pack station](/en/docs/commerce/pack-station).

## Create a delivery note

1. Go to **Operation** › **Logistics** › **Deliveries** and click **New Delivery Note**.
2. Pick the customer and enter their PO number if you have one.
3. Add lines and choose **Ship from** for each.
4. For consignment or a dealer warehouse, choose the destination warehouse.
5. Click **Create DN (Draft)**.

## Packing (optional)

If your warehouse packs before shipping:

1. Click **Start packing**. Stock is reserved.
2. Pack the goods (on a computer or at the pack station).
3. Click **Mark packed**, then **Close pack**.

To cancel packing, click **Void pack**.

## Issue and ship

1. Click **Issue & Ship**.
2. Pick the warehouse for each line, and the serials or lot for tracked products (Tonbab suggests the lot nearest expiry first).
3. Confirm. Stock is taken out immediately.

If you ship less than ordered, Tonbab shows **Backorder created:** with the backorder number for the next shipment.

## Confirm delivery

When the customer receives the goods, click **Mark Delivered** and attach **Proof of delivery**, such as a photo of the signed slip. Your company can require proof every time or make it optional.

## Print

Click **Print / PDF** to print or save a PDF.

## Statuses

| Status | Meaning |
|---|---|
| Draft | Stock not issued yet |
| Packing / Packed | Being packed or packed |
| Issued / Partially Issued | Stock issued in full or in part |
| Delivered | Customer confirmed receipt |
| Closed / Cancelled | Finished or cancelled |

## Reverse a stock issue

If stock was issued by mistake, click **Revert issue** to return it to the warehouse. Users without that permission send a request to the **Approvals** page instead.

## Customer part codes and our vendor code

Some customers, often factories, order with their own part codes and need our vendor number on every invoice. Turn on **Use customer part codes** in **Settings** › **Customer part codes**. Then on each customer's page:

- **Customer part codes**: add codes one by one or **Import CSV**. Each code points to one of our products.
- **Our vendor code**: our supplier number in the customer's system. A branch that uses another number can have its own.

Quotations, invoices and delivery notes then find products by the customer's code, print the code under each item and print our vendor code in the header. Issued documents never change, even if the codes change later. When a customer PO is matched for a delivery note, a code that isn't mapped for that customer is flagged, never guessed. Turning the setting off hides the codes and prints documents as before; saved codes are kept.

## Customer returns from the customer's document

When goods come back, go to **Operation** › **Logistics** › **Returns**, click **New return** and choose **Customer return**. Under **Got the customer's return document?**, drop or photograph the customer's return note, credit-note request, returned delivery note or LINE screenshot (one file).

Tonbab AI reads it (1 AI credit, not charged if the file can't be read) and matches the customer, the delivery note (by its number, an invoice issued from it or the customer's PO number) and the items. Quantities are capped at what can still come back. Check the matches, then click **Fill the return**. Anything uncertain is flagged. Nothing is saved until you click **Save draft**, and the file stays on the return as evidence.

## Cost to a job

A delivery note linked to a job adds the cost of the shipped goods to the job's actual cost. See [Job costing](/en/docs/operation/job-control-costing).
