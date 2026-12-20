// scripts/test_dispatch_fulfillment_flow.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Setup mock browser environment
const elementValues = {
  chkCustomerDetails: { checked: true, value: '' },
  chkBankDetails: { checked: true, value: '' },
  chkGstDetails: { checked: true, value: '' },
  piNumberInput: { value: 'ELC/PI/2026-27/0048' },
  piDateInput: { value: '2026-06-05' },
  piAdvanceInput: { value: '230100' },
  piMailTo: { value: 'sundar.r@jsw.in' },
  piMailSubject: { value: 'Proforma Invoice ELC/PI/2026-27/0048' },
  payUtrInput: { value: 'IBKL260606884102' },
  payAmountInput: { value: '230100' },
  payDateInput: { value: '2026-06-06' },
  payModeInput: { value: 'RTGS' },
  taxInvNumberInput: { value: 'ELC/INV/2026-27/0048' },
  taxInvDateInput: { value: '2026-06-06' },
  drNumberInput: { value: 'ELC/DR/2026-27/0048' },
  drPackagesInput: { value: '1 Wooden Crate (1600A ACB Panel)' },
  drWeightInput: { value: '480 kg' },
  drInstructionsInput: { value: 'Handle with crane fork' },
  logTransporterInput: { value: 'VRL Logistics Limited' },
  logVehicleInput: { value: 'TN 70 AZ 4591' },
  logLrNumberInput: { value: 'VRL-HS-88410' },
  logLrDateInput: { value: '2026-06-07' },
  logDriverNameInput: { value: 'Mr. M. Kumar' },
  logDriverPhoneInput: { value: '+91 94431 88720' },
  logEwayBillInput: { value: '884109283741' },
  dispMailTo: { value: 'sundar.r@jsw.in' },
  dispMailSubject: { value: 'Consignment Dispatched: ELC/SO/2026-27/0048 - LR VRL-HS-88410' }
};

const domMock = {
  window: {},
  document: {
    getElementById: (id) => {
      const existing = elementValues[id];
      if (existing) {
        return {
          innerHTML: '',
          checked: false,
          value: '',
          addEventListener: () => {},
          classList: { add: () => {}, remove: () => {} },
          focus: () => {},
          ...existing
        };
      }
      return {
        innerHTML: '',
        value: '',
        checked: true,
        addEventListener: () => {},
        classList: { add: () => {}, remove: () => {} },
        focus: () => {}
      };
    },
    querySelectorAll: () => [],
    addEventListener: () => {}
  },
  alert: (msg) => { console.log('   [ALERT MOCK]:', msg); },
  confirm: () => true
};

const scriptPath = path.join(__dirname, '..', 'server', 'client_app.js');
const scriptCode = fs.readFileSync(scriptPath, 'utf-8');

const sandbox = {
  ...domMock,
  console: console,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  Math: Math,
  Date: Date,
  parseInt: parseInt,
  parseFloat: parseFloat
};

vm.createContext(sandbox);
vm.runInContext(scriptCode, sandbox);

const getVar = (name) => vm.runInContext(name, sandbox);
const setVar = (name, val) => {
  sandbox.__tmpVal = val;
  vm.runInContext(`${name} = __tmpVal; delete __tmpVal;`, sandbox);
};
const execIn = (expr) => vm.runInContext(expr, sandbox);

console.log('================================================================');
console.log('TEST SUITE: INDUSTRIAL DISPATCH & INVOICING LIFECYCLE + STRICT RBAC');
console.log('================================================================\n');

let passCount = 0;
let failCount = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  [PASS] ${message}`);
    passCount++;
  } else {
    console.error(`  [FAIL] ${message}`);
    failCount++;
  }
}

// -----------------------------------------------------------------
// TEST 0: Quotation Approval RBAC Guards
// -----------------------------------------------------------------
console.log('--- TEST 0: Quotation Approval RBAC Guard (Sales Manager ONLY) ---');
setVar('currentRole', 'SALES_USER');
const quoteToApprove = getVar('salesQuotations').find(q => q.status === 'PENDING_SALES_MANAGER_APPROVAL');
if (quoteToApprove) {
  const originalStatus = quoteToApprove.status;
  execIn(`approveQuotationAsManager('${quoteToApprove.id}')`);
  assert(quoteToApprove.status === originalStatus, 'SALES_USER is BLOCKED from approving quotation');
}

setVar('currentRole', 'SALES_MANAGER');
if (quoteToApprove) {
  execIn(`approveQuotationAsManager('${quoteToApprove.id}')`);
  assert(quoteToApprove.status === 'APPROVED', 'SALES_MANAGER CAN approve quotation');
}

// Ensure clean test sales order
const testSoId = 'so-test-lifecycle-001';
const so = {
  id: testSoId,
  soNumber: 'ELC/SO/2026-27/0048',
  quoteRef: 'ELC/QTN/2026-27/0048',
  poNumber: 'PO/JSW/2026/8941',
  poDate: '2026-06-04',
  attachedFileName: 'PO_JSW_STEEL_8941.pdf',
  attachedFileSize: '280 KB',
  customerName: 'JSW Steel Limited (Salem Works)',
  contactPerson: 'Mr. R. Sundaramoorthy (Chief Electrical Engg)',
  email: 'sundar.r@jsw.in',
  phone: '98427 11420',
  shippingAddress: 'Pottaneri (Po), Mecheri (Via), Mettur (Tk), Salem - 636453, Tamil Nadu.',
  gstin: '33AAACJ1234F1Z8',
  customerGstin: '33AAACJ1234F1Z8',
  date: '2026-06-05',
  items: [
    { itemNo: 1, description: '1600A Drawout ACB Incomer Panel 50kA Microprocessor Trip', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 }
  ],
  subtotal: 195000,
  taxGst: 35100,
  grandTotal: 230100,
  status: 'PENDING_FINANCE_APPROVAL',
  checklist: { customerDetailsVerified: false, bankDetailsVerified: false, gstDetailsVerified: false },
  logs: []
};

const salesOrders = getVar('salesOrders');
salesOrders.push(so);

console.log('\n--- TEST 1: Initial State & Strict To-Do Isolation for PENDING_FINANCE_APPROVAL ---');
assert(so.status === 'PENDING_FINANCE_APPROVAL', 'Sales Order initial status is PENDING_FINANCE_APPROVAL');

const roles = ['MD', 'SALES_USER', 'SALES_MANAGER', 'MAINTENANCE_USER', 'SERVICE_COORDINATOR', 'PURCHASE_USER', 'INVENTORY_USER', 'ACCOUNTS_USER', 'FINANCE_USER', 'LOGISTICS_USER'];

function getTodoForSO(role) {
  const list = execIn(`getPersonaTodoList('${role}')`);
  return list.find(t => t.id && t.id.includes(testSoId));
}

assert(getTodoForSO('FINANCE_USER') !== undefined, 'FINANCE_USER sees compliance check & finance approval to-do');
assert(getTodoForSO('SALES_USER') === undefined, 'SALES_USER does NOT see acc details & GST verification to-do');
assert(getTodoForSO('SERVICE_COORDINATOR') === undefined, 'SERVICE_COORDINATOR does NOT see finance to-do');
assert(getTodoForSO('ACCOUNTS_USER') === undefined, 'ACCOUNTS_USER does NOT see finance to-do');
assert(getTodoForSO('LOGISTICS_USER') === undefined, 'LOGISTICS_USER does NOT see finance to-do');

console.log('\n--- TEST 2: Sales User Blocked from Verifying Acc & GST Details ---');
setVar('currentRole', 'SALES_USER');
setVar('soChecklistTargetSOId', testSoId);
const chkEvt = { preventDefault: () => {} };
sandbox.__chkEvt = chkEvt;
execIn(`submitSOChecklist(__chkEvt)`);
assert(so.status === 'PENDING_FINANCE_APPROVAL', 'SALES_USER is BLOCKED from verifying and signing off');

console.log('\n--- TEST 3: Finance User Verifies Acc, Bank, GST & Approves SO -> ASSIGNED_TO_SALES_COORDINATOR ---');
setVar('currentRole', 'FINANCE_USER');
execIn(`submitSOChecklist(__chkEvt)`);
assert(so.status === 'ASSIGNED_TO_SALES_COORDINATOR', 'SO approved by Finance moves to ASSIGNED_TO_SALES_COORDINATOR');
assert(so.checklist.customerDetailsVerified && so.checklist.bankDetailsVerified && so.checklist.gstDetailsVerified, 'All checklist items verified by Finance');
assert(so.financeApprovedBy.includes('Srinivasan R'), 'Finance approved by Srinivasan R');

assert(getTodoForSO('SERVICE_COORDINATOR') !== undefined, 'SERVICE_COORDINATOR sees verify SO to-do');
assert(getTodoForSO('FINANCE_USER') === undefined, 'FINANCE_USER no longer sees to-do');
assert(getTodoForSO('SALES_USER') === undefined, 'SALES_USER does NOT see to-do');

console.log('\n--- TEST 4: Sales Coordinator Verifies SO -> SO_VERIFIED_BY_COORDINATOR (Notify Accounts) ---');
setVar('currentRole', 'SERVICE_COORDINATOR');
execIn(`coordinatorVerifySalesOrder('${testSoId}')`);
assert(so.status === 'SO_VERIFIED_BY_COORDINATOR', 'SO status is SO_VERIFIED_BY_COORDINATOR');
assert(so.coordinatorVerified === true, 'coordinatorVerified is true');

assert(getTodoForSO('ACCOUNTS_USER') !== undefined, 'ACCOUNTS_USER sees prepare PI to-do');
assert(getTodoForSO('SERVICE_COORDINATOR') === undefined, 'SERVICE_COORDINATOR no longer sees verify to-do');
assert(getTodoForSO('FINANCE_USER') === undefined, 'FINANCE_USER does NOT see to-do');

console.log('\n--- TEST 5: Accounts User Prepares Proforma Invoice -> PROFORMA_INVOICE_GENERATED ---');
setVar('currentRole', 'ACCOUNTS_USER');
setVar('piTargetSOId', testSoId);
const piMockEvent = { preventDefault: () => {} };
sandbox.__piEvt = piMockEvent;
execIn(`submitCreatePI(__piEvt)`);
assert(so.status === 'PROFORMA_INVOICE_GENERATED', 'SO status is PROFORMA_INVOICE_GENERATED');
assert(so.proformaInvoice !== undefined, 'Proforma Invoice object created');
assert(so.proformaInvoice.piNumber === 'ELC/PI/2026-27/0048', 'PI number matches expected ELC/PI/2026-27/0048');

assert(getTodoForSO('SERVICE_COORDINATOR') !== undefined, 'SERVICE_COORDINATOR sees Share PI to-do');
assert(getTodoForSO('ACCOUNTS_USER') === undefined, 'ACCOUNTS_USER no longer sees to-do');

console.log('\n--- TEST 6: Sales Coordinator Shares PI with Customer -> PI_SHARED_WITH_CUSTOMER ---');
setVar('currentRole', 'SERVICE_COORDINATOR');
setVar('sharePITargetSOId', testSoId);
const sharePIMockEvent = { preventDefault: () => {} };
sandbox.__sharePIEvt = sharePIMockEvent;
execIn(`submitSharePI(__sharePIEvt)`);
assert(so.status === 'PI_SHARED_WITH_CUSTOMER', 'SO status is PI_SHARED_WITH_CUSTOMER');
assert(so.piSharedWithCustomer === true, 'piSharedWithCustomer flag set to true');

assert(getTodoForSO('SERVICE_COORDINATOR') !== undefined, 'SERVICE_COORDINATOR sees confirm payment to-do');
assert(getTodoForSO('ACCOUNTS_USER') !== undefined, 'ACCOUNTS_USER sees confirm payment to-do');
assert(getTodoForSO('INVENTORY_USER') === undefined, 'INVENTORY_USER does NOT see to-do');

console.log('\n--- TEST 7: Payment Confirmed (F6 Receipt Voucher) -> PAYMENT_CONFIRMED ---');
setVar('currentRole', 'ACCOUNTS_USER');
setVar('paymentTargetSOId', testSoId);
const paymentMockEvent = { preventDefault: () => {} };
sandbox.__pmtEvt = paymentMockEvent;
execIn(`submitConfirmPayment(__pmtEvt)`);
assert(so.status === 'PAYMENT_CONFIRMED', 'SO status is PAYMENT_CONFIRMED');
assert(so.payment !== undefined, 'Payment object saved');
assert(so.payment.utrNumber === 'IBKL260606884102', 'UTR number recorded correctly');

// Check Tally F6 voucher posted
const tallyVouchers = getVar('tallyVouchers');
const f6Voucher = tallyVouchers.find(v => v.desc && v.desc.includes('IBKL260606884102'));
assert(f6Voucher !== undefined, 'Tally F6 Receipt Voucher posted automatically');
assert(f6Voucher && f6Voucher.type === 'F6 RECEIPT', 'Voucher is F6 RECEIPT type');

assert(getTodoForSO('ACCOUNTS_USER') !== undefined, 'ACCOUNTS_USER sees Generate Tax Invoice to-do');
assert(getTodoForSO('LOGISTICS_USER') === undefined, 'LOGISTICS_USER does NOT see to-do');

console.log('\n--- TEST 8: Accounts User Generates Tax Invoice (F8 Sales Voucher) -> TAX_INVOICE_GENERATED ---');
setVar('currentRole', 'ACCOUNTS_USER');
setVar('taxInvoiceTargetSOId', testSoId);
const taxInvMockEvent = { preventDefault: () => {} };
sandbox.__taxInvEvt = taxInvMockEvent;
execIn(`submitCreateTaxInvoice(__taxInvEvt)`);
assert(so.status === 'TAX_INVOICE_GENERATED', 'SO status is TAX_INVOICE_GENERATED');
assert(so.taxInvoice !== undefined, 'Tax invoice object created');
assert(so.taxInvoice.invoiceNumber === 'ELC/INV/2026-27/0048', 'Tax invoice number recorded');

// Check Tally F8 voucher posted
const f8Voucher = tallyVouchers.find(v => v.desc && v.desc.includes('ELC/INV/2026-27/0048'));
assert(f8Voucher !== undefined, 'Tally F8 Sales Voucher posted automatically');
assert(f8Voucher && f8Voucher.type === 'F8 SALES', 'Voucher is F8 SALES type');

assert(getTodoForSO('SERVICE_COORDINATOR') !== undefined, 'SERVICE_COORDINATOR sees Check Material Availability to-do');
assert(getTodoForSO('ACCOUNTS_USER') === undefined, 'ACCOUNTS_USER no longer sees to-do');

console.log('\n--- TEST 9: Sales Coordinator Requests Material Check -> MATERIAL_CHECK_PENDING ---');
setVar('currentRole', 'SERVICE_COORDINATOR');
execIn(`coordinatorRequestMaterialCheck('${testSoId}')`);
assert(so.status === 'MATERIAL_CHECK_PENDING', 'SO status is MATERIAL_CHECK_PENDING');

assert(getTodoForSO('INVENTORY_USER') !== undefined, 'INVENTORY_USER sees Confirm Materials Ready to-do');
assert(getTodoForSO('SERVICE_COORDINATOR') === undefined, 'SERVICE_COORDINATOR does NOT see to-do while stores checks');
assert(getTodoForSO('LOGISTICS_USER') === undefined, 'LOGISTICS_USER does NOT see to-do yet');

console.log('\n--- TEST 10: Inventory User Confirms Materials Staged -> MATERIAL_AVAILABLE_FOR_DISPATCH ---');
setVar('currentRole', 'INVENTORY_USER');
execIn(`inventoryConfirmMaterialAvailability('${testSoId}')`);
assert(so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH', 'SO status is MATERIAL_AVAILABLE_FOR_DISPATCH');
assert(so.materialAvailability.available === true && so.materialAvailability.location.includes('Bay 2'), 'Material staging confirmed in Finished Goods Bay 2');

assert(getTodoForSO('SERVICE_COORDINATOR') !== undefined, 'SERVICE_COORDINATOR sees Create Dispatch Request to-do');
assert(getTodoForSO('INVENTORY_USER') === undefined, 'INVENTORY_USER no longer sees to-do');

console.log('\n--- TEST 11: Sales Coordinator Creates Dispatch Request -> DISPATCH_REQUESTED ---');
setVar('currentRole', 'SERVICE_COORDINATOR');
setVar('drTargetSOId', testSoId);
const drMockEvent = { preventDefault: () => {} };
sandbox.__drEvt = drMockEvent;
execIn(`submitCreateDR(__drEvt)`);
assert(so.status === 'DISPATCH_REQUESTED', 'SO status is DISPATCH_REQUESTED');
assert(so.dispatchRequest !== undefined, 'Dispatch Request recorded');
assert(so.dispatchRequest.drNumber === 'ELC/DR/2026-27/0048', 'DR Number is ELC/DR/2026-27/0048');

assert(getTodoForSO('LOGISTICS_USER') !== undefined, 'LOGISTICS_USER sees Record Logistics & LR to-do');
assert(getTodoForSO('SERVICE_COORDINATOR') === undefined, 'SERVICE_COORDINATOR does NOT see to-do while logistics processes');

console.log('\n--- TEST 12: Logistics User Records Transport & Uploads LR -> DISPATCHED_PENDING_CLIENT_INTIMATION ---');
setVar('currentRole', 'LOGISTICS_USER');
setVar('logisticsTargetSOId', testSoId);
setVar('attachedLRFileName', 'LR_VRL_LOGISTICS_88410.pdf');
setVar('attachedLRFileSize', '185 KB');
const logisticsMockEvent = { preventDefault: () => {} };
sandbox.__logisticsEvt = logisticsMockEvent;
execIn(`submitLogisticsDispatch(__logisticsEvt)`);
assert(so.status === 'DISPATCHED_PENDING_CLIENT_INTIMATION', 'SO status is DISPATCHED_PENDING_CLIENT_INTIMATION');
assert(so.logisticsDispatch !== undefined, 'Logistics details saved');
assert(so.logisticsDispatch.lrNumber === 'VRL-HS-88410', 'LR Number is VRL-HS-88410');
assert(so.logisticsDispatch.attachedDoc === 'LR_VRL_LOGISTICS_88410.pdf', 'Attached LR file recorded');

assert(getTodoForSO('SERVICE_COORDINATOR') !== undefined, 'SERVICE_COORDINATOR sees Share Dispatch & LR via Mail to-do');
assert(getTodoForSO('LOGISTICS_USER') === undefined, 'LOGISTICS_USER no longer sees to-do');

console.log('\n--- TEST 13: Sales Coordinator Shares Dispatch & LR with Customer -> COMPLETED_DISPATCHED ---');
setVar('currentRole', 'SERVICE_COORDINATOR');
setVar('shareDispatchTargetSOId', testSoId);
const shareDispatchMockEvent = { preventDefault: () => {} };
sandbox.__shareDispatchEvt = shareDispatchMockEvent;
execIn(`submitShareDispatch(__shareDispatchEvt)`);
assert(so.status === 'COMPLETED_DISPATCHED', 'SO status is COMPLETED_DISPATCHED');
assert(so.dispatchSharedWithCustomer === true, 'dispatchSharedWithCustomer flag set to true');

console.log('\n--- TEST 14: Completed Stage To-Do Check across ALL Roles ---');
roles.forEach(r => {
  assert(getTodoForSO(r) === undefined, `Role ${r} has 0 remaining to-dos for closed SO`);
});

console.log('\n--- TEST 15: Full Audit Trail & Traceability Logs ---');
assert(so.logs.length >= 8, `SO has recorded ${so.logs.length} sequential lifecycle events`);
console.log('SO Lifecycle Audit Logs:');
so.logs.forEach((l, i) => console.log(`   ${i + 1}. [${l.timestamp}] [${l.actor}] ${l.stage}: ${l.notes}`));

const systemAuditLogs = getVar('systemAuditLogs');
assert(systemAuditLogs.length >= 8, `System Audit Trail has recorded ${systemAuditLogs.length} events`);

console.log('\n================================================================');
console.log(`SUMMARY: ${passCount} Passed, ${failCount} Failed`);
console.log('================================================================');

if (failCount > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
