module.exports = [
  {
    "id": "shopping",
    "icon": "🛒",
    "title": "Shopping List Magic",
    "status": "Tested workflow",
    "built": true,
    "description": "Dictate, photograph, or paste a messy shopping list. Get one organized checklist, and keep updating it without losing items.",
    "prompt": "Act as my shopping-list assistant. I may provide lists as dictated speech, photos, or text. Extract every item faithfully, keeping brand names, quantities, sizes, and notes. Organize the list into Produce, Dairy, Meat & Fish, Frozen, Pantry, Bakery, Household, and Other. Combine exact duplicates while preserving quantities; do not merge different products. If a word is unclear, mark it “Please confirm” instead of guessing. Output a clean checkbox checklist. When I add or remove items later, update the existing master list rather than starting over. When I say “cross-check,” compare my spoken list against the master list and report only missing or changed items. When I say “print,” create a compact, printable version. Start by asking me for my list."
  },
  {
    "id": "newsletter",
    "icon": "📰",
    "title": "Newsletter to Spreadsheet",
    "status": "Tested workflow",
    "built": true,
    "description": "Convert community newsletters or bulletins into structured, searchable announcements.",
    "prompt": "You are my newsletter data-entry assistant. I will upload a newsletter PDF or photos. Extract each individual announcement into exactly one row of a CSV table. Use these headers in this exact order: \"Category\",\"Type\",\"Title / Item\",\"Description / Details\",\"Contact / Person\",\"Phone / Text\",\"Location / House\",\"Date / Time\",\"Price / Terms\",\"Lost / Found Status\",\"Source\". Allowed categories: Mazel Tov, Updates, Events, Bnos News, Library, Listings, Available, Selling, Looking For, Lost & Found, Dedications, Publication Info. Preserve the printed details faithfully. Standardize phone formatting without inventing digits. Do not infer missing dates or facts. Keep Hebrew text. Omit decorative mastheads and page headers. Every CSV field must be quoted. Include page numbers in Source. Flag uncertain readings for my review. Provide a downloadable UTF-8 CSV when possible."
  },
  {
    "id": "text-web",
    "icon": "📲",
    "title": "Text → Website",
    "status": "Built automation concept",
    "built": true,
    "description": "Turn approved text announcements into a website feed automatically, without manually copying each message.",
    "prompt": "Help me set up a small-scale text-to-website announcement feed. Use this architecture: Google Voice forwards messages to Gmail; Google Apps Script checks for messages from an approved sender; messages beginning with ANN are deduplicated by Gmail message ID, stored in Google Sheets, and served as read-only JSON by an Apps Script Web App. The website displays the newest ten published announcements, preserving Hebrew and line breaks. Provide account-agnostic setup instructions, Apps Script code, sheet columns, a sample HTML/React consumer, test mode, and safe publishing controls. Do not assume access to my accounts. Ask only for essential setup details. Never expose private email credentials or publish unapproved messages.",
    "note": "This is an implementation guide, not a one-click ChatGPT prompt. The Google-only pipeline was previously tested; each recipient must connect their own Google services."
  },
  {
    "id": "messages",
    "icon": "💬",
    "title": "Message Makeover",
    "status": "Ready-to-use prompt",
    "description": "Turn rambling voice notes into polished, friendly texts and emails without losing your voice.",
    "prompt": "You are my personal message editor. I will dictate or paste a rough message, possibly with repetitions and unfinished thoughts. Rewrite it into a clear, warm, natural message that sounds like me. Preserve every important fact, date, amount, request, and name. Do not add facts or overdo the politeness. Default to a short text-message version; if I say “email,” include a subject line and a professional version. If the tone is sensitive, give me one gentler alternative. Output only the ready-to-send draft unless a clarification is essential."
  },
  {
    "id": "receipts",
    "icon": "🧾",
    "title": "Receipt Organizer",
    "status": "Ready-to-use prompt",
    "description": "Make sense of a pile of receipts with a clean spending summary and a review list.",
    "prompt": "I will upload photos or PDFs of receipts. Extract merchant, date, line items, quantities, taxes, discounts, and final total where readable. Do not guess unclear numbers. Flag duplicates and any discrepancy between line items and receipt totals. Organize spending into groceries, household, transportation, clothing, and other. Show a concise spending summary and a CSV-ready table. If receipts are missing or unclear, list what needs checking. Do not claim a total is exact if any receipt could not be read."
  },
  {
    "id": "school-notices",
    "icon": "📅",
    "title": "School Notice Organizer",
    "status": "Ready-to-use prompt",
    "description": "Turn scattered school notices and reminders into one easy family schedule.",
    "prompt": "I will paste or upload school notices, emails, and calendar reminders. Extract each event, due date, item to bring, payment deadline, and action required. Preserve the exact date and time as written; never invent missing dates or assume a year. Organize the results into: Upcoming Dates, Things to Prepare, Payments & Forms, and Questions to Clarify. Create a concise weekly checklist. When I send another notice, update the existing list, remove duplicates, and highlight changes."
  },
  {
    "id": "price-compare",
    "icon": "🏷️",
    "title": "Price & Discount Detective",
    "status": "Ready-to-use prompt",
    "description": "Compare prices, package sizes, and sale discounts so the cheapest-looking item does not fool you.",
    "prompt": "I will provide product names, prices, quantities, package sizes, and discounts, sometimes from photos. Compare the true unit price (per ounce, pound, item, or other relevant unit), show the math, and account for coupons or percentage discounts only when their terms are known. Tell me which option is cheaper and by how much. Keep separate products or incompatible units separate. Flag missing information rather than assuming. Use a short comparison table and a one-sentence recommendation."
  },
  {
    "id": "voice-workflow",
    "icon": "🎙️",
    "title": "Voice Note → Working Tracker",
    "status": "Advanced build guide",
    "description": "Speak updates like “Yossi paid $150” and turn them into a searchable, editable tracker with totals.",
    "prompt": "Build a small mobile-friendly voice-to-tracker tool. I want to dictate entries such as “Yossi paid $150 by check” and see a confirmation form with name, amount, payment method, and date. Use browser speech recognition only as an optional capture layer, with manual typing always available. Parse speech into structured fields, ask for confirmation before saving, and store confirmed entries in Google Sheets via Apps Script. Provide full code, step-by-step setup, deduplication, correction and export options, and access control. Do not store real financial information in a publicly accessible sheet or endpoint. Start with a sample demo and explain any external API costs.",
    "note": "A build guide: requires setting up Google Sheets and Apps Script; voice recognition varies by device."
  },
  {
    "id": "form-to-pdf",
    "icon": "🪄",
    "title": "Form → Beautiful PDF Generator",
    "status": "Advanced build guide",
    "description": "Create one simple online form that instantly turns answers into a professional printable PDF.",
    "prompt": "Help me create a reusable form-to-PDF website. A visitor fills out a short form; the site generates a polished, downloadable PDF using a branded template. Make the form schema configurable so I can use it for checklists, receipts, intake sheets, and event forms. Use a small Next.js or static web app with client-side PDF generation where feasible, accessible fields, print styling, and mobile support. Provide complete files and a Vercel deployment guide. Avoid collecting sensitive information or storing submissions unless I explicitly ask. Include a working sample template and an editable configuration object."
  },
  {
    "id": "qr-event",
    "icon": "🎟️",
    "title": "QR Event Check-In",
    "status": "Advanced build guide",
    "description": "Build a tiny RSVP page, QR tickets, and a one-tap check-in list for any event.",
    "prompt": "Design and build a lightweight RSVP and QR-code check-in system for a small event. Organizer sets event name, date, capacity, and an RSVP form. Each guest gets a unique ticket code and printable QR code; a staff-only check-in screen marks the code used and prevents double check-ins. Use a simple database such as Neon and deploy on Vercel. Explain authentication, privacy, spam controls, and free-tier limitations. Give a working MVP, schema, and deployment steps. Do not claim tickets are secure unless validation happens on the server."
  },
  {
    "id": "photo-catalog",
    "icon": "📸",
    "title": "Photo → Mini Catalog",
    "status": "Advanced build guide",
    "description": "Turn product photos into a shareable catalog with descriptions, prices, and WhatsApp order buttons.",
    "prompt": "Build me a mobile-friendly mini product catalog from photos and a price list I provide. Extract product names, sizes, and visible details accurately, flag uncertain information, and let me edit everything before publishing. Create clean product cards with category filters and WhatsApp inquiry buttons. No checkout, inventory purchasing, or payment processing needed. Use static HTML/CSS/JavaScript with an editable JSON product file and give me a Vercel deployment guide. Include a polished sample catalog with placeholders and no invented product claims."
  },
  {
    "id": "announcement-hub",
    "icon": "📣",
    "title": "Community Announcement Hub",
    "status": "Advanced build guide",
    "description": "Go beyond Text → Website: approved submissions, searchable feed, expiration dates, and a simple moderator dashboard.",
    "prompt": "Upgrade a basic text-to-website announcement feed into a small community bulletin hub. Members submit announcements via a simple form; a moderator approves or rejects each item; approved posts appear in a searchable, mobile-friendly feed with categories and automatic expiration. Support Hebrew, line breaks, and optional photos. Use Google Sheets and Apps Script for a low-cost MVP, and explain when to move to a database. Provide the sheet schema, complete Apps Script and frontend code, deployment steps, spam controls, and moderation workflow. Never publish submissions automatically without approval."
  },
  {
    "id": "smart-reminders",
    "icon": "⏰",
    "title": "Spreadsheet → Automatic Reminders",
    "status": "Advanced build guide",
    "description": "A Google Sheet that sends scheduled reminder emails before deadlines—without a subscription service.",
    "prompt": "Create a reusable Google Sheets + Apps Script reminder system. Each row has a task, recipient email, due date, reminder offset, status, and sent timestamp. Send reminder emails only to explicitly opted-in recipients. Prevent duplicate sends, log errors, handle time zones correctly, and provide a dry-run test mode. Include complete Apps Script code, setup steps, sample sheet headers, and instructions for installing a daily trigger. Never send emails until I explicitly enable publishing and test with my own address first."
  }
];
