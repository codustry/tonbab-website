---
title: "Custom Fields, Field Rules and CRM Automation"
description: "Add your own fields to deals, leads, companies and contacts, make fields required or hidden by condition, and let automation rules assign leads, create tasks and draft messages."
section: crm
order: 8
updated: 2026-12-30
---

Shape the CRM to the way your company sells. Sales managers and admins set this up under **CRM** › **Settings**: **Custom fields**, **Field rules** and **Automation**.

## Custom fields

Go to **Settings** › **Custom fields**. There is a tab for each kind of record: **Deals**, **Leads**, **Companies** and **Contacts**.

1. Click **Add field**.
2. Enter **Name (English)** and **Name (Thai)**. The **Key (for API and import)** is filled in from the English name.
3. Choose the **Type**: **Text**, **Number**, **Money (baht)**, **Date**, **Dropdown**, **Multi-select**, **Person (member)** or **Checkbox**. For a dropdown or multi-select, add the **Choices** in English and Thai.
4. For deals and companies, tick **Keep a change history** to record every change to the field.
5. Click **Save**. Drag rows (or use the arrows on a phone) to set the order on forms.

- Each kind of record can have up to 30 fields in use. The page shows how many are used.
- The key and type can't change once the field exists. Renaming a choice keeps the records that already use it.
- To retire a field, click **Turn off (keeps saved values)**. **Turn on again** brings it back with its values.

Custom fields show under **More details** on the deal, account, contact and lead, and on the new deal and new lead forms. Anyone who can edit the record can fill them in. They also work through the API and MCP.

## Field rules

Go to **Settings** › **Field rules** to make a field depend on other values, for example "Contract no. is required when the deal is won".

1. Pick the tab (**Deals**, **Leads**, **Companies** or **Contacts**) and click **Add rule**.
2. Choose the **Field** and the **Rule**: **is required**, **is shown only** or **is read-only**.
3. Under **When**, add conditions (field, operator, value) with **Add condition**. Under **Match**, pick **All (AND)** or **Any (OR)**. A sentence shows how the rule reads.
4. Click **Save**. Use **Turn off** or **Delete rule** later.

Rules apply to custom fields and to a few standard deal and lead fields. They work in the app and the API alike: saving is refused with a message naming the missing fields, such as "Please fill in: Contract no.".

**Dependent dropdowns:** when you edit a dropdown field, set **Choices depend on** to another dropdown, then choose for each choice **Shown when:**. A choice with nothing set is always shown.

The **Rules** switches "lost reason required" and "next step required" appear in the list as system rules (**From CRM Rules, switched on**). Change them under CRM **Rules**.

## Automation rules

Go to **Settings** › **Automation** and click **New rule**. A rule is **When** › **Only if** › **Then**.

**When** (pick one, and choose what it **Applies to**: deal, lead, company or activity):

- **Record created**
- **Field changed** (optionally from one value to another)
- **Deal enters a stage** (tick stages, or none for any stage)
- **Date reached**: a number of days before or after a date field. Checked every hour, in Bangkok calendar days.

**Only if** (optional): conditions joined by **All of these** or **Any of these**. With no condition, the rule runs every time.

**Then** (one or more actions, in order):

- **Set a field**: a standard field or a custom field.
- **Create an activity**: type, due in N days, assigned to **The owner**, **The owner's manager** or **Someone else**.
- **Assign in turn (round-robin)**: pick **People to take turns**. People who have left are skipped.
- **Notify in the app**.
- **LINE or email message**: you can insert record values into the text.
- **Webhook**: posts JSON to your URL, signed with a Tonbab-Signature header.

### Messages wait for a person by default

A **LINE or email message** action makes a draft for the record's owner. Drafts wait in **Customers & activity** › **Messages to confirm**, where the owner can edit and **Send**, **Copy text** and **Mark as sent**, or **Discard**.

A rule sends by itself only when both are on: **Send automatically** on the rule, and **Let rules send LINE and email by themselves** on the Automation page. The company switch is off until an admin turns it on.

### Run log

Click **Run log** to see each run: **Done**, **Skipped**, **Will retry** or **Failed**, and why. A failed action is retried a few times, starting from the action that failed. The rules list shows how many runs failed in the last 7 days. A pipeline stage's **Auto-task on entry** also appears here with a **Stage task** badge; change its title and days in **Pipelines**.

## Field history

Deals and accounts have **Field changes**: who changed which field, from what to what, and when. It shows where the change came from, such as a bulk edit, the API, an import or a transfer between salespeople. For deals it covers stage, pipeline, value, owner, close date, probability, forecast category, status and lost reason. For accounts it covers name, tax ID, branch, sales owner, payment terms and more. Custom fields with **Keep a change history** ticked are included. You only see history for records you can open.

## Who can set this up

Custom fields and field rules need permission to manage sales plans, or company settings. Automation needs permission to manage sales plans. These tools are available on every plan.
