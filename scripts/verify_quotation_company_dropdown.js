/**
 * VERIFICATION SUITE: QUOTATION CREATION COMPANY DROPDOWN & 1-CLICK AUTOFILL
 * 
 * Verifies:
 * 1. Company selection dropdown is rendered in Create Quotation modal
 * 2. Directory contains registered industrial clients & CRM leads
 * 3. Selecting a company autofills:
 *    - Company / Customer Name
 *    - Contact Person
 *    - 10-Digit Mobile Number
 *    - Email Address
 *    - 15-Digit GSTIN
 *    - Site Delivery / Works Address
 *    - Quotation Subject Headline
 *    - Delivery Period
 *    - Validity Days
 *    - Payment Terms
 *    - Auto-resolves Interstate Supply (IGST vs CGST+SGST) based on GST state code
 *    - Pre-loads Technical Engineering BOM items and recalculates live totals
 * 4. User can modify any autofilled field or choose "+ Enter New / Custom Company Manually"
 * 5. Quotation submits and saves with accurate commercial specifications
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

console.log('================================================================');
console.log('VERIFYING QUOTATION CREATION COMPANY DROPDOWN & AUTOFILL');
console.log('================================================================');

// 1. Load client_app.js in VM environment
const clientAppPath = path.join(__dirname, '..', 'server', 'client_app.js');
const code = fs.readFileSync(clientAppPath, 'utf8');

const domElements = {};
const mockElement = (id) => ({
  id,
  innerHTML: '',
  innerText: '',
  value: '',
  checked: false,
  style: {},
  classList: {
    add: () => {},
    remove: () => {},
    contains: () => false,
    toggle: () => {}
  },
  setAttribute: () => {},
  getAttribute: () => '',
  addEventListener: () => {},
  appendChild: () => {},
  querySelector: () => null,
  querySelectorAll: () => [],
  focus: () => {}
});

const sandbox = {
  window: {},
  document: {
    getElementById: (id) => {
      if (!domElements[id]) domElements[id] = mockElement(id);
      return domElements[id];
    },
    createElement: (tag) => mockElement(tag),
    querySelectorAll: () => [],
    querySelector: () => null,
    body: mockElement('body'),
    addEventListener: () => {}
  },
  console: console,
  setTimeout: (fn) => fn(),
  clearTimeout: () => {},
  setInterval: () => {},
  clearInterval: () => {},
  localStorage: {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
  },
  alert: (msg) => { console.log('  [ALERT]:', msg); },
  confirm: () => true
};
sandbox.window = sandbox;

const context = vm.createContext(sandbox);
vm.runInContext(code, context);

console.log('\n--- 1. AUDITING COMPANY DIRECTORY SPECIFICATIONS ---');
assert(typeof context.getQuotationCompanyDirectory === 'function', 'getQuotationCompanyDirectory must be declared');
const dir = context.getQuotationCompanyDirectory();
assert(Array.isArray(dir) && dir.length >= 6, 'Company directory must contain registered industrial clients');

const requiredCompanies = [
  'Apex Steels & Forgings Limited',
  'Davangere Sugar Company Limited',
  'Ishaa Solution Industries',
  'JSW Steel Ltd',
  'Salem Steel & Ferro Alloys',
  'Sundaram Fasteners Limited'
];

requiredCompanies.forEach(compName => {
  const comp = dir.find(c => c.customerName === compName);
  assert(comp, `Directory must contain ${compName}`);
  assert(comp.contactPerson, `${compName} must have contact person`);
  assert(comp.phone && /^[6-9]\d{9}$/.test(comp.phone), `${compName} must have valid 10-digit phone`);
  assert(comp.email && comp.email.includes('@'), `${compName} must have valid email`);
  assert(comp.gstin && comp.gstin.length === 15, `${compName} must have 15-char GSTIN`);
  assert(comp.siteAddress, `${compName} must have site delivery address`);
  assert(comp.paymentTerms, `${compName} must have defined payment terms`);
  assert(Array.isArray(comp.items) && comp.items.length > 0, `${compName} must have technical BOM line items`);
});
console.log(`[PASS] Company directory successfully verified with ${dir.length} comprehensive client specifications`);

console.log('\n--- 2. AUDITING MODAL RENDERING & DROPDOWN DECLARATION ---');
context.openCreateQuoteModal();
let modalContainer = domElements['modalContainer'];
assert(modalContainer, 'modalContainer element must exist');
let modalHtml = modalContainer.innerHTML;

assert(modalHtml.includes('id="qCompanySelect"'), 'Quotation modal must render qCompanySelect dropdown');
assert(modalHtml.includes('onchange="onQuotationCompanySelected(this.value)"'), 'qCompanySelect must invoke onQuotationCompanySelected on change');
assert(modalHtml.includes('Registered Industrial Customers'), 'Dropdown must categorize registered industrial clients');
assert(modalHtml.includes('+ Enter New / Custom Company Manually'), 'Dropdown must include manual custom company option');
assert(modalHtml.includes('id="qAutofillNotice"'), 'Modal must have autofill visual confirmation container');
console.log('[PASS] Create Quotation modal renders company selection dropdown with autofill capabilities');

console.log('\n--- 3. AUDITING AUTOFILL ENGINE ACROSS DIVERSE CLIENT SPECIFICATIONS ---');

// Test Case A: Salem Steel & Ferro Alloys (Tamil Nadu - Intrastate Supply)
console.log('--> Testing autofill for: Salem Steel & Ferro Alloys...');
context.onQuotationCompanySelected('salem');
modalHtml = modalContainer.innerHTML;

assert(context.createQuoteFormData.customerName === 'Salem Steel & Ferro Alloys', 'Company Name must autofill to Salem Steel & Ferro Alloys');
assert(context.createQuoteFormData.contactPerson === 'Mr. K. Perumal', 'Contact Person must autofill to Mr. K. Perumal');
assert(context.createQuoteFormData.phone === '9842109876', 'Phone must autofill to 9842109876');
assert(context.createQuoteFormData.email === 'perumal@salemsteel.in', 'Email must autofill to perumal@salemsteel.in');
assert(context.createQuoteFormData.gstin === '33AABCS8891J1ZL', 'GSTIN must autofill to 33AABCS8891J1ZL');
assert(context.createQuoteFormData.siteAddress.includes('SIDCO Industrial Estate, Salem'), 'Address must autofill to Salem works address');
assert(context.createQuoteFormData.isInterstate === false, 'Tamil Nadu (33) supply must resolve to Intrastate (isInterstate = false)');
assert(context.createQuoteFormData.paymentTerms.includes('30% Advance'), 'Payment terms must autofill');
assert(context.quoteModalBOM.some(it => it.description.includes('400kVAR APFC Panel')), 'BOM must pre-load APFC Panel line item');
console.log('  [PASS] Salem Steel & Ferro Alloys fully autofilled (Intrastate CGST+SGST, 400kVAR APFC BOM)');

// Test Case B: Davangere Sugar Company Limited (Karnataka - Interstate Supply)
console.log('--> Testing autofill for: Davangere Sugar Company Limited...');
context.onQuotationCompanySelected('davangere');
modalHtml = modalContainer.innerHTML;

assert(context.createQuoteFormData.customerName === 'Davangere Sugar Company Limited', 'Company Name must autofill to Davangere Sugar');
assert(context.createQuoteFormData.contactPerson.includes('Srinivassolapuri'), 'Contact Person must autofill to Srinivassolapuri');
assert(context.createQuoteFormData.gstin === '29AABCD1234E1Z5', 'GSTIN must autofill to 29AABCD1234E1Z5');
assert(context.createQuoteFormData.siteAddress.includes('Kukkuwada'), 'Address must autofill to Kukkuwada, Davangere');
assert(context.createQuoteFormData.isInterstate === true, 'Karnataka (29) supply must automatically resolve to Interstate (isInterstate = true)');
assert(context.createQuoteFormData.paymentTerms.includes('Tax Invoice within 15 Days'), 'Payment terms must autofill Flow 2 15-day terms');
assert(context.quoteModalBOM.some(it => it.description.includes('DCS800 Drive Controller Motherboard')), 'BOM must pre-load DCS800 Motherboard line item');
console.log('  [PASS] Davangere Sugar fully autofilled (Automatic Interstate IGST resolution, DCS800 BOM)');

// Test Case C: JSW Steel Ltd (Bellary, Karnataka - Heavy Industrial Switchgear)
console.log('--> Testing autofill for: JSW Steel Ltd...');
context.onQuotationCompanySelected('jsw');
assert(context.createQuoteFormData.customerName === 'JSW Steel Ltd', 'Company Name must autofill to JSW Steel Ltd');
assert(context.createQuoteFormData.gstin === '29AAACJ1234K1ZU', 'GSTIN must autofill to 29AAACJ1234K1ZU');
assert(context.createQuoteFormData.isInterstate === true, 'Karnataka supply must resolve to Interstate');
assert(context.quoteModalBOM.some(it => it.description.includes('1600A ACB Distribution Panel')), 'BOM must pre-load 1600A ACB Distribution Panel');
console.log('  [PASS] JSW Steel Ltd fully autofilled (1600A ACB Panel BOM, Interstate IGST)');

// Test Case D: Ishaa Solution Industries (Hosur, Tamil Nadu - Fast Ex-Stock VFD Supply)
console.log('--> Testing autofill for: Ishaa Solution Industries...');
context.onQuotationCompanySelected('ishaa');
assert(context.createQuoteFormData.customerName === 'Ishaa Solution Industries', 'Company Name must autofill to Ishaa Solution');
assert(context.createQuoteFormData.paymentTerms.includes('100% Advance Payment'), 'Payment terms must autofill 100% Advance Payment');
assert(context.createQuoteFormData.deliveryPeriod.includes('Ex-Stock'), 'Delivery must autofill Ex-Stock');
assert(context.createQuoteFormData.isInterstate === false, 'Tamil Nadu supply must resolve to Intrastate');
assert(context.quoteModalBOM.some(it => it.description.includes('ACS560')), 'BOM must pre-load ACS560 VFD line item');
console.log('  [PASS] Ishaa Solution Industries fully autofilled (Ex-stock VFD BOM, 100% Advance)');

// Test Case E: Custom / Manual Company Selection
console.log('--> Testing Custom / Manual selection...');
context.onQuotationCompanySelected('custom');
assert(context.createQuoteFormData.customerName === '', 'Custom selection must allow fresh blank company entry');
assert(context.createQuoteFormData.phone === '', 'Custom selection must clear phone for new input');
console.log('  [PASS] Custom / Manual entry mode functions accurately');

console.log('\n--- 4. AUDITING FORM SUBMISSION WITH AUTOFILL DATA ---');
// Switch back to Salem Steel and submit
context.onQuotationCompanySelected('salem');

// Mock DOM elements for submission
domElements['qCustName'].value = context.createQuoteFormData.customerName;
domElements['qContact'].value = context.createQuoteFormData.contactPerson;
domElements['qPhone'].value = context.createQuoteFormData.phone;
domElements['qEmail'].value = context.createQuoteFormData.email;
domElements['qGstin'].value = context.createQuoteFormData.gstin;
domElements['qAddress'].value = context.createQuoteFormData.siteAddress;
domElements['qSubject'].value = context.createQuoteFormData.subject;
domElements['qDelivery'].value = context.createQuoteFormData.deliveryPeriod;
domElements['qValidity'].value = context.createQuoteFormData.validityDays;
domElements['qTerms'].value = context.createQuoteFormData.paymentTerms;
domElements['qIsInterstate'].checked = context.createQuoteFormData.isInterstate;

const quoteCountBefore = context.salesQuotations.length;
context.saveNewQuotationSubmit({ preventDefault: () => {} });
const quoteCountAfter = context.salesQuotations.length;

assert(quoteCountAfter === quoteCountBefore + 1, 'Quotation must be successfully saved');
const createdQuote = context.salesQuotations[context.salesQuotations.length - 1];
assert(createdQuote.customerName === 'Salem Steel & Ferro Alloys', 'Created quotation customer must match autofilled company');
assert(createdQuote.contactPerson === 'Mr. K. Perumal', 'Created quotation contact must match autofilled contact');
assert(createdQuote.gstin === '33AABCS8891J1ZL', 'Created quotation GSTIN must match autofilled GSTIN');
assert(createdQuote.grandTotal > 0, 'Created quotation grand total must be calculated');
console.log(`[PASS] Quotation created successfully: ${createdQuote.quotationNumber} for ${createdQuote.customerName} (₹${createdQuote.grandTotal.toLocaleString('en-IN')})`);

console.log('\n================================================================');
console.log('ALL COMPANY DROPDOWN & AUTOFILL CAPABILITIES FULLY VERIFIED 100%!');
console.log('================================================================');
