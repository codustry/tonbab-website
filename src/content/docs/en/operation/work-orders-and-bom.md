---
title: "Production Orders and Bills of Materials (BOM) in Tonbab"
description: "Create BOMs and see their cost, open production orders, issue materials, record output and QC holds, and price subcontracted work per piece or for the whole run."
section: operation
order: 6
updated: 2026-12-30
---

Manufacturing in Tonbab uses bills of materials (BOMs), which say what materials one unit needs, and production orders (work orders, WO), which issue those materials and receive finished goods into stock. Manufacturing is in every plan.

## Create a bill of materials

1. Go to **Operation** › **Master Data** › **BOM** and click **New BOM**.
2. Pick the product to produce and enter a BOM code and version.
3. Add components with their **Qty Per Unit**.
4. Click **Create BOM**.

The BOM can be activated or deactivated.

## BOM cost

People with cost access see the material cost per unit on the BOM page. Each component shows where its cost comes from, in this order:

1. **Stock cost** (average cost of stock on hand)
2. **Set by hand** (a cost you entered)
3. **Last purchase** (the newest posted goods receipt, else the newest issued PO), with its date
4. **Vendor price** (the main supplier's price)

An estimate more than 6 months old is flagged **May be out of date**. Click **Update price** on an estimated or missing line to enter a better figure. For an item you've already bought, this price is used only for BOM costing and doesn't change stock cost. Bought as a set? Put the whole set price on the main item and 0 on the others.

The product page shows **BOM cost**. **BOM costs** on the BOM list shows the cost per unit of every active BOM, with filters **Incomplete only** and **Estimated only**, and can be exported.

## Open a production order

1. Go to **Workshop** › **Build** › **Production Orders** and click **New Production Order**.
2. Pick the product and quantity. Materials fill in from the BOM and scale with quantity (click **Reload from BOM** if you change it).
3. Choose the **Execution**:
   - **Internal**
   - **Subcontract**: pick a supplier and add service lines. Tonbab creates a service PO automatically. See "Subcontract pricing" below.
4. Click **Create WO (Draft)**.

## Production order steps

1. **Release**: Tonbab warns if materials are short (a warning, not a block).
2. **Start Production**.
3. **Issue Materials**: allowed once released and during production.
4. **Complete**, and record the output.
5. **Close** when the job is done.

You can cancel from draft through in progress, and **Revert to draft** if no stock has moved yet.

## Subcontract pricing

Each service line has a switch, **How this service is priced**:

- **Per piece**: the line follows the production order's product and quantity, and you enter the price per piece.
- **Whole run**: quantity 1, and you enter the total for the run.

Tonbab starts each line on the way your company priced that service last time.

A subcontract production order can't be completed or closed while a service line has no price. You can save it unpriced, but it shows a warning. Enter the price in the **Service prices** box on the production order and click **Save prices**. If the subcontract PO is already issued, approved or waiting for approval, change the price on the PO instead (withdraw the approval request first if it's waiting).

## Record output and QC

When completing, enter:

- **Good Quantity** going into stock
- **Rework** and **Scrap**
- serials or lot, if the product is tracked

To inspect first, tick **Hold for QC**. The production order shows **On QC hold** until you accept the goods into stock or scrap them. The QC hold is in every plan. On Business and Enterprise, the hold also opens an inspection in **Quality**. See [Quality inspections and NCR](/en/docs/operation/quality-inspections-ncr).

## Optional extras

- **Routing**: split the job into steps and start/finish each one.
- **Genealogy**: see which material lots went into a finished lot.
- **Planned vs actual**: compare planned and actual materials and cost.

## Shortages and purchasing

If a production order finishes short of materials, the shortages appear under **Review shortages** on the purchase request page, ready to be pooled into PRs by supplier. See [Purchase requests](/en/docs/operation/purchase-requests).

## The shop-floor tablet app

The **Workshop** app issues materials on the shop floor (install it as in [Install the app](/en/docs/getting-started/install-app)).

1. The home screen shows **Ready to scan** with active production orders and jobs.
2. Pick a production order, scan components, then tap **Confirm issue** (use **Undo one** after a wrong scan).
3. Print a **withdrawal slip**, product label or traveler slip if needed.
4. Tap **Complete WO**, enter **Quantity produced**, choose where to **Receive into warehouse**, enter a lot (for lot-tracked products), add at least one **Build photo**, then tap **Confirm completion**.

The jobs tab in this app issues materials to a job without a production order, unless your company requires a production order every time.
