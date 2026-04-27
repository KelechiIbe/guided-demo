export interface DemoStep {
  id: number;
  route: string;
  targetSelector: string; // DOM selector to highlight
  narration: string;
  tooltipPosition: 'top' | 'bottom' | 'left' | 'right';
}

export const demoSteps: DemoStep[] = [
  { id: 1, route: '/login', targetSelector: '#login-card', narration: "Kelechi lands on the TaxStreem login. He signs in with email or Google — whichever his team standardizes on.", tooltipPosition: 'right' },
  { id: 2, route: '/onboarding', targetSelector: '#onboarding-form', narration: "First-time setup takes one screen. He types the business name, NIN, RC number, and address — the same information NRS needs on every filing.", tooltipPosition: 'right' },
  { id: 3, route: '/integrations', targetSelector: '#integrations-grid', narration: "The integrations hub is the control center. Two banks are already connected, and he can see statements still processing in real time.", tooltipPosition: 'bottom' },
  { id: 4, route: '/integrations', targetSelector: '#add-bank-mono', narration: "Need another bank? He clicks Add and picks Mono — Nigeria's standard for bank aggregation.", tooltipPosition: 'left' },
  { id: 5, route: '/integrations', targetSelector: '#mono-consent', narration: "Mono's consent screen makes the data-access contract explicit: read-only, AES-256, credentials stay with the bank.", tooltipPosition: 'right' },
  { id: 6, route: '/integrations', targetSelector: '#mono-bank-list', narration: "He picks Fidelity Bank from the list. Every major Nigerian bank is here — tier-1, fintechs, and acquirers.", tooltipPosition: 'right' },
  { id: 7, route: '/dashboard', targetSelector: '#dashboard-kpis', narration: "This is home. Revenue, WHT, VAT, and upcoming filing deadlines — everything the finance lead needs to know in 10 seconds.", tooltipPosition: 'bottom' },
  { id: 8, route: '/transactions', targetSelector: '#ledger-table', narration: "Every transaction from the bank feed is tagged with VAT status, WHT status, and a confidence score — before anyone has touched the data.", tooltipPosition: 'top' },
  { id: 9, route: '/transactions', targetSelector: '#manual-upload-area', narration: "For banks that aren't yet aggregated, he drops a PDF statement or the TaxStreem template, picks the data type, and the engine ingests it.", tooltipPosition: 'left' },
  { id: 10, route: '/transactions', targetSelector: '#tax-explanation-panel', narration: "Click into any line and you see exactly why TaxStreem classified it the way it did — cited against the Nigeria Tax Act 2025, not a black box.", tooltipPosition: 'left' },
  { id: 11, route: '/transactions', targetSelector: '#tax-explanation-panel-2', narration: "Another example — this time a zero-rated purchase that triggers 5% WHT. The rationale is specific, cites the Act, and identifies the correct tax authority.", tooltipPosition: 'left' },
  { id: 12, route: '/transactions', targetSelector: '#duplicates-alert', narration: "TaxStreem finds two identical ₦30,000 transfers back-to-back. He reviews both, confirms they're the same booking posted twice, and clears the duplicate.", tooltipPosition: 'bottom' },
  { id: 13, route: '/transactions', targetSelector: '#duplicates-confirm-modal', narration: "Irreversible actions get an extra confirmation. One click is never enough to delete finance data.", tooltipPosition: 'bottom' },
  { id: 14, route: '/invoices', targetSelector: '#invoices-pipeline', narration: "Invoices are split across four buckets — settled, cleared, not cleared, and incoming. Vendors can drop their invoices straight into TaxStreem via a shareable link.", tooltipPosition: 'bottom' },
  { id: 15, route: '/invoices/review', targetSelector: '#not-cleared-queue', narration: "The Not-Yet-Cleared queue is the review inbox. Four invoices are waiting — he can tap any one to see what's blocking it.", tooltipPosition: 'top' },
  { id: 16, route: '/invoices/review', targetSelector: '#invoice-errors-panel', narration: "One tap shows every reason this invoice can't clear — missing TIN, missing bank details, foreign currency review needed. No more chasing vendors for information you didn't know you needed.", tooltipPosition: 'left' },
  { id: 17, route: '/invoices/pay', targetSelector: '#pay-cleared-invoice', narration: "Once an invoice is cleared he pays directly from TaxStreem. VAT and WHT are already computed and withheld — the vendor gets the net amount, TaxStreem holds the tax portions for remittance.", tooltipPosition: 'left' },
  { id: 18, route: '/invoices/new', targetSelector: '#create-invoice-details', narration: "When the business is issuing an invoice, it fills in client details on the left and watches the branded PDF compose on the right.", tooltipPosition: 'right' },
  { id: 19, route: '/invoices/new', targetSelector: '#invoice-line-items', narration: "He itemizes the sale — a laptop, a braille device, a blood-pressure monitor — and hits Compute Tax.", tooltipPosition: 'top' },
  { id: 20, route: '/invoices/new', targetSelector: '#compute-tax-btn', narration: "Submission confirmed — TaxStreem is now analyzing each line against the NTA 2025 rules.", tooltipPosition: 'left' },
  { id: 21, route: '/invoices/new', targetSelector: '#ai-analysis-modal', narration: "Seconds later the AI returns a tax treatment for every line — the Braille Device, for instance, is classified as zero-rated medical equipment — and the invoice total updates automatically.", tooltipPosition: 'bottom' },
  { id: 22, route: '/invoices/settled', targetSelector: '#settled-invoices-list', narration: "Settled invoices show both in-platform creations and uploads in the same view, so the books are always consolidated.", tooltipPosition: 'top' },
  { id: 23, route: '/invoices/archive', targetSelector: '#invoice-pdf-grid', narration: "Every invoice — issued or received — is archived as a PDF, searchable by vendor or invoice number.", tooltipPosition: 'bottom' },
  { id: 24, route: '/invoices/folders', targetSelector: '#invoice-folders', narration: "The archive is organized year › month › type — so auditors can find everything without asking.", tooltipPosition: 'right' },
  { id: 25, route: '/vendors', targetSelector: '#vendor-list-table', narration: "Every new invoice that arrives auto-populates a vendor profile. No more copy-pasting bank details — TaxStreem remembers them.", tooltipPosition: 'top' },
  { id: 26, route: '/taxes', targetSelector: '#tax-schedules-list', narration: "The Taxes page is the filing console — everything unfiled is here with the deadline, the exact amount, and a one-click Approve and File.", tooltipPosition: 'left' },
  { id: 27, route: '/taxes/filed', targetSelector: '#filed-taxes-folders', narration: "Everything that's been filed is stored in two folders — VAT and WHT — each with the receipt trail from the NRS.", tooltipPosition: 'right' },
  { id: 28, route: '/assistant', targetSelector: '#chat-interface', narration: "The AI Assistant is a tax analyst on tap — grounded in the current NTA, Finance Act, and FIRS circulars. He asks about digital asset taxation and gets a structured, cited answer in seconds.", tooltipPosition: 'left' },
  { id: 29, route: '/settings', targetSelector: '#security-settings', narration: "Security settings, account management, notifications, and BI report subscriptions all live in one place.", tooltipPosition: 'right' },
  { id: 30, route: '/support', targetSelector: '#help-form', narration: "If he ever gets stuck, Help is one click from every screen — describe the issue and support picks it up.", tooltipPosition: 'left' },
];
