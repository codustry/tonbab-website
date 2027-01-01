---
title: "Controlled documents: print to PDF, read and acknowledge, review reminders"
description: "Print controlled documents as Thai PDFs with a control header and copy stamp, hand them out to departments or people, collect read-and-acknowledge records, call back old copies and get review-due reminders."
section: compliance
order: 2
updated: 2027-01-01
---

Once a controlled document is approved and in force, Tonbab helps you get it to the people who use it and prove they read it. This page covers printing, the distribution list, read and acknowledge, and review reminders. Creating documents and sending them for approval happen on the **Master List** first.

> **Plans:** Compliance & Audits is on the Business and Enterprise plans, as invite-only early access. See [Plans and billing](/en/docs/getting-started/plans-and-billing).

## Print a document to PDF

1. Open the document from **Compliance** › **Master List**.
2. Click **Print**.
3. Choose the **Type of copy**:
   - **Uncontrolled copy**: for reference. The paper is stamped as valid on the print date only. Anyone who can view the document can print it.
   - **Controlled copy**: a numbered copy for a holder on the distribution list. Pick the **Copy number**. You need to give that holder a paper copy number first (see below).
   - **Master copy**: the document control centre's own copy.
4. Choose the **Paper language**, then click **Open PDF**.

Controlled and master copies need the document control permission. Every print is written to the activity log.

What the PDF looks like:

- A header on every page with your company logo (or your company name in bold), the document type and title, the code, revision, effective date and "page X of Y".
- Page 1 has the document details, the approval sheet (prepared by, reviewed by, approved by, with names, positions and dates in the Buddhist year), the revision history and the distribution list.
- The approved text follows from page 2.
- A QR code on every page. Anyone who scans it sees only the company, code, title, current revision, effective date and whether this copy is current, old or cancelled. The text and people's names are never shown.

A document that is no longer in force prints stamped OBSOLETE. You can turn the QR off in **Document settings** under **QR on printed documents**.

You can also print the register: **Print Master List (PDF)** from the Master List menu, and **Print (PDF)** on the standard's SoA page. Both print on landscape A4.

## Upload an outside or older PDF

Some documents already exist as a PDF: a customer's specification, a law, a standard you bought, or a procedure from your old system. You can keep them as controlled documents without retyping them.

1. On **Master List**, create the document and choose **Upload the PDF** (the other choices are **Write it in Docs** and **Only register the code**). An **External document** starts with this choice.
2. Choose or drop the PDF: PDF only, up to 20 MB. Click **Create and upload**.
3. Send it for approval as usual. The PDF becomes the text in force once approved.

The **PDF file** card on the document page opens the PDF in force or the one waiting for approval. To change it, start a revision first, then **Upload PDF** or **Replace PDF** on the draft.

When you print, the uploaded pages (up to 60) appear under the same controlled header as every other document. An external document carries a diagonal **EXTERNAL** watermark on every page; an older internal file carries the copy stamp instead.

## Hand out a document

Each document has a **Distribution and acknowledgement** card.

1. Click **Add holder**.
2. Under **Give to**, choose a **Department**, **Person** or **Role**.
3. Tick **Controlled paper copy** if they get a numbered printed copy, and enter the **Copy number**. Without it, they read in the app only.
4. Click **Add**.

To take someone off the list, remove them. Tonbab asks you to collect their paper copy if they have one. Only document control can change the list.

## Read and acknowledge

When a revision goes into force, everyone on the list is told to read it. People who read the old revision are also asked to hand back their old copy.

Each person sees their documents under **Compliance** › **To read**:

- **To read**: open the document, scroll to the end, then click **Acknowledge**. The button unlocks only after you reach the end.
- **Old copies to hand back**: hand the old paper copy to document control (or destroy it), then click **Confirm … handed back** for that revision (for example **Confirm Rev.02 handed back**).
- **Recently confirmed**: what you acknowledged lately.

On the document's card, document control sees how many holders acknowledged the revision in force. Click **See who** for the names still outstanding, and **Remind again** to nudge them. Anyone already reminded today is skipped.

When a document is cancelled, holders are asked to return their copies.

## Review reminders

Each document has a next review date. Tonbab reminds the document owner from 30 days before that date, and again when the review is overdue. An overdue review is also sent to the QMR of the document's standards. Each reminder is sent once, in the morning (Bangkok time).

## Related guides

- [Evidence, audits and the compliance calendar](/en/docs/compliance/evidence-audits-calendar)
- [ISO 9001 starter set and templates](/en/docs/compliance/iso-9001-starter-set)
- [Outside auditor portal](/en/docs/compliance/outside-auditor-portal)
