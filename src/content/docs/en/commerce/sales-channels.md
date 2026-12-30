---
title: "Sales Channels: Shopee, Lazada, TikTok Shop, Shopify, LINE SHOPPING and Khao Pad"
description: "Connect your online shops to Tonbab by brand: sync Shopee, Lazada, Shopify, LINE SHOPPING and Khao Pad web shop orders automatically, reserve stock, push stock levels and notify the marketplace when you ship."
section: commerce
order: 3
updated: 2026-12-30
---

Tonbab pulls orders from your online shops in automatically, next to your shop orders. Paid orders reserve stock in the warehouse you choose, and when you ship in Tonbab, it tells the marketplace too. All channels are set up in one place, grouped by brand.

## Channel status

| Channel | Status |
|---|---|
| Shopee order sync and ship notification | Live |
| Lazada order sync and ship notification | Live |
| Stock push to Shopee / Lazada (per-shop rules) | Live |
| TikTok Shop | Buyer chat live; order sync not available yet |
| Shopify order import | Live |
| LINE SHOPPING order import | Live |
| Khao Pad web shop (orders, stock, tracking) | Live |
| Lazada and TikTok Shop buyer chat | Live, see [Chat inbox](/en/docs/commerce/chat-inbox) |
| Shopee buyer chat | Not available (Shopee doesn't open chat to outside apps) |
| LINE OA, Messenger, Instagram and WhatsApp chat | Live, see [Chat inbox](/en/docs/commerce/chat-inbox) |
| Courier booking: Flash Express, DHL eCommerce | Live, see [Orders and customers](/en/docs/commerce/orders-and-customers) |

The BigSeller file import has been removed. Connect your shops directly instead.

## Which plan includes channels

Every sales channel is included on every plan. Each brand gets every channel with unlimited stores. Brands included: Starter 1, Standard 2, Business 5, Enterprise unlimited; an extra brand is ฿5,000 a year. See [Plans and billing](/en/docs/getting-started/plans-and-billing).

## The Sales channels page

Go to **Commerce** › **Commerce Settings** › **Sales channels** (also in **Settings** › **Commerce & POS** › **Sales channels**). The tabs are **Shops by brand**, **Khao Pad**, **LINE OA**, **Facebook & Instagram**, **WhatsApp** and **Order tracking page**.

**Shops by brand** has one section per brand, plus **No brand** for shops not linked to a brand yet. Each section lists the brand's shops by channel, a **POS / Storefront** row with its registers and devices (**Manage menu** opens the shop menu), and **Connect** buttons for channels the brand doesn't use yet. The top of the page shows how many brands and POS shops you use on your plan.

Each shop shows one status:

- **Connected**: orders sync automatically. The card shows when it last synced.
- **Reconnect needed**: the shop's authorization expired or was revoked. Click **Reconnect**.
- **Not connected**: click **Connect** and sign in to the platform.
- **Being set up by Tonbab**: Tonbab is still finishing that platform's connection. Your shop is saved, and Connect turns on when it's ready.
- **Paused**: the shop is turned off. Click **Edit** and turn syncing back on.

## Connect a Shopee or Lazada shop

1. In the brand's section, click **Connect** for the platform (or **Add** another shop for that platform).
2. Name the shop and choose **Fulfil from warehouse** (where stock is reserved and issued).
3. Click **Save and connect** (to Shopee or Lazada), and sign in with your seller account. No API keys are needed.
4. When you come back, the shop shows **Connected**.

Leave **Advanced (for Tonbab support)** closed.

## Connect Shopify

Choose **Shopify: install the Tonbab app**, enter the **Shop address (myshopify.com)** and click **Continue to Shopify**, then approve the read-only access. If the Tonbab app isn't available for your store, use **Shopify: use the store's own app** with your own custom app's keys. After connecting, you can **Test connection**, choose how many days to import with **Import last days**, and **Disconnect**.

## Connect LINE SHOPPING

In OA Plus, an admin creates an API key (Settings › API keys). In Tonbab, open **LINE SHOPPING**, paste the **API key (X-API-KEY)**, save, and paste the webhook address Tonbab shows into OA Plus. Tonbab only reads orders; nothing is sent back to LINE SHOPPING.

Buyers from Shopify and LINE SHOPPING become customer records automatically (not members). A Shopify buyer is matched by their Shopify customer, then by an exact phone number or email. See [Members and loyalty](/en/docs/commerce/members-and-loyalty).

## Connect a Khao Pad web shop

1. In your Khao Pad admin, go to Settings › Connectors › Tonbab and copy the pairing code.
2. In Tonbab, open the **Khao Pad** tab, paste the **Pairing code**, choose the **Warehouse that fulfils web orders**, and click **Connect**.
3. Web orders flow into Tonbab. Tonbab sends stock levels, tracking numbers and tax invoice numbers back to the web shop.
4. **Products to match** lists Khao Pad SKUs that aren't linked to a Tonbab product yet. **Problems to look at** lists orders that couldn't sync, with **Retry**.
5. Optional: **Send store sales to the web shop** sends sales from the register of this warehouse to Khao Pad. It's off by default.

## Order sync

Tonbab pulls new orders on a schedule automatically. To pull right away, click **Sync now**.

Marketplace statuses map to Tonbab like this:

| Marketplace status | Tonbab status |
|---|---|
| Unpaid / pending | Pending |
| Ready to ship / shipped / delivered / completed | Paid (enters fulfilment and reserves stock) |
| Cancelled / returned / refunded | Cancelled |

## Stock push rules

From a Shopee or Lazada shop card, open **Stock push rules** to send the stock each listing may sell.

- **Push stock to this shop** is off by default.
- **% to publish**, **Buffer to hold back** and **Sold out at or below** decide the number shown. A priority shop gets the stock first when stock is low.
- Choose which warehouses count. Packs and bundles are worked out from their components.
- Mark products **Don't push**, check **Preview: quantity per listing**, and use **Push now** to send right away.

## Ship and notify

Ship marketplace orders on the [Orders](/en/docs/commerce/orders-and-customers) page, or pack them at the [pack station](/en/docs/commerce/pack-station). When you click **Mark shipped**:

- Tonbab issues the stock from the linked warehouse.
- It tells Shopee or Lazada the order has shipped (Lazada assigns the tracking number).
- On success you see **The marketplace was notified**. If it fails, a message asks you to check the connection.

## Payouts and fees

Matching marketplace payouts and COD money to your bank account is covered in [Bank reconciliation](/en/docs/accounting/bank-reconciliation). To estimate channel fees on each sale, see [Sales fees](/en/docs/commerce/orders-and-customers).

## Other channels

- **LINE OA, Meta (Facebook, Instagram) and WhatsApp** connect for customer chat. See [Chat inbox](/en/docs/commerce/chat-inbox).
- **In-store** sales go through [POS](/en/docs/commerce/pos).
