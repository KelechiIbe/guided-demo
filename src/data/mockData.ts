export const mockData = {
  user: {
    name: 'Kelechi Sunday',
    businessName: 'Taxstreem Technologies Limited',
    email: 'kelechi@taxstreem.com',
    rcNumber: 'RC1234567',
    tin: '12345678-0001',
  },
  stats: {
    revenue: 3210000,
    wht: 64347,
    vatPayable: 73429,
    refunds: 0,
    revenueDelta: 12.5,
    whtDelta: -2.4,
    vatDelta: 4.1
  },
  banks: [
    { id: 'b1', name: 'GTBank', accountName: 'Kelechi Sunday', accountNumber: '0123456789', connected: true },
    { id: 'b2', name: 'Kuda Bank', accountName: 'Ibe Sunday', accountNumber: '2023456789', connected: true },
    { id: 'b3', name: 'Fidelity Bank', accountName: 'Taxstreem Tech', accountNumber: '5023456789', connected: false }
  ],
  transactions: [
    { id: 'tx1', date: '2026-04-23', source: 'GTBank', description: 'Bank Transfer to Vendor', type: 'expense', amount: 45000, vatStatus: 'VAT-EXEMPT', whtStatus: 'WHT-EXEMPT', confidence: 98 },
    { id: 'tx2', date: '2026-04-22', source: 'Kuda Bank', description: 'Paystack Checkout', type: 'expense', amount: 2650, vatStatus: 'ZERO-RATED', whtStatus: 'WHT 5%', confidence: 100 },
    { id: 'tx3', date: '2026-04-21', source: 'GTBank', description: 'Office Supplies', type: 'expense', amount: 30000, vatStatus: 'VAT 7.5%', whtStatus: 'WHT 5%', confidence: 95 },
    { id: 'tx4', date: '2026-04-21', source: 'GTBank', description: 'Office Supplies', type: 'expense', amount: 30000, vatStatus: 'VAT 7.5%', whtStatus: 'WHT 5%', confidence: 95, isDuplicate: true }, // Duplicate
    { id: 'tx5', date: '2026-04-20', source: 'Paystack', description: 'Client Subscription', type: 'income', amount: 150000, vatStatus: 'VAT 7.5%', whtStatus: 'WHT-EXEMPT', confidence: 100 },
  ],
  invoices: {
    settled: [
      { id: 'inv1', vendor: 'Sam Ayo', amount: 1230000, source: 'PLATFORM', type: 'Income', date: '2026-04-20' },
      { id: 'inv2', vendor: 'Homeview Sales Ltd.', amount: 719000, source: 'UPLOAD', type: 'Expense', date: '2026-04-20' }
    ],
    cleared: [
      { id: 'inv3', vendor: 'Revolut Consulting Ltd', amount: 1535348.84, source: 'UPLOAD', type: 'Expense', date: '2026-04-18' }
    ],
    notCleared: [
      { id: 'inv4', vendor: 'GitHub Inc.', amount: 10.00, source: 'UPLOAD', type: 'Expense', date: '2026-04-16', errors: ['Tax ID not provided', 'Bank details not provided', 'Foreign currency (USD)'] },
      { id: 'inv5', vendor: 'Eddieblues Digitals', amount: 259691.86, source: 'UPLOAD', type: 'Expense', date: '2026-04-15', errors: ['Bank account name mismatch'] }
    ]
  },
  taxes: [
    { period: 'April, 2026', type: 'VAT (Refund)', amount: 0, status: 'unfiled', due: '2026-05-21' },
    { period: 'April, 2026', type: 'VAT', amount: 17812.50, status: 'unfiled', due: '2026-05-21' }
  ],
  vendors: [
    { name: 'Homeview Sales Ltd.', tin: '0987654180-0001', invoicesCount: 5, email: 'billing@homeview.com' },
    { name: 'Revolut Consulting Ltd.', tin: '0987654180-0002', invoicesCount: 2, email: 'finance@revolutconsult.com' },
    { name: 'GitHub Inc.', tin: 'Pending', invoicesCount: 12, email: 'billing@github.com' }
  ]
};
