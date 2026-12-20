const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

console.log('================================================================');
console.log('VERIFYING CATEGORIES 1, 2, 3, 4 ENHANCEMENTS FOR CLIENT DEMO');
console.log('================================================================\n');

// 1. Static source audit
const clientAppCode = fs.readFileSync('C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.js', 'utf8');

// Category 1 static checks
assert(clientAppCode.includes('function renderCommercialWorkflowStepper'), 'Must define renderCommercialWorkflowStepper');
assert(clientAppCode.includes('function renderLinkedDocumentRefBar'), 'Must define renderLinkedDocumentRefBar');
assert(clientAppCode.includes('Lead KYC'), 'Stepper must have Stage 1: Lead KYC');
assert(clientAppCode.includes('Tax Invoice'), 'Stepper must have Stage 10: Tax Invoice');
console.log('[PASS] Category 1: 10-Stage Milestone Stepper & Linked Document Bar defined');

// Category 2 static checks
assert(clientAppCode.includes('function openQuoteDiffModal'), 'Must define openQuoteDiffModal');
assert(clientAppCode.includes('function closeQuoteDiffModal'), 'Must define closeQuoteDiffModal');
assert(clientAppCode.includes('isQuoteDiffModalOpen'), 'Must declare isQuoteDiffModalOpen');
assert(clientAppCode.includes('openQuoteDiffModal('), 'Quotation table must have Compare V1/V2 button');
assert(clientAppCode.includes('Technical Engineering & Enclosure Compliance'), 'Quotation preview must have Electrical Panel Engineering Specifications');
assert(clientAppCode.includes('IS/IEC 61439-1 & 2'), 'Engineering specs must specify IS/IEC 61439 standard');
assert(clientAppCode.includes('IP54 / IP55 Industrial'), 'Engineering specs must specify IP54/IP55');
assert(clientAppCode.includes('EC Copper 50kA'), 'Engineering specs must specify Copper Busbars');
console.log('[PASS] Category 2: Quotation V1/V2 Negotiation Diff Viewer & Technical Engineering Specs verified');

// Category 3 static checks
assert(clientAppCode.includes('isSOReviewPOSplit'), 'Must declare isSOReviewPOSplit');
assert(clientAppCode.includes('function toggleSOReviewPOSplit'), 'Must define toggleSOReviewPOSplit');
assert(clientAppCode.includes('function detectGstSupplyType'), 'Must define detectGstSupplyType');
assert(clientAppCode.includes('Customer PO Quick-Peek Active') || clientAppCode.includes('Quick-Peek Customer PO (Split View)'), 'SO Review must support PO Quick-Peek split view');
assert(clientAppCode.includes('Customer Official Purchase Order Replica') || clientAppCode.includes('Official Customer PO'), 'Must render simulated customer PO replica');
console.log('[PASS] Category 3: Customer PO Split View & Automated GST Detector verified');

// Category 4 static checks
assert(clientAppCode.includes('STATUTORY E-INVOICE'), 'Tax invoice must include Statutory E-Invoice banner');
assert(clientAppCode.includes('4f89d3a7e5891b029487c6319842af0192837465019283746501928374650192'), 'Tax invoice must display 64-char IRN');
assert(clientAppCode.includes('GSTN e-INV'), 'Tax invoice must render simulated E-Invoice QR code');
assert(clientAppCode.includes('Tally Prime F6 Receipt Voucher Reconciliation'), 'Payment modal must include Tally Prime F6 Ledger Card');
assert(clientAppCode.includes('Dr Indian Bank Barur (A/C: 6662833298)'), 'Payment modal must include Indian Bank Barur ledger');
console.log('[PASS] Category 4: Statutory E-Invoice B2B Elements & Tally F6 Ledger Card verified');

// 2. Dynamic Runtime Environment Checks
console.log('\n--- DYNAMIC RUNTIME EXECUTION CHECKS ---');

const mockWindow = {
  innerWidth: 1440,
  innerHeight: 900,
  print: () => {},
  addEventListener: () => {},
  scrollTo: () => {}
};

const modalContainer = { innerHTML: '', classList: { add: () => {}, remove: () => {} } };
const mockDocument = {
  getElementById: (id) => {
    if (id === 'modalContainer') return modalContainer;
    return {
      classList: { add: () => {}, remove: () => {}, toggle: () => {} },
      innerHTML: '',
      value: '',
      style: {}
    };
  },
  querySelectorAll: () => [],
  addEventListener: () => {}
};

const sandbox = {
  window: mockWindow,
  document: mockDocument,
  console: console,
  navigator: { userAgent: 'node' },
  localStorage: {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
  },
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  setInterval: setInterval,
  clearInterval: clearInterval
};

vm.createContext(sandbox);

let executableCode = clientAppCode
  .replace(/document\.addEventListener\('DOMContentLoaded'[\s\S]*?\n\}\);/, '// dom ready bypassed');

vm.runInContext(executableCode, sandbox);

// Test detectGstSupplyType
const tnGst = sandbox.detectGstSupplyType('33AAACD9999P1Z8');
assert(tnGst.isInterstate === false, 'Tamil Nadu (33) to Tamil Nadu (33) must be Intrastate');
assert(tnGst.cgstRate === 0.09 && tnGst.sgstRate === 0.09, 'Must be CGST 9% + SGST 9%');

const kaGst = sandbox.detectGstSupplyType('29ABCDE1234F1Z5');
assert(kaGst.isInterstate === true, 'Karnataka (29) to Tamil Nadu (33) must be Interstate');
assert(kaGst.igstRate === 0.18, 'Must be IGST 18%');

const mhGst = sandbox.detectGstSupplyType('27AAACR1234M1Z2');
assert(mhGst.isInterstate === true, 'Maharashtra (27) to Tamil Nadu (33) must be Interstate');
console.log('[PASS] detectGstSupplyType accurately resolves Intrastate vs Interstate taxation');

// Test renderCommercialWorkflowStepper
const stepperHtml = sandbox.renderCommercialWorkflowStepper(5, { quoteNo: 'QT-2026-0048', soNo: 'ELC/SO/26-27/0048' });
assert(stepperHtml.includes('Commercial Pipeline Thread'), 'Stepper should render title');
assert(stepperHtml.includes('Sales Order'), 'Stepper should indicate stage 5 Sales Order');
assert(stepperHtml.includes('QT-2026-0048'), 'Stepper should include quote doc reference');
console.log('[PASS] renderCommercialWorkflowStepper renders full interactive pipeline thread');

// Test renderLinkedDocumentRefBar
const dummySO = {
  soNumber: 'ELC/SO/26-27/0048',
  poNumber: 'PO-2026-NLC-091',
  quotationRef: 'QT-2026-0048',
  proformaInvoice: { piNumber: 'ELC/PI/2026-27/0048' },
  taxInvoice: { invoiceNumber: 'ELC/INV/2026-27/0048' }
};
const refBarHtml = sandbox.renderLinkedDocumentRefBar(dummySO, 10);
assert(refBarHtml.includes('Traceable Audit Thread:'), 'Reference bar must render label');
assert(refBarHtml.includes('Quote:'), 'Reference bar must include quote link');
assert(refBarHtml.includes('SO: ELC/SO/26-27/0048'), 'Reference bar must include SO link');
assert(refBarHtml.includes('PI: ELC/PI/2026-27/0048'), 'Reference bar must include PI link');
assert(refBarHtml.includes('Tax Inv: ELC/INV/2026-27/0048'), 'Reference bar must include Tax Invoice link');
console.log('[PASS] renderLinkedDocumentRefBar renders 1-click interconnected document audit trail');

// Test Quotation Diff Modal
sandbox.openQuoteDiffModal('qt-0048');
sandbox.renderModals();
let diffModalHtml = modalContainer.innerHTML;
assert(diffModalHtml.includes('Commercial Negotiation Diff: Version 1 vs Version 2'), 'Diff modal must render title');
assert(diffModalHtml.includes('Initial Engineering Offer (V1)'), 'Diff modal must show V1 proposal');
assert(diffModalHtml.includes('Negotiated Commercial Offer (V2)'), 'Diff modal must show V2 proposal');
assert(diffModalHtml.includes('Concession:'), 'Diff modal must show concession summary');
assert(diffModalHtml.includes('Advance Boosted:'), 'Diff modal must show advance terms diff');
sandbox.closeQuoteDiffModal();
console.log('[PASS] openQuoteDiffModal renders comparative negotiation metrics and line-item changes');

// Test SO Review PO Split View
sandbox.openSOReviewModal('so-0045');
sandbox.toggleSOReviewPOSplit();
sandbox.renderModals();
let soReviewModalHtml = modalContainer.innerHTML;
assert(soReviewModalHtml.includes('Customer PO Quick-Peek Active') || soReviewModalHtml.includes('Quick-Peek Customer PO'), 'SO review must render Split View badge');
assert(soReviewModalHtml.includes('Official Customer PO'), 'SO review must show PO replica');
assert(soReviewModalHtml.includes('Customer PO Line Items:'), 'SO review must show customer PO line items');
sandbox.closeSOReviewModal();
console.log('[PASS] openSOReviewModal renders dual-column customer PO intake vs internal BOM verification');

// Test Tax Invoice Modal with E-Invoice B2B Elements
sandbox.openViewTaxInvoiceModal('so-0045');
sandbox.renderModals();
let taxModalHtml = modalContainer.innerHTML;
assert(taxModalHtml.includes('STATUTORY E-INVOICE'), 'Tax invoice modal must contain Statutory E-Invoice banner');
assert(taxModalHtml.includes('4f89d3a7e5891b029487c6319842af0192837465019283746501928374650192'), 'Tax invoice modal must show 64-char IRN');
assert(taxModalHtml.includes('NIC Portal Digitally Signed'), 'Tax invoice modal must show NIC digital signature');
sandbox.closeViewTaxInvoiceModal();
console.log('[PASS] openViewTaxInvoiceModal renders B2B Statutory E-Invoice elements');

// Test Payment Remittance Modal with Tally F6 Ledger Card
sandbox.openConfirmPaymentModal('so-0045');
sandbox.renderModals();
let paymentModalHtml = modalContainer.innerHTML;
assert(paymentModalHtml.includes('Tally Prime F6 Receipt Voucher Reconciliation'), 'Payment modal must include Tally Ledger Preview');
assert(paymentModalHtml.includes('Dr Indian Bank Barur (A/C: 6662833298)'), 'Payment modal must include Indian Bank ledger line');
assert(paymentModalHtml.includes('RCT/26-27/0048'), 'Payment modal must show Receipt voucher reference');
sandbox.closeConfirmPaymentModal();
console.log('[PASS] openConfirmPaymentModal renders Tally Prime F6 Double-Entry Ledger Card');

console.log('\n================================================================');
console.log('ALL CATEGORY 1, 2, 3, AND 4 ENHANCEMENTS FULLY VERIFIED & WORKING!');
console.log('================================================================');
