const fs = require('fs');
const path = require('path');

const clientAppPath = path.join(__dirname, '..', 'server', 'client_app.js');
let content = fs.readFileSync(clientAppPath, 'utf8');

console.log('Original client_app.js length:', content.length);

// 1. DATA STORES & STATE INJECTION (After tallyVouchers definition)
const dataStoreInjection = `
// =============================================================
// ENTERPRISE ACCOUNTS & GENERAL LEDGER SUITE (ERPNext / Odoo / SAP Standard)
// =============================================================
var accountsSubTab = 'overview';
var accountsStatementsTab = 'trial_balance';
var accountsVoucherFilter = 'ALL';
var accountsSearchQuery = '';
var accountsCoaFilter = 'ALL';

var accountsAuditStatus = {
  isSignedOff: true,
  period: 'FY 2026-27 Q1',
  signedBy: 'Srinivasan R (CFO) & Venugopal S (MD)',
  timestamp: '2026-06-30 18:00',
  hash: 'SHA256-ELC-ACC-882194-AUDIT-VERIFIED'
};

var chartOfAccounts = [
  // 1000 - ASSETS
  { code: '1111', name: 'Indian Bank Barur Current A/C (6841009821)', type: 'Asset', subType: 'Bank', balance: 785602, drCr: 'Dr', parent: '1110 Bank Accounts' },
  { code: '1112', name: 'State Bank of India - Hosur Branch A/C', type: 'Asset', subType: 'Bank', balance: 342150, drCr: 'Dr', parent: '1110 Bank Accounts' },
  { code: '1121', name: 'Factory Petty Cash - Hosur Works Safe', type: 'Asset', subType: 'Cash', balance: 45200, drCr: 'Dr', parent: '1120 Cash in Hand' },
  { code: '1122', name: 'Barur Registered Office Imprest', type: 'Asset', subType: 'Cash', balance: 18500, drCr: 'Dr', parent: '1120 Cash in Hand' },
  { code: '1131', name: 'Sundry Debtors - Davangere Sugar Co Ltd', type: 'Asset', subType: 'Receivable', balance: 85000, drCr: 'Dr', parent: '1130 Accounts Receivable' },
  { code: '1132', name: 'Sundry Debtors - Ishaa Solution Industries', type: 'Asset', subType: 'Receivable', balance: 0, drCr: 'Dr', parent: '1130 Accounts Receivable' },
  { code: '1133', name: 'Sundry Debtors - JSW Steel Ltd (Salem Works)', type: 'Asset', subType: 'Receivable', balance: 230100, drCr: 'Dr', parent: '1130 Accounts Receivable' },
  { code: '1134', name: 'Sundry Debtors - Seshasayee Paper & Boards Ltd', type: 'Asset', subType: 'Receivable', balance: 30050, drCr: 'Dr', parent: '1130 Accounts Receivable' },
  { code: '1141', name: 'Raw Material Stores Stock (Bay 2)', type: 'Asset', subType: 'Inventory', balance: 840500, drCr: 'Dr', parent: '1140 Inventory' },
  { code: '1142', name: 'Work-in-Progress (WIP Panels in Wiring)', type: 'Asset', subType: 'Inventory', balance: 412000, drCr: 'Dr', parent: '1140 Inventory' },
  { code: '1151', name: 'CGST Input Tax Credit (9%)', type: 'Asset', subType: 'Tax Asset', balance: 64800, drCr: 'Dr', parent: '1150 Duties & Taxes (Input)' },
  { code: '1152', name: 'SGST Input Tax Credit (9%)', type: 'Asset', subType: 'Tax Asset', balance: 64800, drCr: 'Dr', parent: '1150 Duties & Taxes (Input)' },
  { code: '1210', name: 'Plant Machinery & Busbar Punching Stations', type: 'Asset', subType: 'Fixed Asset', balance: 1250000, drCr: 'Dr', parent: '1200 Fixed Assets' },
  { code: '1220', name: 'Primary Current Injection & Relay Test Kits', type: 'Asset', subType: 'Fixed Asset', balance: 450000, drCr: 'Dr', parent: '1200 Fixed Assets' },

  // 2000 - LIABILITIES
  { code: '2111', name: 'Sundry Creditors - Schneider Electric India', type: 'Liability', subType: 'Payable', balance: 114800, drCr: 'Cr', parent: '2110 Accounts Payable' },
  { code: '2112', name: 'Sundry Creditors - ABB India Ltd', type: 'Liability', subType: 'Payable', balance: 52700, drCr: 'Cr', parent: '2110 Accounts Payable' },
  { code: '2113', name: 'Sundry Creditors - L&T Electrical & Automation', type: 'Liability', subType: 'Payable', balance: 0, drCr: 'Cr', parent: '2110 Accounts Payable' },
  { code: '2121', name: 'CGST Output Liability (9%)', type: 'Liability', subType: 'Tax Liability', balance: 38450, drCr: 'Cr', parent: '2120 Statutory Dues' },
  { code: '2122', name: 'SGST Output Liability (9%)', type: 'Liability', subType: 'Tax Liability', balance: 38450, drCr: 'Cr', parent: '2120 Statutory Dues' },
  { code: '2125', name: 'TDS Payable u/s 194C / 194J', type: 'Liability', subType: 'Tax Liability', balance: 12600, drCr: 'Cr', parent: '2120 Statutory Dues' },
  { code: '2130', name: 'Staff Salaries & Field Allowance Payable', type: 'Liability', subType: 'Current Liability', balance: 185000, drCr: 'Cr', parent: '2130 Payroll' },

  // 3000 - EQUITY
  { code: '3100', name: 'Venugopal S - Managing Director Equity Capital', type: 'Equity', subType: 'Capital', balance: 2500000, drCr: 'Cr', parent: '3000 Equity' },
  { code: '3200', name: 'Retained Earnings & Reserves', type: 'Equity', subType: 'Reserves', balance: 1159902, drCr: 'Cr', parent: '3000 Equity' },

  // 4000 - REVENUE
  { code: '4110', name: 'LT / HT Control Panel Sales (HSN 8537)', type: 'Revenue', subType: 'Direct Income', balance: 3450000, drCr: 'Cr', parent: '4100 Operating Revenue' },
  { code: '4120', name: 'VFD Drives & Automation Hardware Sales', type: 'Revenue', subType: 'Direct Income', balance: 480000, drCr: 'Cr', parent: '4100 Operating Revenue' },
  { code: '4210', name: 'Testing, Commissioning & Site Service AMC', type: 'Revenue', subType: 'Service Income', balance: 355400, drCr: 'Cr', parent: '4200 Service Revenue' },

  // 5000 - EXPENSES
  { code: '5110', name: 'Switchgear, ACB & MCCB Procurement (Direct COGS)', type: 'Expense', subType: 'Direct Cost', balance: 1845000, drCr: 'Dr', parent: '5100 Direct Materials' },
  { code: '5120', name: 'Copper Busbars & Enclosure Fabrication', type: 'Expense', subType: 'Direct Cost', balance: 608000, drCr: 'Dr', parent: '5100 Direct Materials' },
  { code: '5210', name: 'Panel Wiring & Assembly Contract Labour', type: 'Expense', subType: 'Direct Labour', balance: 215000, drCr: 'Dr', parent: '5200 Direct Labour' },
  { code: '5310', name: 'Site Engineer TA, DA & Lodging (SOP MOM)', type: 'Expense', subType: 'Operating Cost', balance: 68500, drCr: 'Dr', parent: '5300 Service Expenses' },
  { code: '5410', name: 'Hosur Works Electricity & Power Utility', type: 'Expense', subType: 'Overhead', balance: 42800, drCr: 'Dr', parent: '5400 Factory Overhead' },
  { code: '5420', name: 'Freight, Logistics & Lorry Transport Outward', type: 'Expense', subType: 'Overhead', balance: 54600, drCr: 'Dr', parent: '5400 Factory Overhead' }
];

var customerInvoices = [
  {
    id: 'inv-01',
    invoiceNo: 'ELC/INV/2026-27/0038',
    date: '2026-05-18',
    dueDate: '2026-06-02',
    customerName: 'Davangere Sugar Company Limited',
    soNumber: 'ELC/SO/2026-27/0038',
    taxableAmount: 72034,
    gstAmount: 12966,
    grandTotal: 85000,
    paidAmount: 0,
    balanceDue: 85000,
    agingDays: 45,
    agingBucket: '31-60 Days',
    status: 'UNPAID',
    hsnCode: '85371000',
    paymentTerms: 'Payment within 15 Days (Flow 2)'
  },
  {
    id: 'inv-02',
    invoiceNo: 'ELC/INV/2026-27/0045',
    date: '2026-06-21',
    dueDate: '2026-06-21',
    customerName: 'Ishaa Solution Industries',
    soNumber: 'ELC/SO/2026-27/0045',
    taxableAmount: 3900,
    gstAmount: 702,
    grandTotal: 4602,
    paidAmount: 4602,
    balanceDue: 0,
    agingDays: 10,
    agingBucket: '0-30 Days',
    status: 'PAID',
    hsnCode: '85044010',
    paymentTerms: '100% Advance Payment before Dispatch (Flow 3)'
  },
  {
    id: 'inv-03',
    invoiceNo: 'ELC/INV/2026-27/0046',
    date: '2026-06-10',
    dueDate: '2026-07-10',
    customerName: 'JSW Steel Ltd (Salem Works)',
    soNumber: 'ELC/SO/2026-27/0046',
    taxableAmount: 195000,
    gstAmount: 35100,
    grandTotal: 230100,
    paidAmount: 0,
    balanceDue: 230100,
    agingDays: 20,
    agingBucket: '0-30 Days',
    status: 'UNPAID',
    hsnCode: '85372000',
    paymentTerms: '30 Days Net from Delivery'
  },
  {
    id: 'inv-04',
    invoiceNo: 'ELC/INV/2026-27/0047',
    date: '2026-04-12',
    dueDate: '2026-05-12',
    customerName: 'Seshasayee Paper & Boards Ltd',
    soNumber: 'ELC/SO/2026-27/0032',
    taxableAmount: 97500,
    gstAmount: 17550,
    grandTotal: 115050,
    paidAmount: 85000,
    balanceDue: 30050,
    agingDays: 68,
    agingBucket: '60+ Days',
    status: 'PARTIAL',
    hsnCode: '85371000',
    paymentTerms: '50% Advance, Balance on Delivery'
  }
];

var vendorBills = [
  {
    id: 'bill-01',
    billNo: 'SE/INV/2026/8849',
    vendorName: 'Schneider Electric India Pvt Ltd',
    vendorGstin: '29AABCS1429B1Z8',
    poNumber: 'ELC-PO-2026-0014',
    date: '2026-06-02',
    dueDate: '2026-07-02',
    taxableAmount: 97288,
    itcAmount: 17512,
    grandTotal: 114800,
    paidAmount: 0,
    balanceDue: 114800,
    agingDays: 14,
    status: 'PENDING_CLEARANCE',
    category: 'Switchgear & Breakers'
  },
  {
    id: 'bill-02',
    billNo: 'ABB/BLR/2026/4921',
    vendorName: 'ABB India Ltd',
    vendorGstin: '29AAACA2763A1ZC',
    poNumber: 'FQPO2526-01',
    date: '2026-06-16',
    dueDate: '2026-07-16',
    taxableAmount: 44661,
    itcAmount: 8039,
    grandTotal: 52700,
    paidAmount: 0,
    balanceDue: 52700,
    agingDays: 5,
    status: 'SCHEDULED',
    category: 'DCS880 Power Cards'
  },
  {
    id: 'bill-03',
    billNo: 'LNT/HSR/2026/1102',
    vendorName: 'L&T Electrical & Automation',
    vendorGstin: '33AABCL0824P1Z3',
    poNumber: 'ELC-PO-2026-0012',
    date: '2026-05-20',
    dueDate: '2026-06-20',
    taxableAmount: 40085,
    itcAmount: 7215,
    grandTotal: 47300,
    paidAmount: 47300,
    balanceDue: 0,
    agingDays: 32,
    status: 'PAID',
    category: 'Air Circuit Breakers'
  }
];

var bankAccounts = [
  {
    id: 'bank-01',
    bankName: 'Indian Bank',
    branch: 'Barur Branch (6841)',
    accountNo: '6841009821',
    ifsc: 'IDIB000B012',
    type: 'Current Account',
    bookBalance: 785602,
    statementBalance: 785602,
    unreconciledCount: 0,
    reconciliationStatus: '100% Reconciled ✓'
  },
  {
    id: 'bank-02',
    bankName: 'Factory Petty Cash',
    branch: 'Hosur Works Safe Bay 1',
    accountNo: 'PETTY-HSR-01',
    ifsc: 'N/A',
    type: 'Cash Imprest',
    bookBalance: 45200,
    statementBalance: 45200,
    unreconciledCount: 0,
    reconciliationStatus: 'Physical Verification Complete ✓'
  }
];

var bankReconciliationTransactions = [
  { id: 'brs-1', date: '2026-06-25', ref: 'NEFT-88921', party: 'Ishaa Solution Industries', type: 'CREDIT', amount: 4602, clearedDate: '2026-06-25', status: 'RECONCILED' },
  { id: 'brs-2', date: '2026-06-05', ref: 'RTGS-11428', party: 'Schneider Electric India', type: 'DEBIT', amount: 39648, clearedDate: '2026-06-05', status: 'RECONCILED' },
  { id: 'brs-3', date: '2026-06-20', ref: 'NEFT-44120', party: 'L&T Electrical & Automation', type: 'DEBIT', amount: 47300, clearedDate: '2026-06-20', status: 'RECONCILED' },
  { id: 'brs-4', date: '2026-06-28', ref: 'CHQ-004128', party: 'Factory Petty Cash Hosur (Contra)', type: 'DEBIT', amount: 15000, clearedDate: '2026-06-28', status: 'RECONCILED' }
];

var isRecordReceiptModalOpen = false;
var activeReceiptInvoiceId = null;
var isRecordVendorPaymentModalOpen = false;
var activePaymentBillId = null;
var isContraModalOpen = false;
var isAddAccountModalOpen = false;

// Attach to global window if present
if (typeof window !== 'undefined') {
  window.accountsSubTab = accountsSubTab;
  window.accountsStatementsTab = accountsStatementsTab;
  window.accountsVoucherFilter = accountsVoucherFilter;
  window.accountsSearchQuery = accountsSearchQuery;
  window.accountsCoaFilter = accountsCoaFilter;
  window.accountsAuditStatus = accountsAuditStatus;
  window.chartOfAccounts = chartOfAccounts;
  window.customerInvoices = customerInvoices;
  window.vendorBills = vendorBills;
  window.bankAccounts = bankAccounts;
  window.bankReconciliationTransactions = bankReconciliationTransactions;
  window.isRecordReceiptModalOpen = isRecordReceiptModalOpen;
  window.activeReceiptInvoiceId = activeReceiptInvoiceId;
  window.isRecordVendorPaymentModalOpen = isRecordVendorPaymentModalOpen;
  window.activePaymentBillId = activePaymentBillId;
  window.isContraModalOpen = isContraModalOpen;
  window.isAddAccountModalOpen = isAddAccountModalOpen;
}
`;

// Insert data stores right after tallyVouchers closing bracket
const tallyVouchersAnchor = `  { id: 'vch-5', no: 'PMT/26-27/0025', type: 'F5 PAYMENT', date: '2026-06-05', party: 'Schneider Electric / Indian Bank', debit: 39648, credit: 39648, desc: 'Vendor remittance via RTGS UTR #11428' },\r\n];`;
const tallyVouchersAnchorLF = `  { id: 'vch-5', no: 'PMT/26-27/0025', type: 'F5 PAYMENT', date: '2026-06-05', party: 'Schneider Electric / Indian Bank', debit: 39648, credit: 39648, desc: 'Vendor remittance via RTGS UTR #11428' },\n];`;

if (content.includes(tallyVouchersAnchor)) {
  content = content.replace(tallyVouchersAnchor, tallyVouchersAnchor + '\r\n' + dataStoreInjection);
  console.log('Injected dataStoreInjection (CRLF)');
} else if (content.includes(tallyVouchersAnchorLF)) {
  content = content.replace(tallyVouchersAnchorLF, tallyVouchersAnchorLF + '\n' + dataStoreInjection);
  console.log('Injected dataStoreInjection (LF)');
} else {
  console.error('Could not find tallyVouchers anchor!');
  process.exit(1);
}

fs.writeFileSync(clientAppPath, content, 'utf8');
console.log('Data stores injected successfully!');
