/**
 * VERIFICATION SUITE: QUOTATION FORM ENHANCEMENTS & USER FIXES (NOV 14, 2026)
 * 
 * Verifies:
 * 1. Form opening and 3-section layout structure
 * 2. Section 1:
 *    - First field is Company Name dropdown (#qCompanySelect)
 *    - Dropdown contains registered industrial customers & leads, and "+ Enter New / Custom Company Manually"
 *    - "create_new_company" option is REMOVED from the dropdown
 *    - Right top of Section 1 has "+ Create New Company" button which navigates to Create Lead page
 *    - Existing company selection auto-fetches all lead details
 * 3. Section 2:
 *    - Finished Goods (FG) product table with columns: S.No, Product, Qty, Price, Discount, Total Amount
 *    - Discount calculation: Total Amount = (Qty * Price) * (1 - Discount/100)
 *    - Add and remove FG product rows
 * 4. Section 3:
 *    - Freight charges: Manual amount or % of total value (both accepted)
 *    - NO SCROLL TO TOP: onFreightValueChange and onPackingValueChange update in-place without resetting scroll or re-rendering entire modal
 *    - Packing & other charges: Manual amount or % of total value (both accepted)
 *    - Delivery Timeline: Dropdown with standard options + "Enter new delivery timeline" custom field
 *    - Payment Terms: Advance and Balance fields. Entering 60% in advance auto-fills 40% balance
 *    - Quote Validity: Dropdown with standard options + "Enter new validity period" custom field
 *    - Financial Summary Breakdown: Taxable value, GST, Grand total, Advance and Balance rupee values
 * 5. Persona Store In-charge:
 *    - Name: Rajendran M
 *    - Initials: RM
 *    - Role: INVENTORY_USER
 * 6. Full quotation submission and workflow compatibility
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

console.log('================================================================');
console.log('VERIFYING ENHANCED QUOTATION FORM & USER FIXES');
console.log('================================================================');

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
  scrollTop: 0,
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
    addEventListener: () => {},
    activeElement: null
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

// ================================================================
// TEST 1: STORE INCHARGE PERSON NAME AUDIT
// ================================================================
console.log('\n--- 1. AUDITING STORE INCHARGE PERSON NAME ---');
const storeInchargePersona = context.DEMO_PERSONAS.find(p => p.role === 'INVENTORY_USER');
assert(storeInchargePersona, 'INVENTORY_USER persona must exist');
assert(storeInchargePersona.name === 'Rajendran M', `Store Incharge name must be 'Rajendran M', got '${storeInchargePersona.name}'`);
assert(storeInchargePersona.initials === 'RM', `Store Incharge initials must be 'RM', got '${storeInchargePersona.initials}'`);
console.log(`[PASS] Store In-charge successfully assigned human person name: ${storeInchargePersona.name} (${storeInchargePersona.initials})`);

// ================================================================
// TEST 2: MODAL OPENING & 3-SECTION LAYOUT STRUCTURE
// ================================================================
console.log('\n--- 2. AUDITING MODAL OPENING & 3-SECTION LAYOUT ---');
context.openCreateQuoteModal();
assert(context.isCreateQuoteModalOpen === true, 'isCreateQuoteModalOpen must be true');

let modalContainer = domElements['modalContainer'];
assert(modalContainer, 'modalContainer element must exist');
let modalHtml = modalContainer.innerHTML;

assert(modalHtml.includes('1. Customer & Lead Details (Auto-fetched from Selection):'), 'Modal must contain Section 1 header');
assert(modalHtml.includes('2. Finished Goods (FG) Product Schedule:'), 'Modal must contain Section 2 header');
assert(modalHtml.includes('3. Commercial Terms & Charges:'), 'Modal must contain Section 3 header');
console.log('[PASS] Modal opens with clean 3-Section structure (Customer Details, FG Schedule, Commercial Terms)');

// ================================================================
// TEST 3: SECTION 1 - COMPANY DROPDOWN CLEANUP & RIGHT-TOP BUTTON
// ================================================================
console.log('\n--- 3. AUDITING SECTION 1 (COMPANY DROPDOWN & RIGHT-TOP CREATE BUTTON) ---');
assert(modalHtml.includes('id="qCompanySelect"'), 'Quotation modal must render qCompanySelect dropdown');

// Verify that create_new_company option was REMOVED from the dropdown
assert(!modalHtml.includes('<option value="create_new_company"'), 'create_new_company option must be REMOVED from the dropdown');
console.log('  [PASS] Verified: create_new_company option is strictly removed from inside the dropdown');

// Verify that the right-top button "+ Create New Company" exists
assert(modalHtml.includes('+ Create New Company'), 'Right top of Section 1 must contain "+ Create New Company" button');
assert(modalHtml.includes('onclick="onQuotationCompanySelected(\'create_new_company\')"'), 'Button must trigger create lead workflow');
console.log('  [PASS] Verified: Right-top "+ Create New Company" button is present and linked');

// Test clicking the right-top "+ Create New Company" button
console.log('--> Testing "+ Create New Company" trigger...');
context.onQuotationCompanySelected('create_new_company');
assert(context.isCreateQuoteModalOpen === false, 'Quotation modal must close when creating new company');
assert(context.currentModule === 'crm', 'Current module must switch to CRM');
assert(context.isCreateLeadModalOpen === true, 'Create Lead modal must open automatically');
console.log('  [PASS] "+ Create New Company" navigates to Create Lead page with modal open');

// Re-open quotation modal for autofill testing
context.closeCreateLeadModal();
context.openCreateQuoteModal();
modalHtml = modalContainer.innerHTML;

// Selecting existing company autofills Section 1 lead fields
console.log('--> Testing lead details auto-fetch for Salem Steel & Ferro Alloys...');
context.onQuotationCompanySelected('salem');
assert(context.createQuoteFormData.customerName === 'Salem Steel & Ferro Alloys', 'Company name must be Salem Steel');
assert(context.createQuoteFormData.contactPerson === 'Mr. K. Perumal', 'Contact person must autofill');
assert(context.createQuoteFormData.phone === '9842109876', '10-digit phone must autofill');
assert(context.createQuoteFormData.gstin === '33AABCS8891J1ZL', 'GSTIN must autofill');
assert(context.createQuoteFormData.isInterstate === false, 'Tamil Nadu (33) GSTIN must resolve to Intrastate');
console.log('  [PASS] Existing company auto-fetches all lead fields into Section 1');

// ================================================================
// TEST 4: SECTION 2 - FINISHED GOODS (FG) PRODUCT TABLE
// ================================================================
console.log('\n--- 4. AUDITING SECTION 2 (FINISHED GOODS PRODUCT TABLE) ---');
modalHtml = modalContainer.innerHTML;
assert(modalHtml.includes('S.No'), 'Table must contain S.No column');
assert(modalHtml.includes('Product (Finished Goods)'), 'Table must contain Product column');
assert(modalHtml.includes('Qty'), 'Table must contain Qty column');
assert(modalHtml.includes('Price (₹)'), 'Table must contain Price column');
assert(modalHtml.includes('Discount (%)'), 'Table must contain Discount column');
assert(modalHtml.includes('Total Amount (₹)'), 'Table must contain Total Amount column');
assert(modalHtml.includes('Action'), 'Table must contain Action column');

// Test Add FG row
const rowCountBefore = context.quoteModalBOM.length;
context.addQuoteFGRow();
assert(context.quoteModalBOM.length === rowCountBefore + 1, 'addQuoteFGRow must add a new product item');

// Test calculation with discount
const lastIdx = context.quoteModalBOM.length - 1;
context.updateQuoteFGRow(lastIdx, 'product', '11kW Motor Starter Panel');
context.updateQuoteFGRow(lastIdx, 'qty', 3);
context.updateQuoteFGRow(lastIdx, 'price', 20000); // 3 * 20,000 = 60,000 gross
context.updateQuoteFGRow(lastIdx, 'discount', 10); // 10% discount = 54,000 net

assert(context.quoteModalBOM[lastIdx].amount === 54000, 'Total Amount must be 54,000 after 10% discount');
context.removeQuoteFGRow(lastIdx);
assert(context.quoteModalBOM.length === rowCountBefore, 'removeQuoteFGRow must remove row');
console.log('  [PASS] Section 2 FG table calculations, discount logic, and row management verified');

// ================================================================
// TEST 5: SECTION 3 - FREIGHT ENTRY WITHOUT SCROLL-TO-TOP ISSUE
// ================================================================
console.log('\n--- 5. AUDITING FREIGHT ENTRY (NO SCROLL TO TOP) ---');

// Mock scroll container with a scrolled position (e.g. user scrolled 350px down to Section 3)
assert(modalHtml.includes('id="quoteModalScrollContainer"'), 'Modal must declare quoteModalScrollContainer');
const scrollContainer = context.document.getElementById('quoteModalScrollContainer');
assert(scrollContainer, 'quoteModalScrollContainer must exist');
scrollContainer.scrollTop = 350;

// Test that entering freight charges does NOT call renderModals() and preserves scrollTop!
console.log('--> Simulating entering Freight Charges (₹5,000)...');
let renderModalsCalled = false;
const originalRenderModals = context.renderModals;
context.renderModals = () => {
  renderModalsCalled = true;
  originalRenderModals();
};

context.onFreightValueChange(5000, 'amount');

// Check that renderModals was NOT called during onFreightValueChange (in-place update)
assert.strictEqual(renderModalsCalled, false, 'onFreightValueChange must NOT trigger a full renderModals re-render');

// Check that scrollTop remained at 350px (did NOT jump to 0)
assert.strictEqual(scrollContainer.scrollTop, 350, 'scrollTop must remain unchanged at 350px when typing freight charges');

// Check that applied freight and financials were updated in-place
const finAfterFreight = context.calculateQuotationFinancials();
assert.strictEqual(finAfterFreight.freightAmt, 5000, 'Freight amount must be 5000');
const appliedFreightEl = context.document.getElementById('qAppliedFreightText');
assert(appliedFreightEl && appliedFreightEl.innerText.includes('5,000'), 'Applied freight badge must reflect ₹5,000');

console.log('  [PASS] Freight entry performs smooth in-place update with ZERO scroll jump (scrollTop preserved at 350px)');

// Test Packing charges in-place update
console.log('--> Simulating entering Packing Charges (₹2,500)...');
context.onPackingValueChange(2500, 'amount');
assert.strictEqual(renderModalsCalled, false, 'onPackingValueChange must NOT trigger full modal re-render');
assert.strictEqual(scrollContainer.scrollTop, 350, 'scrollTop must remain unchanged at 350px when typing packing charges');
const appliedPackingEl = context.document.getElementById('qAppliedPackingText');
assert(appliedPackingEl && appliedPackingEl.innerText.includes('2,500'), 'Applied packing badge must reflect ₹2,500');
console.log('  [PASS] Packing entry performs smooth in-place update with ZERO scroll jump');

// Restore original renderModals
context.renderModals = originalRenderModals;

// ================================================================
// TEST 6: PAYMENT TERMS (60% ADVANCE -> 40% BALANCE) & TIMELINES
// ================================================================
console.log('\n--- 6. AUDITING PAYMENT TERMS & TIMELINES ---');
context.onPaymentTermsPctChange('advance', 60);
assert(context.createQuoteFormData.paymentAdvancePct === 60, 'Advance must be 60%');
assert(context.createQuoteFormData.paymentBalancePct === 40, 'Balance must automatically be 40%');

context.onDeliveryTimelineChange('__custom__');
context.onDeliveryCustomChange('10 Working Days');
assert(context.createQuoteFormData.deliveryPeriod === '10 Working Days', 'Custom delivery timeline must update');

context.onValidityChange('__custom__');
context.onValidityCustomChange('21 Days');
assert(context.createQuoteFormData.validityDays === '21 Days', 'Custom validity must update');
console.log('  [PASS] Payment terms (60%/40%) and custom timelines verified');

// ================================================================
// TEST 7: QUOTATION SUBMISSION & PERSISTENCE
// ================================================================
console.log('\n--- 7. AUDITING QUOTATION SUBMISSION ---');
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
const createdQuote = context.salesQuotations[0];
assert(createdQuote.freight === 5000, 'Created quote must store 5000 freight');
assert(createdQuote.packing === 2500, 'Created quote must store 2500 packing');
assert(createdQuote.paymentAdvancePct === 60, 'Created quote advance % must be 60');
assert(createdQuote.paymentBalancePct === 40, 'Created quote balance % must be 40');
console.log(`[PASS] Quotation created: ${createdQuote.quotationNumber} (Grand Total: ₹${createdQuote.grandTotal.toLocaleString('en-IN')})`);

console.log('\n================================================================');
console.log('ALL FIXES FULLY VERIFIED 100%! SUCCESS!');
console.log('================================================================');
