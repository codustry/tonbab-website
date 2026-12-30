---
title: "Members: Sign-up, Member Card, Campaign QR and Duplicate Merge"
description: "Run a retail membership programme in Tonbab: a member page with LINE or email sign-in, a member card scanned at the POS, campaign QR posters, marketing analytics, segments, automations and merging duplicate customers."
section: commerce
order: 6
updated: 2026-12-30
---

Tonbab Members lets shop customers join your membership with LINE or an email code. They get a digital member card that the cashier scans at the POS, and you see who bought what and which campaign brought them in. Points, rewards and tiers are in [Points and rewards](/en/docs/commerce/points-and-rewards).

Everything lives under **Commerce** › **Members & loyalty**. The tabs along the top are **Overview**, **Members**, **Points**, **Rewards & coupons**, **Tiers**, **Referrals**, **Birthday & welcome**, **Messages** and **Member app**. Where a topic has both settings and day-to-day work, switch between **Rules** and **Activity** under the tabs.

## Start with the overview

**Overview** shows your member count, new members in the last 30 days, live rewards and tiers. It lists what is still needed to go live and sums up each part in plain words, with an edit link.

## Set up the member page

1. Go to **Members & loyalty** › **Member app**.
2. Choose a **Public handle**. Your member page is then `app.tonbab.com/m/<handle>`. Changing it later breaks printed QR codes and shared links.
3. Set the **Name shown to customers**, **Logo** and brand colour.
4. Under **LINE sign-in**, connect your **LINE Official Account** and enter the **LINE Login channel ID**. Add a **LIFF ID** so the page also opens inside LINE. People without LINE get a 6-digit code by email instead.
5. Under **Sign-up fields**, set each question to **Ask** or **Required**. Phone, email and birthday are required by default. Members missing a required field are asked to complete it on their next visit.
6. Fill in **Privacy and consent**. Customers see the notice before they join, and marketing consent is asked separately for each channel.
7. Switch on **Turn on member pages**.

**Security keys** are generated for each company. **Rotate key** signs every member out (sign-in key) or stops old member card QR codes working at the POS (card key).

## What your customers see

- On the member page they tap **Continue with LINE** or **Use email instead**. Inside LINE (with a LIFF ID), sign-in happens without extra taps. No app to install.
- They enter their phone with a country picker, so foreign numbers work, and choose their country of residence.
- After agreeing to join they get **My card**: a QR code and a member number such as `TH 000 000 001 8` (country, running number and a check digit).
- The bottom menu can show **Home**, **Products** (browse only, no ordering), **Rewards**, **Claim points**, **History** and **Me**, depending on what you switch on.
- **News & promotions** you post appear on the member home.
- The page works in Thai and English.

## Join at the POS

On the register, tap **Member**:

- **Scan member card** attaches a member before payment, so the receipt shows the member number. A handheld scanner works too.
- Find a member by member code, phone or email. Tonbab offers an existing customer before it creates a new one.
- **Join as member** has two ways:
  - **Customer scans to join** (recommended): the till shows a QR, the customer signs up on their own phone, and the till picks the new member up for the sale.
  - **Sign up for the customer**: for people without a smartphone. Read the script to the customer and tick **The customer agreed to join, verbally**. Marketing consent is a separate box.

A shop can also print a **"Join" QR on receipts**.

## Members list and profile

**Members** lists every retail customer and member, with filters for channel, spend, last order, consent, sign-up campaign, tag, province and birthday month. Save your own views or share them.

- **Export** downloads the filtered list as CSV. Phone and email are masked unless you have full customer access, and each download is logged.
- Select rows to add or remove a tag.
- A member's page has tabs **Overview**, **Orders**, **Chat**, **Campaigns & forms**, **Timeline** and **Identities & consent**.
- **Invite to become a member** creates a single-use link and QR that lasts 7 days. **Send in chat** only puts the link in the reply box; nothing is sent until you send it.

## Duplicates and merge

1. On **Members**, open **Duplicate customers**. Tonbab lists pairs with the same phone, email or chat account, and near matches, each with a reason.
2. **✦ Find more duplicates with Tonbab AI** checks unsure pairs. It sees masked details only, shows the credit cost first, and never merges on its own.
3. Open a pair to **Compare**, pick the **Record to keep**, choose which details to keep, then **Merge**.

You can also select exactly 2 people on the list and click **Merge**, or use **Merge with another customer** on a profile to search any customer, even one with a different or chat name. Orders, chats, points, consents and form answers move to the kept record. The older member number is kept and the other one still works.

When someone signs up with a phone that already belongs to another customer, Tonbab does not link them automatically. Staff with merge rights get a bell notification and a banner to compare and merge. **Not the same person** hides a pair for good. **Delete customer** is refused when the record has orders, points or chats; merge it instead.

## Campaigns and QR posters

1. Go to **Customers & marketing** › **Campaigns & QR** and click **New campaign**.
2. Optionally pick a brand and a **Sign-up form** with extra questions from **Forms** (forms can ask for photos, videos and files).
3. **Add link** for each place you promote, then **Print poster** (A4 or A5) or download the QR.

A scan opens your member page. Tonbab follows each link from scan to sign-up to the first paid order within the attribution window (30 days by default).

## Marketing analytics

**Customers & marketing** › **Marketing analytics** shows **New members**, **Total members**, **Still buying**, **Member sales**, **QR scans** and **Sign-up rate**, compared with the previous period. You also get new members per week, a best-times heatmap and a campaign funnel you can export as CSV. Filter by date, brand and channel.

## Messages to members

**Members & loyalty** › **Messages** groups four tools. Each one is switched on separately:

- **News & promotions** on the member home.
- **Segments**: saved groups of members built from rules such as last purchase, spend, points, birthday month, consent, tags or province. Start from a template such as **Inactive 60 days** or **Birthday this month**.
- **LINE & email messages**: one-off messages to a segment. Only members who gave consent on that channel get them, with a weekly limit and quiet hours.
- **Automations**: ready-made journeys such as **Welcome series**, **Birthday**, **Points running out**, **Win-back**, **Thank you after a purchase** and **Tier-up congratulations**. Each shows its own sent, skipped and coupon numbers.

## Brands

Most member settings are set for the whole company first. Each brand can use the company default, have its own rules, or switch a feature off.
