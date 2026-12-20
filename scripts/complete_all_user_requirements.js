const fs = require('fs');
const path = require('path');

const clientAppPath = path.join(__dirname, '..', 'server', 'client_app.js');
let raw = fs.readFileSync(clientAppPath, 'utf8');

let isCRLF = raw.includes('\r\n');
let content = raw.replace(/\r\n/g, '\n');

console.log('--- Completing Final Requirements ---');

// 1. ADD viewFn TO todo-so-pay-confirm-
const oldPayConfirm = `    if (so.status === 'PI_SHARED_WITH_CUSTOMER' && !so.payment) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR' || role === 'ACCOUNTS_USER') {
        todos.push({
          id: 'todo-so-pay-confirm-' + so.id,
          module: 'accounts',
          moduleName: 'Payment Intake',
          category: 'workflows',
          icon: 'fa-hand-holding-dollar',
          badge: 'CONFIRM PAYMENT',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'HIGH',
          title: 'Confirm Payment Received: ' + so.soNumber + ' (' + so.customerName + ')',
          subtitle: 'Awaiting customer remittance against PI: ' + (so.proformaInvoice ? so.proformaInvoice.piNumber : ''),
          meta: 'Client shared UTR reference? Enter UTR number and confirm remittance into Indian Bank Barur (A/C: 6662833298).',
          actionLabel: '💳 Confirm Payment Received',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openConfirmPaymentModal('" + so.id + "')",
        });
      }
    }`;

const newPayConfirm = `    if (so.status === 'PI_SHARED_WITH_CUSTOMER' && !so.payment) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR' || role === 'ACCOUNTS_USER') {
        todos.push({
          id: 'todo-so-pay-confirm-' + so.id,
          module: 'accounts',
          moduleName: 'Payment Intake',
          category: 'workflows',
          icon: 'fa-hand-holding-dollar',
          badge: 'CONFIRM PAYMENT',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'HIGH',
          title: 'Confirm Payment Received: ' + so.soNumber + ' (' + so.customerName + ')',
          subtitle: 'Awaiting customer remittance against PI: ' + (so.proformaInvoice ? so.proformaInvoice.piNumber : ''),
          meta: 'Client shared UTR reference? Enter UTR number and confirm remittance into Indian Bank Barur (A/C: 6662833298).',
          actionLabel: 'Confirm Payment Received',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openConfirmPaymentModal('" + so.id + "')",
          viewFn: "openViewPIModal('" + so.id + "')",
        });
      }
    }`;

if (content.includes(oldPayConfirm)) {
  content = content.replace(oldPayConfirm, newPayConfirm);
  console.log('[✓] Added viewFn to todo-so-pay-confirm-');
} else {
  console.log('[!] Check oldPayConfirm');
}

// 2. ADD viewFn TO todo-so-tax-inv-
const oldTaxInvTodo = `    if (so.status === 'PAYMENT_CONFIRMED' && !so.taxInvoice) {
      if (role === 'ACCOUNTS_USER') {
        todos.push({
          id: 'todo-so-tax-inv-' + so.id,
          module: 'accounts',
          moduleName: 'Tally Invoicing (F8)',
          category: 'approvals',
          icon: 'fa-file-invoice-dollar',
          badge: 'GENERATE TAX INVOICE',
          badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
          priority: 'CRITICAL',
          title: 'Generate GST Tax Invoice: ' + so.soNumber + ' (' + so.customerName + ')',
          subtitle: 'Payment Confirmed: ₹' + (so.payment ? so.payment.amount.toLocaleString('en-IN') : so.grandTotal.toLocaleString('en-IN')) + ' (UTR #' + (so.payment ? so.payment.utrNumber : '') + ')',
          meta: 'Issue official GST Tax Invoice with 18% GST (CGST 9% + SGST 9%) and post F8 Sales Register Voucher in Tally.',
          actionLabel: '🧾 Generate GST Tax Invoice',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "openCreateTaxInvoiceModal('" + so.id + "')",
        });
      }
    }`;

const newTaxInvTodo = `    if (so.status === 'PAYMENT_CONFIRMED' && !so.taxInvoice) {
      if (role === 'ACCOUNTS_USER') {
        todos.push({
          id: 'todo-so-tax-inv-' + so.id,
          module: 'accounts',
          moduleName: 'Tally Invoicing (F8)',
          category: 'approvals',
          icon: 'fa-file-invoice-dollar',
          badge: 'GENERATE TAX INVOICE',
          badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
          priority: 'CRITICAL',
          title: 'Generate GST Tax Invoice: ' + so.soNumber + ' (' + so.customerName + ')',
          subtitle: 'Payment Confirmed: ₹' + (so.payment ? so.payment.amount.toLocaleString('en-IN') : so.grandTotal.toLocaleString('en-IN')) + ' (UTR #' + (so.payment ? so.payment.utrNumber : '') + ')',
          meta: 'Issue official GST Tax Invoice with 18% GST (CGST 9% + SGST 9%) and post F8 Sales Register Voucher in Tally.',
          actionLabel: 'Generate GST Tax Invoice',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "openCreateTaxInvoiceModal('" + so.id + "')",
          viewFn: "openViewTaxInvoiceModal('" + so.id + "')",
        });
      }
    }`;

if (content.includes(oldTaxInvTodo)) {
  content = content.replace(oldTaxInvTodo, newTaxInvTodo);
  console.log('[✓] Added viewFn to todo-so-tax-inv-');
} else {
  console.log('[!] Check oldTaxInvTodo');
}

// 3. ADD viewFn TO todo-so-logistics- AND todo-so-disp-mail-
const oldLogisticsTodo = `          actionLabel: '🚛 Submit Dispatch Details & LR',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "openLogisticsDispatchModal('" + so.id + "')",
        });`;

const newLogisticsTodo = `          actionLabel: 'Submit Dispatch Details & LR',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "openLogisticsDispatchModal('" + so.id + "')",
          viewFn: "openViewTaxInvoiceModal('" + so.id + "')",
        });`;

if (content.includes(oldLogisticsTodo)) {
  content = content.replace(oldLogisticsTodo, newLogisticsTodo);
  console.log('[✓] Added viewFn to todo-so-logistics-');
}

const oldDispMailTodo = `          actionLabel: '📧 Share Dispatch & LR in Mail',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openShareDispatchModal('" + so.id + "')",
        });`;

const newDispMailTodo = `          actionLabel: 'Share Dispatch & LR in Mail',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openShareDispatchModal('" + so.id + "')",
          viewFn: "openViewTaxInvoiceModal('" + so.id + "')",
        });`;

if (content.includes(oldDispMailTodo)) {
  content = content.replace(oldDispMailTodo, newDispMailTodo);
  console.log('[✓] Added viewFn to todo-so-disp-mail-');
}

// 4. ADD PREVIEW / VIEW BUTTONS INTO MODALS
// A. Modal 9 (Share PI)
const oldSharePIFooter = `            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeSharePIModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">`;

const newSharePIFooter = `            <div class="flex justify-between items-center pt-2 border-t">
              <button type="button" onclick="openViewPIModal('\${so.id}')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg text-xs border border-slate-300 flex items-center space-x-1.5">
                <i class="fa-solid fa-eye text-sky-600"></i>
                <span>View Proforma Document</span>
              </button>
              <div class="flex space-x-2">
                <button type="button" onclick="closeSharePIModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">`;

if (content.includes(oldSharePIFooter)) {
  content = content.replace(oldSharePIFooter, newSharePIFooter);
  console.log('[✓] Added View Proforma Document button to Share PI Modal');
}

// B. Modal 10 (Confirm Payment)
const oldPaymentFooter = `            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeConfirmPaymentModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">`;

const newPaymentFooter = `            <div class="flex justify-between items-center pt-2 border-t">
              <button type="button" onclick="openViewPIModal('\${so.id}')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg text-xs border border-slate-300 flex items-center space-x-1.5">
                <i class="fa-solid fa-file-invoice text-emerald-600"></i>
                <span>View Proforma Invoice</span>
              </button>
              <div class="flex space-x-2">
                <button type="button" onclick="closeConfirmPaymentModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">`;

if (content.includes(oldPaymentFooter)) {
  content = content.replace(oldPaymentFooter, newPaymentFooter);
  console.log('[✓] Added View Proforma Invoice button to Confirm Payment Modal');
}

// C. Modal 11 (Create Tax Invoice)
const oldTaxInvFooter = `            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeCreateTaxInvoiceModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">`;

const newTaxInvFooter = `            <div class="flex justify-between items-center pt-2 border-t">
              <button type="button" onclick="openViewTaxInvoiceModal('\${so.id}')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg text-xs border border-slate-300 flex items-center space-x-1.5">
                <i class="fa-solid fa-eye text-purple-600"></i>
                <span>Preview Tax Invoice</span>
              </button>
              <div class="flex space-x-2">
                <button type="button" onclick="closeCreateTaxInvoiceModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">`;

if (content.includes(oldTaxInvFooter)) {
  content = content.replace(oldTaxInvFooter, newTaxInvFooter);
  console.log('[✓] Added Preview Tax Invoice button to Create Tax Invoice Modal');
}

// D. Modal 14 (Share Dispatch)
const oldShareDispFooter = `            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeShareDispatchModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">`;

const newShareDispFooter = `            <div class="flex justify-between items-center pt-2 border-t">
              <button type="button" onclick="openViewTaxInvoiceModal('\${so.id}')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg text-xs border border-slate-300 flex items-center space-x-1.5">
                <i class="fa-solid fa-receipt text-purple-600"></i>
                <span>View Tax Invoice</span>
              </button>
              <div class="flex space-x-2">
                <button type="button" onclick="closeShareDispatchModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">`;

if (content.includes(oldShareDispFooter)) {
  content = content.replace(oldShareDispFooter, newShareDispFooter);
  console.log('[✓] Added View Tax Invoice button to Share Dispatch Modal');
}

// 5. UPDATE INVOICES & DISPATCHES REGISTER ACTIONS COLUMN
const oldInvCell = `<td class="p-3 text-center">
                      <button onclick="openInspectionDrawer('so', '\${so.id}')" class="px-2.5 py-1 bg-slate-100 hover:bg-cyan-100 text-cyan-950 font-bold rounded text-[11px] border border-slate-300 shadow-2xs inline-flex items-center space-x-1" title="Quick Inspect Commercial & Dispatch Details">
                        <i class="fa-solid fa-eye text-[10px] text-cyan-700"></i>
                        <span>Inspect</span>
                      </button>
                    </td>`;

const newInvCell = `<td class="p-3 text-center">
                      <div class="flex items-center justify-center space-x-1.5">
                        <button onclick="openViewPIModal('\${so.id}')" class="px-2 py-1 bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold rounded text-[10px] border border-sky-300 flex items-center space-x-1" title="View Official Proforma Invoice">
                          <i class="fa-solid fa-file-invoice text-sky-600"></i>
                          <span>View PI</span>
                        </button>
                        <button onclick="openViewTaxInvoiceModal('\${so.id}')" class="px-2 py-1 bg-purple-50 hover:bg-purple-100 text-purple-800 font-bold rounded text-[10px] border border-purple-300 flex items-center space-x-1" title="View Official GST Tax Invoice">
                          <i class="fa-solid fa-receipt text-purple-600"></i>
                          <span>View Invoice</span>
                        </button>
                        <button onclick="openInspectionDrawer('so', '\${so.id}')" class="px-2 py-1 bg-slate-100 hover:bg-cyan-100 text-cyan-950 font-bold rounded text-[10px] border border-slate-300 shadow-2xs inline-flex items-center space-x-1" title="Quick Inspect Commercial & Dispatch Details">
                          <i class="fa-solid fa-eye text-[10px] text-cyan-700"></i>
                          <span>Inspect</span>
                        </button>
                      </div>
                    </td>`;

if (content.includes(oldInvCell)) {
  content = content.replace(oldInvCell, newInvCell);
  console.log('[✓] Invoices & Dispatches Register updated with View PI and View Invoice buttons');
} else {
  console.log('[!] Check oldInvCell');
}

// 6. CLEAN UP ANY REMAINING DOUBLE PLUS OR AI ROBOTIC REFERENCES
content = content.replace(/<span>\+\s*New Qualified Lead<\/span>/g, '<span>New Qualified Lead</span>');
content = content.replace(/<span>\+\s*Create Quote<\/span>/g, '<span>Create Quote</span>');
content = content.replace(/<span>\+\s*Create New Quotation<\/span>/g, '<span>Create New Quotation</span>');
content = content.replace(/<span>\+\s*Raise Purchase PR \/ RFQ<\/span>/g, '<span>Raise Purchase PR / RFQ</span>');
content = content.replace(/<span>\+\s*Record GRN Inward<\/span>/g, '<span>Record GRN Inward</span>');
content = content.replace(/<span>\+\s*Add New SKU<\/span>/g, '<span>Add New SKU</span>');
content = content.replace(/<span>\+\s*Post Tally Voucher \(F4-F9\)<\/span>/g, '<span>Post Tally Voucher (F4-F9)</span>');

const finalOutput = isCRLF ? content.replace(/\n/g, '\r\n') : content;
fs.writeFileSync(clientAppPath, finalOutput, 'utf8');
console.log('--- All final polish successfully written! ---');
