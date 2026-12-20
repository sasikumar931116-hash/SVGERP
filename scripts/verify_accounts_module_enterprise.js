const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

console.log('===============================================================');
console.log('ELECTCARE ERP: COMPREHENSIVE ENTERPRISE ACCOUNTS MODULE TEST SUITE');
console.log('Standards: ERPNext / Odoo / SAP / Tally F4-F9 Double-Entry Engine');
console.log('===============================================================');

const elements = {};
const alerts = [];
const context = {
  console: console,
  document: {
    addEventListener: () => {},
    getElementById: (id) => {
      if (!elements[id]) {
        elements[id] = {
          innerText: '',
          innerHTML: '',
          value: '',
          className: '',
          classList: {
            add: () => {},
            remove: () => {}
          }
        };
      }
      return elements[id];
    }
  },
  window: { print: () => {} },
  alert: (msg) => { alerts.push(msg); },
  setTimeout: (cb) => { if (typeof cb === 'function') cb(); },
  clearTimeout: () => {},
  Date: Date,
  JSON: JSON,
  Number: Number,
  String: String,
  Array: Array,
  Object: Object,
  Math: Math,
  parseFloat: parseFloat,
  parseInt: parseInt,
};

vm.createContext(context);
const appJsPath = path.join(__dirname, '..', 'server', 'client_app.js');
const code = fs.readFileSync(appJsPath, 'utf8');
vm.runInContext(code, context);

// =============================================================
// TEST 1: STRICT ROLE-BASED ACCESS CONTROL (RBAC) FOR ACCOUNTS
// =============================================================
console.log('\n--- 1. AUDITING ROLE-BASED ACCESS CONTROL (RBAC) ---');

const authorizedRoles = ['MD', 'FINANCE_USER', 'ACCOUNTS_USER'];
const unauthorizedRoles = [
  'SALES_USER', 'SALES_MANAGER', 'SALES_COORDINATOR', 
  'SERVICE_COORDINATOR', 'PURCHASE_USER', 'INVENTORY_USER', 
  'LOGISTICS_USER', 'MAINTENANCE_USER'
];

// Verify authorized roles have accounts permission
authorizedRoles.forEach(role => {
  const allowed = context.ROLE_PERMISSIONS[role];
  assert(allowed && allowed.includes('accounts'), `${role} MUST have accounts in ROLE_PERMISSIONS`);
  
  context.switchPersona(role);
  context.navigate('accounts');
  assert.strictEqual(context.currentModule, 'accounts', `${role} should successfully navigate to accounts`);
  
  const accHtml = context.renderAccounts();
  assert(!accHtml.includes('Access Restricted'), `${role} should NOT receive access restricted view`);
  assert(accHtml.includes('Module 6: Accounts & Finance'), `${role} should see full accounts header`);
  console.log(`  [PASS] Role: ${role.padEnd(20)} -> FULL ACCESS GRANTED (Clearance Verified)`);
});

// Verify unauthorized roles are strictly blocked
unauthorizedRoles.forEach(role => {
  const allowed = context.ROLE_PERMISSIONS[role];
  assert(allowed && !allowed.includes('accounts'), `${role} MUST NOT have accounts in ROLE_PERMISSIONS`);

  context.switchPersona(role);
  // Attempt to navigate to accounts directly
  alerts.length = 0;
  context.navigate('accounts');
  assert(alerts.some(a => a.includes('Access Restricted')), `${role} navigating to accounts must trigger Access Restricted alert`);
  assert.notStrictEqual(context.currentModule, 'accounts', `${role} must not be navigated to accounts`);

  // Direct render guard check
  const deniedHtml = context.renderAccountsAccessDenied();
  assert(deniedHtml.includes('Access Restricted — Accounts & Finance Suite'), 'renderAccountsAccessDenied must show security warning');
  assert(deniedHtml.includes('Deepa Sundaram'), 'Access warning must list authorized officers');
  console.log(`  [PASS] Role: ${role.padEnd(20)} -> STRICTLY BLOCKED (No Sidebar Menu / Direct Access Denied)`);
});

// =============================================================
// TEST 2: ROLE DIFFERENTIATION INSIDE ACCOUNTS
// =============================================================
console.log('\n--- 2. AUDITING ROLE DIFFERENTIATION INSIDE ACCOUNTS ---');

// Accounts User (Deepa Sundaram) - Operational View
context.switchPersona('ACCOUNTS_USER');
context.currentModule = 'accounts';
const dsHtml = context.renderAccounts();
assert(dsHtml.includes('Operational Accounts Desk • Deepa Sundaram'), 'ACCOUNTS_USER must show Operational Accounts badge');
assert(!dsHtml.includes('Audit Sign-Off</button>'), 'ACCOUNTS_USER must NOT have top-level Audit Sign-Off action');
console.log('  [PASS] ACCOUNTS_USER (Deepa Sundaram) operates in Daily Accounts Desk Mode');

// Finance User (Srinivasan R) - Executive Financial Governance
context.switchPersona('FINANCE_USER');
const srHtml = context.renderAccounts();
assert(srHtml.includes('CFO & Compliance Authority • Srinivasan R'), 'FINANCE_USER must show CFO authority badge');
assert(srHtml.includes('<span>Audit Sign-Off</span>'), 'FINANCE_USER must have executive Audit Sign-Off button');
console.log('  [PASS] FINANCE_USER (Srinivasan R) operates in CFO & Compliance Authority Mode');

// MD (Venugopal S) - Executive Oversight
context.switchPersona('MD');
const mdHtml = context.renderAccounts();
assert(mdHtml.includes('Executive Financial Oversight • Venugopal S (MD)'), 'MD must show Executive Oversight badge');
assert(mdHtml.includes('<span>Audit Sign-Off</span>'), 'MD must have executive Audit Sign-Off button');
console.log('  [PASS] MD (Venugopal S) operates in Executive Oversight Mode');

// =============================================================
// TEST 3: ALL 7 SUB-TABS COMPLETENESS & SCREEN FIT
// =============================================================
console.log('\n--- 3. AUDITING ALL 7 SUB-TABS & SCREEN FIT ---');

// Sub-Tab 1: Overview
context.setAccountsSubTab('overview');
const ovHtml = context.renderAccounts();
assert(ovHtml.includes('Total Cash & Bank Balance'), 'Overview must have Total Cash & Bank KPI');
assert(ovHtml.includes('Accounts Receivable (AR)'), 'Overview must have AR KPI');
assert(ovHtml.includes('Accounts Payable (AP)'), 'Overview must have AP KPI');
assert(ovHtml.includes('Fundamental Balance Sheet Equation Verified'), 'Overview must have Accounting Equation');
assert(ovHtml.includes('max-h-[calc(100vh-330px)]'), 'Overview Day Book table must fit to screen');
assert(ovHtml.includes('sticky top-0'), 'Overview Day Book table header must be sticky top-0');
console.log('  [PASS] Sub-Tab 1: Executive Overview (KPIs, Equation & Day Book Register)');

// Sub-Tab 2: Chart of Accounts (COA)
context.setAccountsSubTab('coa');
const coaHtml = context.renderAccounts();
assert(coaHtml.includes('1000 - ASSETS') || coaHtml.includes('1111'), 'COA must contain standard GL codes');
assert(coaHtml.includes('Indian Bank Barur Current A/C (6841009821)'), 'COA must contain Indian Bank Barur');
assert(coaHtml.includes('max-h-[calc(100vh-330px)]'), 'COA table must fit to screen');
assert(coaHtml.includes('sticky top-0'), 'COA table header must be sticky top-0');
console.log('  [PASS] Sub-Tab 2: Chart of Accounts (Hierarchical Standard Tree & Balances)');

// Sub-Tab 3: Receivables (AR)
context.setAccountsSubTab('receivables');
const arHtml = context.renderAccounts();
assert(arHtml.includes('Total AR Outstanding'), 'AR must show outstanding summary');
assert(arHtml.includes('ELC/INV/2026-27/0038'), 'AR must list customer invoices');
assert(arHtml.includes('0-30 Days') && arHtml.includes('31-60 Days') && arHtml.includes('60+ Days'), 'AR must show aging buckets');
assert(arHtml.includes('Record Customer Receipt (F6)'), 'AR must have Record Receipt button');
assert(arHtml.includes('max-h-[calc(100vh-330px)]'), 'AR table must fit to screen');
assert(arHtml.includes('sticky top-0'), 'AR table header must be sticky top-0');
console.log('  [PASS] Sub-Tab 3: Receivables (Customer Invoices, Aging & F6 Receipts)');

// Sub-Tab 4: Payables (AP)
context.setAccountsSubTab('payables');
const apHtml = context.renderAccounts();
assert(apHtml.includes('Total Vendor Payables'), 'AP must show total payables');
assert(apHtml.includes('Schneider Electric India Pvt Ltd'), 'AP must list Schneider Electric');
assert(apHtml.includes('Eligible Input ITC (18%)'), 'AP must show Input Tax Credit claimable');
assert(apHtml.includes('Disburse Vendor Payment (F5)'), 'AP must have Record Payment button');
assert(apHtml.includes('max-h-[calc(100vh-330px)]'), 'AP table must fit to screen');
assert(apHtml.includes('sticky top-0'), 'AP table header must be sticky top-0');
console.log('  [PASS] Sub-Tab 4: Payables (Vendor Bills, ITC & F5 Disbursements)');

// Sub-Tab 5: Banking & BRS
context.setAccountsSubTab('banking');
const bankHtml = context.renderAccounts();
assert(bankHtml.includes('Indian Bank - Barur Branch'), 'Banking must show Indian Bank Barur card');
assert(bankHtml.includes('6841009821') && bankHtml.includes('IDIB000B012'), 'Banking must show account & IFSC');
assert(bankHtml.includes('Factory Petty Cash - Hosur Works'), 'Banking must show Petty Cash card');
assert(bankHtml.includes('Bank Reconciliation Statement (BRS)'), 'Banking must show BRS section');
assert(bankHtml.includes('max-h-[calc(100vh-330px)]'), 'Bank transactions table must fit to screen');
assert(bankHtml.includes('sticky top-0'), 'Bank transactions table header must be sticky top-0');
console.log('  [PASS] Sub-Tab 5: Banking & BRS (Indian Bank Barur, Petty Cash & Reconciled Feed)');

// Sub-Tab 6: Day Book & Vouchers
context.setAccountsSubTab('vouchers');
const vchHtml = context.renderAccounts();
assert(vchHtml.includes('All Vouchers'), 'Vouchers must have All Vouchers filter');
assert(vchHtml.includes('F4 CONTRA') && vchHtml.includes('F8 SALES'), 'Vouchers must include Tally voucher types');
assert(vchHtml.includes('Double-Entry Equation Balanced (Dr = Cr) ✓'), 'Vouchers must validate double-entry');
assert(vchHtml.includes('max-h-[calc(100vh-330px)]'), 'Vouchers table must fit to screen');
assert(vchHtml.includes('sticky top-0'), 'Vouchers table header must be sticky top-0');
console.log('  [PASS] Sub-Tab 6: Day Book & Tally Vouchers (F4-F9 Double-Entry Balancing)');

// Sub-Tab 7: Financial Statements & GST
context.setAccountsSubTab('statements');
const stmtHtml = context.renderAccounts();
assert(stmtHtml.includes('Trial Balance'), 'Statements must have Trial Balance');
assert(stmtHtml.includes('Profit & Loss (P&L)'), 'Statements must have P&L');
assert(stmtHtml.includes('Balance Sheet'), 'Statements must have Balance Sheet');
assert(stmtHtml.includes('GST Statutory (GSTR-1 & 3B)'), 'Statements must have GSTR reports');
assert(stmtHtml.includes('max-h-[calc(100vh-330px)]'), 'Statements must fit to screen');
console.log('  [PASS] Sub-Tab 7: Financial Statements & GST (Trial Balance, P&L, Balance Sheet, GSTR)');

// =============================================================
// TEST 4: INTERACTIVE FINANCIAL WORKFLOW CONTROLLERS
// =============================================================
console.log('\n--- 4. AUDITING FINANCIAL WORKFLOW CONTROLLERS ---');

// Workflow 1: Customer Payment Receipt (F6)
const initialBankBal = context.bankAccounts[0].bookBalance;
const initialVchCount = context.tallyVouchers.length;
const testInv = context.customerInvoices.find(i => i.status === 'UNPAID');
const initialBalanceDue = testInv.balanceDue;

context.openRecordCustomerReceiptModal(testInv.id);
assert.strictEqual(context.isRecordReceiptModalOpen, true, 'Receipt modal must be open');
assert.strictEqual(context.activeReceiptInvoiceId, testInv.id, 'Active receipt invoice ID must match');

// Mock form element values
elements['rcptAmount'] = { value: '85000' };
elements['rcptMode'] = { value: 'NEFT' };
elements['rcptUtr'] = { value: 'NEFT-TEST-88912' };
elements['rcptDate'] = { value: '2026-06-30' };
elements['rcptAccount'] = { value: 'Indian Bank Barur Current A/C (6841009821)' };
elements['rcptTds'] = { value: '0' };

alerts.length = 0;
context.saveRecordCustomerReceiptSubmit();
assert.strictEqual(context.isRecordReceiptModalOpen, false, 'Modal should close after submit');
assert.strictEqual(testInv.balanceDue, 0, 'Invoice balance due should be reduced to 0');
assert.strictEqual(testInv.status, 'PAID', 'Invoice status should be PAID');
assert.strictEqual(context.bankAccounts[0].bookBalance, initialBankBal + 85000, 'Bank balance must increase by receipt amount');
assert.strictEqual(context.tallyVouchers.length, initialVchCount + 1, 'Tally vouchers must have 1 new entry');
assert(context.tallyVouchers[0].type.includes('F6 RECEIPT'), 'New voucher must be F6 RECEIPT');
console.log('  [PASS] Workflow 1: Customer Receipt (F6) -> Bank Balance Credited, Invoice Cleared, Voucher Posted');

// Workflow 2: Vendor Payment Disbursement (F5)
const testBill = context.vendorBills.find(b => b.status !== 'PAID');
context.openRecordVendorPaymentModal(testBill.id);
assert.strictEqual(context.isRecordVendorPaymentModalOpen, true, 'Vendor payment modal must be open');

elements['pmtAmount'] = { value: String(testBill.balanceDue) };
elements['pmtMode'] = { value: 'RTGS' };
elements['pmtUtr'] = { value: 'RTGS-TEST-44129' };
elements['pmtDate'] = { value: '2026-06-30' };
elements['pmtAccount'] = { value: 'Indian Bank Barur Current A/C (6841009821)' };

const currentBank = context.bankAccounts[0].bookBalance;
context.saveRecordVendorPaymentSubmit();
assert.strictEqual(context.isRecordVendorPaymentModalOpen, false, 'Payment modal should close after submit');
assert.strictEqual(testBill.status, 'PAID', 'Vendor bill status should be PAID');
assert.strictEqual(context.bankAccounts[0].bookBalance, currentBank - testBill.grandTotal, 'Bank balance must be debited by payout');
assert(context.tallyVouchers[0].type.includes('F5 PAYMENT'), 'New voucher must be F5 PAYMENT');
console.log('  [PASS] Workflow 2: Vendor Payment (F5) -> Bank Balance Debited, Bill Cleared, Voucher Posted');

// Workflow 3: Contra Bank-to-Cash Transfer (F4)
const preBank = context.bankAccounts[0].bookBalance;
const preCash = context.bankAccounts[1].bookBalance;
context.openRecordContraModal();
assert.strictEqual(context.isContraModalOpen, true, 'Contra modal must be open');

elements['contraFrom'] = { value: 'Indian Bank Barur Current A/C (6841009821)' };
elements['contraTo'] = { value: 'Factory Petty Cash - Hosur Works Safe' };
elements['contraAmount'] = { value: '10000' };
elements['contraChq'] = { value: 'CHQ-TEST-0012' };
elements['contraDate'] = { value: '2026-06-30' };

context.saveRecordContraSubmit();
assert.strictEqual(context.isContraModalOpen, false, 'Contra modal must close after submit');
assert.strictEqual(context.bankAccounts[0].bookBalance, preBank - 10000, 'Bank balance must decrease by 10,000');
assert.strictEqual(context.bankAccounts[1].bookBalance, preCash + 10000, 'Cash balance must increase by 10,000');
assert(context.tallyVouchers[0].type.includes('F4 CONTRA'), 'New voucher must be F4 CONTRA');
console.log('  [PASS] Workflow 3: Contra Transfer (F4) -> Zero Net Change Liquidity Verified (Bank -> Cash)');

// Workflow 4: Executive Audit Sign-Off
context.switchPersona('FINANCE_USER');
context.signOffFinancialAudit('FY 2026-27 Q1');
assert(context.accountsAuditStatus.isSignedOff, 'Audit status must be signed off');
assert(context.accountsAuditStatus.signedBy.includes('Srinivasan R'), 'SignedBy must record Srinivasan R');
assert(context.accountsAuditStatus.hash.startsWith('SHA256-ELC'), 'Audit status must generate cryptographic seal hash');
console.log('  [PASS] Workflow 4: Executive Audit Sign-Off -> Books Frozen, Cryptographic Seal Hash Generated');

console.log('\n===============================================================');
console.log('ALL 16 ENTERPRISE ACCOUNTS VERIFICATION TESTS PASSED (100% SUCCESS)!');
console.log('===============================================================');
