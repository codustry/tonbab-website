---
title: "Commerce Orders, Delivery, Payments, Tax Invoice Requests and Day Report"
description: "Manage shop and online orders in one place: delivery by courier, your own staff or pickup, courier booking, PromptPay QR and slip checks, the customer order page, tax invoice requests, sales fees and the daily sales report."
section: commerce
order: 5
updated: 2026-12-30
---

The Commerce app keeps orders from every channel, POS, marketplaces, online shops, LINE, Facebook and manual orders, under **Orders**. Daily sales are in the **Day report**.

## The orders page

Go to **Commerce** › **Selling** › **Orders**. The list opens on **Active** orders; cancelled orders are behind their own chip, and a search by order number still finds them. Each order has **Details** and **History** tabs.

Order statuses: Draft, Placed, Paid, Fulfilled, Completed, Cancelled and Refunded. A POS order cancelled automatically for not being paid shows **Cancelled (payment timed out)**.

On an order you can:

- **Send payment link**: emails the customer a payment link that works for 24 hours.
- **Issue tax invoice** for customers who need one.
- **Cancel order** (not possible once stock has shipped; handle it as a return instead).

Recording cash at the counter is done in [POS](/en/docs/commerce/pos).

## PromptPay QR and slip checks for chat and manual orders

LINE, Facebook and manual orders have a **PromptPay & transfer slips** panel on the order page.

- It shows a PromptPay QR for the amount still owed, using the shop's PromptPay or the company's (set in [POS › Set up payments](/en/docs/commerce/pos)). Click **Send QR to chat** to send it to the customer's LINE, Facebook or Instagram chat.
- When a customer sends a slip picture in chat, click **Check as transfer slip** under the picture. Staff can also **Upload slip** for a slip that came another way.
- If you connected a slip-checking service (your own EasySlip, Thunder or SlipOK account), a slip that fully matches is recorded as paid automatically. Anything else waits as **Needs review**. Without a service, every slip waits for staff.
- A slip already used for another payment is a **Duplicate slip** and can never be approved.
- Staff with the right permission click **Approve payment** (entering the amount on the slip) or **Reject**. Slips waiting for a decision are listed under **Slip review**.

## Stock reservation

When an order becomes paid, Tonbab reserves the stock automatically and shows a **Reserved** badge. Stock isn't taken out until you ship.

## Shipping address

LINE, Facebook and manual orders have a **Shipping address** card. Type the house number and road, then search a sub-district, district, province or postcode in Thai or English. Picking a row fills all four together, so the address is always a real Thai address.

## Ship an order

1. On the order, click **Create shipment**.
2. Under **How is this parcel leaving?**, choose one:
   - **Connected carrier**: book a courier from Tonbab (see below).
   - **Other courier or app**: Grab, Lalamove, LINE MAN, Kerry, J&T, Thailand Post or another, with an optional tracking number, tracking link and delivery fee. Click **Mark shipped**.
   - **Our own delivery**: your staff deliver it. It's marked shipped now; click **Mark delivered** when it arrives.
   - **Customer pickup**: click **Mark picked up** when the customer collects it.
3. With a connected carrier, the parcel goes through **To pick**, **To pack** and **To ship**, then **Mark shipped**. With the other methods, Tonbab completes the pick and pack steps for you.

Stock is issued once, when the parcel ships. **Edit tracking** lets you add or fix the courier, tracking number and tracking link later. For marketplace orders, Tonbab also notifies the marketplace; see [Sales channels](/en/docs/commerce/sales-channels). Online parcels can also be packed and handed to the courier at the [pack station](/en/docs/commerce/pack-station).

### Courier booking: Flash Express and DHL eCommerce

Connect your courier account under **Settings** › **Delivery Carriers**. Flash Express and DHL eCommerce (Thailand, domestic parcels) are supported. Then, on a parcel:

1. Check the recipient's name, phone and shipping address.
2. Enter the weight, choose **Cash on delivery (COD)** and the COD amount if needed, and click **Book** with the courier.
3. Click **Print label**. For DHL eCommerce, if no label was saved, use **Open DHL eCommerce portal**.
4. **Refresh status** pulls the latest tracking. **Cancel booking** works while the courier hasn't picked the parcel up yet.

## Customer order page

Every order can have a **Customer order page**: a link the customer opens without logging in. Click **Create link** on the order, then copy and send it.

The page shows your brand name and logo, the order status, the items (no prices for online orders), each parcel with its courier, tracking number, a track button and the tracking timeline. The customer's name and address are shortened for privacy. For POS sales, the page shows the bill instead of delivery progress. Customers can switch between Thai and English.

To send LINE messages automatically, go to **Commerce Settings** › **Sales channels** › **Order tracking page** and turn on **Send a LINE message when a parcel ships and when it is delivered**. Messages go from your connected LINE OA and count toward your LINE plan's message quota. You can choose the **Message language** and edit the **Message templates**.

## Tax invoice requests

Customers can ask for a full tax invoice from the order page (**Need a full tax invoice?**), from the QR on a POS receipt, or from their member history.

- The form asks **Who is the tax invoice for?**: **Individual** or **Company / legal entity**. For a company, **Look up by tax ID** fills in the name, head office or branch and address from the Revenue Department's VAT register. Everything stays editable.
- Requests arrive under **Reports & tax** › **Tax invoice requests**. Click **Issue tax invoice**, or **Reject** with a reason the buyer sees; the buyer can then send corrected details. An issued request is locked.
- Turn requests on or off with **Let buyers request a full tax invoice on the order page**, and set **Request window (days)** (1 to 90). The window applies to every channel: POS, online, LINE and member orders. After the window, the customer sees that it has expired, but staff can still issue from the order.
- The form is hidden when your company isn't VAT registered, or the order already has a full tax invoice.

Staff issuing a tax invoice from the order or the POS use the same buyer form.

## Sales fees (staff only)

Track what each sale costs in channel and payment fees.

1. Go to **Commerce Settings** › **Customer payments** › **Sales fees** and add rules per channel (POS, Shopee, Lazada, TikTok, Shopify, LINE, website, manual) and per payment method or provider: a %, a fixed amount, VAT on the fee, minimum/maximum and a start date.
2. On an order, the **Sales fees** panel shows the gross, each fee, VAT and the net received. Click **Calculate fees** or **Recalculate**. When marketplace payout files are imported, it compares the estimate with the actual fees.
3. **Reports & tax** › **Sales fees** shows fees by month, channel and payment method, with **Calculate the missing ones** and **Download CSV**.

Fees are never shown to customers, on receipts or on the customer order page. Matching marketplace payouts and COD money to your bank is covered in [Bank reconciliation](/en/docs/accounting/bank-reconciliation).

## Customers and members

Shop and online buyers are now under **Members & loyalty** › **Members** (the old Customers page opens there). Each buyer has a profile with their orders and purchase history. Buyers from Shopify and LINE SHOPPING become customer records automatically, but not members. See [Members and loyalty](/en/docs/commerce/members-and-loyalty); for points, see [Points and rewards](/en/docs/commerce/points-and-rewards).

### Commerce customers and CRM customers

Commerce customers are individual buyers, such as walk-in or online shoppers. B2B business accounts with deals and visits live in [CRM](/en/docs/crm/accounts-contacts-deals). Both use the same company and contact records.

## Day report

The **Day report** shows each day's sales. Step to the previous or next day and filter by channel or store.

- totals by payment
- totals by channel
- dine-in vs take-away
- sales by hour
- shipping fees charged at the POS

Download it with **Export CSV**.

## Commerce home

The Commerce **Home** page shows key numbers such as recent sales and order counts, a good place to start the day.
