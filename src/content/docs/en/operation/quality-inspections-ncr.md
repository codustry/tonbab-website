---
title: "Quality Inspections and Non-Conformance Reports (NCR) in Tonbab"
description: "Decide what happens to goods held for QC after receiving or production: pass, fail or rework, open an NCR, set a disposition and corrective action, and see supplier quality."
section: operation
order: 9
updated: 2026-12-30
---

Quality gives every QC hold a written decision: who decided, when and why. Goods that fail open a non-conformance report (NCR), where you record what happens to them and what will be done so it doesn't happen again. This is the evidence ISO 9001 auditors ask for.

> **Plans:** inspections and NCRs are in Business and Enterprise. The QC hold itself (setting rejected goods aside at goods receipt or production) is in every plan.

## Where goods come from

An inspection opens by itself when goods are held:

- at a goods receipt, with **Quarantine rejected qty** (see [Goods receipt](/en/docs/operation/goods-receipt)), or
- when a production order is completed with **Hold for QC** (see [Production orders and BOM](/en/docs/operation/work-orders-and-bom)).

Held goods can't be sold or used until someone decides. The goods receipt or production order shows a **Quality hold** badge that links to the inspection.

## Make a decision

1. Go to **Operation** › **Inventory** › **Quality** › **Inspections**. The list shows what's waiting. Filter by source (**Goods receipt** or **Production output**) or search by document, product or vendor.
2. Open an inspection and click **Make a decision**.
3. Choose a result:
   - **Pass**: the goods move into sellable stock at their cost.
   - **Fail**: the goods stay blocked and an NCR opens.
   - **Rework**: the goods stay blocked until they are fixed and checked again. An NCR opens, and you can decide again later.
4. Enter a **Reason** (required for fail and rework), then click **Confirm**.

The older **Accept into stock** and **Scrap** buttons on the goods receipt and production order still work, and keep the inspection in step.

## Work an NCR

Open **Non-conformances** to see every NCR with its status (**Open** or **Closed**), disposition and action due date.

1. **Disposition**: choose what happens to the goods and click **Set disposition**:
   - **Rework**: keep them blocked.
   - **Scrap**: write them off the hold.
   - **Use as is**: release them into stock as a concession.
   - **Return to vendor**: Tonbab creates a draft vendor return.
2. **Corrective action**: write what will be done so it doesn't happen again, with an **Owner** and a **Due date**. Late actions show **Overdue**.
3. **Close the NCR** once the goods are dealt with and the corrective action is done. An NCR can't close while its goods are still held. Who closed it and when is kept.

Every step is listed in the NCR's **History**.

## Supplier quality

A supplier's page shows **Quality (last 12 months)**: number of NCRs, how many are open, quantity affected and the last NCR, with a link to **View NCRs**.

## Who can do what

Viewing, deciding and managing NCRs are separate permissions. Operations roles and managers have them by default; owners and admins always do. Change them under roles if needed.
