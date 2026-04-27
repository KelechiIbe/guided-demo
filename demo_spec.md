# TaxStreem — Demo Specification

**Product:** TaxStreem (AI-powered tax-compliance platform for Nigerian businesses)
**Audience:** Founders, finance managers, controllers, and tax leads of Nigerian SMEs and corporates
**Demo goal:** Walk the viewer through the full TaxStreem loop — onboard a business, connect its banks, auto-classify every transaction for VAT/WHT, clean vendor invoices, issue customer invoices with AI tax treatment, and file compliant tax schedules to the NRS.
**Total runtime target:** ~8 minutes, 30 screens.

---

## Demo flow at a glance

| # | Screen | Purpose |
|---|--------|---------|
| 1 | Sign In | Enter the TaxStreem workspace |
| 2 | Onboard your business | Capture business identity (RC, TIN, address) |
| 3 | Integrations hub | Connect banks, invoicing, accounting, comms |
| 4 | Integrate with Mono | Choose bank connector |
| 5 | Link Bank Account with Mono | Authorize Mono to pull read-only bank data |
| 6 | Choose account to link | Pick the specific Nigerian bank (GTBank, Zenith, etc.) |
| 7 | View Dashboard | At-a-glance KPIs, cash flow, and tax deadlines |
| 8 | View Transactions from bank account | AI-classified ledger with VAT/WHT tags |
| 9 | Upload bank statements & transactions schedule | Manual fallback for un-integrated banks |
| 10 | Tax treatment of transactions — VAT-EXEMPT/WHT-EXEMPT | Per-transaction classification with NRS-cited reasoning |
| 11 | Tax treatment of transactions — ZERO-RATED & WHT | Second example showing rule-level explanation |
| 12 | View and resolve duplicated transactions | Duplicate detection side panel |
| 13 | Resolve duplicated transactions | Confirm-duplicates modal |
| 14 | View invoices screen | Pipeline view: Settled · Cleared · Not cleared · Incoming |
| 15 | Vendor invoices flagged for review | "Not Yet Cleared" queue |
| 16 | Errors flagged on invoice | Line-by-line error list on a specific invoice |
| 17 | Pay cleared vendor invoices | Pay a cleared invoice via Direct Debit |
| 18 | Create customer invoices | Client info & billing setup |
| 19 | Add line items for AI analysis | Itemize goods/services & quantities |
| 20 | Invoice items submitted for AI analysis | Submit to AI tax engine |
| 21 | Invoice items analysed | "Tax Treatment Applied" confirmation |
| 22 | Settled invoices screen | View settled invoices across sources |
| 23 | Issued and received invoices | Monthly archive of PDF invoices |
| 24 | Invoices folders | Year → month archive structure |
| 25 | Auto-created vendor profiles | Vendors populated from scanned invoices |
| 26 | Tax schedules | VAT & WHT schedules with filing deadlines |
| 27 | Filed taxes | Historical VAT/WHT filings archive |
| 28 | Chat with AI Assistant | Ask tax questions grounded in NTA 2025 |
| 29 | Settings | Security, account, notifications, BI reports |
| 30 | Help & Contact Support | In-app help form |

---

## Screen 1: Sign In → User authenticates into the TaxStreem workspace

![Screen 1 — Sign In](./Screen%201%20-%20Sign%20In.png)

**Annotations**
- **① Email + password** — Standard credential login at `app.taxstreem.com/login`.
- **② Terms & Conditions checkbox** — Required for compliance with Nigerian consumer protection rules.
- **③ Google SSO** — One-click sign-in option for teams already on Google Workspace.
- **④ Sign up / Reset password** — Self-serve onboarding and recovery.
- **⑤ Welcome panel** — TaxStreem brand mark and "Let's get you back into your account" message.

**Narration cue**
> "Kelechi lands on the TaxStreem login. He signs in with email or Google — whichever his team standardizes on."

---

## Screen 2: Onboard your business → Capture business identity

![Screen 2 — Onboard your business](./Screen%202%20-%20Onboard%20your%20business.png)

**Annotations**
- **① Business name, Phone number, Address** — Required fields (shown in red) to establish the legal entity profile.
- **② Key person NIN (11 digits)** — Links the beneficial owner to the National Identity Number register.
- **③ RC number** — Corporate Affairs Commission registration number, used for NRS filings.
- **④ Country, Email, Website** — Pre-filled context (Nigeria, sales@taxstreem.com).
- **⑤ Continue** — Proceeds to Integrations once all required fields are populated.

**Narration cue**
> "First-time setup takes one screen. He types the business name, NIN, RC number, and address — the same information NRS needs on every filing."

---

## Screen 3: Integrations hub → Connect banks, invoicing, accounting

![Screen 3 — Integrations](./Screen%203%20-%20Integrations.png)

**Annotations**
- **① Left nav** — Dashboard, Transactions, Accounting, Invoices, My Invoices, Vendors, Taxes, Filed Taxes, Inventory (Coming soon), AI Assistant.
- **② Four connector categories** — Banks · Invoice platforms · Accounting apps · Communication apps.
- **③ Connected banks** — Kelechi Sunday and Ibe Sunday accounts already linked.
- **④ "Upload manually instead"** — Fallback panel showing in-progress bank statement uploads with per-file status (Completed / Processing).
- **⑤ Workspace chip** — "Taxstreem Technologies Limited" confirms the active entity.

**Narration cue**
> "The integrations hub is the control center. Two banks are already connected, and he can see statements still processing in real time."

---

## Screen 4: Integrate with Mono → Pick the bank connector

![Screen 4 — Integrate with Mono](./Screen%204%20-%20Integrate%20with%20Mono.png)

**Annotations**
- **① "Add Banks" side sheet** — Opens from the Banks card.
- **② Mono (OAUTH) option** — TaxStreem uses Mono as the aggregator for Nigerian bank data.
- **③ Secure handoff** — Clicking Mono opens Mono's OAuth consent flow (next screen).

**Narration cue**
> "Need another bank? He clicks *Add* and picks Mono — Nigeria's standard for bank aggregation."

---

## Screen 5: Link Bank Account with Mono → OAuth consent

![Screen 5 — Link Bank Account with Mono](./Screen%205%20-%20Link%20Bank%20Account%20with%20Mono.png)

**Annotations**
- **① Mono consent dialog** — Hosted at `link.mono.co`, not TaxStreem, so credentials never touch TaxStreem servers.
- **② Trust, Private, Secure** — Mono's three assurances: 100+ businesses, credentials never shared, AES-256 encryption.
- **③ Read-only access disclosure** — Mono will have read-only access; TaxStreem never initiates withdrawals.
- **④ "Link account" CTA** — Primary action to authorize.

**Narration cue**
> "Mono's consent screen makes the data-access contract explicit: read-only, AES-256, credentials stay with the bank."

---

## Screen 6: Choose account to link → Pick the Nigerian bank

![Screen 6 — Choose account to link](./Screen%206%20-%20Choose%20account%20to%20link.png)

**Annotations**
- **① Personal / Business toggle** — Business selected for a corporate account.
- **② Supported institutions** — GTBank, Zenith, Fidelity, Flutterwave, Paystack, FCMB, Stanbic IBTC (scrolls for more).
- **③ Search Institution** — Type-ahead for long tail of banks.

**Narration cue**
> "He picks Fidelity Bank from the list. Every major Nigerian bank is here — tier-1, fintechs, and acquirers."

---

## Screen 7: View Dashboard → Cash flow and tax deadlines at a glance

![Screen 7 — View Dashboard](./Screen%207%20-%20View%20Dashboard.png)

**Annotations**
- **① Date range selector** — 7D / 30D / 60D / 90D / 1Y / All with custom From–To pickers.
- **② Four KPI cards** — Total Revenue (₦3.21M), Total Withholding Tax (₦64,347), Total VAT Payable (₦73,429), Total Refunds. Each shows % delta vs. prior period.
- **③ Cash flow graph** — Multi-line chart overlaying Revenue, WHT, VAT Payable, and Refunds with hover tooltip.
- **④ Tax Deadlines widget** — "April, 2026 VAT · Filed for April 2026 · Due 2026-05-21".
- **⑤ Transactions preview** — Jumping-off point to the full ledger.
- **⑥ Export report / Add new app** — Quick actions in the header.
- **⑦ AI Assistant floating button** — Bottom-right purple icon, available from every screen.

**Narration cue**
> "This is home. Revenue, WHT, VAT, and upcoming filing deadlines — everything the finance lead needs to know in 10 seconds."

---

## Screen 8: View Transactions from bank account → AI-classified ledger

![Screen 8 — View Transactions](./Screen%208%20-%20View%20Transactions%20from%20bank%20account.png)

**Annotations**
- **① Duplicated transactions alert** — Red banner showing 2 pairs of suspected duplicates with amounts and timestamps.
- **② Row filters** — Custom date range, Filter button, Flag transaction, Search.
- **③ Income vs. Expense chips** — Green down-arrow for income, red up-arrow for expense.
- **④ Confidence score column** — 100% / 97% / 98% etc. with a green tick when high-confidence.
- **⑤ VAT and WHT tags** — Each row carries both a VAT status (VAT · VAT-EXEMPT · ZERO-RATED) and a WHT status (WHT · WHT-EXEMPT).
- **⑥ Clickable rows** — Click any row to open the Transaction details side panel (Screens 10 & 11).

**Narration cue**
> "Every transaction from the bank feed is tagged with VAT status, WHT status, and a confidence score — before anyone has touched the data."

---

## Screen 9: Upload bank statements and transactions schedule → Manual fallback

![Screen 9 — Upload bank statements and transactions schedule](./Screen%209%20-%20Upload%20bank%20statements%20and%20transactions%20schedule.png)

**Annotations**
- **① Drop zone** — "Choose a file or drag & drop it here" · 500 MB max.
- **② Download xlsx template** — Canonical schema so the parser doesn't guess.
- **③ Select Data Type dropdown** — Bank Statement *or* Transaction Schedule — tells the engine whether to expect a statement export or a curated schedule.
- **④ Upload history in background** — Same list as Screen 3 showing what has processed.

**Narration cue**
> "For banks that aren't yet aggregated, he drops a PDF statement or the TaxStreem template, picks the data type, and the engine ingests it."

---

## Screen 10: View tax treatment of transactions and explanations (VAT-EXEMPT)

![Screen 10 — Tax treatment: VAT-EXEMPT / WHT-EXEMPT](./Screen%2010%20-%20View%20tax%20treatment%20of%20transactions%20and%20explanations.png)

**Annotations**
- **① Transaction details panel** — Opens from any row click, pinned to the right.
- **② Source & transaction ID** — "KELECHI SUNDAY IBE · 9807a08a-a0a8-4447-b9f2-…" — copyable for audit.
- **③ Transaction type** — Income (green).
- **④ Confidence Score** — 98% with green tick.
- **⑤ Tax tags** — VAT-EXEMPT + WHT-EXEMPT.
- **⑥ Plain-English explanation** — "The classification of VAT-Exempt and WHT-Exempt is based on the nature of the transaction as a financial transfer of a bank balance. Such movements of money do not constitute a supply of goods or services subject to VAT nor do they fall under the specific income categories subject to Withholding Tax according to the Nigeria Tax Act 2025."
- **⑦ Confirm Classification** — Human-in-the-loop approval to lock in the decision.

**Narration cue**
> "Click into any line and you see exactly *why* TaxStreem classified it the way it did — cited against the Nigeria Tax Act 2025, not a black box."

---

## Screen 11: View tax treatment of transactions and explanations (ZERO-RATED + WHT)

![Screen 11 — Tax treatment: ZERO-RATED + WHT](./Screen%2011%20-%20View%20tax%20treatment%20of%20transactions%20and%20explanations.png)

**Annotations**
- **① Second worked example** — Transfer to Paystack Checkout (expense, 100% confidence).
- **② Tax tags** — ZERO-RATED VAT + WHT 5% (₦132.50 on ₦2,650.00 base).
- **③ NRS-grounded explanation** — "Classified as Zero-Rated based on the role the educational books and materials are zero-rated for VAT. The WHT rate of 5% is applied on the supply of goods by a non-manufacturer. The tax authority for WHT is the Federal Inland Revenue Service (FIRS). As the vendor is identified as a corporate entity (Paystack Checkout), the WHT is deducted and remitted to the FIRS."
- **④ Confirm Classification** — Same approval control as Screen 10.

**Narration cue**
> "Another example — this time a zero-rated purchase that triggers 5% WHT. The rationale is specific, cites the Act, and identifies the correct tax authority."

---

## Screen 12: View and resolve duplicated transactions

![Screen 12 — View and resolve duplicated transactions](./Screen%2012%20-%20View%20and%20resolve%20duplicated%20transactions.png)

**Annotations**
- **① "Duplicated transaction" side panel** — Auto-triggered when the engine finds identical rows.
- **② Pair view** — Both candidates are shown in full: amount, date, source (Kuda Bank), transaction ID, type, and tax treatment.
- **③ "Not a duplicate" toggle** — Per-row opt-out if they truly are two distinct transfers.
- **④ "Confirm all as duplicates"** — Bulk action when the user has verified.

**Narration cue**
> "TaxStreem finds two identical ₦30,000 transfers back-to-back. He reviews both, confirms they're the same booking posted twice, and clears the duplicate."

---

## Screen 13: Resolve duplicated transactions → Confirmation modal

![Screen 13 — Resolve duplicated transactions (confirm)](./Screen%2013%20-%20Resole%20duplicated%20transactions.png)

**Annotations**
- **① Confirmation dialog** — "Are you sure you want to confirm all these transactions as Duplicates?"
- **② Destructive warning** — "This will delete all and keep just one. This action can't be undone."
- **③ Cancel / Yes, keep just one** — Explicit, irreversible action requires a second click.

**Narration cue**
> "Irreversible actions get an extra confirmation. One click is never enough to delete finance data."

---

## Screen 14: View invoices screen → Full pipeline

![Screen 14 — View invoices screen](./screen%2014%20-%20View%20invoices%20screen.png)

**Annotations**
- **① Four pipeline cards** — Settled (2) · Cleared for payment (2) · Not yet cleared (4) · Incoming Payments (2).
- **② Vendor invoice upload link** — A shareable URL vendors use to submit their own invoices directly.
- **③ Create Invoice CTA** — Outbound invoices (see Screen 18).
- **④ Upload Invoices manually** — Drag & drop PDF / JPG / XLX for invoice OCR.
- **⑤ "All time" filter** — Time-scope the pipeline.

**Narration cue**
> "Invoices are split across four buckets — settled, cleared, not cleared, and incoming. Vendors can drop their invoices straight into TaxStreem via a shareable link."

---

## Screen 15: View submitted vendor invoices flagged for review

![Screen 15 — Vendor invoices flagged for review](./Screen%2015%20-%20View%20submitted%20vendor%20invoices%20flagged%20for%20review.png)

**Annotations**
- **① Breadcrumb** — Invoices › Not Yet Cleared.
- **② Queue of 4 invoices** — TaxStreem Limited (₦5,148.74), GitHub Inc. (₦9.70), Revolut Consulting Ltd (₦1,430,000), Eddieblues Digitals (₦259,691.86).
- **③ Columns** — Name · Amount · Source (UPLOAD vs. PLATFORM) · Type (Income/Expense) · Date issued · Date paid.
- **④ Rows are clickable** — Open the invoice detail panel with error list (Screen 16).

**Narration cue**
> "The Not-Yet-Cleared queue is the review inbox. Four invoices are waiting — he can tap any one to see what's blocking it."

---

## Screen 16: See individual errors flagged on invoice

![Screen 16 — Errors flagged on invoice](./Screen%2016%20-%20See%20individual%20errors%20flagged%20on%20invoice.png)

**Annotations**
- **① Invoice header** — GitHub, Inc., ₦10.00, Goods/services: "GitHub Copilot Pro — month (Apr 16, 2026 – May 15, 2026)".
- **② VAT block** — VAT Status PENDING · Rate 7.5% · Amount ₦0.75.
- **③ Bank Details N/A** — Missing bank info is a settlement blocker.
- **④ Invoice Errors list** (all flagged in red):
  - Tax ID not provided — Required for settlement.
  - Bank name not provided — Required for settlement.
  - Bank account number not provided — Required for settlement.
  - Bank account name not provided — Required for settlement.
  - Invoice is in a foreign currency (USD) — Manual review required before payment clearance.
  - Invoice is denominated in foreign currency (USD) — Manual review required for tax computation and reconciliation.
- **⑤ Download invoice** — Export the original PDF.

**Narration cue**
> "One tap shows every reason this invoice can't clear — missing TIN, missing bank details, foreign currency review needed. No more chasing vendors for information you didn't know you needed."

---

## Screen 17: Pay cleared vendor invoices

![Screen 17 — Pay cleared vendor invoices](./Screen%2017%20-%20Pay%20cleared%20vendor%20invoices.png)

**Annotations**
- **① Payment Beneficiary Details** — Bank name (Access Bank), account number, account name (Revolut limited), Payment Reference `TXS-510834` (REQUIRED — ensures correct reconciliation).
- **② Right-hand invoice summary** — ₦1,535,348.84 payable to Revolut Consulting Ltd., services = Data Analytics Consulting, Implementation Fee, Reimbursement.
- **③ Tax breakdown** — VAT COMPLETED (7.5% · ₦105,348.84), WHT COMPLETED (5% · ₦60,000.00), invoice total ₦1,495,000.00.
- **④ Select Bank pane** — "No connected banks found for direct debit" with *Add Bank for Direct Debit* CTA.
- **⑤ Confirm Vendor Payment / Download Invoice** — Finalize or archive.

**Narration cue**
> "Once an invoice is cleared he pays directly from TaxStreem. VAT and WHT are already computed and withheld — the vendor gets the net amount, TaxStreem holds the tax portions for remittance."

---

## Screen 18: Create customer invoices

![Screen 18 — Create customer invoices](./Screen%2018%20-%20Create%20customer%20invoices.png)

**Annotations**
- **① Client Information** — Client Name, Order No, TIN, Email, Billing Address.
- **② Terms & Contact** — Payment Term, Contact Name, Customer PO, Due Date.
- **③ Live preview pane** — Real-time rendering of the final branded invoice (TaxStreem Technologies Limited header, TIN, address).
- **④ Top-right actions** — Share this invoice link · Download · Save Draft · Save Invoice.
- **⑤ Invoice number auto-generated** — e.g. `23092026` visible in the preview.

**Narration cue**
> "When the business is issuing an invoice, it fills in client details on the left and watches the branded PDF compose on the right."

---

## Screen 19: Add line items for customer invoices for AI analysis

![Screen 19 — Add line items for AI analysis](./Screen%2019%20-%20Add%20line%20items%20for%20customer%20invoices%20for%20AI%20analysis.png)

**Annotations**
- **① Bank Account Details block** — Account number, bank, account name. Printed onto the invoice so customers know where to pay.
- **② Line Items section** — Description, Qty, Price per row.
- **③ Three worked line items** — Dell Inspiron × 1 @ ₦2,000,000, Braille Device × 2 @ ₦200,000, Omron BP × 1 @ ₦199,979.
- **④ Compute Tax button** — Submits the line items to the AI tax engine.
- **⑤ Add Item button** — Append another line.

**Narration cue**
> "He itemizes the sale — a laptop, a braille device, a blood-pressure monitor — and hits *Compute Tax*."

---

## Screen 20: Invoice items are submitted for AI analysis

![Screen 20 — Invoice items submitted for AI analysis](./Screen%2020%20-%20Invoice%20items%20are%20submitted%20for%20AI%20analysis.png)

**Annotations**
- **① Green "Submitted for analysis…" toast** — Top-right confirmation that the request was accepted.
- **② Compute Tax button disabled** — Prevents duplicate submissions while processing.
- **③ Line-item form locked** — Prices and descriptions become read-only during analysis.

**Narration cue**
> "Submission confirmed — TaxStreem is now analyzing each line against the NTA 2025 rules."

---

## Screen 21: The invoice items are analysed

![Screen 21 — Invoice items analysed](./Screen%2021%20-%20The%20invoice%20items%20are%20analysed%20.png)

**Annotations**
- **① "Analysis complete!" toast** — Top-right success state.
- **② "Tax Treatment Applied" modal** — "Please check your line items, tax treatment has been applied and the following has changed: Invoice line items, Invoice total."
- **③ "Got it, review changes"** — Primary action returns the user to the updated line-item table so they can verify each tax call before saving.

**Narration cue**
> "Seconds later the AI returns a tax treatment for every line — the Braille Device, for instance, is classified as zero-rated medical equipment — and the invoice total updates automatically."

---

## Screen 22: Settled invoices screen

![Screen 22 — Settled invoices screen](./Screen%2022%20-%20Settled%20invoices%20screen.png)

**Annotations**
- **① Breadcrumb & header** — Invoices › Settled Invoices (2).
- **② Two settled rows** — Sam Ayo (₦1,230,000 · PLATFORM · Income · Apr 20, 2026) and Homeview Sales Ltd. (₦719,000 · UPLOAD · Expense · Apr 20, 2026).
- **③ Source column** — PLATFORM (created inside TaxStreem) vs. UPLOAD (ingested from file) makes provenance explicit.
- **④ Filter & Search** — Narrow by period, vendor, or reference.

**Narration cue**
> "Settled invoices show both in-platform creations and uploads in the same view, so the books are always consolidated."

---

## Screen 23: View issued and received invoices

![Screen 23 — Issued and received invoices](./Screen%2023%20-%20View%20issued%20and%20received%20invoices.png)

**Annotations**
- **① Path breadcrumb** — Invoice Inventory › 2026 › April › Income.
- **② PDF thumbnails** — `INV-20260423-9F0068` and `INV-20260416-4ED19E` stored as searchable PDFs.
- **③ Search vendor / Inv #** — Two search fields to drill in.
- **④ "My Invoices" left-nav item** — This is the archive of everything the business has issued or received.

**Narration cue**
> "Every invoice — issued or received — is archived as a PDF, searchable by vendor or invoice number."

---

## Screen 24: View invoices folders

![Screen 24 — View invoices folders](./Screen%2024%20-%20View%20invoices%20folders.png)

**Annotations**
- **① Year → month tree** — Invoice Inventory › 2026, with folders for February, March, April.
- **② Folder cards** — Each folder is clickable and opens that month's invoices (Screen 23).
- **③ Back navigation** — Step back up the archive tree.

**Narration cue**
> "The archive is organized year › month › type — so auditors can find everything without asking."

---

## Screen 25: Vendor profiles automatically created from vendor invoices

![Screen 25 — Auto-created vendor profiles](./Screen%2025%20-%20Vendors%20profiles%20are%20automatically%20created%20from%20vendor%20invoices.png)

**Annotations**
- **① Vendor list** — Homeview Sales Ltd., Revolut Consulting Ltd., GitHub Inc., Eddieblues Digitals (two entries to resolve).
- **② Auto-populated fields** — Email, phone, TIN (`0987654180-0001`), address parsed from uploaded invoices.
- **③ Invoices count per vendor** — Right-hand badge showing how many invoices each vendor has submitted.
- **④ + Add Vendor** — Manual creation path for vendors without historical invoices.
- **⑤ Edit pencil** — Override or enrich any field.

**Narration cue**
> "Every new invoice that arrives auto-populates a vendor profile. No more copy-pasting bank details — TaxStreem remembers them."

---

## Screen 26: View and download tax schedules

![Screen 26 — View and download tax schedules](./Screen%2026%20-%20View%20and%20download%20tax%20schedules.png)

**Annotations**
- **① Taxes header with Export full Tax report** — One-click export of the complete period.
- **② Total Unfiled Tax (2) / Total Filed Tax (0)** — Counters at the top of the list.
- **③ Unfiled items** — "April, 2026 VAT (Refund)" and "April, 2026 VAT" · Deadline 21 May 2026.
- **④ Value Added Tax side panel** — Total Sales ₦1,230,000 · Filing deadline 21st May 2026 · Total VAT to File ₦17,812.50 · *Download Tax Report*.
- **⑤ Approve and File Tax / Reject** — File directly from the panel, or reject and revise first. "You can still approve or file this Tax outside TaxStreem later if you reject it now."

**Narration cue**
> "The Taxes page is the filing console — everything unfiled is here with the deadline, the exact amount, and a one-click *Approve and File*."

---

## Screen 27: View filed taxes

![Screen 27 — View filed taxes](./Screen%2027%20-%20View%20filed%20taxes.png)

**Annotations**
- **① Filed Taxes screen** — Entered from left-nav `Filed Taxes`.
- **② Two archive folders** — VAT · WHT.
- **③ Folder cards** — Clicking either reveals monthly filings and their NRS acknowledgements.

**Narration cue**
> "Everything that's been filed is stored in two folders — VAT and WHT — each with the receipt trail from the NRS."

---

## Screen 28: Chat with AI Assistant

![Screen 28 — Chat with AI Assistant](./Screen%2028%20-%20Chat%20with%20AI%20Assistant.png)

**Annotations**
- **① AI Assistant left-nav** — Dedicated page; also accessible via the floating purple icon everywhere else.
- **② Chat history pane** — "Nigeria digital asset taxation" saved under Your Chats.
- **③ User question** — "How does the Nigeria Tax Act 2025 impact digital asset transactions?"
- **④ Grounded answer** — Structured response citing CGT (10% on disposal gains) and VAT (intangible property treatment) under NTA 2025.
- **⑤ Input bar** — "Ask TaxStreem anything" persistent prompt with 0 sources / 0 events badges.
- **⑥ New Chat button** — Spin up a fresh context.

**Narration cue**
> "The AI Assistant is a tax analyst on tap — grounded in the current NTA, Finance Act, and FIRS circulars. He asks about digital asset taxation and gets a structured, cited answer in seconds."

---

## Screen 29: Settings

![Screen 29 — Settings](./Screen%2029%20-%20Settings.png)

**Annotations**
- **① Left sub-nav** — Security settings · Account management · Notification settings · My BI Reports.
- **② Notification settings active** — Four toggles: New Device Login · Alerts for password changes · Alerts for 2FA · Alerts for log-out on all devices.
- **③ Security framing** — "This will add an extra layer of security to your account" under every toggle.

**Narration cue**
> "Security settings, account management, notifications, and BI report subscriptions all live in one place."

---

## Screen 30: View Help and Contact Support

![Screen 30 — View Help and Contact Support](./Screen%2030%20-%20View%20Help%20and%20Contact%20Support.png)

**Annotations**
- **① Help form** — Name, Email, Category dropdown, Subject, Message.
- **② "Back to dashboard"** — Top-right escape hatch.
- **③ Reset / Send** — Reset clears the form; Send routes the ticket to TaxStreem support.

**Narration cue**
> "If he ever gets stuck, Help is one click from every screen — describe the issue and support picks it up."

---

## Post-demo wrap

**The three things to leave with the viewer**
1. **AI does the classification work; humans approve.** Every VAT/WHT call cites the Nigeria Tax Act 2025 and is one click to confirm.
2. **End-to-end, not a point tool.** Bank feeds, vendor invoices, customer invoices, tax schedules, and filings all in one workspace.
3. **Audit-ready by construction.** Confidence scores, duplicate detection, error-flagging on invoices, and PDF archives folderized by month and type.

**Suggested CTA**
> "Connect your bank with Mono in two minutes and see your own transactions auto-classified before the end of this call."

---

## Assets checklist (filenames in this folder)

- `Screen 1 - Sign In.png`
- `Screen 2 - Onboard your business.png`
- `Screen 3 - Integrations.png`
- `Screen 4 - Integrate with Mono.png`
- `Screen 5 - Link Bank Account with Mono.png`
- `Screen 6 - Choose account to link.png`
- `Screen 7 - View Dashboard.png`
- `Screen 8 - View Transactions from bank account.png`
- `Screen 9 - Upload bank statements and transactions schedule.png`
- `Screen 10 - View tax treatment of transactions and explanations.png`
- `Screen 11 - View tax treatment of transactions and explanations.png`
- `Screen 12 - View and resolve duplicated transactions.png`
- `Screen 13 - Resole duplicated transactions.png`
- `screen 14 - View invoices screen.png`
- `Screen 15 - View submitted vendor invoices flagged for review.png`
- `Screen 16 - See individual errors flagged on invoice.png`
- `Screen 17 - Pay cleared vendor invoices.png`
- `Screen 18 - Create customer invoices.png`
- `Screen 19 - Add line items for customer invoices for AI analysis.png`
- `Screen 20 - Invoice items are submitted for AI analysis.png`
- `Screen 21 - The invoice items are analysed .png`
- `Screen 22 - Settled invoices screen.png`
- `Screen 23 - View issued and received invoices.png`
- `Screen 24 - View invoices folders.png`
- `Screen 25 - Vendors profiles are automatically created from vendor invoices.png`
- `Screen 26 - View and download tax schedules.png`
- `Screen 27 - View filed taxes.png`
- `Screen 28 - Chat with AI Assistant.png`
- `Screen 29 - Settings.png`
- `Screen 30 - View Help and Contact Support.png`
