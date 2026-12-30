---
title: "Jobs and Job Costing in Tonbab"
description: "Open a job for a project or build, see committed and actual cost against the budget, spot missing subcontract costs, and settle the job's cost when it's done."
section: operation
order: 8
updated: 2026-12-30
---

A job is the file for one piece of work, such as a customer project, an internal order or a production run. Every document linked to the job (purchase requests, purchase orders, goods receipts, production orders, internal issues, delivery notes and expenses) rolls its cost up here, so you can see straight away how much of the approved budget is used.

## Create a job

1. Go to **Operation** › **Overview** › **Jobs** and click **New job**.
2. Pick the **Job Type**: Project, Internal order, Production run or Maintenance.
3. Enter the **Approved Budget**.
4. Click **Create Job**.

You can also create a job from a CRM deal with **Create job**.

## Job statuses

Draft › **Release** › Active › (**Hold** / **Resume**) › **Technically complete** › **Close job**

Closing a job needs the job-close permission. A job can also be cancelled.

## Where costs come from

| Bucket | Source |
|---|---|
| **Committed** | Issued POs not yet received |
| **Actual** materials | Goods received on job-type PRs (landed cost) and stock issued through production orders, internal issues or delivery notes (average cost) |
| **Actual** services | Received service lines on POs |
| **Actual** expenses | Expense claims linked to the job |
| **Actual** service jobs | Labour and travel from service jobs |

Estimates on purchase requests are for information only and don't count against the budget. Tonbab nets out overlaps, so the same cost is never counted twice.

Costing from stock issues needs cost tracking switched on in **Settings** › **Inventory & Costing**.

To issue materials from stock straight to a job, use an internal issue. See [Inventory and warehouses](/en/docs/operation/inventory-and-warehouses).

## Reading the job page

The top shows a budget bar of spent plus committed against the approved budget. If the job is over budget, it shows by how much. The rest of the page is in tabs, starting with Overview.

If a subcontract production order or its PO has no price yet, the job shows **Subcontract cost missing from this job** and lists them: production orders with unpriced service lines, and subcontract POs that are still a draft, worth 0 or have no lines. Price them so the cost reaches the job.

## Job profitability

The **Job Profitability** section compares budget and cost:

Variance = Budget − (Committed + Actual)

## Settlement when the job is done

When the job's cost is booked in the ledger, accounting moves it to where it finally belongs with **Settlement**:

1. Under **Settlement rule**, choose the receiver: **Cost of sales**, **Asset (capex)** or **Department (expense)**. Tonbab suggests one by job type, but you save it yourself with **Save rule**.
2. Once the job is technically complete, check **What will move**, pick the **Settlement date** and click **Settle now**. Tonbab posts one voucher. Costs that arrive later can be settled by another run.
3. **Reverse** undoes a settlement (a reason is required) while the job isn't closed.

While a job still has cost to move, **Close job** waits for the settlement. A job with nothing in the ledger closes as before.

## Hire a subcontractor

Under **Outsourced work**, click **Hire a subcontractor** to create a draft service PR linked to this job, then follow [Purchase requests](/en/docs/operation/purchase-requests).

## Tips

- Link every PR bought for a job from the start, using the **Job / Project** account assignment.
- For labour or installation on a PO, use a **Service / labor** line and link the job, or the cost won't reach it.
- For planned vs actual material cost in production, see [Production orders](/en/docs/operation/work-orders-and-bom).
