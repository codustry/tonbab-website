---
title: "Pack Station: Scan-to-Pack, Online Parcels, Courier Handover and Returns"
description: "Use the Tonbab Pack app to scan items against a delivery note or an online order, print marketplace labels, record packing videos, hand parcels to the courier with a signature, and receive returns."
section: commerce
order: 2
updated: 2026-12-30
---

The pack station (the **Pack** app) is used in the warehouse to pack goods. One station handles two kinds of work: B2B goods against a [delivery note](/en/docs/operation/delivery-notes), and online parcels from Shopee, Lazada, TikTok Shop, Shopify, LINE, Facebook and manual orders. Staff scan each item and Tonbab checks it's complete and correct. The station also handles the courier handover and returns. The app always uses a light screen.

## Prepare the device

1. Pair a tablet or Sunmi device as a kiosk with the **Packing** mini-app, as in [Install the app and kiosk mode](/en/docs/getting-started/install-app).
2. Create PINs for packing staff under **POS Operators**.
3. On a Sunmi device, install Sunmi Browser or Sunmi Cloud Print Service to print on the built-in printer.

## Pack a delivery note

1. Sign in with your PIN. The screen shows **Ready to scan**.
2. Scan the delivery note number, or tap **Pick Delivery Note from list**.
3. Tap **Start packing**. Stock is reserved from this device's warehouse.
4. Scan items one by one. On each line you can:
   - **Undo one** after an extra scan
   - **Set lot** for lot-tracked products
   - **Pack the rest** to count the remaining quantity
   - **Skip**, with a reason such as out of stock, damaged, customer request or ship later
5. Tap **Close session**, enter **Boxes** and the total weight, then tap **Confirm pack**.

The delivery note becomes **Packed**. The office then clicks **Issue & Ship** on a computer to take the stock out.

## Other actions

- **Reprint pack slip** if a slip is lost or didn't print.
- **Void** cancels a pack that isn't finished.
- **Request reversal** on a delivery note that was already issued. The request goes to the office for approval.

## Stock tab

The **Stock** tab lets you **Look up stock** in the warehouse, showing on hand, reserved and available quantities, and print a stock slip.

## AI Count tab

The **AI Count** tab counts items from a photo. It's a counting helper: saved counts go to its own history, not to stock.

1. Under **What are you counting?**, keep **Auto (AI decides)**, pick an item such as **Pipes**, **Boxes** or **Bottles**, or type what to count.
2. Tap **Take photo**. Shoot from straight above, or straight at the ends of pipes and bars, in even light.
3. AI puts a dot on each item it sees. Tap a dot to remove it, or tap empty space to add one. **Zoom** and **Undo** help on dense piles.
4. Tap **Save to history**. The count is kept with its photo and dots; tap a count under **Recent counts** to open it, or tap **Share** to send the proof photo.

Each photo uses 1–2 AI credits from your company's monthly allowance, however many items it finds: 1 for a normal photo, 2 for a dense pile that has to be counted in sections. If the count fails, the credits are given back. See [AI credits](/en/docs/getting-started/plans-and-billing#ai-credits).

## Printing

The app prints slips on a Sunmi built-in printer or through the browser's print dialog. If nothing prints, check that Sunmi Cloud Print Service is installed and set as the device's default print service.

## Pack online orders

1. Open the **Online** tab. **Online orders to pack** lists paid online orders with reserved stock that aren't packed yet. Filter by **Shop**, **Platform** or **Courier**.
2. Scan an order number, platform order ID, tracking number or parcel number (from the list, or the scan box on the first screen) to open the parcel.
3. Tap **Start packing**. Tonbab creates the parcel if the order doesn't have one yet.
4. Scan each item. Green with a high beep means OK. Amber means too many, and red means the item isn't in this order, so put it back. A product barcode, the product SKU, or the seller SKU on the marketplace order line all match.
5. If an item can't be scanned, use **Confirm without scan** with a reason. A kiosk operator who isn't a floor manager needs a manager's PIN.
6. Tap **Mark packed**.

For marketplace orders, use the button to get the label from the platform and print it (100×150). If the marketplace hasn't arranged the shipment yet, print the label from the marketplace later. Orders with no platform label use your courier's label; see [Orders and customers](/en/docs/commerce/orders-and-customers).

## Packing videos

Go to **Commerce Settings** › **Packing video** to turn on **Record packing videos** (off by default). Set **Keep videos for (days)** and **Longest video (minutes)**.

- When it's on, the station uses its camera and records one video per parcel, from **Start packing** until the parcel is packed. The order number, station and time are shown in the picture, with no sound.
- Before the first recording, each staff member sees a notice and taps **I understand** (PDPA). A **Stop** button is always on screen.
- Find videos under **Commerce** › **Packing videos** by order number, platform order ID or tracking number. **Share link** makes a link valid for 1 hour to 7 days that shows only the video, the order number and the date, for marketplace disputes.
- Videos are deleted automatically after the number of days you set, and they count toward your plan's storage.

## Courier handover

1. On the first screen, tap **Courier handover**, choose the courier and enter the rider's name, phone and vehicle plate. Tap **Start handover**.
2. Scan each parcel. The screen shows expected, scanned and missing parcels for that courier, and warns about a wrong courier, a parcel not packed yet, a parcel already on another handover, and so on.
3. The rider signs on the screen. Tap **Close handover**. Every scanned parcel is marked shipped and the stock is issued.
4. **Print sheet** prints the handover sheet with parcels, the COD total, missing parcels and the rider's signature. Past handovers are in **Handover history**.

## Returns station

1. Tap **Returns station** and scan the tracking number or order number.
2. Take photos of the parcel and every item.
3. Count each item as **Resellable**, **Damaged**, **Missing** or **Wrong item**. Choose the warehouse for resellable goods and, if you like, a warehouse for damaged goods.
4. Tick **Refund needed** if the customer is owed money; finance handles the refund.
5. Tap **Complete receipt**. Resellable goods (and damaged goods, if you chose a warehouse) go back into stock.

## Boxes and packaging

Under **Settings** › **Packaging** you can keep your box sizes and tape:

- **Box sizes**: add your own sizes or **Load Thai postal box presets**, then **Match stock items to box sizes** so each box is a stock item.
- **Box calculator**: enter what you're shipping to get a suggested box size and the tape needed.
- **Record boxes used**: takes boxes and tape out of stock.
- **Tape rolls** and **Settings** for overlap, clearance and other defaults.
