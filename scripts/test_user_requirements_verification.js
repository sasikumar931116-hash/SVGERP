const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

console.log('===============================================================');
console.log('VERIFYING NEW USER REQUIREMENTS:');
console.log('1. Respective User Name in Top Right');
console.log('2. Action Queue Strict Logged-in User Isolation');
console.log('3. Fit All Pages to Screen');
console.log('===============================================================');

const elements = {};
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
  alert: () => {},
  setTimeout: () => {},
  clearTimeout: () => {},
  Date: Date,
  JSON: JSON,
  Number: Number,
  String: String,
  Array: Array,
  Object: Object,
  parseFloat: parseFloat,
  parseInt: parseInt,
};

vm.createContext(context);
const appJsPath = path.join(__dirname, '..', 'server', 'client_app.js');
const code = fs.readFileSync(appJsPath, 'utf8');
const wrapped = code + '; this.DEMO_PERSONAS = DEMO_PERSONAS; this.switchPersona = switchPersona; this.renderTodos = renderTodos; this.renderCRM = renderCRM; this.renderSales = renderSales; this.setSalesSubTab = setSalesSubTab; this.renderPurchase = renderPurchase; this.renderInventory = renderInventory; this.renderService = renderService; this.renderAccounts = renderAccounts; this.renderPrintFormats = renderPrintFormats; this.getPersonaTodoList = getPersonaTodoList;';
vm.runInContext(wrapped, context);

// TEST 1: Respective User Name in Top Right for All 10 Personas
console.log('\n--- 1. AUDITING TOP RIGHT USER NAME SYNCHRONIZATION ---');
context.DEMO_PERSONAS.forEach(p => {
  context.switchPersona(p.role);
  const headerUserName = elements['headerUserName'].innerText;
  const headerAvatar = elements['headerUserAvatar'].innerHTML;
  const roleValue = elements['roleSelector'].value;

  assert.strictEqual(headerUserName, p.name, `Header name for role ${p.role} should be '${p.name}', got '${headerUserName}'`);
  assert(headerAvatar.includes(p.initials), `Avatar initials should include '${p.initials}'`);
  assert.strictEqual(roleValue, p.role, `Role selector value should sync to '${p.role}'`);
  console.log(`  [PASS] Role: ${p.role.padEnd(20)} -> Name: ${headerUserName.padEnd(20)} Initials: ${p.initials}`);
});

// TEST 2: Action Queue Strict Logged-in User Isolation
console.log('\n--- 2. AUDITING ACTION QUEUE STRICT ISOLATION ---');
context.DEMO_PERSONAS.forEach(p => {
  context.switchPersona(p.role);
  const todoHtml = context.renderTodos();
  
  // Must show the logged in user's name
  assert(todoHtml.includes(p.name), `renderTodos for ${p.role} must display ${p.name}`);
  // Must NOT contain cross-user selector bar or 'All Users'
  assert(!todoHtml.includes('Select Respective User Queue'), `renderTodos must NOT contain multi-persona quick filter bar`);
  assert(!todoHtml.includes('View All Company Tasks'), `renderTodos must NOT contain View All Company Tasks button`);
  assert(!todoHtml.includes('Company Directory'), `renderTodos must NOT display Company Directory view`);

  // Verify other personas' names are not shown as task assignees
  const otherPersonas = context.DEMO_PERSONAS.filter(o => o.role !== p.role);
  otherPersonas.forEach(other => {
    assert(!todoHtml.includes(`>${other.name} (`), `renderTodos for ${p.role} should NOT show header for ${other.name}`);
  });

  const expectedCount = context.getPersonaTodoList(p.role).length;
  assert(todoHtml.includes(`${expectedCount} Active Tasks`), `renderTodos should display ${expectedCount} Active Tasks for ${p.role}`);
  console.log(`  [PASS] Role: ${p.role.padEnd(20)} -> Strictly shows ${expectedCount} tasks for ${p.name}`);
});

// TEST 3: Fit to Screen Verification Across All Pages
console.log('\n--- 3. AUDITING SCREEN FIT & SCROLL CONTAINMENT ---');
// Verify CRM
const crmHtml = context.renderCRM();
assert(crmHtml.includes('max-h-[calc(100vh-310px)]'), 'CRM table container must have max-h-[calc(100vh-310px)]');
assert(crmHtml.includes('sticky top-0'), 'CRM table header must be sticky top-0');
console.log('  [PASS] CRM Module has fit-to-screen max-height and sticky headers');

// Verify Sales
context.switchPersona('MD');
const salesQuotesHtml = context.renderSales(); // Default quotations tab
assert(salesQuotesHtml.includes('max-h-[calc(100vh-340px)]'), 'Sales Quotations table container must have max-h-[calc(100vh-340px)]');
assert(salesQuotesHtml.includes('sticky top-0'), 'Sales Quotations table header must be sticky top-0');

context.setSalesSubTab('orders');
const salesOrdersHtml = context.renderSales();
assert(salesOrdersHtml.includes('max-h-[calc(100vh-340px)]'), 'Sales Orders table container must have max-h-[calc(100vh-340px)]');
assert(salesOrdersHtml.includes('sticky top-0'), 'Sales Orders table header must be sticky top-0');

context.setSalesSubTab('pos');
const salesPosHtml = context.renderSales();
assert(salesPosHtml.includes('max-h-[calc(100vh-320px)]'), 'Sales POs table container must have max-h-[calc(100vh-320px)]');
assert(salesPosHtml.includes('sticky top-0'), 'Sales POs table header must be sticky top-0');

context.setSalesSubTab('invoices');
const salesInvHtml = context.renderSales();
assert(salesInvHtml.includes('max-h-[calc(100vh-320px)]'), 'Sales Invoices table container must have max-h-[calc(100vh-320px)]');
assert(salesInvHtml.includes('sticky top-0'), 'Sales Invoices table header must be sticky top-0');
console.log('  [PASS] Sales Module (All 4 Sub-Tabs) have fit-to-screen max-height and sticky headers');

// Verify Purchase
const prHtml = context.renderPurchase();
assert(prHtml.includes('max-h-[calc(100vh-300px)]'), 'Purchase table container must have max-h-[calc(100vh-300px)]');
assert(prHtml.includes('sticky top-0'), 'Purchase table header must be sticky top-0');
console.log('  [PASS] Purchase Module has fit-to-screen max-height and sticky headers');

// Verify Inventory
const invHtml = context.renderInventory();
assert(invHtml.includes('max-h-[calc(100vh-300px)]'), 'Inventory table container must have max-h-[calc(100vh-300px)]');
assert(invHtml.includes('sticky top-0'), 'Inventory table header must be sticky top-0');
console.log('  [PASS] Inventory Module has fit-to-screen max-height and sticky headers');

// Verify Service
const srvHtml = context.renderService();
assert(srvHtml.includes('max-h-[calc(100vh-310px)]'), 'Service container must have max-h-[calc(100vh-310px)]');
console.log('  [PASS] Service Module has fit-to-screen max-height containment');

// Verify Accounts
const accHtml = context.renderAccounts();
assert(accHtml.includes('max-h-[calc(100vh-330px)]'), 'Accounts vouchers table container must have max-h-[calc(100vh-330px)]');
assert(accHtml.includes('sticky top-0'), 'Accounts vouchers table header must be sticky top-0');
console.log('  [PASS] Accounts Module has fit-to-screen max-height and sticky headers');

// Verify Print Formats
const pfHtml = context.renderPrintFormats();
assert(pfHtml.includes('max-h-[calc(100vh-280px)]'), 'Print Formats grid container must have max-h-[calc(100vh-280px)]');
console.log('  [PASS] Print Formats Module has fit-to-screen max-height containment');

// Verify app.html shell
const appHtml = fs.readFileSync(path.join(__dirname, '..', 'server', 'app.html'), 'utf8');
assert(appHtml.includes('max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-2.5 sm:py-3.5'), 'app.html must have compact padding');
assert(appHtml.includes('main id="mainContent" class="flex-1 bg-white rounded-2xl shadow-xs border border-[#E2E8F0] p-3.5 sm:p-4.5 flex flex-col overflow-hidden'), 'app.html mainContent must be flex-col overflow-hidden');
console.log('  [PASS] app.html shell has compact viewport fitting wrappers');

console.log('\n===============================================================');
console.log('ALL VERIFICATION CHECKS PASSED WITH 100% SUCCESS!');
console.log('===============================================================');
