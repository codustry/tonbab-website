---
title: "Landed cost and duty: record charges, allocate them and close the costs"
description: "How to record freight, forwarder fees, import duty and bank fees in Tonbab, let Tonbab AI read import documents, allocate landed cost over the goods, bill each payee, close the costs and print the landed-cost sheet."
section: trade
order: 4
updated: 2026-12-30
---

Landed cost is the goods value plus every import charge that belongs in cost: freight, insurance, import duty, clearance and bank fees. Tonbab spreads these charges over each item, so you know the real cost per piece.

Everything on this page is on the import PO's **Delivery** tab. If you enter charges on a shipment, see [Inbound shipments](/en/docs/trade/inbound-shipments).

## The overview on the Delivery tab

The top of the tab shows the **Total landed cost**, import costs in baht and as a percent, and the cost per unit. The **Next step** box tells you what comes next, such as **Set the shipment**, **Add the customs entry (ใบขน)**, **Record the real shipping costs**, **Receive the goods**, **Create the bills** and **Close the costs**.

## Let Tonbab AI read your documents

In **Documents**, drop a bank slip, supplier invoice, forwarder or courier bill, or customs receipt.

1. Pick who it **Belongs to**, or **Let Tonbab AI decide**.
2. Tonbab AI reads it and drafts the charges on the right card.
3. Check and edit them, then save. Nothing is posted until you do.

An admin sets this up in **Settings** › **Procurement**, under **Read import documents automatically**:

- **Let Tonbab AI read each document I drop** uses AI credits per document. When off, files are only attached.
- **Let Tonbab AI record true costs automatically when confident**: when a document is clear and nothing is recorded for it yet, Tonbab records the cost, and you can **Undo** it. Otherwise it stays a draft.

A file you already uploaded is not read again, and no credit is used.

## Shipment measurements

On the **Shipment measurements** card, enter the **Transport**, **Gross weight (kg)**, **Volume (CBM)** and **Cartons**, or the carton size. Tonbab works out volumetric and chargeable weight. Charges priced per kg or per CBM follow these figures, and you can **Undo** the update.

## Record actual charges by payee

Charges are grouped in one card per party you pay.

| Card | What goes in it |
|---|---|
| **Supplier** | Charges on the supplier's invoice and bank fees paid to the supplier. |
| **Freight forwarder** | Service fee, transport and the duty or port charges they paid for you. |
| **Customs (กรมศุลกากร)** | Duty and other amounts paid to customs. Import VAT comes from the declaration. |
| **Courier** | Courier, storage and other carriers. |

Click **Add actual charge** on the card and fill in:

- **Charge type** and **Payee**.
- **Priced by**: **Fixed amount**, **Per kg (gross weight)**, **Per CBM**, **Per chargeable kg** or **Percent of goods value**. You can add a **Minimum charge** and **Round the total** when the carrier prints rounded totals.
- **Currency** and **FX rate used**.
- **VAT**: **Claimable 7%**, **7% not claimable (in cost)** or **No VAT**.
- **Withholding tax %**: defaults from the payee and the charge. Change it if the bill says otherwise.
- Tick **Paid on our behalf** when the forwarder paid and the receipt is in your name. It has no VAT and no withholding.
- **Customs declaration**: link the charge to a declaration (optional).

### Charges billed in parts

If the forwarder bills freight in several invoices, choose **Part of** an estimate under **Which estimate does this charge replace?** Each part comes off the estimate, and the rest stays in landed cost until you tick **This is the last part**. If you pick nothing, the actual charge replaces every estimate of that type.

## Import duty

- Until the real duty is known, Tonbab estimates duty from each product's **Default duty rate (%)** (set in the product's HS code section).
- When you record the real duty on the **Customs (กรมศุลกากร)** card or from the declaration, it replaces the estimate.
- Excise tax goes into the duty column of the cost card and is spread by customs value.
- Import VAT is not a cost. A VAT-registered company claims it from the customs receipt. See [Customs declarations](/en/docs/trade/import-declarations).

## The import cost card

The **Import Cost Card** shows cost per item, with columns for **Freight**, **Fwd.** (forwarder / handling), **Duty**, **Clear.**, **Ins.**, **Packing**, **Bank** and **Other**, then **Landed** and **Cost/pcs**. **Estimate vs actual** shows the variance by cost type.

## Split a group charge over several POs

If one bill covers several POs, the recommended way is to enter it on the shipment. If you use a **Shipment group** on the Delivery tab, choose **Split by**: **Goods value (default)**, **Weight**, **Volume (CBM)** or **Manual %**. The shares add up to exactly 100%, and any rounding goes to the largest PO. If some POs have no weight, Tonbab uses value instead.

## Receive and bill

1. **Receive the goods.** The goods receipt puts stock in at the estimated landed cost on that day.
2. **Create the bills.** On each payee card, click **Create bill**. Tonbab makes a draft bill for that payee; check and post it in Accounting. If the forwarder paid import VAT for you, enter **Import VAT this payee paid for us (THB)** so it goes to input VAT on the bill.
3. The supplier's goods bill is recorded with **Record supplier invoice**. See [Import purchase orders](/en/docs/trade/import-purchase-orders).

## Close the costs

When the actual charges are in, open the **Close costs** card.

1. Check the preview **By cost type** and **By goods receipt line**.
2. For an estimate that will not be charged, click **Waive** so it stops blocking the close.
3. Check the **Journal entry** (Dr / Cr) and pick the **Close date**.
4. Tick **I have checked the preview. Close the costs.** and click **Close costs**.

What the close does:

- The goods receipt already valued the stock at the estimated landed cost. Closing adds or takes off **only the difference** between actual and estimate.
- Stock still on hand is revalued. The part already sold or used goes to cost of sales. Newest stock is assumed to be the part still on hand.
- The cost clearing account is released. If the books are still kept in your previous system, no journal entry is posted.

While the costs are closed, the charges, bills and goods receipts of the PO are locked. To change something, click **Undo close** and give a reason. Tonbab reverses the journal entry and the stock revaluation together. Closing needs the cost permission and the accounting post permission.

## The landed-cost sheet

Click **Landed-cost sheet** on the cost card for an A4 landscape sheet in four parts:

1. Landed cost per line
2. Charges (estimates and actuals, with payee and document)
3. Customs declarations
4. Exchange rates used

It ends with Prepared by, Checked by and Approved by lines. Click **Print / Save as PDF**. If something changed after the cost card was last calculated, the sheet asks you to recalculate first.
