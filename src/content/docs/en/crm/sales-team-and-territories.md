---
title: "Sales Team, Territories and Approvals"
description: "Set up your sales team and reporting lines, group provinces, districts and countries into sales territories, hand customers over, control who sees what, and set approval rules for discounts and quotations."
section: crm
order: 20
updated: 2026-12-30
---

The **Sales team** page keeps your salespeople, who reports to whom, sales territories, monthly targets, hand-over and visibility in one place. A small team can use just the team and reporting lines. Territories are optional.

> **Plans:** Sales team tools (territories, hand-over, forecast commit, commission) and approval rules by amount are in Business and up. Standard can buy each as an add-on. On a smaller plan, what you already set up keeps working and stays editable. Only creating new territories or new approval rules is refused. See [Plans and billing](/en/docs/getting-started/plans-and-billing).

## Open the Sales team page

Go to **CRM** › **Settings** › **Sales team**. It has 5 tabs:

| Tab | What it's for |
|---|---|
| Team | Sales team members, the org chart and the default owner |
| Territories | Sales territories, the province map and coverage |
| Targets | Monthly targets per salesperson. See [Reports and goals](/en/docs/crm/kpi-and-reports) |
| Hand-over | Move a person's records and territories to someone else |
| Visibility | Check what a person can see in CRM, and why |

You see only the tabs your role allows. This page replaces the old **Sales Org & Goals** and **Sales territories** pages. Old links still open the right tab.

## Team and reporting lines

1. On the **Team** tab, click **Add to sales team** and pick a member. Only people added here count as sales: they appear in the org chart, deal owner lists and goals.
2. Set **Reports to** on each person's card. On a computer you can also drag a person onto their new manager in the org chart, or onto **Drop here: top level (no manager)**.

Managers see everyone below them. Anyone not placed in the tree sees only their own records.

### Default owner

The **Default owner** gets a customer when no salesperson, territory rep or territory manager can be found. Usually this is the owner or the sales director. Set it on the **Team** tab.

## Sales territories

A sales territory groups provinces, districts or countries and says who covers them. Each territory can have several salespeople, one **Main salesperson**, and managers.

### Create a territory

1. On the **Territories** tab, click **New sales territory**.
2. Enter a name. Everything else is optional and can be added later.
3. Optional: pick a province, then tick **Whole province** or some districts. **Select all free districts** picks every district not yet in another territory.
4. Optional: add a salesperson and a manager.
5. Click **Create sales territory**.

On each territory's card you can rename it, add or remove areas, use **Add salesperson** and **Add manager**, and **Make main salesperson**. New customers in the area go to the main salesperson.

### Rules for areas

- An area belongs to only one territory. You can't put a whole province in one territory and one of its districts in another. Tonbab tells you which territory already holds it.
- A territory with no salesperson is fine. Its customers keep the salesperson already set on them. The card tells you who new customers will go to.
- For bigger teams, use **Group areas / add a level** to build regions or zones. A manager of a level sees the customers and deals of every territory under it.

### Use the map

The **Territories** tab has a map of Thailand coloured by territory. A lighter colour means only some districts of that province are in the territory.

1. Tap provinces to select them.
2. Click **Add to territory**, or **New territory with these** to start a new one.

**Show Bangkok area** opens a close-up of Bangkok and nearby provinces. The map is by province. Pick districts in the list on the territory card.

### International customers

1. Under **International customers**, click **Add international**.
2. Choose **All foreign countries** or **Only these countries**, and add a salesperson.

A foreign customer goes to the territory that holds its country. If none does, it goes to the territory with all foreign countries. Thai and international areas must be in separate territories, but one person can cover both.

A customer with no country set isn't placed in any territory until someone sets its country. Its salesperson doesn't change.

### Coverage

The **Coverage** panel lists customers with no salesperson, salespeople who are no longer active, customers with no province or no country, and areas not in any territory. Two quick fixes:

- **Assign the area's salesperson** gives customers with no salesperson the salesperson of their area.
- **Fill province and district from addresses** reads them from each customer's address.

## How a customer gets a salesperson

Tonbab picks the salesperson in this order:

1. The salesperson set on the customer's branch or on the customer.
2. The main salesperson of the customer's territory, then of a territory above it.
3. The territory manager, walking up the levels.
4. The default owner.

Inactive people are skipped. A new customer with no salesperson gets one by this rule, however it was created. Tonbab fills an empty province and district from the address, and never overwrites one you set.

On the customer's page, **Looked after by** shows who covers the customer and why. Use **Edit area** to set the province, district or a different territory by hand.

### Where you see territories

- **Customers** list: an area column and an **Area filter** by territory, province and district.
- **Deals** board and table: a territory filter.
- **Reports**: group by **Territory** or **Province**.
- Accounting: the **Business partners** list and the debtor ageing report show each customer's salesperson, with a salesperson filter. A new sales document fills in the customer's salesperson.

## Who sees which deals

- Everyone sees their own deals. Managers see the deals of everyone below them.
- Everyone in a territory, and the managers of the levels above it, sees the deals of customers located there, whoever owns them.
- To let territory members edit those deals too, give their role the permission **Edit deals in my territories (Owner + territory)**. It needs the normal edit-deals permission as well. Without it, territory members can only view.
- Moving the stage, closing, reassigning and deleting a deal always stay with the owner, the owner's managers and sales managers.

To check one person, open the **Visibility** tab. The **CRM access viewer** shows what they can see in CRM, and why. You can also check one deal.

## Hand-over

When someone leaves or changes area, move their work on the **Hand-over** tab (**Transfer CRM records**).

1. Pick **From** and **To**. Only active sales team members can receive records.
2. Under **What moves**, tick deals (open only or all), leads, planned activities, accounts and branches, renewals, and **Territories and default-owner role**.
3. Click **Preview** to see the counts, then confirm.

Only the owner changes. Stage history and commission records stay as they are, and the move is recorded in the activity log. To undo, transfer them back. You can't remove a person from the sales team while they still cover territories or are the default owner. Hand those over first.

## Approvals for discounts and quotations

Approval rules decide who must approve a deal discount or a quotation, step by step.

### Discount threshold

The quick way: go to **CRM** › **Settings** › **Approval rules** and set **Require approval when discount ≥ (%)**. A larger discount sends a request to the rep's manager. While it waits, the deal's stage and closing are locked. Clear the box to turn it off. Requests already waiting stay open.

### Approval rules

1. On **Approval rules**, click **New rule**.
2. Choose **What needs approval**: **Deal discount** or **Quotation**.
3. Under **Only if**, set the condition, such as amount or discount.
4. Under **Steps**, add one or more steps. For each, pick the **Approvers**: **The requester's manager** (or a manager more levels up), **A role** or **A person**. Set **Who must approve**: any one of them or all of them.
5. Optional: **Only when… (optional)** adds a step only above a figure, such as a director as well from a set amount.

The first rule that is on and matches decides. A quotation that needs approval can be issued only after it's approved. Nobody approves their own request. A CRM manager can decide a step on someone's behalf, and that is recorded.

The rule editor also lists **Credit-limit override**. It doesn't send requests yet. Customer credit holds are released on the **Credit control** page, below.

### Approve requests

Go to **CRM** › **Selling** › **Approvals**. The tabs are **Waiting for me**, **All waiting** (for CRM managers) and **My requests**. Approve or reject with a comment, or withdraw your own request. The CRM home page also shows how many requests wait for you.

## Price lists and customer credit

These two are set up in Accounting and apply to sales documents.

- **Price lists** (**Accounting** › **Master data** › **Price lists**): selling prices per customer group, such as distributor, dealer or retail, with quantity breaks. Choose a customer's list on the customer's page. Quotations and invoices start from that list. Only people with the right permission can save a price below the list.
- **Credit control** (**Accounting** › **Master data** › **Credit control**): set a **Credit limit** per customer, or hold a customer by hand. It's off until you turn it on. When a customer is over the limit or overdue, accepting a quotation or issuing a delivery note is held (or only warned, if you choose). Someone with the release permission clicks **Release** and gives a reason.

For sales documents, see [Sales documents](/en/docs/accounting/sales-documents).
