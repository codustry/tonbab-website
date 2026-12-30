---
title: "Points, Rewards, Coupons, Tiers and Referrals for Members"
description: "Set up loyalty points in Tonbab: earn rules, expiry, points claims for online and in-store orders, rewards and coupons at the POS, welcome and birthday gifts, member tiers and invite-a-friend."
section: commerce
order: 7
updated: 2026-12-30
---

Once customers can join (see [Members](/en/docs/commerce/members-and-loyalty)), you can give them points, rewards, tiers and referral rewards. Everything is under **Commerce** › **Members & loyalty** and every part is **off until you switch it on**.

Settings work at two levels. Under **Whose rules are you editing?**, set **Whole company (default)** first. Each brand then picks **Use company default**, **Custom for this brand** or **Off for this brand**, and **Reset to company default** undoes a brand's own rules.

## Points

Go to **Members & loyalty** › **Points** › **Rules**.

1. Switch on the **Points programme**.
2. Under **How points are earned**, set how many baht give how many points and how parts of a point are rounded. **Amount that counts** chooses between the total the customer paid and the price before VAT. A live example shows the result.
3. Under **Expiry**, set how many months points stay valid. The default is 24 months, and older points are always used first.
4. Under **Earn channels**, choose which sales give points on their own: POS sales, plus your own Shopify and LINE SHOPPING shops. Refunds and cancellations take the points back.

Only purchases made after the customer joined, and after points were switched on, earn points.

### Points for online and in-store purchases

Shopee, TikTok and Lazada orders are not earned automatically. Members ask for them on **Claim points** in the member app:

1. Pick where they bought: Shopee, TikTok Shop, Lazada, LINE SHOPPING, Shopify or in store.
2. For a connected shop they type the order number (and their buyer name the first time). For a platform you have not connected, they also type the amount paid and can add a screenshot.
3. For an in-store or retailer purchase they choose the store and add the date, amount, receipt number and a receipt photo.

Tonbab checks each claim against your orders. The first claim on a platform is approved on its own when the last 4 digits of the phone on the order match the member. Otherwise it goes to staff. Set the claim window (default 90 days) and daily limit in **Online order claims** on the Rules page. A LINE SHOPPING order that is too old is refused straight away, and the same receipt photo cannot be used twice.

### Staff: claims and adjustments

On **Points** › **Activity**:

- The **Online order claims** queue lists claims to check. Approve, reject, or **Give it more time** while the order has not synced yet.
- A claim outside the window can only be passed with **Approve as an exception**, by someone with the "Approve points as an exception" permission, with a written reason.
- To change a balance, find the member and use **Points (+/−)**, **Reason** and **Adjust**. Deductions use the points closest to expiry first.
- An adjustment above the limit (default 10,000 points) goes to **Adjustments waiting for approval** and only applies after a different person approves it.

> **Plans:** Points are part of Commerce on every plan. Changing the adjustment approval limit, or requiring a second person for large exceptions, is an approval rule: Business and up, or the approval rules add-on on Standard.

## Rewards and coupons

1. Go to **Rewards & coupons** › **Rules** and switch on **Rewards**.
2. Open **Manage rewards** and click **New reward**. Choose **Discount %**, **Fixed baht off** or **Free product**, then set the points cost, stock, a limit per member, dates, how long the coupon lasts, a minimum order if needed, and the brand.
3. Untick **Show in the member catalogue** to keep a reward as a gift only (for welcome, birthday, tier or referral gifts).

Members redeem rewards in the app and get a coupon with a QR code. At the POS the cashier types or scans it into **Coupon code**, and the discount is applied to the bill. **Coupons issued** lists every coupon; you can void one with or without refunding its points. Expired, unused coupons do not refund points.

## Birthday and welcome gifts

On **Birthday & welcome**:

- **Give a welcome gift**: a reward given once, right after someone joins.
- **Sign-up bonus points**: points given once on joining (needs points switched on).
- **Credit purchases made before joining**: earlier paid orders, in store and online, earn points once if they are linked to the member or match their verified email. Choose how many days to look back (365 if left blank, up to 730).
- **Give a birthday gift**: a reward members can use around their birthday. **Window** sets when: **Birthday month**, **3 days either side** or **The birthday only**.

## Tiers

1. On **Tiers** › **Rules**, switch tiers on and set the review rule: **Rolling 12 months**, **Calendar year** or **Continuous (checked nightly)**, plus a **Grace period (days)**.
2. Click **Edit tiers and targets**, then **New tier**. Set the name, colour, **Qualify by** (**Spend (baht)** or **Points earned**), the target and the **Points multiplier**.
3. On each tier you can also add a birthday bonus or birthday reward, a tier-up gift, perks in your own words, and free samples per order.

Members move up as soon as they reach a target, and move down only at a review (at once in continuous mode). Staff with the right permission can **Set tier** by hand on a member's page, with a reason. Members see their tier, progress to the next tier and a **Tier benefits** page in the app. At the POS, a member with free samples gets a prompt to add them to the bill.

## Referrals

On **Referrals** › **Rules**, choose **Who is rewarded** (**Inviter only** or **Inviter and friend**), the **Reward type** (**Points** or **Coupon**), the **Friend's minimum first purchase (฿)** and the **Refund window (days)**.

Each member gets a personal link under **Invite friends** in the app. The reward is given after the friend's first paid purchase, and taken back if that purchase is refunded within the refund window. **Referrals** › **Activity** shows who invited whom.
