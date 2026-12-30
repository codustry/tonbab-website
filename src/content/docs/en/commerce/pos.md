---
title: "POS: Shop Setup, Devices, Payments and Receipts"
description: "Set up Tonbab POS: products and POS names, registers and devices, PromptPay QR with the amount, Beam card and Bolt+ terminal, SCB Thai QR, receipts with a tax invoice QR, refunds and the end-of-day report."
section: commerce
order: 1
updated: 2026-12-30
---

Tonbab POS is a point-of-sale app for tablets, phones and Sunmi devices. Each sale takes stock out of the shop's warehouse straight away. You can take payment with your shop's own PromptPay QR, card and QR through Beam (including a Beam Bolt+ terminal), SCB Thai QR, or record cash.

## Set up before you sell

POS settings are under **Commerce** › **Commerce Settings** › **POS**, which has these tabs:

| Tab | What it's for |
|---|---|
| POS Catalog | Choose which products show on the till (**Show on POS** / **Hide from POS**). If you choose none, every sellable product shows. |
| Shop menus | Menu, prices, logo, PromptPay and queue prefix per shop (for several brands). Products that can't be sold right now show with a warning instead of disappearing. |
| Restaurant & Café | Dining options, service charge, queue numbers, receipt printing and the full tax invoice QR on receipts |
| Item options | Size, sweetness, toppings and recipes |
| Printers | Receipt and order-ticket printers |
| Registers (ภ.พ.06) | Registers, auto-cancel of unpaid orders, and pairing a Bolt+ card terminal |
| Kiosk Devices | Pair tablets with a shop and warehouse, and keep the device list for the ภ.พ.06 filing |
| POS Operators | Staff PINs and refund approvers |

Pairing devices and creating PINs are covered in [Install the app and kiosk mode](/en/docs/getting-started/install-app). PIN operators don't count as users on your plan.

### Product settings that affect the till

On the product form:

- **Name on POS**: a short name for till tiles, the cart and the receipt (up to 80 characters). Leave it blank to use the product name. A full tax invoice still shows the product's own name.
- **Price and VAT**: choose **Price includes VAT** or **Price excludes VAT** for this product, or keep the company default. One cart can mix both kinds and the VAT still comes out right.

### Auto-cancel unpaid orders

In **Registers (ภ.พ.06)**, **Auto-cancel unpaid POS orders** cancels POS orders that are still unpaid after the time you choose (from 15 minutes up to 24 hours), or choose **Off (never cancel)**. Tonbab checks every 15 minutes. Orders with money on them, stock already issued, or a slip waiting for review are left alone. A cancelled order shows **Cancelled (payment timed out)**, and its reserved stock is released.

## Set up payments

Go to **Commerce Settings** › **Customer payments** and choose your **Accepted payment methods**:

- **PromptPay (shop QR)**, with no fee. Type a PromptPay number (mobile, 13-digit ID or e-wallet), or drag in your shop's existing PromptPay QR or bank shop QR (such as K SHOP). Tonbab reads the QR and then makes its own QR with each order's amount filled in, so customers don't type the amount. Before selling with a bank shop QR, pay ฿1 to it and check the money arrives. If you uploaded a QR picture before, click **Use a generated QR instead**. You can **Require a slip photo** and set **Who can confirm without a slip**.
- **Check slips automatically** (every plan, using your own EasySlip, Thunder or SlipOK account). A slip is refused if it's less than the total, paid a different PromptPay, is older than 24 hours, or was used before.
- **Beam Checkout** for credit/debit cards and PromptPay through Beam. Enter the Merchant ID, Secret API key and Webhook signing secret, then add the webhook URL Tonbab shows to your Beam account.
- **Cash** and **Manual payment** for cash or a separate card terminal.

### Payment gateway per method

Under **Payment gateway per method**, choose who processes PromptPay QR payments (Beam or SCB) and card payments (Beam). Beam is the default. If the chosen gateway isn't connected, that method is hidden at the till and on payment links until you connect it.

### SCB Thai QR (new)

**SCB Thai QR** connects your company's own SCB partner account, so QR payments go straight into your SCB account. Enter the keys from SCB, then click **Test connection**: it creates a ฿1.00 test QR and checks it with SCB without saving anything. Start with **Sandbox (testing)**. **Production (real money)** needs your company's SCB certificate set up first; contact Tonbab support for that step. An SCB payment is checked with SCB before the order is marked paid.

## Make a sale

1. Open the POS app and sign in with your PIN.
2. Search or tap products. They build up in the **Ticket**.
3. Use the chips above the total: **Member**, **Coupon**, **Discount** (bill discount in % or ฿) and **Shipping** (a delivery fee for this sale, with an optional courier). Add a **Line discount** and a **Dining option** if used.
4. The **Charge** button shows the amount due. Tap it and choose how the customer pays:
   - **PromptPay (shop QR)**: the customer scans a QR with the amount already in it, then **Take photo of slip** or **Upload slip**, and tap **Confirm payment received**.
   - **PromptPay** or **Card** through Beam, or PromptPay through SCB: Tonbab waits for the payment and confirms it automatically. The QR screen has **Copy payment link**, so you can send the link to the customer instead.
   - **Bolt+ terminal**: see below.
   - **Manual**: choose **Cash**, enter the cash received to work out **Change**, then tap **Mark paid**.
5. The **Sale complete** screen offers **Print receipt**, **Email receipt** and **New sale**.

### Beam Bolt+ card terminal (new)

You can pair a Beam Bolt+ terminal, or the Beam Bolt app on an Android phone, with a register. The till then sends the amount to the terminal.

1. Set up Beam Checkout first.
2. In **Registers (ภ.พ.06)**, find **Bolt+ card terminal**. On the device, sign in to Beam Bolt and choose pairing mode, then type the **Pairing code** and click **Pair**.
3. At the till, choose **Bolt+ terminal**, pick card or PromptPay, and tap **Send to terminal**. The customer pays on the terminal and the sale is recorded automatically. You can **Cancel on terminal** or **Send again**.

This connection is new, so try it with a small sale first. A Bolt+ that isn't paired can still be recorded as a manual payment (**Bolt+ external**).

## Find the customer

Tap the **Member** chip or **Find member**. A cashier signed in with their own account can search by part of a name, nickname, LINE or Facebook chat name, or the last 4 digits of a phone number. Thai search ignores tone marks and spaces. Before you type, the sheet shows **Your recent customers**. A shared kiosk device without a personal login finds customers only by exact member code, full phone number or email. Every search is recorded in the audit log.

If no member is linked, the payment sheet shows a reminder with a **Find member** button. It doesn't stop the sale. After a sale you can also use **Find member** then **Attach**, or **New customer** then **Save & attach**. Members, points and rewards are covered in [Members and loyalty](/en/docs/commerce/members-and-loyalty).

## Receipts

The thermal slip (58 or 80 mm), the on-screen receipt and the PDF use the same layout. A receipt shows the seller's address and phone, the register's ภ.พ.06 approval number and POS ID, the cashier, unit prices, item counts, the payment reference, a barcode of the receipt number, a COPY mark on reprints, and points for members. A receipt that isn't a tax invoice (a company that isn't VAT registered, or a register with no Revenue Department POS ID) doesn't print VAT lines.

### Full tax invoice request QR

Turn on **Full tax invoice request QR** in **Restaurant & Café** to print a QR on receipts. The customer scans it, fills in their details on the sale page, and the request goes to **Tax invoice requests** for staff to issue. Each register can follow the company setting or turn it on or off. How many days customers can ask is set in the **Order tracking page** settings. See [Orders and customers](/en/docs/commerce/orders-and-customers).

### Device list for ภ.พ.06

In **Kiosk Devices**, each device gets a permanent internal ID. Under **Details** you can add the **Serial number**, **Model** and **Revenue Department POS number (POS ID)** (the number starting with E). The POS ID prints on receipts. **Download CSV** or **Print list** gives the device list for the ภ.พ.06 filing. Each sale remembers which device it was made on.

## Receipt printers

- **Sunmi devices with a built-in printer:** tap the printer icon in the header › **This device's printer** › **Print on this device**, choose 58 or 80 mm paper, then **Print a test slip**. In Sunmi Browser, receipts print without a print dialog.
- **Network printers:** go to **Printers** › **Add printer**, choose the role **Customer receipt** or **Order ticket**, then connect **On this network** (enter the IP address) or **Collects from Tonbab** (paste a URL into the printer). Click **Test print**.

With no printer set up, POS uses the browser's print dialog. The POS app always uses a light screen.

## Refunds and cancelled sales

1. Open the **Orders** tab in the POS app, open the order and tap **Refund**.
2. Choose items and quantities (or **Select everything**) and a reason.
3. Choose **Give the money back as**: original payment, cash, bank transfer or store credit.
4. Choose whether to **Put the items back in stock**.
5. A manager enters their **Manager PIN** and taps **Confirm refund**.

Unpaid orders can be cancelled with **Cancel order**. On a cancelled sale with no money on it, **Ring up again** copies the items, prices, discounts, shipping fee and customer into a new sale (coupons aren't copied).

## Close day

**Close day** shows the day's summary: **Net takings**, totals **By payment**, and refunds. Download it with **Export CSV** or open the **Full report**. This is a report; there is no step for counting the cash drawer against it.

## Plan limits

POS shops: Starter 2, Standard 5, Business 15, Enterprise unlimited. POS devices are unlimited on every plan. An extra POS shop is ฿2,000 a year. See [Plans and billing](/en/docs/getting-started/plans-and-billing).
