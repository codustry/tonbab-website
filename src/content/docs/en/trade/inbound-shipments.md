---
title: "Inbound shipments: track imports and receive them into stock"
description: "How to create inbound shipments in Tonbab: consolidate several POs into one shipment, plan the journey, add tracking numbers, weight and volume, enter each charge once for the whole shipment, and receive the goods."
section: trade
order: 3
updated: 2026-12-30
---

An inbound shipment is one trip, for example one AWB or one B/L. One shipment can carry goods from several POs, even from different suppliers, and one PO can be split over several shipments.

## The shipment board

Go to **Operation** › **Purchasing** › **Imports** and pick the **Shipments** view.

- Shipments are grouped by stage: **Ordered** › **At forwarder** › **In transit** › **Customs** › **Arrived** › **Received**.
- Filter by **Supplier**, **Forwarder**, **Mode** and **ETA (arrives Thailand)**, such as **Late** or **Arriving in 7 days**.
- Switch the **Layout** between **Columns** and **Cards**.
- The **Needs a shipping plan** box lists overseas POs with goods on no shipment yet.

## Create a shipment

1. Click **New shipment** on the board, or **New shipment from this PO** on a PO, or tick several POs in **Needs a shipping plan** and click **Consolidate {n} POs**.
2. **Purchase orders**: pick one or more issued POs.
3. **Lines on this shipment**: untick or lower a quantity to leave it for a later shipment.
4. **How it reaches us**: answer a few quick questions, such as how the supplier sends it, where the supplier's job ends and who imports it. Pick **Don't know yet** for anything you're unsure of. Tonbab lays out the legs.
5. **Transport details** and **Tracking numbers**: fill them in now or later.
6. Click **Create shipment**.

## Transport details

| Field | Meaning |
|---|---|
| **Who clears customs** | **We clear (ใบขน)**, **Courier clears**, **DDP (duty paid)** or **No customs (domestic)**. Choose before charges are recorded. |
| **Who carries it** | For example **Our forwarder**, **Courier on our account (DHL / FedEx / UPS)**, **The supplier ships** or **Platform shipping (Taobao, 1688…)** |
| **Forwarder / courier we pay** | The company you pay for transport. Thai or foreign decides withholding tax. |
| **Airline** / **Shipping line** | Who actually carries the goods. Left blank, Tonbab fills it from the AWB prefix or the B/L SCAC prefix. |
| **Ships from** | Where the goods leave from. It can differ from the supplier's country. |
| **ETD (departs)** / **ETA (arrives Thailand)** | Used to flag late shipments. |
| **Weight and volume** | Gross weight, volume (CBM), cartons and the divisor. |

**Chargeable weight** is the larger of gross weight and volumetric weight. Default divisors are sea 1,000, air 6,000, land 3,000 and courier 5,000 cm³/kg. You can change them for the company and per shipment. If the carrier's bill prints a chargeable weight, enter it in **Chargeable kg on the carrier's bill**.

## Journey and tracking numbers

- The **Journey** is split into legs, for example supplier › warehouse abroad › Thailand. Click **Edit the legs** to add, remove or reorder them. The shipment status follows the legs.
- Click **Save as a route** to reuse it, and make it the supplier's default if you like.
- Add as many **Tracking numbers** as you need. Pick the **Kind of number**: **Master AWB / BL**, **Parcel number**, **Courier number** or **Taobao / platform order no.**.

## Shipment charges

In **Charges and landed cost** on the shipment, click **Add charge** and enter each bill once for the whole shipment. Tonbab splits it over the lines and every PO gets its share, by the **Split by** basis you choose.

- **Read a document with AI**: drop a forwarder invoice, courier bill, customs receipt or Taobao order list. Tonbab suggests charges, tracking numbers and weights, and you **Add** them one by one.
- If a PO already has the same charge, Tonbab asks whether to **Replace these PO charges with this shipment charge**.
- **Landed cost by line** shows goods, charges and unit cost for every line. Claimable VAT is held out of cost.
- **Bills to payees** creates draft bills from charges not yet billed. If one invoice covers several shipments, add them and click **Create one bill for {n} shipments**.

## Receive the shipment

1. Click **Receive this shipment**.
2. Pick **Receive into warehouse** and **Received on**.
3. Enter the quantity received for each line. Leave it blank or 0 to receive later. Partial receipts are fine.
4. Click **Create receipts**. Tonbab makes one draft goods receipt per PO.
5. Open each receipt, check serials, lots and QC, then post it to move the stock.

See [Goods receipts](/en/docs/operation/goods-receipt).

Once goods are received, carrier, customs handling and mode are final. Once charges are allocated over the lines, the shipment's lines are fixed too.

## Cancel or delete a shipment

- **Cancel shipment**: its lines become free to put on another shipment.
- **Delete shipment**: only an empty shipment. Its number is reused only if it is the latest one.
