---
title: "Cash, Bank and Bank Reconciliation"
description: "Add bank accounts, import statements from 12 Thai banks as Excel or CSV, match lines automatically and sign off your bank reconciliation."
section: accounting
order: 6
updated: 2026-12-30
---

**Cash and bank** manages your cash and bank accounts and reconciles them with bank statements. Import a statement file, Tonbab matches it against your books, and you confirm the matches or record what's missing.

> **Plans:** Accounting is included in every plan. See [Accounting overview](/en/docs/accounting/accounting-overview).

## Add a bank account

1. Go to **Cash & tax** › **Cash and bank**.
2. Click **Add account** and enter the bank and account number.
3. Choose the **Ledger account** it's linked to.

Each money account has a kind: **Bank account**, **Cash**, **Petty cash**, **E-wallet / gateway** or **Online store receivable**.

### Online store receivable

Use **Online store receivable** for money Shopee, Lazada, TikTok or another online store owes you until it pays out. It takes receipts, transfers and reconciliation like any account, but it isn't counted as cash. The accounting home and the money accounts page show it as its own total, and a payout to your bank counts as money in.

## Transfer between accounts

Click **Transfer between accounts**, choose the from and to accounts, enter the amount and click **Transfer and post**.

## Reconcile a bank account

Click **Reconcile** on the account to open **Bank reconciliation**.

### 1. Import the statement

1. Download the statement from internet banking as .xlsx or .csv.
2. Click **Import a bank statement** and choose the file.
3. Click **Check file**, then **Import {n} lines**.

Supported banks: KBank, SCB, Bangkok Bank, Krungthai, Krungsri, ttb, GSB, UOB, CIMB, KKP, LH Bank and BAAC. The file needs a date column and either withdrawal/deposit columns or a single amount column. The account number in the file must match the account. Importing the same file again adds nothing.

### 2. Match lines

- **Match** a statement line with an entry in your books, or **Match as a group** when several entries make up one amount.
- **Approve {n} sure** confirms all the matches Tonbab is confident about at once.
- Or tick the suggestions you want and click **Confirm selected ({n})**.
- **Not this** rejects a wrong suggestion.
- **Set aside** parks a line for later.

### 3. Record what's missing

For lines not yet in your books, such as bank fees or interest received, click **Record it in the books**, then **Post and match**. For transfers between your own accounts, use **Post transfer**.

### 4. Sign off

Click **Sign off to {date}** to lock matched lines up to that date. To change something later, click **Reopen** and give a reason. A wrongly imported file can be removed with **Withdraw**.

## Marketplace payouts and COD

Two pages help when money comes in from online stores and couriers.

### Post marketplace payouts

**Books & close** › **Automatic bookkeeping** › **Marketplace payouts** posts Shopee, Lazada and TikTok payouts to the ledger: fees, input VAT on fees, refunds and the amount the platform owes you.

1. Click **Import report** and upload the platform's own income or transaction report (Excel or CSV). The same line from two files is stored once.
2. Open a payout to see the **Voucher to post**, choose the **Voucher date**, and click **Post**.

Tonbab posts one voucher per payout (platform, shop and payout date). Orders already in Tonbab had their sale booked by the daily sales voucher, so the payout only clears the receivable and books the fees. Orders not in Tonbab have their sale booked by the payout voucher, so revenue isn't counted twice. **Unpost** makes a reversing voucher. You can set the accounts per platform and whether **Fees include 7% VAT (platform issues a tax invoice)**.

### Match payouts and COD to bank deposits

**Cash & tax** › **Cash and bank** › **Payout & COD matching** has three tabs:

- **Bank deposits**: money in from your imported statements (last 120 days) that isn't matched yet. Tonbab suggests which marketplace payouts or COD remittances make up each deposit, by amount, date and the channel named in the bank text, including payouts from the Khao Pad web shop's payment gateway. Tick one or more, lower an amount to leave the rest open for a later deposit, choose an account for any difference, and click **Confirm match**. The bank line is then ticked in the bank reconciliation.
- **COD remittances**: click **Import a COD remittance report** and pick the courier's file (Flash Express, DHL eCommerce or any CSV / Excel). Lines are matched to your parcels by tracking number and flagged if short, over, not found or duplicated. **Confirm** records the COD payment on each matched order and posts the COD fee as an expense. Importing the same report again adds nothing.
- **Clearing report**: what isn't in the bank yet, by stage (COD not remitted, remitted but not deposited, marketplace paid but not settled, settled but not deposited) and by age.

If the books aren't ready (for example the settlement isn't posted yet), the match is saved as **Waiting to post** with the reason. Click **Post waiting matches ({n})** later. A posted match can be undone with **Undo**, except inside a signed reconciliation.

## Tips

- Reconcile every month before filing PP30 and locking the period.
- Record bank fees deducted from incoming payments in the receipt's **Bank / gateway fee deducted** field, so matches line up.
- Use **Prepare payments** to pay many vendors at once; one payment voucher per vendor is easy to match to each transfer. See [Purchases and payments](/en/docs/accounting/purchases-and-payments).
