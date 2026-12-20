const fs = require('fs');
const jsCode = fs.readFileSync('C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.js', 'utf8');

const vm = require('vm');
const context = {
  console,
  document: {
    getElementById: () => ({ innerText: '', innerHTML: '', className: '', value: '' }),
    addEventListener: () => {},
  },
  alert: (msg) => { console.log('ALERT:', msg.split('\n')[0]); },
};

const testScript = `
${jsCode}

console.log('\\n--- 1. Testing Quotation Revise Workflow ---');
const qId = 'qt-0048';
openRevisionModal(qId);
document.getElementById = (id) => ({ value: 'Reduce discount to 5% and add freight' });
submitRevisionRequest({ preventDefault: () => {} });
let q = salesQuotations.find(it => it.id === qId);
console.log('Quotation status after revise:', q.status, '| Notes:', q.revisionNotes, '| Rev count:', q.revisionCount);

console.log('\\n--- 2. Testing Sales User To-Do Reflection ---');
const salesTodos = getPersonaTodoList('SALES_USER');
const revTodo = salesTodos.find(t => t.id === 'todo-q-rev-qt-0048');
console.log('Sales User sees Revision in To-Do:', !!revTodo, '| Title:', revTodo ? revTodo.title : '');

console.log('\\n--- 3. Testing Sales User Edit & Resubmit ---');
openEditResubmitQuote(qId);
document.getElementById = (id) => {
  const map = {
    qCustName: { value: 'Salem Steel & Ferro Alloys' },
    qContact: { value: 'Mr. K. Perumal' },
    qPhone: { value: '9842109876' },
    qEmail: { value: 'perumal@salemsteel.in' },
    qGstin: { value: '33AABCS8891J1ZL' },
    qAddress: { value: 'SIDCO Industrial Estate, Salem' },
    qSubject: { value: 'Supply of 400kVAR APFC Panel (Rev 1)' },
    qDelivery: { value: '3 - 4 Weeks' },
    qValidity: { value: '30 Days' },
    qTerms: { value: '30% Advance, 70% before Dispatch' },
    qIsInterstate: { checked: false }
  };
  return map[id] || { value: '', checked: false };
};
saveNewQuotationSubmit({ preventDefault: () => {} });
q = salesQuotations.find(it => it.id === qId);
console.log('Quotation status after resubmit:', q.status, '| Quotation Ref:', q.quotationNumber);

console.log('\\n--- 4. Testing Quotation Approval ---');
approveQuotationAsManager(qId);
q = salesQuotations.find(it => it.id === qId);
console.log('Quotation status after approval:', q.status, '| Approved by:', q.approvedBy);

console.log('\\n--- 5. Testing Interconnected Flow: Client Won -> IWO -> Material Requisition ---');
markQuotationClientApproved(qId);
const preMreqCount = purchaseRequisitions.length;
createIWOFromQuote(qId);
console.log('IWO status:', q.status, '| New Stores Requisition added:', purchaseRequisitions.length > preMreqCount);

console.log('\\n--- 6. Testing Interconnected Flow: Inward GRN -> Inventory Stock Increment ---');
const stockBefore = inventoryItems.find(i => i.code === 'ELC-CRD-ABB-PIN-H01').qty;
inwardPRGoods('pr-02');
const stockAfter = inventoryItems.find(i => i.code === 'ELC-CRD-ABB-PIN-H01').qty;
console.log('PIN Board stock before GRN:', stockBefore, '-> after GRN:', stockAfter);

console.log('\\n--- 7. Testing Interconnected Flow: Completed Service SSR -> F8 Sales Invoice ---');
const vchCountBefore = tallyVouchers.length;
generateF8InvoiceFromTicket('srv-01');
console.log('Vouchers count before:', vchCountBefore, '-> after F8 generation:', tallyVouchers.length);

console.log('\\n--- 8. Testing Tally Double-Entry Validation (Dr == Cr) ---');
let caughtError = false;
alert = (msg) => { if (msg.includes('Tally Double-Entry Error')) caughtError = true; };
document.getElementById = (id) => {
  const map = { vchType: { value: 'F8 SALES' }, vchParty: { value: 'Client Test' }, vchDebit: { value: '10000' }, vchCredit: { value: '9000' }, vchDesc: { value: 'Test' } };
  return map[id];
};
savePostVoucherSubmit({ preventDefault: () => {} });
console.log('Unbalanced voucher correctly rejected:', caughtError);
`;

vm.createContext(context);
vm.runInContext(testScript, context);
