---
title: "Purchase Requests (PR) and Approvals in Tonbab"
description: "Create a purchase request, let procurement source it on the To source board, approve it (by amount on Business and up) and generate POs."
section: operation
order: 1
updated: 2026-12-30
---

A purchase request (PR) is where purchasing starts in Tonbab. The requester creates and submits it, procurement finds suppliers and prices, an approver approves it, and Tonbab generates one purchase order (PO) per supplier.

## Create a purchase request

1. Go to **Operation** › **Purchasing** › **Purchase Requests** and click **New Purchase Request**.
2. Pick the **Account Assignment**:
   - **Job / Project**: the cost goes to a [job](/en/docs/operation/job-control-costing).
   - **Stock Replenishment**: buying into stock.
   - **Expense**: general purchases.
3. Pick the **Department / Cost center**. A new PR starts on your own department. Lines charged to a department use this one unless you change the line.
4. Add lines with **Add Line** or **Add multiple**:
   - Type the **Item Name**. You don't have to find the product: if it isn't in the list, just type the name and procurement will link or create the product. Or use **Search existing products...** to pick one.
   - The estimated price is optional. Leave it blank if you don't know it. The total then shows **Awaiting purchasing price** until procurement adds the supplier price.
   - For labour or contracted work, tick **Service / labor**. If an item has a bill of materials, click **Expand BOM** to replace it with its components.
5. Click **Create PR (Draft)**, then **Submit** when it's ready.

The list page also has **Review shortages** (materials a production order ran short of) and **Consolidate demand** to combine demand from several sources into one PR.

## Who sees prices

Prices on a PR are shown only to the requester (their own estimate), people with cost access and procurement. Other people who can open the PR see the items but not the money.

## Steps and statuses

| Status | Who does what | Button |
|---|---|---|
| Draft | Requester edits and submits | **Submit** |
| Submitted | Procurement picks it up | **Start Review** |
| Under Procurement Review | Procurement sets a supplier and price on every line | **Complete Sourcing** |
| Pending Approval | Approver decides | **Approve** / **Reject** |
| Approved | Procurement creates POs | **Generate POs** |
| Rejected | Sent back for changes | **Reopen for Resourcing** / **Revert to Draft** |

Once POs are created, the status becomes **Partially Converted** or **Fully Converted**. **Generate POs** creates one draft PO per supplier. If other approved PRs have lines for the same supplier, a **Consolidate with {n} other PR(s)** button lets you combine them into one PO.

## The To source board

**Purchase Requests** has a second tab, **To source**. It lists PR lines waiting for a buyer, in one lane per buyer team. Tonbab routes each line by itself, so nobody asks the requester whether it's a local or overseas purchase.

- Filter by **All**, **My team** or **Mine**. Lines marked **Needs sorting** are new items with no past supplier, so Tonbab can't tell local from overseas yet.
- **Claim** a line to work it. **Assign or hand over** moves it to another buyer or team. A hand-over needs a reason and is kept in the PR history.
- Buyers from other teams see the line read-only and can **Request hand-over**.
- **Sourcing options** on each line compares suppliers you've bought from, live quotes and stock on hand: unit price, landed cost per unit, **Extra vs cheapest**, lead time, pack / MOQ, last bought and on-time %. Tonbab suggests the cheapest option that arrives by the need-by date. Click **Choose this supplier** to use it. People without cost access see a rank (cheapest, mid, highest) instead of prices.

Set up teams in **Settings** › **Buyer teams**. Start with one team for everyone, or turn on **Split sourcing by local / international** for separate lanes, and pick a **Default team** for lines that can't be classified.

## Link products before the PO

A line typed as a new item has no product yet. On the PR page, procurement clicks **Link product** to pick an existing product or create one (the form is filled in from the line). Tonbab won't create a PO while a goods line has no product, and the message names the line. Service lines don't need a product.

## Supplier country

Every supplier needs a country before its quote is chosen or a PO is issued. Tonbab uses it to mark the PR and PO **Local**, **Overseas** or **Unclassified**. If the country is missing, a picker appears right on the page. A 13-digit Thai tax ID pre-selects Thailand; you always confirm. A Thai supplier quoting in a foreign currency still counts as local.

## Approvals

Approvers see everything waiting for them under **Approvals** in the sidebar: PRs and POs waiting for approval, PR / PO revert requests, delivery note reversal requests, and leave, overtime and expense claims.

On every plan, a PR needs one approver before it can become a PO.

When **Owner and admins can approve own requests** is on in **Company Settings**, the owner and admins can approve their own PR, PO or expense claim on the web with **Approve (needs reason)**. Everyone else still needs another person.

## Approval by amount

> **Plans:** approval rules by amount are in Business and Enterprise. Standard can add them as an add-on.

In **Settings** › **Procurement**:

- **Approve small requests automatically** with **PR approval threshold (THB, excl. VAT)**: a PR under the threshold approves itself and shows **Auto-approved under threshold**. It's off by default. In strict mode, every line must also have a preferred supplier with a valid agreed price in THB. If an auto-approved PR is later edited up to or above the threshold, it goes back for approval.
- **PO approval threshold (THB, excl. VAT)** and **PO price tolerance against the approved PR**: see [Purchase orders](/en/docs/operation/purchase-orders).

## Changes after approval and re-approval

You can still edit an approved PR that has no PO yet, but Tonbab sends it back to **Pending Approval** when:

- lines are added, removed or substituted, or
- the total rises above the tolerance (10% by default, set per company).

The PR shows **This request was revised and needs re-approval**, and the requester is notified. To swap an item for a substitute, use the **This line replaces (substitution)** field in the edit form. The line then shows **Replaces #{n} {item}** so the approver can see the change clearly.

## Document chain lock

Once a PO is made from a PR, the PR is locked. To change it, delete the PO (and any goods receipts on it) first. People who can't revert directly see **Request Revert** instead, which sends a request to the Approvals page.

## Next steps

- Compare quotes from several suppliers on the **Price Comparison** tab: [RFQ price comparison](/en/docs/operation/rfq-price-comparison)
- Issue and send the order: [Purchase orders](/en/docs/operation/purchase-orders)
