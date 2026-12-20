// scripts/test_all_new_business_rules.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('================================================================');
console.log('COMPREHENSIVE TEST: ALL USER REQUIREMENTS (VERSIONING, FINANCE EDIT, 3-OPTION STORES, REGISTERS)');
console.log('================================================================\n');

// Mock browser DOM
const elementValues = {};
const domMock = {
  window: {},
  document: {
    addEventListener: () => {},
    querySelectorAll: () => [],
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
        checked: false,
        value: '',
        addEventListener: () => {},
        classList: { add: () => {}, remove: () => {} },
        focus: () => {}
      };
    }
  },
  alert: (msg) => { console.log('   [ALERT MOCK]:', msg.split('\n')[0]); },
  confirm: () => true
};

const sandbox = {
  ...domMock,
  console: console,
  setTimeout: (fn) => fn(),
  clearTimeout: () => {},
  setInterval: () => {},
  clearInterval: () => {},
  Math: Math,
  Date: Date,
  parseInt: parseInt,
  parseFloat: parseFloat,
  JSON: JSON
};

vm.createContext(sandbox);

const scriptPath = path.join(__dirname, '..', 'server', 'client_app.js');
const scriptCode = fs.readFileSync(scriptPath, 'utf8');
vm.runInContext(scriptCode, sandbox);

const getVar = (name) => vm.runInContext(name, sandbox);
const setVar = (name, val) => {
  sandbox.__tmpVal = val;
  vm.runInContext(`${name} = __tmpVal; delete __tmpVal;`, sandbox);
};
const execIn = (code) => vm.runInContext(code, sandbox);

let passed = 0;
let failed = 0;
function assert(cond, msg) {
  if (cond) {
    passed++;
    console.log('  [PASS] ' + msg);
  } else {
    failed++;
    console.error('  [FAIL] ' + msg);
  }
}

// -------------------------------------------------------------
// PART 1: QUOTATION VERSIONING (MANAGER VS CUSTOMER REVISIONS)
// -------------------------------------------------------------
console.log('--- 1. AUDITING QUOTATION REVISION VERSIONING ---');
const quotations = getVar('salesQuotations');
const q = quotations[0];
const initialQuoteNo = q.quotationNumber;
console.log('Initial Quote Number:', initialQuoteNo, 'Version:', q.version || 1);

// A. Manager Revision Request: MUST NOT advance to Version 2 (stays V1 draft)
setVar('currentRole', 'SALES_MANAGER');
setVar('revisionTargetQuoteId', q.id);
elementValues['revNotes'] = { value: 'Revise circuit breaker rating from 1600A to 2000A' };
execIn('submitRevisionRequest({ preventDefault: () => {} })');

assert(q.status === 'REVISION_REQUESTED', 'Quotation status is REVISION_REQUESTED');
assert((q.version || 1) === 1, 'Manager revision does NOT increment version (stays V1)');
assert(q.quotationNumber === initialQuoteNo, 'Quotation number does NOT get -V2 or -R suffix: ' + q.quotationNumber);

// B. Sales User resubmission to Manager: Stays V1
setVar('currentRole', 'SALES_USER');
setVar('editingQuoteId', q.id);
elementValues['qCustName'] = { value: q.customerName };
elementValues['qContact'] = { value: q.contactPerson };
elementValues['qPhone'] = { value: q.phone || '9876543210' };
elementValues['qEmail'] = { value: q.email };
elementValues['qGstin'] = { value: q.gstin };
elementValues['qAddress'] = { value: q.siteAddress };
elementValues['qSubject'] = { value: q.subject };
elementValues['qIsInterstate'] = { checked: false };
elementValues['qDelivery'] = { value: '3 Weeks' };
elementValues['qValidity'] = { value: '30' };
elementValues['qTerms'] = { value: '100% advance against PI' };
execIn('saveNewQuotationSubmit({ preventDefault: () => {} })');

assert(q.status === 'PENDING_SALES_MANAGER_APPROVAL', 'Resubmitted quote is PENDING_SALES_MANAGER_APPROVAL');
assert(q.version === 1, 'Resubmitted quote version remains V1');
assert(q.quotationNumber === initialQuoteNo, 'Quotation number remains clean base format: ' + q.quotationNumber);

// C. Manager approves V1
setVar('currentRole', 'SALES_MANAGER');
execIn(`approveQuotationAsManager('${q.id}')`);
assert(q.status === 'APPROVED', 'Manager approves V1 quotation');

// D. Share with customer via email
setVar('currentRole', 'SALES_USER');
setVar('shareEmailTargetQuoteId', q.id);
elementValues['mailTo'] = { value: q.email };
elementValues['mailSubject'] = { value: 'Quotation ' + q.quotationNumber };
execIn('submitShareEmail({ preventDefault: () => {} })');
assert(q.status === 'SHARED_WITH_CUSTOMER', 'Quotation shared with customer via email');

// E. Customer requests revision: MUST ADVANCE TO VERSION 2 (-V2)
setVar('clientRevisionTargetQuoteId', q.id);
elementValues['clientRevNotes'] = { value: 'Client requested 5% discount and extended delivery terms' };
execIn('submitClientRevision({ preventDefault: () => {} })');

assert(q.status === 'REVISION_REQUESTED', 'Quotation status is REVISION_REQUESTED by client');
assert(q.version === 2, 'Customer revision advances version to V2');
assert(q.quotationNumber === initialQuoteNo + '-V2', 'Quotation number is now ' + initialQuoteNo + '-V2');

// F. Resubmit V2
setVar('currentRole', 'SALES_USER');
setVar('editingQuoteId', q.id);
execIn('saveNewQuotationSubmit({ preventDefault: () => {} })');
assert(q.version === 2, 'Resubmitted quote remains V2');
assert(q.quotationNumber === initialQuoteNo + '-V2', 'Resubmitted quote retains -V2 format');

// -------------------------------------------------------------
// PART 2: FINANCE USER VERIFICATION CHECKLIST (FULL FIELD EDITS)
// -------------------------------------------------------------
console.log('\n--- 2. AUDITING FINANCE VERIFICATION & FULL FIELD EDITS ---');
const salesOrders = getVar('salesOrders');
const so = salesOrders[0];
setVar('currentRole', 'FINANCE_USER');
setVar('soChecklistTargetSOId', so.id);

elementValues['chkCustomerDetails'] = { checked: true };
elementValues['chkBankDetails'] = { checked: true };
elementValues['chkGstDetails'] = { checked: true };
elementValues['soEditCustomerName'] = { value: 'JSW Steel Plant Limited (Updated KYC)' };
elementValues['soEditContactPerson'] = { value: 'Mr. R. Sundaralingam (DGM Electrical)' };
elementValues['soEditPhone'] = { value: '9840199887' };
elementValues['soEditEmail'] = { value: 'sundaralingam.r@jswsteel.in' };
elementValues['soEditShippingAddress'] = { value: 'Door 14, JSW Steel Complex, Mecheri Road, Pottaneri, Salem - 636453' };
elementValues['soEditBillingAddress'] = { value: 'JSW Steel Corporate Office, Bandra East, Mumbai - 400051' };
elementValues['soEditPoNumber'] = { value: 'PO/JSW/2026/9900' };
elementValues['soEditPoDate'] = { value: '2026-06-03' };
elementValues['soEditCustomerGstin'] = { value: '33AAACJ1234F1Z8' };
elementValues['soEditCompanyGstin'] = { value: '33AAGCF3971J1ZH' };
elementValues['soEditBankName'] = { value: 'Indian Bank' };
elementValues['soEditBankBranch'] = { value: 'Barur Branch' };
elementValues['soEditBankAccount'] = { value: '6662833298' };
elementValues['soEditBankIfsc'] = { value: 'IDIB000B012' };
elementValues['soEditAttachedDoc'] = { value: 'SIGNED_PO_JSW_9900.pdf' };

execIn('submitSOChecklist({ preventDefault: () => {} })');

assert(so.status === 'ASSIGNED_TO_SALES_COORDINATOR', 'SO status after Finance approval is ASSIGNED_TO_SALES_COORDINATOR');
assert(so.customerName === 'JSW Steel Plant Limited (Updated KYC)', 'Customer name updated by Finance');
assert(so.contactPerson === 'Mr. R. Sundaralingam (DGM Electrical)', 'Contact person updated by Finance');
assert(so.phone === '9840199887', 'Phone updated by Finance');
assert(so.email === 'sundaralingam.r@jswsteel.in', 'Email updated by Finance');
assert(so.shippingAddress.includes('Pottaneri, Salem'), 'Shipping address updated by Finance');
assert(so.billingAddress.includes('Mumbai'), 'Billing address updated by Finance');
assert(so.poNumber === 'PO/JSW/2026/9900', 'PO number updated by Finance');
assert(so.poDate === '2026-06-03', 'PO date updated by Finance');
assert(so.customerGstin === '33AAACJ1234F1Z8', 'Customer GSTIN updated by Finance');
assert(so.companyBank.includes('6662833298') && so.companyBank.includes('IDIB000B012'), 'Remittance bank verified');
assert(so.attachedFileName === 'SIGNED_PO_JSW_9900.pdf', 'Attached document updated by Finance');

// -------------------------------------------------------------
// PART 3: INVENTORY MATERIAL CHECK (3 OPTIONS WORKFLOW)
// -------------------------------------------------------------
console.log('\n--- 3. AUDITING INVENTORY MATERIAL CHECK (3 OPTIONS) ---');

// Advance SO to MATERIAL_CHECK_PENDING
so.status = 'MATERIAL_CHECK_PENDING';

// Option A: Material Available -> Immediate dispatch readiness
setVar('currentRole', 'INVENTORY_USER');
elementValues['matAvailLocation'] = { value: 'Bay 2, Finished Goods, Hosur Works' };
elementValues['matAvailPackaging'] = { value: 'Seaworthy Wooden Crate' };
execIn(`inventoryConfirmMaterialAvailable('${so.id}')`);

assert(so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH', 'Option A: Moves to MATERIAL_AVAILABLE_FOR_DISPATCH');
assert(so.materialAvailability && so.materialAvailability.available === true, 'Material marked available');
assert(so.materialAvailability.location.includes('Bay 2'), 'Location recorded as Bay 2');

// Option B: Material In Transit -> Stores tracking until delivery
so.status = 'MATERIAL_CHECK_PENDING';
so.materialAvailability = null;
setVar('materialCheckTargetSOId', so.id);
elementValues['matTransitCarrier'] = { value: 'Safexpress Private Limited' };
elementValues['matTransitLr'] = { value: 'SFX-9941820' };
elementValues['matTransitDate'] = { value: '2026-06-10' };
elementValues['matTransitNotes'] = { value: 'Busbars and enclosure panels in transit from Chennai vendor' };
execIn(`submitMaterialInTransit('${so.id}')`);

assert(so.status === 'MATERIAL_IN_TRANSIT', 'Option B: Moves to MATERIAL_IN_TRANSIT');
assert(so.materialAvailability && so.materialAvailability.status === 'IN_TRANSIT', 'Status recorded as IN_TRANSIT');
assert(so.materialAvailability.trackingRef === 'SFX-9941820', 'Tracking reference recorded');

// Check that INVENTORY_USER gets To-Do to inward stock
const invTodosTransit = execIn("getPersonaTodoList('INVENTORY_USER')");
const transitTodo = invTodosTransit.find(t => t.id === 'todo-so-transit-' + so.id);
assert(transitTodo !== undefined, 'INVENTORY_USER sees "In-Transit Consignment Awaiting Stores Inward" To-Do');
assert(transitTodo && transitTodo.actionFn.includes('inventoryReceiveTransitStock'), 'Action button calls inventoryReceiveTransitStock');

// Inward stock once consignment arrives at stores
execIn(`inventoryReceiveTransitStock('${so.id}')`);
assert(so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH', 'Inwarding transit stock moves SO to MATERIAL_AVAILABLE_FOR_DISPATCH');

// Option C: Need to Purchase -> Creates Purchase Indent & notifies Purchase User
so.status = 'MATERIAL_CHECK_PENDING';
so.materialAvailability = null;
setVar('materialCheckTargetSOId', so.id);
elementValues['matIndentNo'] = { value: 'IND-2026-0045' };
elementValues['matIndentItem'] = { value: '1600A 4P ACB, 50kA Microprocessor Trip Unit' };
elementValues['matIndentQty'] = { value: '1 No' };
elementValues['matIndentDate'] = { value: '2026-06-12' };
elementValues['matIndentNotes'] = { value: 'Urgent procurement required for Hosur shop floor assembly' };
execIn(`submitMaterialPurchaseIndent('${so.id}')`);

assert(so.status === 'MATERIAL_PURCHASE_INDENT_RAISED', 'Option C: Moves to MATERIAL_PURCHASE_INDENT_RAISED');
assert(so.materialAvailability && so.materialAvailability.status === 'INDENT_RAISED', 'Status recorded as INDENT_RAISED');
assert(so.materialAvailability.indentNo.startsWith('IND-2026-'), 'Purchase Indent number generated: ' + so.materialAvailability.indentNo);

// Check that PURCHASE_USER gets To-Do to sanction PO
const purTodosIndent = execIn("getPersonaTodoList('PURCHASE_USER')");
const indentTodo = purTodosIndent.find(t => t.id === 'todo-so-indent-' + so.id);
assert(indentTodo !== undefined, 'PURCHASE_USER sees Purchase Indent To-Do in their dashboard');
assert(indentTodo && indentTodo.actionFn.includes('purchaseUserFulfillIndent'), 'Action button calls purchaseUserFulfillIndent');

// Purchase User fulfills indent -> transitions to MATERIAL_IN_TRANSIT
setVar('currentRole', 'PURCHASE_USER');
execIn(`purchaseUserFulfillIndent('${so.id}')`);
assert(so.status === 'MATERIAL_IN_TRANSIT', 'Fulfilling indent transitions material to MATERIAL_IN_TRANSIT');

// -------------------------------------------------------------
// PART 4: SALES COORDINATOR ROLE TERMINOLOGY & PERMISSIONS
// -------------------------------------------------------------
console.log('\n--- 4. AUDITING SALES COORDINATOR TERMINOLOGY & ISOLATION ---');
const perms = getVar('ROLE_PERMISSIONS');
assert(perms['SALES_COORDINATOR'] !== undefined, 'SALES_COORDINATOR exists in ROLE_PERMISSIONS');

// Sales Coordinator To-Do tasks
so.status = 'MATERIAL_AVAILABLE_FOR_DISPATCH';
so.dispatchRequest = null;
const scTodos = execIn("getPersonaTodoList('SALES_COORDINATOR')");
const createDrTodo = scTodos.find(t => t.id === 'todo-so-dr-create-' + so.id);
assert(createDrTodo !== undefined, 'SALES_COORDINATOR sees "Create Dispatch Request" task');

// -------------------------------------------------------------
// PART 5: REGISTERS & LIST PROVISIONS FOR SALES ROLES
// -------------------------------------------------------------
console.log('\n--- 5. AUDITING LISTS & REGISTERS PROVISIONS FOR SALES ROLES ---');
// Sales Manager and Sales User module permissions
assert(perms['SALES_USER'].includes('crm'), 'SALES_USER has CRM (Leads List) access');
assert(perms['SALES_USER'].includes('sales'), 'SALES_USER has Sales (Quotes & Orders) access');
assert(perms['SALES_USER'].includes('inventory'), 'SALES_USER has Inventory (Stock Master) access');

assert(perms['SALES_MANAGER'].includes('crm'), 'SALES_MANAGER has CRM (Leads List) access');
assert(perms['SALES_MANAGER'].includes('sales'), 'SALES_MANAGER has Sales (Quotes & Orders) access');
assert(perms['SALES_MANAGER'].includes('inventory'), 'SALES_MANAGER has Inventory (Stock Master) access');

// Verify helper search and filter functions exist
assert(typeof getVar('setCrmLeadSearch') === 'function', 'setCrmLeadSearch exists');
assert(typeof getVar('setCrmLeadStatusFilter') === 'function', 'setCrmLeadStatusFilter exists');
assert(typeof getVar('setSalesQuoteSearch') === 'function', 'setSalesQuoteSearch exists');
assert(typeof getVar('setSalesQuoteStatusFilter') === 'function', 'setSalesQuoteStatusFilter exists');
assert(typeof getVar('setSalesOrderSearch') === 'function', 'setSalesOrderSearch exists');
assert(typeof getVar('setSalesSubTab') === 'function', 'setSalesSubTab exists');

// Verify render functions render valid HTML strings without errors
setVar('currentRole', 'SALES_USER');
const crmHtml = execIn('renderCRM()');
assert(typeof crmHtml === 'string' && crmHtml.includes('Customer Onboarding & KYC'), 'renderCRM executes successfully');

setVar('activeSalesSubTab', 'quotations');
const quotesHtml = execIn('renderSales()');
assert(typeof quotesHtml === 'string' && quotesHtml.includes('Quotations Pipeline'), 'renderSales (quotations tab) executes successfully');

setVar('activeSalesSubTab', 'orders');
const ordersHtml = execIn('renderSales()');
assert(typeof ordersHtml === 'string' && ordersHtml.includes('Sales Orders (SO Register)'), 'renderSales (orders tab) executes successfully');

setVar('activeSalesSubTab', 'pos');
const posHtml = execIn('renderSales()');
assert(typeof posHtml === 'string' && posHtml.includes('Client Purchase Orders Register'), 'renderSales (Client POs tab) executes successfully');

setVar('activeSalesSubTab', 'invoices');
const invHtml = execIn('renderSales()');
assert(typeof invHtml === 'string' && invHtml.includes('Commercial Invoices, Payments & Dispatches Register'), 'renderSales (Invoices & Dispatches tab) executes successfully');

const dashHtml = execIn('renderDashboard()');
assert(typeof dashHtml === 'string' && dashHtml.includes('Commercial Registers & Lists Directory'), 'renderDashboard includes Commercial Directory banner for Sales personas');

console.log('\n================================================================');
console.log(`TOTAL AUDIT CHECKS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
console.log('================================================================');

if (failed === 0) {
  console.log('>>> ALL USER REQUIREMENTS ARE 100% VERIFIED & COMPLIANT! <<<');
} else {
  process.exit(1);
}
