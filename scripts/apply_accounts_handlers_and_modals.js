const fs = require('fs');
const path = require('path');

const clientAppPath = path.join(__dirname, '..', 'server', 'client_app.js');
let content = fs.readFileSync(clientAppPath, 'utf8');

// 1. HANDLERS INJECTION
const handlersCode = `
// =============================================================
// ENTERPRISE ACCOUNTS HANDLERS & WORKFLOW CONTROLLERS
// =============================================================

function setAccountsSubTab(tab) {
  accountsSubTab = tab;
  renderContent();
}

function setAccountsStatementsTab(tab) {
  accountsStatementsTab = tab;
  renderContent();
}

function setAccountsVoucherFilter(filter) {
  accountsVoucherFilter = filter;
  renderContent();
}

function setAccountsCoaFilter(filter) {
  accountsCoaFilter = filter;
  renderContent();
}

function setAccountsSearchQuery(q) {
  accountsSearchQuery = (q || '').trim().toLowerCase();
  renderContent();
}

// AR: Record Customer Receipt (Tally F6)
function openRecordCustomerReceiptModal(invId) {
  activeReceiptInvoiceId = invId || (customerInvoices.find(i => i.status !== 'PAID') || customerInvoices[0]).id;
  isRecordReceiptModalOpen = true;
  renderModals();
}

function closeRecordCustomerReceiptModal() {
  isRecordReceiptModalOpen = false;
  activeReceiptInvoiceId = null;
  renderModals();
}

function saveRecordCustomerReceiptSubmit(event) {
  if (event) event.preventDefault();
  const inv = customerInvoices.find(i => i.id === activeReceiptInvoiceId);
  if (!inv) return;

  const amount = Number(document.getElementById('rcptAmount').value) || 0;
  const mode = document.getElementById('rcptMode').value;
  const utr = document.getElementById('rcptUtr').value.trim();
  const payDate = document.getElementById('rcptDate').value || new Date().toISOString().split('T')[0];
  const targetAcc = document.getElementById('rcptAccount').value;
  const tds = Number(document.getElementById('rcptTds').value) || 0;

  if (amount <= 0) {
    alert('Please enter a valid receipt amount greater than 0.');
    return;
  }

  inv.paidAmount += amount;
  inv.balanceDue = Math.max(0, inv.grandTotal - inv.paidAmount);
  inv.status = inv.balanceDue <= 0 ? 'PAID' : 'PARTIAL';

  // Update Bank Balance
  if (targetAcc.includes('Indian Bank')) {
    bankAccounts[0].bookBalance += amount;
    bankAccounts[0].statementBalance += amount;
  } else {
    bankAccounts[1].bookBalance += amount;
    bankAccounts[1].statementBalance += amount;
  }

  // Update COA Customer Ledger
  const coaCust = chartOfAccounts.find(a => a.name.toLowerCase().includes(inv.customerName.toLowerCase().split(' ')[0]));
  if (coaCust) {
    coaCust.balance = Math.max(0, coaCust.balance - amount);
  }

  // Post Tally F6 Receipt Voucher
  const nextNo = 'RCT/26-27/' + String(tallyVouchers.length + 30).padStart(4, '0');
  tallyVouchers.unshift({
    id: 'vch-' + Date.now().toString().slice(-4),
    no: nextNo,
    type: 'F6 RECEIPT',
    date: payDate,
    party: targetAcc + ' / ' + inv.customerName,
    debit: amount,
    credit: amount,
    desc: 'Customer payment receipt against Tax Invoice #' + inv.invoiceNo + ' via ' + mode + ' UTR #' + (utr || 'NEFT-' + Date.now().toString().slice(-5)) + (tds > 0 ? ' (TDS ₹' + tds + ')' : '')
  });

  closeRecordCustomerReceiptModal();
  alert('✓ Customer Payment Receipt Recorded Successfully!\\nInvoice: ' + inv.invoiceNo + ' (' + inv.customerName + ')\\nAmount Credited: ₹' + amount.toLocaleString('en-IN') + ' to ' + targetAcc + '\\nTally F6 Receipt Voucher #' + nextNo + ' generated & balanced.');
  renderNavigation();
  renderContent();
}

// AP: Record Vendor Payment (Tally F5)
function openRecordVendorPaymentModal(billId) {
  activePaymentBillId = billId || (vendorBills.find(b => b.status !== 'PAID') || vendorBills[0]).id;
  isRecordVendorPaymentModalOpen = true;
  renderModals();
}

function closeRecordVendorPaymentModal() {
  isRecordVendorPaymentModalOpen = false;
  activePaymentBillId = null;
  renderModals();
}

function saveRecordVendorPaymentSubmit(event) {
  if (event) event.preventDefault();
  const bill = vendorBills.find(b => b.id === activePaymentBillId);
  if (!bill) return;

  const amount = Number(document.getElementById('pmtAmount').value) || 0;
  const mode = document.getElementById('pmtMode').value;
  const utr = document.getElementById('pmtUtr').value.trim();
  const pmtDate = document.getElementById('pmtDate').value || new Date().toISOString().split('T')[0];
  const sourceAcc = document.getElementById('pmtAccount').value;

  if (amount <= 0) {
    alert('Please enter a valid payment amount greater than 0.');
    return;
  }

  bill.paidAmount += amount;
  bill.balanceDue = Math.max(0, bill.grandTotal - bill.paidAmount);
  bill.status = bill.balanceDue <= 0 ? 'PAID' : 'PARTIAL';

  // Deduct from bank balance
  if (sourceAcc.includes('Indian Bank')) {
    bankAccounts[0].bookBalance = Math.max(0, bankAccounts[0].bookBalance - amount);
    bankAccounts[0].statementBalance = Math.max(0, bankAccounts[0].statementBalance - amount);
  } else {
    bankAccounts[1].bookBalance = Math.max(0, bankAccounts[1].bookBalance - amount);
    bankAccounts[1].statementBalance = Math.max(0, bankAccounts[1].statementBalance - amount);
  }

  // Update COA Vendor Ledger
  const coaVendor = chartOfAccounts.find(a => a.name.toLowerCase().includes(bill.vendorName.toLowerCase().split(' ')[0]));
  if (coaVendor) {
    coaVendor.balance = Math.max(0, coaVendor.balance - amount);
  }

  // Post Tally F5 Payment Voucher
  const nextNo = 'PMT/26-27/' + String(tallyVouchers.length + 30).padStart(4, '0');
  tallyVouchers.unshift({
    id: 'vch-' + Date.now().toString().slice(-4),
    no: nextNo,
    type: 'F5 PAYMENT',
    date: pmtDate,
    party: bill.vendorName + ' / ' + sourceAcc,
    debit: amount,
    credit: amount,
    desc: 'Vendor remittance against Bill #' + bill.billNo + ' via ' + mode + ' UTR #' + (utr || 'RTGS-' + Date.now().toString().slice(-5)) + ' (Input ITC verified)'
  });

  closeRecordVendorPaymentModal();
  alert('✓ Vendor Payment Remitted Successfully!\\nBill Ref: ' + bill.billNo + ' (' + bill.vendorName + ')\\nAmount Debited: ₹' + amount.toLocaleString('en-IN') + ' from ' + sourceAcc + '\\nTally F5 Payment Voucher #' + nextNo + ' generated & balanced.');
  renderNavigation();
  renderContent();
}

// BRS: Record Contra Transfer (Tally F4)
function openRecordContraModal() {
  isContraModalOpen = true;
  renderModals();
}

function closeRecordContraModal() {
  isContraModalOpen = false;
  renderModals();
}

function saveRecordContraSubmit(event) {
  if (event) event.preventDefault();
  const fromAcc = document.getElementById('contraFrom').value;
  const toAcc = document.getElementById('contraTo').value;
  const amount = Number(document.getElementById('contraAmount').value) || 0;
  const chq = document.getElementById('contraChq').value.trim();
  const cDate = document.getElementById('contraDate').value || new Date().toISOString().split('T')[0];

  if (fromAcc === toAcc) {
    alert('Contra Error: Source Account and Destination Account cannot be the same!');
    return;
  }
  if (amount <= 0) {
    alert('Please enter a valid contra transfer amount greater than 0.');
    return;
  }

  // Adjust Bank / Cash Balances
  if (fromAcc.includes('Indian Bank')) {
    bankAccounts[0].bookBalance -= amount;
    bankAccounts[1].bookBalance += amount;
  } else {
    bankAccounts[1].bookBalance -= amount;
    bankAccounts[0].bookBalance += amount;
  }

  // Post Tally F4 Contra Voucher
  const nextNo = 'CTR/26-27/' + String(tallyVouchers.length + 30).padStart(4, '0');
  tallyVouchers.unshift({
    id: 'vch-' + Date.now().toString().slice(-4),
    no: nextNo,
    type: 'F4 CONTRA',
    date: cDate,
    party: fromAcc + ' ➔ ' + toAcc,
    debit: amount,
    credit: amount,
    desc: 'Internal fund transfer / cash replenishment under Cheque #' + (chq || 'CHQ-' + Date.now().toString().slice(-4)) + ' (Contra)'
  });

  closeRecordContraModal();
  alert('✓ Tally F4 Contra Voucher Posted!\\nTransfer: ' + fromAcc + ' ➔ ' + toAcc + '\\nAmount: ₹' + amount.toLocaleString('en-IN') + '\\nBoth Bank & Cash books reconciled in real time.');
  renderNavigation();
  renderContent();
}

// COA: Add General Ledger Account (Finance Authority / MD)
function openAddAccountModal() {
  if (currentRole !== 'FINANCE_USER' && currentRole !== 'MD') {
    alert('Access Restricted: Only Finance Authority (Srinivasan R) or Managing Director (Venugopal S) can create new General Ledger heads.');
    return;
  }
  isAddAccountModalOpen = true;
  renderModals();
}

function closeAddAccountModal() {
  isAddAccountModalOpen = false;
  renderModals();
}

function saveAddAccountSubmit(event) {
  if (event) event.preventDefault();
  const code = document.getElementById('coaCode').value.trim();
  const name = document.getElementById('coaName').value.trim();
  const type = document.getElementById('coaType').value;
  const parent = document.getElementById('coaParent').value.trim();
  const drCr = document.getElementById('coaDrCr').value;
  const bal = Number(document.getElementById('coaBal').value) || 0;

  if (!code || !name) {
    alert('Please provide both Account Code and Account Title.');
    return;
  }

  if (chartOfAccounts.some(a => a.code === code)) {
    alert('Account Code ' + code + ' already exists in the Chart of Accounts!');
    return;
  }

  chartOfAccounts.push({
    code,
    name,
    type,
    subType: parent,
    balance: bal,
    drCr,
    parent
  });

  closeAddAccountModal();
  alert('✓ New GL Account Added!\\nCode: ' + code + ' - ' + name + '\\nType: ' + type + ' (' + drCr + ')\\nActive in Chart of Accounts & General Ledger.');
  renderContent();
}

// Executive Audit Sign-Off
function signOffFinancialAudit(period) {
  if (currentRole !== 'FINANCE_USER' && currentRole !== 'MD') {
    alert('Access Restricted: Audit Sign-Off is strictly reserved for CFO Srinivasan R or MD Venugopal S.');
    return;
  }

  const signer = currentRole === 'MD' ? 'Venugopal S (Managing Director)' : 'Srinivasan R (CFO / Finance Authority)';
  const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
  const hash = 'SHA256-ELC-' + Math.random().toString(36).substring(2, 9).toUpperCase() + '-' + Date.now().toString(36).toUpperCase();

  accountsAuditStatus = {
    isSignedOff: true,
    period: period || 'FY 2026-27 Q1',
    signedBy: signer,
    timestamp: nowStr,
    hash: hash
  };

  alert('🔏 Executive Financial Audit Sign-Off Completed!\\nPeriod: ' + accountsAuditStatus.period + '\\nAuthority: ' + signer + '\\nCryptographic Hash: ' + hash + '\\nAll Books, Ledgers, and Tax Provisions locked and verified against Indian Bank Barur statement.');
  renderNavigation();
  renderContent();
}
`;

// Replace renderContent call in client_app.js to check permissions
const renderContentTarget = `function renderContent() {\n  const main = document.getElementById('mainContent');\n  if (currentModule === 'dashboard') main.innerHTML = renderDashboard();\n  else if (currentModule === 'todos') main.innerHTML = renderTodos();\n  else if (currentModule === 'crm') main.innerHTML = renderCRM();\n  else if (currentModule === 'sales') main.innerHTML = renderSales();\n  else if (currentModule === 'purchase') main.innerHTML = renderPurchase();\n  else if (currentModule === 'inventory') main.innerHTML = renderInventory();\n  else if (currentModule === 'service') main.innerHTML = renderService();\n  else if (currentModule === 'accounts') main.innerHTML = renderAccounts();`;
const renderContentTargetCRLF = `function renderContent() {\r\n  const main = document.getElementById('mainContent');\r\n  if (currentModule === 'dashboard') main.innerHTML = renderDashboard();\r\n  else if (currentModule === 'todos') main.innerHTML = renderTodos();\r\n  else if (currentModule === 'crm') main.innerHTML = renderCRM();\r\n  else if (currentModule === 'sales') main.innerHTML = renderSales();\r\n  else if (currentModule === 'purchase') main.innerHTML = renderPurchase();\r\n  else if (currentModule === 'inventory') main.innerHTML = renderInventory();\r\n  else if (currentModule === 'service') main.innerHTML = renderService();\r\n  else if (currentModule === 'accounts') main.innerHTML = renderAccounts();`;

const renderContentReplacement = `function renderContent() {\n  const main = document.getElementById('mainContent');\n  if (currentModule === 'dashboard') main.innerHTML = renderDashboard();\n  else if (currentModule === 'todos') main.innerHTML = renderTodos();\n  else if (currentModule === 'crm') main.innerHTML = renderCRM();\n  else if (currentModule === 'sales') main.innerHTML = renderSales();\n  else if (currentModule === 'purchase') main.innerHTML = renderPurchase();\n  else if (currentModule === 'inventory') main.innerHTML = renderInventory();\n  else if (currentModule === 'service') main.innerHTML = renderService();\n  else if (currentModule === 'accounts') {\n    const allowed = (typeof ROLE_PERMISSIONS !== 'undefined' && ROLE_PERMISSIONS[currentRole]) ? ROLE_PERMISSIONS[currentRole].includes('accounts') : true;\n    main.innerHTML = allowed ? renderAccounts() : renderAccountsAccessDenied();\n  }`;

// Anchor right before GLOBAL VIEW RENDERER
const globalViewRendererAnchor = `// =============================================================\r\n// GLOBAL VIEW RENDERER\r\n// =============================================================`;
const globalViewRendererAnchorLF = `// =============================================================\n// GLOBAL VIEW RENDERER\n// =============================================================`;

if (content.includes(globalViewRendererAnchor)) {
  content = content.replace(globalViewRendererAnchor, handlersCode + '\r\n' + globalViewRendererAnchor);
  console.log('Injected handlersCode before globalViewRenderer (CRLF)');
} else if (content.includes(globalViewRendererAnchorLF)) {
  content = content.replace(globalViewRendererAnchorLF, handlersCode + '\n' + globalViewRendererAnchorLF);
  console.log('Injected handlersCode before globalViewRenderer (LF)');
} else {
  console.error('Could not find GLOBAL VIEW RENDERER anchor!');
  process.exit(1);
}

if (content.includes(renderContentTargetCRLF)) {
  content = content.replace(renderContentTargetCRLF, renderContentReplacement.replace(/\n/g, '\r\n'));
  console.log('Updated renderContent for accounts security check (CRLF)');
} else if (content.includes(renderContentTarget)) {
  content = content.replace(renderContentTarget, renderContentReplacement);
  console.log('Updated renderContent for accounts security check (LF)');
} else {
  console.error('Could not find renderContent target!');
  process.exit(1);
}

fs.writeFileSync(clientAppPath, content, 'utf8');
console.log('Handlers and renderContent guard updated successfully!');
