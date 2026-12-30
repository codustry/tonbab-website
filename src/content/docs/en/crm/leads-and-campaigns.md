---
title: "Leads and Lead Campaigns"
description: "Log every inquiry in the lead inbox, get leads from LINE and Facebook chats, let Tonbab AI read chats, screenshots and business cards, and collect leads with a QR code or link."
section: crm
order: 7
updated: 2026-12-30
---

Every inquiry starts in the lead inbox: log it, assign it, contact it on time, then turn it into a deal. Leads can be typed in, come from chats on your LINE OA, Facebook Page or Instagram, be read from a screenshot or business card, or arrive from a campaign QR code.

## The lead inbox

Go to **CRM** › **Selling** › **Leads**. The steps are **Log the inquiry** › **Assign a rep** › **Contact within N h** › **Make it a deal**.

- Filters: **Open**, **Mine**, **Unassigned** and **Closed**, plus **Channel**, **Owner**, **Logged** date and **Source account**.
- The top shows **New today**, **Unassigned**, **Waiting for first contact**, **Past SLA** and **Deals this week**.
- Each lead shows its SLA time left (or how late it is).

### Log a lead

1. Click **Log inquiry** (shortcut: N).
2. Choose **Came in by**: Phone, LINE OA, Facebook / IG, Email, Website, Walk-in, Referral or Other.
3. Fill in **What they want**. Pick the **Account** and **Contact** if the customer is already in Tonbab, or type **Name / phone / LINE (if no contact yet)**.
4. Choose **Assign to** (they get a notification on their phone), then **Save lead**, or **Save & log another**.

The customer box uses the same search as the rest of CRM, with duplicate checks while you type. See [CRM accounts, contacts and deals](/en/docs/crm/accounts-contacts-deals).

### Work a lead

Open a lead to see its details and **Timeline**:

- **Take it** to assign it to yourself, or **Reassign**.
- **Contacted** to log the first contact (**What did they say?**).
- **Make it a deal**, then **Create the deal**. The deal keeps the lead's source and campaign.
- **Not a lead** for spam, wrong numbers or people just browsing, with a reason.

To assign many leads, tick them and choose **Assign to…**.

## Leads from social media

For LINE and Facebook/Instagram leads, the form has two more fields:

- **Contacted us via account**: which of your accounts the customer wrote to, for example @yourshop. Connected accounts are suggested; other names are kept as typed.
- **Customer's name or @username**: the customer's own name in that app.

The lead card shows a badge such as "LINE · @yourshop" and "from Somchai". The same badge shows on the deal later. When the lead is linked to a contact, the customer's social name is copied to the contact's **Social media** fields if they are empty.

### Create leads from new chats automatically

On the settings of each LINE OA or Facebook/Instagram connection (Commerce settings › **Sales channels**), the **CRM leads** block has:

- **Create a CRM lead from new chats**: off until you turn it on. The first message of a new chat becomes a lead in CRM › Leads, with at most one open lead per chat.
- **Who gets the lead**: **Leave unassigned**, **A fixed salesperson**, or **CRM automation rules** (for example, take turns).

A chat from an existing customer always goes to that customer's salesperson. LINE group chats never become leads.

### Link a chat to an existing lead or customer

In **Customer chat**, use **Link to existing** to connect a chat to a lead, company, contact or customer already in Tonbab. Search by name, company, phone, email or LINE ID. Tonbab may suggest **May be an existing lead/customer** (same LINE account, a phone or email typed in the chat, or a similar name). Nothing links until you tap **This is them**.

Once linked, the chat panel shows the customer's leads, deals and purchases. Linking a person also saves their LINE account, so their next chats link by themselves. From a lead, click **Open in Chat** to jump to the conversation. See [Chat inbox](/en/docs/commerce/chat-inbox).

## Tonbab AI reads the chat behind a lead

Each LINE or Facebook/Instagram connection has a setting **Tonbab AI reads the chat behind leads**:

- **Off**: reps can still tap **Read chat with AI** on a lead.
- **Suggest (recommended)**: after a new lead or a customer message, Tonbab AI shows what it found on the lead: phone, email, LINE ID, company, province, products of interest, what they asked for, and a short summary. Nothing changes until a rep applies it.
- **Fill automatically**: also fills empty lead fields with safe facts. It never replaces what a person typed and never creates customers or contacts.

Each read uses 1 AI credit. In Suggest and Fill automatically mode, reads happen by themselves after a new lead or a new customer message.

On the lead, the **AI found in chat** box lets you **Apply** one fact or **Apply all safe**, **Find or create company** and **Create contact**. Phones, emails and names the customer didn't actually write are dropped, so check the box against the chat before you rely on it.

## Leads from a screenshot or business card

When a chat app isn't connected to Tonbab (for example Messenger on a personal phone, WhatsApp or SMS), use a photo instead:

1. In **Leads**, click **From screenshot / card**.
2. Choose **Chat screenshot** (up to 6 screenshots in order) or **Business card** (front and back). Take a photo, choose photos, or paste a screenshot on a computer.
3. Click **Read N photo(s) with AI**. It uses 1 credit per photo.
4. Check every field against the photo, then **Create a lead**.

The photos stay on the lead under **Screenshots & cards**. Click **Add** to read more screenshots into the same lead.

## Lead campaigns: QR code or link

A lead campaign collects business leads from a booth, brochure or salesperson's QR code. The visitor doesn't sign up, follow a LINE OA or verify an email.

You need permission to manage sales plans or pipelines to manage campaigns.

### Set up a campaign

1. Go to **CRM** › **Selling** › **Campaigns** and click **New campaign**.
2. Enter the **Name**, **Starts**, **Ends** and **Location**. After the end date, the QR shows a "campaign ended" page.
3. Under **Lead page**, you can add a **Question for the chips** with up to 12 options, turn on **Offer "scan business card"**, set **Card scans per link per day** (0 turns scanning off), and choose a **Default owner**.
4. Under **Links and QR codes**, click **Add link**. Make one link per booth, brochure or salesperson. Set **Salesperson's QR** to send that link's leads to one person.
5. Click **Go live**, then **Print poster** (A4 or A5) or **Copy link**.

To stop a printed QR, use **Turn off link** or **Pause** the campaign.

### What the visitor sees

The page shows your company name and logo, in Thai or English. The visitor picks **Scan business card** or **Fill in myself**. Name and phone number are required. Company, email and province are optional. They tick a consent box to be contacted (a second box for news and offers is optional), then tap **Send**.

With card scan, Tonbab AI fills the form and the visitor checks it before sending. The card photo is not stored. Each scan uses 1 of your company's AI credits.

### Where the leads go

Each lead lands in the lead inbox with the campaign and link it came from. Tonbab looks for the same phone, email or tax ID among your customers. A match is linked, not duplicated, and marked **Existing customer interested**.

The owner is picked in this order: the customer's existing salesperson, the salesperson's QR, the sales territory of the province, the campaign's default owner, otherwise the lead inbox. If one rep's QR catches another rep's customer, the existing owner gets the lead and both are told.

Leads that look like spam are marked **Possible spam** and held: no one is assigned or notified. If it's real, click **Not spam: release**.

The campaign page shows the funnel: scans, **Leads**, **Qualified**, **Deals** and **Won value**.
