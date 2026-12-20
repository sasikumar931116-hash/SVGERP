const fs = require('fs');
const path = require('path');
const vm = require('vm');

function runWorkflowTests() {
  console.log('===============================================================');
  console.log('ELECTCARE ERP: 8-STAGE SALES ORDER WORKFLOW INTEGRATION TEST');
  console.log('===============================================================');

  const appJsPath = path.join(__dirname, '..', 'server', 'client_app.js');
  const code = fs.readFileSync(appJsPath, 'utf8');

  // Create an interactive DOM context simulation
  const domElements = {};
  const context = {
    console: console,
    document: {
      addEventListener: () => {},
      getElementById: (id) => {
        if (!domElements[id]) {
          domElements[id] = {
            value: '',
            checked: true,
            innerText: '',
            innerHTML: '',
            className: '',
            files: [],
          };
        }
        return domElements[id];
      },
    },
    window: {
      print: () => {},
    },
    alert: (msg) => {
      // console.log('  [ALERT]:', msg.split('\n')[0]);
    },
    setTimeout: setTimeout,
    clearTimeout: clearTimeout,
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
  // We wrap code so that all top-level let and functions are bound to context
  const wrappedCode = `
    ${code}
    this.salesQuotations = salesQuotations;
    this.salesOrders = salesOrders;
    this.systemAuditLogs = systemAuditLogs;
    this.purchaseRequisitions = purchaseRequisitions;
    this.crmLeads = crmLeads;
    this.inventoryItems = inventoryItems;
    this.currentRole = currentRole;
    this.switchPersona = switchPersona;
    this.activeSalesSubTab = activeSalesSubTab;
    this.approveQuotationAsManager = approveQuotationAsManager;
    this.openShareEmailModal = openShareEmailModal;
    this.submitShareEmail = submitShareEmail;
    this.openClientRevisionModal = openClientRevisionModal;
    this.submitClientRevision = submitClientRevision;
    this.openRecordPOModal = openRecordPOModal;
    this.submitCustomerPO = submitCustomerPO;
    this.autoGenerateSalesOrder = autoGenerateSalesOrder;
    this.openSOChecklistModal = openSOChecklistModal;
    this.submitSOChecklist = submitSOChecklist;
    this.approveSalesOrderByFinance = approveSalesOrderByFinance;
    this.salesCoordinatorTriggerRequisition = salesCoordinatorTriggerRequisition;
    this.salesCoordinatorScheduleProduction = salesCoordinatorScheduleProduction;
    this.salesCoordinatorScheduleService = salesCoordinatorScheduleService;
    this.getPersonaTodoList = getPersonaTodoList;
    this.renderSales = renderSales;
    this.setSalesSubTab = setSalesSubTab;
  `;

  vm.runInContext(wrappedCode, context);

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

  console.log('\n--- TEST SUITE 1: INITIAL STATE ---');
  assert(context.salesQuotations.length >= 3, 'Quotations store loaded with seeded industrial quotations');
  const q48 = context.salesQuotations.find(q => q.id === 'qt-0048');
  assert(q48 !== undefined, 'Target Quotation qt-0048 (Salem Steel 400kVAR APFC) exists');
  assert(q48.status === 'PENDING_SALES_MANAGER_APPROVAL', 'Initial status is PENDING_SALES_MANAGER_APPROVAL');
  assert(q48.version === 1, 'Initial quotation version is 1');

  console.log('\n--- TEST SUITE 2: STAGE 1 - SALES MANAGER QUOTATION APPROVAL ---');
  context.switchPersona('SALES_MANAGER');
  let todos = context.getPersonaTodoList('SALES_MANAGER');
  let todoQ = todos.find(t => t.id === 'todo-q-appr-qt-0048');
  assert(todoQ !== undefined, 'Quotation review task appears in Sales Manager To-Do list');
  
  context.approveQuotationAsManager('qt-0048');
  assert(q48.status === 'APPROVED', 'Quotation status updated to APPROVED');
  assert(q48.approvedBy.includes('Sales Manager') || q48.approvedBy.includes('Venugopal'), 'Approved by manager recorded');
  assert(context.systemAuditLogs[0].stage === 'Quotation Approved', 'Quotation Approved logged in system audit logs');

  console.log('\n--- TEST SUITE 3: STAGE 2 - SHARE WITH CUSTOMER IN MAIL ---');
  todos = context.getPersonaTodoList('SALES_USER');
  let mailTodo = todos.find(t => t.id === 'todo-q-mail-qt-0048');
  assert(mailTodo !== undefined, 'Share via Email task appears in Sales User To-Do list');

  context.openShareEmailModal('qt-0048');
  domElements['mailTo'] = { value: 'perumal@salemsteel.in' };
  domElements['mailSubject'] = { value: 'Official Techno-Commercial Quotation: 400kVAR APFC Panel' };
  context.submitShareEmail();

  assert(q48.status === 'SHARED_WITH_CUSTOMER', 'Quotation status updated to SHARED_WITH_CUSTOMER');
  assert(q48.emailRecipient === 'perumal@salemsteel.in', 'Recipient email recorded');
  assert(q48.emailDispatchedAt !== null, 'Email timestamp recorded');
  assert(context.systemAuditLogs[0].stage === 'Shared with Customer in Mail', 'Email dispatch event logged in lifecycle audit trail');
  assert(context.systemAuditLogs[0].attachment.includes('.pdf'), 'Attached PDF filename recorded in audit trail');

  console.log('\n--- TEST SUITE 4: STAGE 3 - CLIENT REVISION REQUEST & ADVANCE TO VERSION 2 ---');
  todos = context.getPersonaTodoList('SALES_USER');
  let clientPoTodo = todos.find(t => t.id === 'todo-q-client-po-qt-0048');
  assert(clientPoTodo !== undefined, 'Client PO intake / revision task appears in Sales User To-Do list');

  context.openClientRevisionModal('qt-0048');
  domElements['clientRevNotes'] = { value: 'Client requested 5% discount on line item 1 and delivery within 2 weeks instead of 4 weeks.' };
  context.submitClientRevision();

  assert(q48.version === 2, 'Quotation version automatically incremented to 2');
  assert(q48.quotationNumber === 'ELC/QTN/2026-27/0048-V2', 'Quotation ID automatically becomes ELC/QTN/2026-27/0048-V2');
  assert(q48.status === 'REVISION_REQUESTED', 'Quotation status updated to REVISION_REQUESTED');
  assert(q48.revisionNotes.includes('5% discount'), 'Revision notes saved on quotation');
  assert(context.systemAuditLogs[0].stage.includes('Revision Requested'), 'Revision request logged in audit trail');
  assert(context.systemAuditLogs[0].docRef === 'ELC/QTN/2026-27/0048-V2', 'Audit trail logs new Version 2 quotation reference');

  // Sales Executive resubmits and Manager re-approves Version 2
  context.approveQuotationAsManager('qt-0048');
  assert(q48.status === 'APPROVED', 'Version 2 re-approved by Sales Manager');

  // Re-share Version 2 via mail
  context.openShareEmailModal('qt-0048');
  domElements['mailTo'] = { value: 'perumal@salemsteel.in' };
  domElements['mailSubject'] = { value: 'Revised Quotation (V2): 400kVAR APFC Panel' };
  context.submitShareEmail();
  assert(q48.status === 'SHARED_WITH_CUSTOMER', 'Version 2 shared with customer via mail');

  console.log('\n--- TEST SUITE 5: STAGE 4 - CLIENT SHARES PO & ATTACHES FILE ---');
  context.openRecordPOModal('qt-0048');
  domElements['custPoNumber'] = { value: 'PO/SSP/2026/8941' };
  domElements['custPoDate'] = { value: '2026-10-28' };
  domElements['custPoValue'] = { value: '336300' };
  context.submitCustomerPO();

  assert(q48.status === 'CLIENT_PO_RECEIVED', 'Quotation status updated to CLIENT_PO_RECEIVED');
  assert(q48.clientPo !== null, 'Client PO object saved');
  assert(q48.clientPo.poNumber === 'PO/SSP/2026/8941', 'Customer PO Number recorded');
  assert(q48.clientPo.attachedFileName.includes('PO_SALEM_STEEL_8941.pdf'), 'Customer PO document attached');
  assert(context.systemAuditLogs[0].stage.includes('Client Shared PO'), 'PO intake logged in audit trail with attached document');

  console.log('\n--- TEST SUITE 6: STAGE 5 - ZERO MANUAL ENTRY AUTO SALES ORDER CREATION ---');
  todos = context.getPersonaTodoList('SALES_USER');
  let autoSoTodo = todos.find(t => t.id === 'todo-q-auto-so-qt-0048');
  assert(autoSoTodo !== undefined, 'Zero manual entry Auto SO task appears in Sales User To-Do list');

  const initialSOCount = context.salesOrders.length;
  context.autoGenerateSalesOrder('qt-0048');

  assert(context.salesOrders.length === initialSOCount + 1, 'Sales Order created in salesOrders store');
  const so48 = context.salesOrders.find(s => s.quoteId === 'qt-0048');
  assert(so48 !== undefined, 'Sales Order found in store');
  assert(so48.soNumber === 'ELC/SO/2026-27/0048', 'SO Number correctly generated as ELC/SO/2026-27/0048');
  assert(so48.quoteRef === 'ELC/QTN/2026-27/0048-V2', 'Auto-fetched quote ref ELC/QTN/2026-27/0048-V2');
  assert(so48.poNumber === 'PO/SSP/2026/8941', 'Auto-fetched PO number PO/SSP/2026/8941');
  assert(so48.customerName === 'Salem Steel & Ferro Alloys', 'Auto-fetched customer name');
  assert(so48.customerGstin === '33AABCS8891J1ZL', 'Auto-fetched customer GSTIN');
  assert(so48.grandTotal === 336300, 'Auto-fetched grand total ₹3,36,300.00');
  assert(so48.items.length === 1, 'Auto-fetched BOM items from quotation');
  assert(so48.companyBank.includes('6662833298'), 'Auto-populated Indian Bank Barur details');
  assert(so48.status === 'DRAFT_CHECKLIST_PENDING', 'Initial SO status is DRAFT_CHECKLIST_PENDING');
  assert(context.systemAuditLogs[0].stage.includes('Sales Order Auto-Generated'), 'Auto SO generation logged in audit trail');

  console.log('\n--- TEST SUITE 7: STAGE 6 - CHECK CUSTOMER, BANK & GST DETAILS ---');
  todos = context.getPersonaTodoList('SALES_USER');
  let chkTodo = todos.find(t => t.id === 'todo-so-chk-' + so48.id);
  assert(chkTodo !== undefined, 'Compliance checklist task appears in Sales User To-Do list');

  context.openSOChecklistModal(so48.id);
  domElements['chkCustomerDetails'] = { checked: true };
  domElements['chkBankDetails'] = { checked: true };
  domElements['chkGstDetails'] = { checked: true };
  context.submitSOChecklist();

  assert(so48.checklist.customerDetailsVerified === true, 'Customer details verified');
  assert(so48.checklist.bankDetailsVerified === true, 'Indian Bank Barur verified');
  assert(so48.checklist.gstDetailsVerified === true, 'GSTIN compliance verified');
  assert(so48.status === 'PENDING_FINANCE_APPROVAL', 'SO status updated to PENDING_FINANCE_APPROVAL');
  assert(context.systemAuditLogs[0].stage.includes('Compliance Verified'), 'Compliance verification logged in audit trail');

  console.log('\n--- TEST SUITE 8: STAGE 7 - FINANCE USER VERIFICATION & APPROVAL ---');
  context.switchPersona('FINANCE_USER');
  todos = context.getPersonaTodoList('FINANCE_USER');
  let finTodo = todos.find(t => t.id === 'todo-so-fin-' + so48.id);
  assert(finTodo !== undefined, 'Finance approval task appears in Finance User To-Do list');

  context.approveSalesOrderByFinance(so48.id);

  assert(so48.status === 'ASSIGNED_TO_SALES_COORDINATOR', 'SO status updated to ASSIGNED_TO_SALES_COORDINATOR');
  assert(so48.financeApprovedBy.includes('Finance User') || so48.financeApprovedBy.includes('Srinivasan'), 'Finance approved by recorded');
  assert(context.systemAuditLogs[0].stage === 'Finance User Approved', 'Finance approval logged in audit trail');

  console.log('\n--- TEST SUITE 9: STAGE 8 - RECEIVED TO SALES COORDINATOR FOR FURTHER PROCESS ---');
  todos = context.getPersonaTodoList('SERVICE_COORDINATOR');
  let coordTodo = todos.find(t => t.id === 'todo-so-coord-' + so48.id);
  assert(coordTodo !== undefined, 'Sales Order hand-off received in Sales Coordinator To-Do list');

  const initialPRCount = context.purchaseRequisitions.length;
  context.salesCoordinatorTriggerRequisition(so48.id);
  assert(context.purchaseRequisitions.length === initialPRCount + 1, 'Stores material requisition created by Sales Coordinator');
  assert(so48.coordinatorActions.materialRequisitionRaised === true, 'Requisition action recorded on Sales Order');

  context.salesCoordinatorScheduleProduction(so48.id);
  assert(so48.coordinatorActions.productionScheduled === true, 'Production scheduled by Sales Coordinator');

  console.log('\n--- TEST SUITE 10: END-OF-PAGE AUDIT TRAIL LOG HISTORY ---');
  const renderedHtml = context.renderSales();
  assert(renderedHtml.includes('Lifecycle Audit Trail & Log History'), 'End-of-page log history header rendered');
  assert(renderedHtml.includes('ELC/QTN/2026-27/0048-V2'), 'Version 2 quotation ref present in log history');
  assert(renderedHtml.includes('ELC/SO/2026-27/0048'), 'Sales Order ref present in log history');
  assert(renderedHtml.includes('PO_SALEM_STEEL_8941.pdf'), 'Attached PO file present in log history');
  assert(renderedHtml.includes('Quotations Pipeline'), 'Quotations tab button rendered');
  assert(renderedHtml.includes('Sales Orders (SO Register)'), 'Sales Orders tab button rendered');

  console.log('\n===============================================================');
  console.log(`TOTAL TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log('===============================================================');

  if (failed === 0) {
    console.log('>>> ALL INDUSTRIAL SALES ORDER WORKFLOW TESTS PASSED 100%! <<<');
  } else {
    process.exit(1);
  }
}

runWorkflowTests();
