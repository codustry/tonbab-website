---
title: "Outside auditor portal: give your CB auditor or CPA a read-only link"
description: "Invite a certification body auditor or your CPA to a read-only, time-limited link. They confirm their email with a code, every view is logged and watermarked, and they can ask for documents or propose adjusting entries without a seat."
section: compliance
order: 5
updated: 2027-01-01
---

Outside auditors often need to look at your records before or during an audit. Instead of emailing files, give them a read-only link to exactly what they need. They don't need a Tonbab user account or a seat.

There are two kinds of auditor:

- **Certification body (CB)**: your ISO auditor. They see the standards and audit window you choose.
- **CPA (accounts)**: your licensed auditor (ผู้สอบบัญชีรับอนุญาต). They see one fiscal year of your books.

> **Plans:** Business and Enterprise. CB links need Compliance & Audits (invite-only early access). CPA links need only Accounting, which is in every plan, so any company on Business or Enterprise can invite its CPA. On a smaller plan the page shows an upgrade note. See [Plans and billing](/en/docs/getting-started/plans-and-billing).

## Invite an auditor

1. Go to **Settings** › **Outside auditors** (also in the Compliance menu).
2. Click **Invite auditor**.
3. Under **Who is auditing**, choose **Certification body** or **CPA (accounts)**.
4. Enter the **Auditor's name**, their email and the **Certification body (optional)** or **Audit firm (optional)** and **CPA licence no. (optional)**.
5. Choose what they may see:
   - CB: the **Standards**, and optionally a window (**Window from** and **Window to**). Evidence and audits outside the window stay hidden.
   - CPA: the **Fiscal year**. Tick **Let them propose adjusting entries** if you want.
6. Set how long the **Link works for** (up to 90 days) and the **Email language**. Tick **Email the link to the auditor**, or copy it yourself.
7. Click **Create link**. The link is shown once.

You need permission to manage auditor access for CB links, and permission to manage accounting for CPA links.

## How the auditor signs in

The auditor opens the link and enters their email. Tonbab sends a 6-digit code that works for 10 minutes. A session lasts at most 12 hours and never past the link's end date.

Every page and file carries a watermark with the auditor's email, the date and time and their firm. It's in Excel exports too, and the auditor's email is in each downloaded file name. Every view, download and export is logged.

## What the auditor sees

**CB auditor**

- the Master List and the documents in force, read only, with a Master List Excel export
- the clauses with your SoA decisions
- the certificate, certification body and scope
- **Requests**: they can ask you for a document or record

**CPA**

- trial balance and general ledger, with Excel export
- financial statements
- the year-end record and filed papers
- the fixed asset register
- VAT and withholding tax: filings and monthly figures
- the **PBC** list (documents prepared by client). **Add the usual year-end items** adds 13 standard items in one tap.
- proposed adjusting entries, if you allowed them

Proposed adjustments are never posted. They wait for your accountant.

## Answer requests and proposals

On **Settings** › **Outside auditors** each link shows its state (**Active**, **Expired** or **Revoked**), the last code sent, last sign-in and live sessions.

- **View log** shows what the auditor opened, downloaded or exported.
- Answer a request or PBC item with text and **Attach files** (up to 20 MB each), then **Send answer**. Or **Decline** it.
- For a proposed adjustment, choose **Accept** or **Don't accept**, with a note. Accepting doesn't post anything: post the voucher yourself in Accounting.

## Comments from the auditor

On a CB auditor link, the auditor can leave comments on a document, a CAR or a request under **Your comments**: they write the comment and click **Send comment**. Only the auditor and your company see it, and the auditor sees only the comments made on their own link. A link can send up to 30 comments in 10 minutes.

When a comment arrives, the person who created the link gets a notification in Tonbab (no LINE, email or SMS). Reply in **Auditor comments** on the document page or the finding page, or on the **Comments** tab of **Settings** › **Outside auditors**, which also shows how many are waiting for a reply. Each comment has one reply, shown to the auditor under your company name; **Edit reply** replaces it. Every comment is logged with the auditor's views.

**New link** makes a fresh link and signs everyone out of the old one. **Revoke** stops the link at once and can't be undone. Invite them again if needed.

## Related guides

- [Evidence, audits and the compliance calendar](/en/docs/compliance/evidence-audits-calendar)
- [Year-end close](/en/docs/accounting/year-end-close)
