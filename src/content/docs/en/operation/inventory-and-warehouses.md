---
title: "Inventory and Warehouses: Stock, Lots, Serials and Internal Issues"
description: "Check stock balances and movements, transfer and adjust stock, issue stock for internal use, track lots and serials (including stock already on hand), and set units and warehouse types."
section: operation
order: 5
updated: 2026-12-30
---

The **Inventory** section of the Operation app holds everything about stock. **Stock** has the tabs **Stock Balance**, **Movements**, **Serials** and **Lots**. **Stock documents** has **Transfers**, **Adjustments** and **Internal issue to department**. Products and warehouses themselves are under **Master Data**.

## Stock balance

Go to **Operation** › **Inventory** › **Stock**. The **Stock Balance** tab shows quantity and value per warehouse. Cards at the top show **Total SKUs**, **Total Value**, **Low Stock** and **Out of Stock**. Each item has a status: OK, Low, Critical or Out of Stock. Download it with **Export CSV**.

## Movements

**Movements** is the ledger of every stock in and out: GR receipts, production order issues, finished goods from production orders, delivery note issues, job issues, internal issues and returns, adjustments in and out, and scrap. Rows without a cost are tagged **uncosted**.

## Transfer between warehouses

1. Go to **Stock documents** › **Transfers** and click **New Stock Transfer**.
2. Pick the **From Warehouse** and **To Warehouse**, and add lines.
3. Click **Create Transfer**, then **Post Transfer** to move the stock.

## Adjust stock

1. Go to **Stock documents** › **Adjustments** and click **New Stock Adjustment**.
2. Choose **Increase**, **Decrease** or **Scrap**.
3. For an increase, enter a **Unit Cost**, or leave it blank to use the item's current average cost.
4. Click **Create Adjustment**, then **Post Adjustment**.

## Internal issue (stock for your own use)

Use an internal issue when stock leaves the warehouse for a department's own use, such as consumables or catalogue printing, or as materials for a job. The cost goes to that department (cost center) or job.

1. Go to **Stock documents** › **Internal issue to department** and click **New internal issue**.
2. Choose **Department** or **Job**, then the warehouse. For a department, each line has an **Expense type** (Tonbab suggests the one last used for that product).
3. Add items and click **Save and issue**. Stock leaves at once.

Later, open the document and click **Record a return** for what comes back (partial returns are fine). It goes back at the cost it left at, into the same lots. **Reverse** undoes the whole document. The list shows **Used by department** for the period. You can't issue more than is in stock, and only from your own warehouses.

## Lots and serials

Turn tracking on in the product form (every plan).

- **Batch / Lot Tracking** records lots at goods receipt and production order completion. When shipping, Tonbab picks the lot nearest expiry first (FEFO), or you can choose one.
- **Serial Number Tracking**. See every serial on the **Serials** tab with its status: In Stock, Issued / Delivered, or Damaged / Scrapped.

Lot tracking and serial tracking can both be switched on after a product already has stock. They can't be switched off, and a product uses one or the other.

### Fix or add serials

- On a serial's page, click **Fix serial number** to correct a mistyped number. A reason is required. Only the number changes; stock, status and warehouse stay the same, and the old number stays in the history.
- On the **Serials** tab, click **Add serials** to add numbers forgotten at goods receipt, or to label stock that was already on hand before serial tracking was switched on. Stock and cost don't change.

### Opening lots and real lot numbers

When lot tracking is switched on for stock already held, that stock goes into an opening lot per warehouse. The **Lots** tab lists lots with stock and marks these with **Opening lot**. Click **Split / rename** to give the stock its real lot numbers from the box labels. One row with the whole quantity renames the lot. On-hand, cost and received date stay the same, so FIFO order is unchanged. You can add expiry and manufacture dates.

## Units of measure and conversions

In the product form you can set:

- **Base unit**: the unit stock is kept in
- **Purchase unit**: the unit you buy in, such as a carton
- **Production unit**: the unit used in BOMs and production orders, such as millilitres
- **Alternate units**: other units with their conversion rates

The **Unit Conversions** settings page lists **Standard units**, **Your units** and **Missing conversions** to fill in. Turn on **Strict UoM conversions** if Tonbab should refuse to save when a conversion is missing.

## Customer part codes

If your customers order with their own part codes, turn on **Use customer part codes** in **Settings** › **Customer part codes**. Codes are added on each customer's page. The product page then shows **Customer part codes**: what each customer calls this product. See [Delivery notes](/en/docs/operation/delivery-notes).

## Warehouse types

Set this in **Master Data** › **Warehouses** under **Type**:

| Type | Use it for |
|---|---|
| Owned (our warehouse) | Your own warehouses; can receive from vendors |
| Subcontractor (vendor holds our stock) | Materials sent to a subcontractor; needs a supplier |
| Customer (consignment held at customer) | Consignment stock at a customer; needs a customer |
| In transit | Goods on the way |

How many of your own (Owned) warehouses you can create depends on your plan: Starter 10, Standard 25, Business 100, Enterprise unlimited.

## Stock costing

Costing settings and opening costs are under **Settings** › **Inventory & Costing**. Import opening balances from Excel in **Data Import/Export**. See [Move your data from your current software](/en/docs/migration/migrate-from-other-software).
