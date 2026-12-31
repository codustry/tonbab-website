---
title: "Packing lists and shipping marks for export"
description: "Build an export packing list from a delivery note with cartons, lots, net and gross weights and CBM, check it against the invoice, print it in English or Thai, print a shipping-mark label for every carton, and tick cartons off on a phone."
section: trade
order: 10
updated: 2026-12-31
---

A packing list tells the buyer, the forwarder and customs what is in each carton. Tonbab builds it from your delivery note and the packing details on each product, so you don't type cartons and weights by hand.

> **Plans:** Business and Enterprise (Export). See [Exporting in Tonbab](/en/docs/trade/export-overview).

## Add packing details to products

On each product, the **Export & packing** section holds:

- **Net weight per unit (kg)**: the product only, without packaging
- **Units per carton**
- **Full carton gross weight (kg)**
- **Outer carton size (cm)**: length × width × height. Tonbab shows the volume of one carton in m³.
- **Country of origin**: Thailand by default

The gross weight per unit is the product's existing **Weight per unit** field.

## Build a packing list

1. Go to **Operation** › **Export** › **Export overview** and open **Pack and label**.
2. Click **New packing list**.
3. **Build from a delivery note**: pick the delivery note. Tonbab fills in the lines: the quantity shipped, split by the lots and expiry dates the delivery note took stock from, then into full cartons and one part carton. Weights and volume come from the product's packing details.
4. The sales invoice made from the delivery note is linked by itself. You can pick another under **Commercial invoice**.

## Edit and check

Under **Details**, set the **Package type** (cartons, pallets, crates, cases, bags, drums, bundles or packages), the **Print language**, the **Container no.** and **Seal no.**, and the **Shipping marks**. In the marks, `{n}` and `{total}` become the carton number and the number of cartons, and the preview shows the label for carton 1.

Under **Lines**, edit a line to change the carton range, quantity per carton, weights or carton size. Tonbab works out the quantity and m³ again. Two lines with the same carton range count as one mixed carton. **Renumber cartons** puts the numbers back in order, and **Rebuild from delivery note** starts the lines again.

**Checks** warns you about:

- quantities that don't match the invoice or the delivery note
- items packed but not on the invoice, or not packed yet
- gross weight less than net weight, or missing weights
- missing carton numbers
- carton numbers that overlap another line. This one stops you from finalising.

**Totals** show the packages, net and gross weight and volume.

## Finalise, print and label

- Click **Finalise** to lock the list. To change it later, choose **Edit again** from the **⋯** menu. **Void** keeps the list on file with a reason. A draft can be deleted.
- **Print** gives an A4 packing list in English, or in Thai with Buddhist-year dates: seller and buyer, invoice, delivery note and PO numbers, container, carton ranges, lots and expiry, quantities, net and gross weights, measurements, CBM, totals and the shipping marks. The header shows your company logo, or your company name when you have no logo.
- **Shipping marks** prints one label per carton, marked "C/NO. n OF N", at 100 × 150 mm or 4 to an A4 sheet, with an optional barcode.

## Pack on a phone

**Packing screen** shows a big card for each carton. Enter the **Weight off the scale (kg)**, then tap **Packed** (or **Undo**). A progress bar shows how many lines are packed. When everything is packed, go back to the list to finalise it.

## Related guides

- [Exporting in Tonbab](/en/docs/trade/export-overview)
- [Delivery notes](/en/docs/operation/delivery-notes)
