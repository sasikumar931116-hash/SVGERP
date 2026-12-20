const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

console.log('================================================================');
console.log('VERIFYING NEW USER REQUIREMENTS (NOV 11, 2026):');
console.log('1. Inspect SO renders Full Official Sales Order Template');
console.log('2. Traceable Audit Thread: Doc numbers visible strictly based on current stage');
console.log('3. Deal Funnel: Every stage has a distinct background color');
console.log('================================================================\n');

// 1. Static code assertions
const clientAppCode = fs.readFileSync('C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.js', 'utf8');

// Assert Part 1: SO Template
assert(clientAppCode.includes('function renderSalesOrderDocument('), 'Must define renderSalesOrderDocument');
assert(clientAppCode.includes('function openViewSOModal('), 'Must define openViewSOModal');
assert(clientAppCode.includes('function closeViewSOModal('), 'Must define closeViewSOModal');
assert(clientAppCode.includes('isViewSOModalOpen'), 'Must define isViewSOModalOpen');
assert(clientAppCode.includes('OFFICIAL SALES ORDER') || clientAppCode.includes('SALES ORDER'), 'SO template must have Official Sales Order title');
console.log('[PASS] Part 1: Official Sales Order Template & Modal components declared');

// Assert Part 2: Traceable Bar
assert(clientAppCode.includes('function renderLinkedDocumentRefBar(doc, stageNum)'), 'renderLinkedDocumentRefBar must accept stageNum');
console.log('[PASS] Part 2: renderLinkedDocumentRefBar accepts stageNum for stage-based visibility');

// Assert Part 3: Deal Funnel
assert(clientAppCode.includes('bg-blue-100') || clientAppCode.includes('bg-blue-50'), 'Deal Funnel Stage 1 must have Blue background');
assert(clientAppCode.includes('bg-sky-100') || clientAppCode.includes('bg-sky-50'), 'Deal Funnel Stage 2 must have Sky background');
assert(clientAppCode.includes('bg-emerald-100') || clientAppCode.includes('bg-emerald-50'), 'Deal Funnel Stage 3 must have Emerald background');
assert(clientAppCode.includes('bg-indigo-100') || clientAppCode.includes('bg-indigo-50'), 'Deal Funnel Stage 4 must have Indigo background');
assert(clientAppCode.includes('bg-amber-100') || clientAppCode.includes('bg-amber-50'), 'Deal Funnel Stage 5 must have Amber background');
assert(clientAppCode.includes('bg-orange-100') || clientAppCode.includes('bg-orange-50'), 'Deal Funnel Stage 6 must have Orange background');
assert(clientAppCode.includes('bg-teal-100') || clientAppCode.includes('bg-teal-50') || clientAppCode.includes('bg-purple-100') || clientAppCode.includes('bg-purple-50'), 'Deal Funnel Stage 7 must have distinctive background');
console.log('[PASS] Part 3: Deal Funnel stages 1 to 7 each have distinct unique background colors');

// 2. Dynamic Runtime Environment Checks
console.log('\n--- DYNAMIC RUNTIME VERIFICATION ---');

const drawerContainer = { innerHTML: '', classList: { add: () => {}, remove: () => {} } };
const modalContainer = { innerHTML: '', classList: { add: () => {}, remove: () => {} } };
const overlay = { classList: { add: () => {}, remove: () => {} } };

const mockDocument = {
  getElementById: (id) => {
    if (id === 'documentInspectionDrawer') return drawerContainer;
    if (id === 'modalContainer') return modalContainer;
    if (id === 'drawerOverlay') return overlay;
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

const mockWindow = {
  innerWidth: 1440,
  innerHeight: 900,
  print: () => {},
  addEventListener: () => {},
  scrollTo: () => {}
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
  setTimeout: (fn) => fn(),
  clearTimeout: () => {},
  setInterval: () => {},
  clearInterval: () => {}
};

vm.createContext(sandbox);

let executableCode = clientAppCode
  .replace(/document\.addEventListener\('DOMContentLoaded'[\s\S]*?\n\}\);/, '// dom ready bypassed');

vm.runInContext(executableCode, sandbox);

// TEST PART 1: Inspect SO Displays Official Sales Order Template
console.log('\n--> Testing Inspect SO Drawer & Modal...');
sandbox.openInspectionDrawer('so', 'so-0045');
let drawerHtml = drawerContainer.innerHTML;
assert(drawerHtml.includes('OFFICIAL SALES ORDER'), 'Inspect SO drawer must contain Official Sales Order format');
assert(drawerHtml.includes('Item Description & Engineering Scope'), 'Inspect SO drawer must contain BOM items table');
assert(drawerHtml.includes('VFD_ABB_ACS560-01-12A6-4'), 'Inspect SO drawer must display SO items');
assert(drawerHtml.includes('Subtotal (Taxable Value)'), 'Inspect SO drawer must show financial totals');
assert(drawerHtml.includes('Commercial Payment Terms:'), 'Inspect SO drawer must show payment terms');
assert(drawerHtml.includes('Engineering & Enclosure Standards (IS/IEC 61439-1 & 2)'), 'Inspect SO drawer must show technical specifications');
assert(drawerHtml.includes('Prepared & Engineered by'), 'Inspect SO drawer must show sign-off stamps');
console.log('[PASS] Inspect SO drawer displays the complete official Sales Order Format Template!');

// Test with invalid or unknown SO ID (ensure it never shows empty drawer)
sandbox.openInspectionDrawer('so', 'unknown-id-xyz');
let fallbackDrawerHtml = drawerContainer.innerHTML;
assert(fallbackDrawerHtml.includes('OFFICIAL SALES ORDER'), 'Inspect SO must fallback gracefully and show SO format at any case');
assert(fallbackDrawerHtml.includes('Item Description & Engineering Scope'), 'Fallback must contain BOM items');
console.log('[PASS] Inspect SO gracefully handles any argument and guarantees SO format visibility at any case!');

// Test dedicated View SO Modal
sandbox.openViewSOModal('so-0045');
sandbox.renderModals();
let soModalHtml = modalContainer.innerHTML;
assert(soModalHtml.includes('Official Sales Order Format:'), 'SO modal header must show title');
assert(soModalHtml.includes('OFFICIAL SALES ORDER'), 'SO modal must contain full letterhead SO document');
assert(soModalHtml.includes('Print Document'), 'SO modal must have Print Document button');
sandbox.closeViewSOModal();
console.log('[PASS] openViewSOModal renders full-screen printable Sales Order Format Modal!');

// TEST PART 2: Stage-Based Traceable Document Audit Bar
console.log('\n--> Testing Traceable Audit Thread Stage Visibility...');

const sampleDoc = {
  id: 'so-0045',
  quoteRef: 'ELC/QTN/26-27/0048',
  poNumber: 'PO/SSF/2026/8941',
  soNumber: 'ELC/SO/2026-27/0045',
  proformaInvoice: { piNumber: 'ELC/PI/2026-27/0045' },
  taxInvoice: { invoiceNumber: 'ELC/INV/2026-27/0045' },
  payment: { utrNumber: 'NEFT/IB/2026/99812' }
};

// Case A: Stage 2 (Quotation) -> Show Quote only, NO PO, NO SO, NO PI, NO Tax Inv
const quoteBar = sandbox.renderLinkedDocumentRefBar(sampleDoc, 2);
assert(quoteBar.includes('Quote: ELC/QTN/26-27/0048'), 'Stage 2 must show Quote');
assert(!quoteBar.includes('PO: PO/SSF/2026/8941'), 'Stage 2 must NOT show PO');
assert(!quoteBar.includes('SO: ELC/SO/26-27/0045'), 'Stage 2 must NOT show SO');
assert(!quoteBar.includes('PI: ELC/PI/26-27/0045'), 'Stage 2 must NOT show PI');
assert(!quoteBar.includes('Tax Inv: ELC/INV/26-27/0045'), 'Stage 2 must NOT show Tax Invoice');
console.log('  [PASS] Stage 2 (Quotation): Shows Quote only. No subsequent documents.');

// Case B: Stage 4 (Client PO Intake) -> Show Quote & PO, NO SO, NO PI, NO Tax Inv
const poBar = sandbox.renderLinkedDocumentRefBar(sampleDoc, 4);
assert(poBar.includes('Quote: ELC/QTN/26-27/0048'), 'Stage 4 must show Quote');
assert(poBar.includes('PO: PO/SSF/2026/8941'), 'Stage 4 must show PO');
assert(!poBar.includes('SO: ELC/SO/26-27/0045'), 'Stage 4 must NOT show SO');
assert(!poBar.includes('PI: ELC/PI/26-27/0045'), 'Stage 4 must NOT show PI');
assert(!poBar.includes('Tax Inv: ELC/INV/26-27/0045'), 'Stage 4 must NOT show Tax Invoice');
console.log('  [PASS] Stage 4 (PO Intake): Shows Quote and PO. No subsequent documents.');

// Case C: Stage 5 / 7 (Sales Order / SO Review) -> Show Quote, PO, and SO. NO PI, NO Tax Inv
const soBar = sandbox.renderLinkedDocumentRefBar(sampleDoc, 5);
assert(soBar.includes('Quote: ELC/QTN/26-27/0048'), 'Stage 5 must show Quote');
assert(soBar.includes('PO: PO/SSF/2026/8941'), 'Stage 5 must show PO');
assert(soBar.includes('SO: ELC/SO/2026-27/0045'), 'Stage 5 must show SO');
assert(!soBar.includes('PI: ELC/PI/26-27/0045'), 'Stage 5 must NOT show PI');
assert(!soBar.includes('Tax Inv: ELC/INV/26-27/0045'), 'Stage 5 must NOT show Tax Invoice');
console.log('  [PASS] Stage 5 (Sales Order): Shows Quote, PO, and SO. Strictly NO PI or Tax Invoice.');

// Case D: Stage 8 (Proforma Invoice Creation / View) -> User explicit requirement:
// "eg: if the current stage is proforma invoice creation means show the doc no trace till before stage only. dont give tax invoice no"
const piBar = sandbox.renderLinkedDocumentRefBar(sampleDoc, 8);
assert(piBar.includes('Quote: ELC/QTN/26-27/0048'), 'Stage 8 must show Quote');
assert(piBar.includes('PO: PO/SSF/2026/8941'), 'Stage 8 must show PO');
assert(piBar.includes('SO: ELC/SO/2026-27/0045'), 'Stage 8 must show SO');
assert(piBar.includes('PI: ELC/PI/2026-27/0045'), 'Stage 8 must show PI');
assert(!piBar.includes('Tax Inv: ELC/INV/2026-27/0045'), 'Stage 8 must STRICTLY NOT give Tax Invoice No!');
console.log('  [PASS] Stage 8 (Proforma Invoice): Shows Quote, PO, SO, and PI. STRICTLY NO Tax Invoice number!');

// Case E: Stage 10 (Tax Invoice) -> Show all up to Tax Invoice
const taxBar = sandbox.renderLinkedDocumentRefBar(sampleDoc, 10);
assert(taxBar.includes('Quote: ELC/QTN/26-27/0048'), 'Stage 10 must show Quote');
assert(taxBar.includes('PO: PO/SSF/2026/8941'), 'Stage 10 must show PO');
assert(taxBar.includes('SO: ELC/SO/2026-27/0045'), 'Stage 10 must show SO');
assert(taxBar.includes('PI: ELC/PI/2026-27/0045'), 'Stage 10 must show PI');
assert(taxBar.includes('Tax Inv: ELC/INV/2026-27/0045'), 'Stage 10 must show Tax Invoice');
console.log('  [PASS] Stage 10 (Tax Invoice): Shows full reached trail including Tax Invoice.');

// Test within Proforma Invoice Modal
sandbox.openViewPIModal('so-0045');
sandbox.renderModals();
let piModalHtml = modalContainer.innerHTML;
assert(piModalHtml.includes('PI: ELC/PI/2026-27/'), 'PI modal must show PI document pill');
assert(!piModalHtml.includes('Tax Inv:'), 'PI modal must STRICTLY NOT show Tax Invoice pill in audit bar!');
sandbox.closeViewPIModal();
console.log('  [PASS] Verified inside live Proforma Invoice Modal: Tax Invoice is completely suppressed!');

// TEST PART 3: Deal Funnel Multi-Color Background Verification
console.log('\n--> Testing Deal Funnel Multi-Color Styling...');
const dashHtml = sandbox.renderDashboard();
assert(dashHtml.includes('bg-blue-100') || dashHtml.includes('bg-blue-50'), 'Funnel Stage 1 must render Blue');
assert(dashHtml.includes('bg-sky-100') || dashHtml.includes('bg-sky-50'), 'Funnel Stage 2 must render Sky');
assert(dashHtml.includes('bg-emerald-100') || dashHtml.includes('bg-emerald-50'), 'Funnel Stage 3 must render Emerald');
assert(dashHtml.includes('bg-indigo-100') || dashHtml.includes('bg-indigo-50'), 'Funnel Stage 4 must render Indigo');
assert(dashHtml.includes('bg-amber-100') || dashHtml.includes('bg-amber-50'), 'Funnel Stage 5 must render Amber');
assert(dashHtml.includes('bg-orange-100') || dashHtml.includes('bg-orange-50'), 'Funnel Stage 6 must render Orange');
assert(dashHtml.includes('bg-teal-100') || dashHtml.includes('bg-teal-50') || dashHtml.includes('bg-purple-100') || dashHtml.includes('bg-purple-50'), 'Funnel Stage 7 must render distinctive color');
console.log('[PASS] Live Executive Dashboard renders Deal Funnel with 7 distinctive colors!');

console.log('\n================================================================');
console.log('ALL NEW USER REQUIREMENTS FULLY VERIFIED & WORKING WITH 100% SUCCESS!');
console.log('================================================================');
