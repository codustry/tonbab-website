---
title: "Goods Receipts (GR): Receive Purchase Orders into Stock"
description: "Receive purchase orders into stock, take partial deliveries, avoid duplicate and over-receipts, record lots and serials, hold rejects for QC and reverse a receipt."
section: operation
order: 4
updated: 2026-12-30
---

A goods receipt (GR) records what actually arrived against a purchase order. When you click **Post to Inventory**, the goods enter stock at cost and the PO updates to partially or fully received.

## Receive against a purchase order

1. Open the PO and click **Receive into stock**, or go to **Operation** › **Purchasing** › **Receiving & acceptance** › **Goods Receipts**, click **New Goods Receipt** and pick the PO.
2. For each line, enter:
   - **Qty Received**: what was delivered
   - **Qty Accepted**: what passed inspection
   - **Free**: pieces given free (they enter stock at zero cost)
   - the warehouse to receive into
3. Click **Create GR (Draft)**.
4. Check it, then click **Post to Inventory**.

Fee lines on the PO (shipping, delivery, installation) never appear here, because they don't go into stock.

If a PO line has no product yet (it came from a typed item name), choose a product under **No SKU yet — receive as product** to put it into stock. Left empty, the line is received as an expense with no stock.

## Partial deliveries

The table shows **Ordered**, **Prev. Received** and **Remaining**. Receive what actually arrived, and create another GR when the next delivery comes. Lines that are fully received are hidden.

## Duplicate drafts and over-receipts

- If the PO already has an open draft GR, a banner says **There is already an open draft receipt for this PO ({n})** and links to it. Post or delete that draft before you create another one. Each line also shows how much is **on open drafts**.
- If you enter more than the PO still has open, the line shows a warning. To save the draft you must tick the confirmation box. Posting is refused until purchasing raises the PO quantity or the extra is moved to **Free**.

## Lots and serials

If a product is tracked, **Post to Inventory** asks for:

- **Serial numbers**, one per line, or
- a **Lot** number with manufacture and expiry dates. Leave the lot number blank and Tonbab generates one.

Forgot serials at receiving? Add them later from the **Serials** page. Lot and serial tracking is in every plan. See [Inventory and warehouses](/en/docs/operation/inventory-and-warehouses).

## Receiving service lines

Service lines don't go into stock, but posting the GR marks them received. That lets a service PO reach **Fully Received**, and the cost lands on the linked job.

## Only your own warehouses

A GR can only receive into warehouses of type **Owned (our warehouse)**. Subcontractor and customer consignment warehouses are used with transfers, not for receiving from vendors.

## After posting

- **Quarantine rejected qty** sets rejected goods aside so they can't be sold or used. Later choose **Accept into stock** or **Scrap**. This QC hold is in every plan.
- On Business and Enterprise, each hold also opens an inspection in **Quality**, where you record a pass, fail or rework decision and open an NCR. The GR shows a badge linking to it. See [Quality inspections and NCR](/en/docs/operation/quality-inspections-ncr).
- **Return to vendor** records the physical return. (Vendor credit notes are handled separately in accounting.)
- **Reverse GR** undoes the whole receipt. It's blocked if the stock has already been used, moved or shipped.

## Subcontract orders

Subcontracted production is received through the production order, not a GR. See [Production orders and BOM](/en/docs/operation/work-orders-and-bom).
