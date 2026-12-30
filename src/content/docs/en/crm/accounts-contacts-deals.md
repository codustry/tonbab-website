---
title: "CRM Accounts, Contacts and Deals"
description: "Manage B2B accounts and contacts, find customers fast, keep photos and history on the customer, run deals with bulk actions and export, hand over records and issue numbered quotations."
section: crm
order: 1
updated: 2026-12-30
---

Tonbab CRM is built for B2B selling. Business accounts use the same company records you deliver to and invoice, so deals, contacts and delivery history sit on one page. New inquiries come in through the lead inbox: see [Leads and lead campaigns](/en/docs/crm/leads-and-campaigns).

## Accounts and contacts

Go to **CRM** › **Customers & activity** › **Customers**. The page has 3 tabs:

- **Accounts**: click **New account**. Filters are **All**, **Has open deals**, **Touch planned** and **Untouched**.
- **Contacts**: one person can hold several roles, such as purchasing or decision maker.
- **Map**: customer pins coloured **Visited ≤ 30 days**, **Not visited 30+ days** and **Never visited**. Use **Near me**, **Add to today**, **Plan visit tomorrow** and **Navigate**.

Pin a customer's location by opening their account while on site, or by pasting a Google Maps link.

### Juristic person or individual

When you add an account, pick the **Partner type**: **Juristic person** or **Individual**.

- **Juristic person**: choose the **Entity type** (for example Co., Ltd.) and type the **Name (without the entity type)**.
- **Individual**: enter **Title**, **First name** and **Last name**. Individuals have no branch, and their 13-digit number shows as **National ID**.

Tonbab builds the **Printed name** for documents from these fields. You can still type it yourself.

### Find a customer with one search box

When a deal, lead or account form asks for a customer, tap the field to open **Choose customer**:

- Type a name in Thai or English, a customer code, a 13-digit tax ID, a phone number or a contact's name. You don't need words like บริษัท, จำกัด or Co., Ltd.
- Each result shows whose customer it is (**Yours** or **Your team**), the tax ID, province, owner and last deal. Close matches show under **Similar names**.
- Each row has a branch badge: **Head office** or **Branch 00001**. All branches of one tax ID are listed together under **Tax ID … · N branches**, so you can pick the right one.
- Not in the list? Click **Create a new customer**. Leave the customer code blank and Tonbab sets the next code. If you type all 13 digits of a tax ID, Tonbab looks it up in the Revenue Department register so you can **Create from the Revenue Department record**.

You need the right to add companies to create a customer here. Without it, the picker tells you to ask someone who has it.

### Duplicate checks

Before a new company is saved, Tonbab checks whether it already exists:

- Same tax ID and branch: **This company is already on file**. Open the existing record instead.
- Same phone or email, or a same or similar name: **May be the same as an existing company**. Click **Use existing**, or **Create anyway (not a duplicate)**.
- When these checks find nothing, Tonbab AI compares the name with your closest existing names, so a Thai and an English spelling of one company are caught. This runs by itself and uses 1 AI credit. An admin can switch it off in Tonbab AI controls (see below).

To clean up older records, open **Accounts** › **Duplicates**. It lists pairs that share a tax ID, name, phone or email. Click **Find spelling variants** to let Tonbab AI find one company spelt in different ways (1 credit per 200 names). Then **Merge…** or mark the pair **Not a duplicate**.

### Social media names on contacts

A contact has a **Social media** group: **LINE name**, **Facebook name** and **Instagram @username**. Enter the name the customer uses in that app, not their full name. When a chat lead is linked to a contact, an empty field is filled from the chat name.

### The account page

Each account shows **Open pipeline**, **Won total**, **Cadence** and **Next touch**, with sections for **Planned touches**, **Deliveries** and **Quotations in Accounting**. Click **Add deal** to open a deal for this account.

- **Customer story**: one timeline, newest first. It holds conversations, visits (with check-in time and site photo), notes, deal moves, leads, quotations, files, deliveries and orders. Filter by **All**, **Conversations**, **Deals & quotes**, **Notes**, **Photos & documents** or **Deliveries & orders**, or search it.
- **Photos & documents**: click **Choose file**, drag files in, or tap **Take photo** on a phone. Files stay on the customer even after its deals close. Each file can be up to 10 MB.
- **More details**: your company's own fields. See [Custom fields, field rules and automation](/en/docs/crm/custom-fields-and-automation).
- **Field changes**: who changed the account, its branches and its deals, from what to what, and when.

You only see notes and files from deals you are allowed to see.

## Deals and pipelines

Go to **Selling** › **Deals**.

- View as **Board** or **Table**.
- Drag a card to change stage, or use **Deal actions** › **Move to stage** / **Move to pipeline**.
- Deal fields: **Deal title**, **Value (฿)**, **Expected close**, **Win probability %**, **Lead source** and **Forecast category** (Pipeline / Best case / Commit).
- Close a deal as **Won** or **Lost**. To reopen a won or lost deal, open it and choose **Reopen** in its ⋯ menu.
- A deal that came from a chat shows the account the customer wrote to, such as "LINE · @yourshop", on the card and in the table's Source column.
- Each deal has **Field changes**: who changed the stage, value, owner, close date and other fields.

The CRM home lists **Stale deals — no movement in 14+ days** to follow up.

### Views, columns and export

- **Views**: apply a saved view, or **Save current view** under a name. Tick **Share with colleagues** to share it. A view keeps the filters, the table columns and the sort.
- **Columns** (table view): choose which columns to show, or **Reset to default**. Click a column header to sort.
- **Export**: download the deals exactly as shown (filters, sort, columns) as **Excel (.xlsx)** or **CSV (.csv)**.

### Change many deals at once

1. In the table, tick the deals. On the board, click **Select**, then tap cards, or tick a stage header to select every deal in that stage.
2. In the bar that appears, choose **Move to stage**, **Set expected close date**, **Reassign owner**, **Add tag** or **Close as lost** (with a reason), then click **Apply**.
3. Tonbab checks each deal against the same rules as a single edit. The result shows "n updated · n skipped". Click **Why?** to see why deals were skipped. Click **Done** to leave Select mode.

Each person gets one notification for the whole batch, not one per deal.

### Log an activity quickly

Click the notebook button on a board card to log a call or visit on that deal. Or press ⌘K (Ctrl K) and choose **Log activity on a deal**.

### Pipeline settings

Under **Settings** › **Pipelines**, click **New pipeline** (it starts with Lead, Contacted, Quotation, Negotiation and Won/Lost), then **Add stage** as needed. Each stage has a **Win %**, a number of days before a deal goes stale, and an **Auto-task on entry**. Deal tags are set under **Deal Tags**.

## Quotation lines on a deal

The **Quotation lines** section on a deal works out its value:

1. Click **Add line**, pick a product (optional), and enter **Qty**, **Unit price (฿)** and **Line discount**.
2. Add a **Quotation discount** and choose the **VAT mode**.
3. Click **Print quotation** for a draft to discuss with the customer.

### Salespeople see only products for sale

Product pickers on deals and sales documents list only active products with **Salespeople can see this (for sale)** ticked, so raw materials and parts stay out of the way. People who work with stock, purchasing, costs or accounting still see the full catalogue. If a picker is empty, ask an admin to tick the box on the product, or to select products in the product list and click **Mark for sale**.

### Discount approval

An admin sets **Require approval when discount ≥ (%)** under **Settings** › **Approval rules**. A larger discount sends a request to the rep's manager. While it waits, the deal can't change stage or close. For multi-step approval rules, see [Sales team, territories and approvals](/en/docs/crm/sales-team-and-territories).

> **Plans:** Approval rules, including the discount threshold, are on Business and up. Standard can buy them as an add-on.

## Numbered quotations

Official quotations are issued only by Accounting, so there is one quotation numbering series. On the deal, click **Create numbered quotation**. Tonbab opens an accounting quotation linked to the deal, and its status (awaiting customer, accepted, declined) shows back on the deal. See [Sales documents](/en/docs/accounting/sales-documents) (Accounting is included in every plan).

## From deal to job

When you win the work, click **Create Job Control** to track budget and cost. See [Job control](/en/docs/operation/job-control-costing).

Photos and files from the sale follow the work. The Job Control has a **Photos** tab with **Photos & files from sales**: files from the deal, photos from the lead, and site-visit photos. Workshop service jobs and work orders linked to the deal show the same files. The job team can view and download them without CRM access, and files added to the deal later show up too.

## Hand-over and who sees what

Sales managers handle this under **Settings** › **Sales team**. Territories and targets are covered in [Sales team, territories and approvals](/en/docs/crm/sales-team-and-territories).

### Hand over a person's records

1. Open the **Hand-over** tab (or click **Transfer records** on the **Team** tab).
2. Pick **From** (anyone, including people who have left) and **To** (an active member of the sales team).
3. Under **What moves**, tick what to move: deals (open only or all, by pipeline and stage), leads not yet closed, planned activities, accounts and branches where they are the sales owner, and active renewals.
4. Click **Preview** to see the counts, then **Transfer N records**.

Only the owner changes. Stage history and commission records stay as they are, and the transfer goes into the activity log. To undo it, transfer the records back.

When you remove someone from the sales team, the people who reported to them move up to that person's manager. The **Team** tab lists **Deals owned by inactive users**. When a user is deactivated, their user page shows the open CRM records they still own, with a link to transfer them.

### Check who can see what

- On the **Visibility** tab, pick a person. You see their **Deal visibility**, what gives them wider access (a role, a per-user grant or a territory), how many deals, leads and accounts they can see, and whether they can see a given deal.
- On a deal, choose **Who can see this deal** in the ⋯ menu to list everyone who sees it, and why.

### Sales Support role

The **Sales Support** role template is for an assistant who works under one sales manager. They can see and edit the deals of that manager and the manager's team, and create deals for them. They can't move a deal's stage, mark it won or lost, reopen it, delete it or change its owner: those stay with the salesperson. Sales Support gets no commission, performance or forecast view.

## Work updates

**Customers & activity** › **Work updates** is the team's sales journal. You can delete an update you logged, and a manager can delete their team's. If the same call is logged twice within a few minutes, Tonbab keeps the first one and shows **Already logged a few minutes ago, so it wasn't saved twice.** Doubles logged earlier get a **Possible duplicate** chip with **See the other** and **Delete this copy**.

## Tonbab AI on customers and deals

The facts come from rules and are free. Tonbab AI only writes the words, and each AI button shows its credit cost before you tap.

- **Worth a look** (CRM home): cards for customers **Due to reorder** or **Quieter than usual**, deals with **No decision maker yet**, and **Overdue invoices, open deal**. **Snooze 7 days** or **Dismiss** a card. **Write in plain words** rewrites the cards in plain language for 1 credit.
- **Why deals were lost** (managers, CRM home): pick a period and pipeline, then click **Analyse lost deals**. Tonbab AI groups your team's lost reasons into themes and suggests actions. 1 credit per 50 deals, at least 1.
- **Prepare today's visits** (Sales Plan, day view): one brief per stop with recent touches, open deals, open quotations and overdue invoices, free. Talking points cost 1 credit per stop. See [Sales plan and field visits](/en/docs/crm/visit-plans-and-field-sales).
- **Plan follow-ups**: after you log a visit note, Tonbab AI suggests next activities, a new next step or close date, and a message to the customer. Nothing is saved until you tick and save. 1 credit.
- **Ask Tonbab**: a chat button on every CRM page. Ask about your deals, customers and activities in Thai or English. It can also log an activity, plan a follow-up, set a next step or move a deal, but only after you tap **Confirm**. Answers use only records you can open. 2 credits per message. Your chats are private and are deleted after the period your company sets in CRM **Rules**.

### Turn AI on or off and see credit use

Admins go to **Settings** › **Users & access** › **Tonbab AI controls**. On **Switches**, turn each AI feature on or off for the whole company, a role or a person. Everything is on until you switch it off, and a person's own setting wins over their roles. **Credit use per person** shows who spends the AI credits.

## Plan limits

CRM customers: Starter 1,000, Standard 5,000, Business and up unlimited. Open deals: Starter 200, Standard 1,000, Business and up unlimited.
