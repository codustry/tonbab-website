---
title: "POS: which warehouses a till sells from"
description: "Choose where each POS till takes stock from: all internal warehouses, one warehouse or a list in priority order, set for the company, a shop, a register or a device. Split sales, refunds by warehouse and Close day by warehouse."
section: commerce
order: 1.2
updated: 2026-12-31
---

Every POS sale takes stock out of a warehouse. If you keep stock in more than one place, such as a shop shelf, a back store and a main warehouse, you can choose which warehouses each till sells from.

> **Plans:** every plan. Warehouse limits per plan are in [Plans and billing](/en/docs/getting-started/plans-and-billing).

## The default: all internal warehouses

If nothing is set, a till sells from **all internal warehouses**, oldest warehouse first. Subcontractor and customer warehouses are never used.

- Each item comes from the first warehouse that has enough.
- If no single warehouse has enough, the item is split across warehouses in that order.
- If there still isn't enough, the rest comes from the first warehouse, which may go below zero. The POS never blocks a paid sale.

## Four levels

You can set **Sell from** at four levels. The most specific one wins:

1. **Device**: a tablet or phone paired as a POS
2. **Register**: the till it is paired with
3. **Shop**
4. **Company**: used by every till whose shop, register and device have no setting of their own

Each level can **Follow** the level above (**Follow register**, **Follow shop** or **Company default**), or choose:

- **One warehouse**: for a pop-up event or a branch shop
- **Chosen warehouses, in order**: takes stock from the first warehouse that has it. Reorder with the arrows or by dragging, and click **Add warehouse** to add more.
- **All internal warehouses**: optionally list **Warehouses to use first**. Then the other warehouses follow, oldest first.

The line under the choices shows where the till sells from now, for example "Sells from: Shop shelf → Back store (from shop setting)". A new setting is used from the till's next sale.

## Where to set it

| Level | Where |
|---|---|
| Company | **Commerce Settings** › **Registers (ภ.พ.06)**, the **Sell from** card |
| Register | **Registers (ภ.พ.06)**, open the register |
| Shop | **Shop menus**, the shop's panel |
| Device | **Kiosk Devices**: under **Add a device**, or the **Sell from** section on a POS device's card |

You need permission to change Commerce settings. Only active internal warehouses can be chosen.

## On the sale, refunds and Close day

- **Issued from**: the order page shows which warehouses an item came from, for example "Warehouse 2: 1 PCS · Laboratory: 2 PCS". It appears only when the stock didn't simply come from the order's own warehouse.
- **Refunds**: when you tick **Put the items back in stock**, each item goes back to the warehouse it was sold from. An item split across warehouses goes back to the last warehouse it came from first.
- **Close day**: a till that sells from more than one warehouse also shows **Stock out by warehouse**, with how much left each warehouse and came back today.

## Related guides

- [POS: shop setup, devices, payments and receipts](/en/docs/commerce/pos)
- [Inventory and warehouses](/en/docs/operation/inventory-and-warehouses)
