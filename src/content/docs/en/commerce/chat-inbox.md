---
title: "Shared Chat Inbox: LINE OA, Messenger, Instagram, WhatsApp and Marketplaces"
description: "Answer LINE OA, Facebook Messenger, Instagram, WhatsApp, Lazada and TikTok Shop chats in one Tonbab inbox: assign chats, internal notes, saved replies, link chats to CRM, LINE groups, auto-reply and the LINE rich menu."
section: commerce
order: 4
updated: 2026-12-30
---

The chat inbox brings customer messages from LINE OA, Facebook Messenger, Instagram, WhatsApp and Lazada and TikTok Shop buyers into one shared inbox. Your team replies from Tonbab, assigns chats to each other, writes internal notes, and links conversations to customers and CRM records.

Open it from **Commerce** › **Selling** › **Chat**, from **CRM** › **Customer chat**, or from the chat button in the corner of every page. The button opens the same inbox as a side panel (a full-height sheet on a phone), with **Open full page**. Staff who only have chat access can use the inbox without the rest of Commerce.

## Supported channels

| Channel | Status |
|---|---|
| LINE Official Account (one-to-one chats) | Live |
| LINE group chats | Live, turned on per LINE OA |
| Facebook Messenger | Live |
| Instagram Direct | Live |
| WhatsApp (WhatsApp Business Cloud API) | Live |
| Lazada buyer chat | Live, comes with the shop connection (see [Sales channels](/en/docs/commerce/sales-channels)) |
| TikTok Shop buyer chat | Live, comes with the shop connection |
| Shopee buyer chat | Not available: Shopee doesn't open chat to outside apps |

Sales channels and chat are included on every plan, within the plan's brands (an extra brand is ฿5,000 a year). See [Plans and billing](/en/docs/getting-started/plans-and-billing).

## Connect LINE OA

1. Go to **Commerce Settings** › **Sales channels** › **LINE OA**.
2. Click **Add account**.
3. Enter a label, pick a brand, and add details from the LINE Developers Console:
   - **Channel secret** from the Basic settings tab
   - **Channel access token** from the Messaging API tab
   - **Bot user ID** (needed if you have more than one LINE OA)
4. Tick **Enable this account**. Tick **Allow group chats** if you want LINE group messages in the inbox.
5. Click **Save account**, then copy the **Webhook URL** Tonbab shows into the LINE Developers Console.

## Connect Facebook and Instagram

1. Under **Sales channels**, open **Facebook & Instagram** and click **Add a page**.
2. Enter the **Facebook Page ID**, **Instagram account ID (optional)**, **Page access token** and **App secret**.
3. Choose your own **Webhook verify token**, then click **Save connection**.
4. In your Meta app, enter the **Webhook Callback URL** Tonbab shows and the same verify token.

## Connect WhatsApp

You need a verified Meta Business account and a WhatsApp Business Account with a phone number that isn't used in the WhatsApp app.

1. Under **Sales channels**, open **WhatsApp** and click **Add a WhatsApp number**.
2. Enter the **Phone number ID**, **WhatsApp Business Account ID**, **Permanent access token** and **Meta app secret**, and choose a **Verify token**.
3. Tick **Switch this number on** and click **Save**.
4. In your Meta app, paste the **Webhook callback URL** with the same verify token.

## Chats always start with the customer

A conversation appears when a customer messages you first. Staff can't start a new chat, because each platform forbids it. Facebook, Instagram and WhatsApp only allow replies within 24 hours of the customer's last message. Above the reply box, the thread shows the time left (for example "Reply window: 3h 12m left"). Once it closes, the box is locked and shows **Window closed — customer must message first**. LINE has no window, but messages count toward your LINE plan's quota.

## Working the inbox

- **Lists:** **Mine**, **Unassigned** and **All**, with counts. More views (such as **@ Mentions**, **Overdue**, **Snoozed** and **Spam**) are in the menu at the top of the list. Filter by channel, brand, status, priority or tag.
- **Assign:** tap the assignee and choose **Assign to me**, a teammate or no one. If nobody has the chat and you reply, it becomes yours. The person assigned gets a notification.
- **Status:** **Open**, **Waiting on customer**, **Snoozed** and **Done**. A new message from the customer reopens the chat. Set a priority (**Urgent**, **High**, **Normal**, **Low**), a topic and tags.
- **Waiting time:** each chat shows how long the customer has waited. After 1 hour it's marked **Overdue**.
- **Internal notes:** switch the reply box from **Reply** to **Internal note**. Notes are yellow, customers never see them, and `@` mentions a teammate.
- **Saved replies:** type `/` in the reply box to pick a saved reply.
- Drafts are kept per chat, so you can switch chats without losing what you typed.
- **Replied in LINE** marks a chat you answered directly in the LINE OA app, because messages typed there don't sync back.
- **Keyboard shortcuts** on a computer: J next, K previous, R reply, N note, A assign to me, Esc back, ? for the full list.

LINE profile pictures show next to chats, including the sender in group chats.

## Delivery status

Every reply shows its status:

- **Delivered**: the platform accepted the message.
- **Not delivered**: for example, outside the 24-hour reply window.
- For a channel that doesn't support replies, Tonbab doesn't send and tells you so.

## Who is this? Linking chats to customers and CRM

Use **Who is this?** to mark a chat as **Retail customer**, **Business lead** or **Spam**. Tonbab may suggest a type from the words in the chat, but never applies it by itself.

- **Link to existing** connects the chat to a lead, contact, company or customer already in Tonbab. Search by name, company, phone, email or LINE ID. Tonbab suggests up to 3 likely matches (same LINE account, a phone or email typed in the chat, or a similar name); one tap confirms.
- **Create lead** starts a new CRM lead from the chat. See [Leads and campaigns](/en/docs/crm/leads-and-campaigns).
- The details panel shows the customer's leads, deals, purchases and past chats.
- On unpaid orders, the chat panel has a **PromptPay QR** button to send a QR with the amount. See [Orders and customers](/en/docs/commerce/orders-and-customers).

Phone numbers and emails are shown in full only to staff allowed to see customer contacts.

## LINE group chats

When **Allow group chats** is on for a LINE OA, messages from LINE groups that include the OA arrive as their own threads. Use **Private** or **Groups** at the top of the list to filter. Each message shows the sender's name. Staff can reply into the group. The auto-reply bot answers in a group only when someone @mentions the OA. Group members are never added to CRM automatically.

## Saved replies

Managers set up the library under **Settings** › **Commerce & POS** › **Saved replies**. Inbox staff can view it and see how often each reply is used.

- Each reply has a title, a **Shortcut** (such as `/ship`), a **Category**, an optional shop, and up to 5 attached files.
- **Status**: drafts are hidden from the reply box and from Tonbab AI until approved.
- **Add starter replies** adds 10 Thai starter replies. The payment reply starts as a draft so you can fill in your bank details first.
- Replies can include the customer's name, the brand and the staff name. Picking a reply only fills the box; nothing sends until you press send.

## LINE auto-reply

**Commerce** › **Customers & marketing** › **Auto-reply** sets up replies per LINE OA:

- **Greeting** for new friends, returning friends and members.
- **Rules** that match keywords, phrases or patterns. Matching understands Thai spelling variations.
- **Hours & away** messages outside business hours.
- **Handover**: a keyword or "talk to staff" pauses the bot and marks the chat **Asked for staff**. Any staff reply also pauses the bot. Use **Pause bot** or **Resume bot** from the chat.
- **Test** to try messages before going live, **Insights** for the last 30 days, and **Suggested rules** from common questions.

In the inbox, **Suggest reply** drafts an answer with Tonbab AI using your real products, prices and stock (1 AI credit). It only fills the reply box; you decide whether to send it.

## LINE rich menu

**Commerce** › **Customers & marketing** › **LINE rich menu** manages the menu under your LINE chat, per LINE OA.

- Pick one of LINE's layouts or draw your own areas, upload an image or generate one, and set what each area does (open a link, send a message, member card, sign-up and more).
- **Tab sets** make a menu with 2–3 tabs.
- **Who sees what** shows different menus to non-members, members, or members from a campaign, with optional start and end dates. **See as** previews what each group sees. **Update everyone's menu** applies changes to existing friends.
- **Analytics** counts taps per area. Tonbab AI can suggest a layout and labels (1 AI credit); a suggestion becomes a new draft and is never published by itself.

Members and sign-up are covered in [Members and loyalty](/en/docs/commerce/members-and-loyalty).
