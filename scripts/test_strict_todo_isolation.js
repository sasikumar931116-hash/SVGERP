const fs = require('fs');
const path = require('path');
const vm = require('vm');

function runIsolationTests() {
  console.log('===============================================================');
  console.log('ELECTCARE ERP: STRICT ROLE TO-DO ISOLATION VERIFICATION');
  console.log('===============================================================');

  const appJsPath = path.join(__dirname, '..', 'server', 'client_app.js');
  const code = fs.readFileSync(appJsPath, 'utf8');

  const context = {
    console: console,
    document: {
      addEventListener: () => {},
      getElementById: () => ({ value: '', checked: true }),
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
  const wrapped = code + '; this.getPersonaTodoList = getPersonaTodoList; this.ROLE_PERMISSIONS = ROLE_PERMISSIONS;';
  vm.runInContext(wrapped, context);

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  [PASS] ${message}`);
      passed++;
    } else {
      console.error(`  [FAIL] ${message}`);
      failed++;
    }
  }

  console.log('\n--- 1. AUDITING SALES_USER ISOLATION ---');
  const salesUserTodos = context.getPersonaTodoList('SALES_USER');
  assert(!salesUserTodos.some(t => t.id.startsWith('todo-q-appr')), 'SALES_USER does NOT see Manager Quotation Approval tasks');
  assert(!salesUserTodos.some(t => t.id.startsWith('todo-so-fin')), 'SALES_USER does NOT see Finance Approval tasks');
  assert(!salesUserTodos.some(t => t.id.startsWith('todo-so-coord')), 'SALES_USER does NOT see Sales Coordinator queue');
  assert(!salesUserTodos.some(t => t.id.startsWith('todo-inv-rfq')), 'SALES_USER does NOT see Purchase RFQ tasks');
  assert(!salesUserTodos.some(t => t.id.startsWith('todo-grn')), 'SALES_USER does NOT see Stores Inward GRN tasks');
  assert(!salesUserTodos.some(t => t.id.startsWith('todo-safety-chk')), 'SALES_USER does NOT see Field Safety PPE check-ins');
  assert(!salesUserTodos.some(t => t.id.startsWith('todo-srv-inv')), 'SALES_USER does NOT see Accounts Tax Invoices');

  console.log('\n--- 2. AUDITING SALES_MANAGER ISOLATION ---');
  const salesMgrTodos = context.getPersonaTodoList('SALES_MANAGER');
  assert(salesMgrTodos.some(t => t.id.startsWith('todo-q-appr')), 'SALES_MANAGER sees Quotation Approval tasks');
  assert(!salesMgrTodos.some(t => t.id.startsWith('todo-q-mail')), 'SALES_MANAGER does NOT see Sales User Email Dispatch tasks');
  assert(!salesMgrTodos.some(t => t.id.startsWith('todo-q-client-po')), 'SALES_MANAGER does NOT see Client PO Intake tasks');
  assert(!salesMgrTodos.some(t => t.id.startsWith('todo-q-auto-so')), 'SALES_MANAGER does NOT see Auto SO creation tasks');
  assert(!salesMgrTodos.some(t => t.id.startsWith('todo-so-chk')), 'SALES_MANAGER does NOT see SO Checklist tasks');
  assert(!salesMgrTodos.some(t => t.id.startsWith('todo-so-coord')), 'SALES_MANAGER does NOT see Sales Coordinator queue');
  assert(!salesMgrTodos.some(t => t.id.startsWith('todo-so-fin')), 'SALES_MANAGER does NOT see Finance Approval tasks');

  console.log('\n--- 3. AUDITING FINANCE_USER ISOLATION ---');
  const finTodos = context.getPersonaTodoList('FINANCE_USER');
  assert(!finTodos.some(t => t.id.startsWith('todo-so-chk')), 'FINANCE_USER does NOT see Sales Order Checklist before submission');
  assert(!finTodos.some(t => t.id.startsWith('todo-q-appr')), 'FINANCE_USER does NOT see Quotation Approvals');
  assert(!finTodos.some(t => t.id.startsWith('todo-q-mail')), 'FINANCE_USER does NOT see Sales Email dispatches');
  assert(!finTodos.some(t => t.id.startsWith('todo-so-coord')), 'FINANCE_USER does NOT see Sales Coordinator queue');
  assert(!finTodos.some(t => t.id.startsWith('todo-srv-inv')), 'FINANCE_USER does NOT see Tally F8 Sales Invoicing');
  assert(!finTodos.some(t => t.id.startsWith('todo-grn')), 'FINANCE_USER does NOT see Stores GRN');

  console.log('\n--- 4. AUDITING SERVICE_COORDINATOR ISOLATION ---');
  const coordTodos = context.getPersonaTodoList('SERVICE_COORDINATOR');
  assert(!coordTodos.some(t => t.id.startsWith('todo-safety-chk')), 'SERVICE_COORDINATOR does NOT see On-Site PPE check-in (Field Engineer on-site does that)');
  assert(!coordTodos.some(t => t.id.startsWith('todo-q-appr')), 'SERVICE_COORDINATOR does NOT see Quotation Approvals');
  assert(!coordTodos.some(t => t.id.startsWith('todo-q-mail')), 'SERVICE_COORDINATOR does NOT see Sales Email dispatches');
  assert(!coordTodos.some(t => t.id.startsWith('todo-so-fin')), 'SERVICE_COORDINATOR does NOT see Finance Approvals');
  assert(!coordTodos.some(t => t.id.startsWith('todo-grn')), 'SERVICE_COORDINATOR does NOT see Stores GRN');

  console.log('\n--- 5. AUDITING PURCHASE_USER ISOLATION ---');
  const purTodos = context.getPersonaTodoList('PURCHASE_USER');
  assert(purTodos.some(t => t.id.startsWith('todo-inv-rfq')), 'PURCHASE_USER sees Purchase RFQ tasks for low stock');
  assert(purTodos.some(t => t.id.startsWith('todo-pur-l1')), 'PURCHASE_USER sees L1 PO Sanction tasks');
  assert(!purTodos.some(t => t.id.startsWith('todo-grn')), 'PURCHASE_USER does NOT see Stores Inward GRN (Stores/Inventory User does GRN)');
  assert(!purTodos.some(t => t.id.startsWith('todo-q-')), 'PURCHASE_USER does NOT see Sales Quotations');
  assert(!purTodos.some(t => t.id.startsWith('todo-so-')), 'PURCHASE_USER does NOT see Sales Orders');

  console.log('\n--- 6. AUDITING INVENTORY_USER ISOLATION ---');
  const invTodos = context.getPersonaTodoList('INVENTORY_USER');
  assert(invTodos.some(t => t.id.startsWith('todo-grn')), 'INVENTORY_USER sees Stores Inward GRN tasks');
  assert(!invTodos.some(t => t.id.startsWith('todo-inv-rfq')), 'INVENTORY_USER does NOT see RFQ floating tasks (Purchase User does that)');
  assert(!invTodos.some(t => t.id.startsWith('todo-pur-l1')), 'INVENTORY_USER does NOT see L1 PO Sanctions (Purchase User does that)');
  assert(!invTodos.some(t => t.id.startsWith('todo-q-')), 'INVENTORY_USER does NOT see Sales Quotations');
  assert(!invTodos.some(t => t.id.startsWith('todo-so-')), 'INVENTORY_USER does NOT see Sales Orders');

  console.log('\n--- 7. AUDITING MAINTENANCE_USER ISOLATION ---');
  const maintTodos = context.getPersonaTodoList('MAINTENANCE_USER');
  assert(maintTodos.some(t => t.id.startsWith('todo-safety-chk')), 'MAINTENANCE_USER sees On-Site Arrival Protocol & Safety check-in');
  assert(maintTodos.some(t => t.id.startsWith('todo-trv-eng')), 'MAINTENANCE_USER sees Confirmed Travel Itinerary');
  assert(!maintTodos.some(t => t.id.startsWith('todo-q-')), 'MAINTENANCE_USER does NOT see Quotations');
  assert(!maintTodos.some(t => t.id.startsWith('todo-so-')), 'MAINTENANCE_USER does NOT see Sales Orders');
  assert(!maintTodos.some(t => t.id.startsWith('todo-pur-')), 'MAINTENANCE_USER does NOT see Purchase tasks');
  assert(!maintTodos.some(t => t.id.startsWith('todo-grn')), 'MAINTENANCE_USER does NOT see Inventory GRN');
  assert(!maintTodos.some(t => t.id.startsWith('todo-srv-inv')), 'MAINTENANCE_USER does NOT see Accounts Invoices');

  console.log('\n--- 8. AUDITING ACCOUNTS_USER ISOLATION ---');
  const accTodos = context.getPersonaTodoList('ACCOUNTS_USER');
  assert(accTodos.some(t => t.id.startsWith('todo-srv-inv')), 'ACCOUNTS_USER sees Tally F8 Tax Invoicing tasks');
  assert(!accTodos.some(t => t.id.startsWith('todo-q-')), 'ACCOUNTS_USER does NOT see Sales Quotations');
  assert(!accTodos.some(t => t.id.startsWith('todo-so-')), 'ACCOUNTS_USER does NOT see Sales Orders');
  assert(!accTodos.some(t => t.id.startsWith('todo-pur-')), 'ACCOUNTS_USER does NOT see Purchase tasks');
  assert(!accTodos.some(t => t.id.startsWith('todo-grn')), 'ACCOUNTS_USER does NOT see Stores GRN');

  console.log('\n===============================================================');
  console.log(`TOTAL ISOLATION TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log('===============================================================');

  if (failed === 0) {
    console.log('>>> 100% STRICT ROLE-BASED TO-DO ISOLATION VERIFIED! <<<');
  } else {
    process.exit(1);
  }
}

runIsolationTests();
