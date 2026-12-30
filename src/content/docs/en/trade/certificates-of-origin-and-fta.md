---
title: "Certificates of origin (CO) and FTA preferences"
description: "How to set the origin of each item, keep a register of certificates of origin (CO), link COs to declaration lines, work out the duty saved and use the Preference missed report in Tonbab."
section: trade
order: 6
updated: 2026-12-30
---

Goods from free trade agreement (FTA) partners can pay less than the normal duty rate when they come with a certificate of origin (CO). Tonbab records where each item comes from, which CO was used, how much duty it saved, and which lines missed a preference.

Tonbab has no tariff table of its own. Duty rates come only from what you confirm or from your company's past declarations. Rates are never guessed.

## Agreements Tonbab knows

| Agreement | Partners | CO form |
|---|---|---|
| ATIGA | ASEAN | Form D |
| ACFTA | China | Form E |
| AKFTA | South Korea | Form AK |
| AJCEP | Japan | Form AJ |
| JTEPA | Japan | Form JTEPA |
| AIFTA | India | Form AI |
| AANZFTA | Australia, New Zealand | Form AANZ |
| AHKFTA | Hong Kong | Form AHK |
| RCEP | RCEP members | Form RCEP |
| Thai–EFTA | Switzerland, Norway, Iceland, Liechtenstein (from 1 Jan 2027) | Origin declaration |
| TAFTA | Australia | Form FTA |
| TIFTA, TNZCEP, TPCEP, TCFTA | India, New Zealand, Peru, Chile | You pick |

Where the form or the start date is not confirmed yet, the app shows **to verify**. Tonbab only offers the agreements in force for that country on the import date.

## 1. Origin per item on the PO

1. Open the import PO, **Delivery** tab, **Origin & duty savings** section.
2. In **Origin per item**, set each item's **Origin**. Blank follows the order or the supplier's country.
3. Pick the **Agreement** you expect to use (or **No agreement**) and the **Privilege**.
4. Tick **CO requested** once you have asked the supplier, so the CO ships with the goods.
5. Click **Save origin**.

## 2. The CO register

Go to **Imports** › **Certificates of origin** and click **New certificate**.

| Field | What to enter |
|---|---|
| **Agreement** and **Form** | For example ACFTA and Form E. |
| **CO number** and **Status** | **Requested**, **Received**, **Rejected by Customs** or **Void**. |
| **Issue date** and **Valid until** | Tonbab suggests 12 months from the issue date. The real validity depends on the agreement (to verify). |
| **Issued by**, **Origin**, **Exporter**, **Exporter's country**, **Supplier** | As printed on the CO. |
| **Back-to-back CO**, **Third-country invoice**, **Issued retroactively** | Tick when they apply. |
| **Scan (PDF or image)** | Attach the CO. |

You can record a CO you have asked for but not received with the status **Requested**. Use the **Expiring soon** filter to see COs running out. A CO's detail page shows the declaration lines that use it and the duty saved. A CO that is linked to a declaration cannot be deleted.

## 3. Link the CO to declaration lines

Once the declaration is added, its HS lines show in **Origin & duty savings**. For each line, fill in:

- **Origin** and **Agreement**.
- **Certificate of origin**: pick a CO from the register, or **No CO**.
- **MFN rate %**: Tonbab suggests a confirmed rate or one from a past declaration. Not sure? Leave it blank and check an official lookup.
- **Applied rate**: the rate actually used on the declaration.
- **Privilege**, such as **FTA preference (CO)** or a BOI privilege. See [BOI privileges on declarations](/en/docs/trade/boi-privileges).

Tonbab works out the **Duty saved** as you type.

If you expect a refund, for example because the CO is still on its way, tick **Right to refund reserved** and enter the **Reserved on** date you told Customs before the goods left customs control.

## 4. The Preference missed report

Go to **Imports** › **Preference missed**.

The report counts lines that **paid duty**, whose origin is an FTA partner on the import date, and that used **no CO and no other privilege**.

- Choose **Last 12 months**, **All time**, or a **From** / **To** range.
- The top shows **Duty paid without a CO**, **Could have saved** (known rates only) and **Still claimable**.
- Each line shows the best known rate, marked **confirmed** or **from** a past declaration. Without one it says **Rate unknown**.
- It shows **Claim by** a date or **Refund window passed**, and **Refund reserved** if that was ticked on the declaration.

### Confirm a duty rate

1. Click **Confirm a rate**.
2. Open a link under **Look a rate up**: the Thai Customs tariff search, the DTN FTA Center or the ASEAN Tariff Finder.
3. Enter the **HS code (8 digits)**, the **Agreement** (or **MFN (normal rate)**), the **Rate %** and **Where you read it (link)**.
4. Save. Tonbab uses the rate for every line with the same 8-digit HS code.

From a line in the report, click **Start a refund claim** to open a prefilled claim. See [Duty refund claims](/en/docs/trade/duty-refund-claims).

A PO with missed lines shows a banner in **Origin & duty savings** with the duty paid and what a CO could have saved.
