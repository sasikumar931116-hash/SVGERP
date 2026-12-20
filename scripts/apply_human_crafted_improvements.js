const fs = require('fs');
const path = require('path');

const clientAppPath = path.join(__dirname, '..', 'server', 'client_app.js');
let raw = fs.readFileSync(clientAppPath, 'utf8');

// Normalize line endings to \n for reliable regex / string replacements
let isCRLF = raw.includes('\r\n');
let content = raw.replace(/\r\n/g, '\n');

console.log('--- Applying Precise Targeted Updates ---');

// 1. UPDATE renderTodos():
// Change Format -> View
// Render secondaryActionFn (Client Revision) alongside primaryActionFn (Client Shared PO)
// Render viewFn
const oldRenderActions = `                  <div class="flex items-center space-x-2">
                    \${todo.hasApprovalTripleActions ? \`
                      <button onclick="approveQuotationAsManager('\${todo.quoteId}')" class="px-2.5 py-1 bg-[#10B981] hover:bg-emerald-600 text-white font-bold rounded-lg text-xs shadow-xs">✓ Approve</button>
                      <button onclick="openRevisionModal('\${todo.quoteId}')" class="px-2.5 py-1 bg-[#F59E0B] hover:bg-amber-600 text-white font-bold rounded-lg text-xs shadow-xs">↺ Revise</button>
                      <button onclick="openRejectModal('\${todo.quoteId}')" class="px-2.5 py-1 bg-[#EF4444] hover:bg-rose-600 text-white font-bold rounded-lg text-xs shadow-xs">✕ Reject</button>
                      <button onclick="openQuotePrintPreview('\${todo.quoteId}')" class="px-2 py-1 bg-white hover:bg-slate-100 text-[#0F172A] font-bold rounded-lg text-xs border border-[#E2E8F0]"><i class="fa-solid fa-print mr-1"></i>Format</button>
                    \` : \`
                      \${todo.viewFn ? \`<button onclick="\${todo.viewFn}" class="px-2.5 py-1 bg-white hover:bg-slate-100 text-[#0F172A] font-bold rounded-lg text-xs border border-[#E2E8F0]"><i class="fa-solid fa-eye mr-1"></i>View</button>\` : ''}
                      <button onclick="\${todo.actionFn}" class="px-3.5 py-1 rounded-lg text-xs font-bold shadow-xs transition-transform transform active:scale-95 bg-[#2563EB] hover:bg-blue-700 text-white">\${todo.actionLabel}</button>
                    \`}
                  </div>`;

const newRenderActions = `                  <div class="flex items-center space-x-2">
                    \${todo.hasApprovalTripleActions ? \`
                      <button onclick="approveQuotationAsManager('\${todo.quoteId}')" class="px-2.5 py-1 bg-[#10B981] hover:bg-emerald-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-check text-xs"></i><span>Approve</span></button>
                      <button onclick="openRevisionModal('\${todo.quoteId}')" class="px-2.5 py-1 bg-[#F59E0B] hover:bg-amber-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-rotate text-xs"></i><span>Revise</span></button>
                      <button onclick="openRejectModal('\${todo.quoteId}')" class="px-2.5 py-1 bg-[#EF4444] hover:bg-rose-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-xmark text-xs"></i><span>Reject</span></button>
                      <button onclick="openQuotePrintPreview('\${todo.quoteId}')" class="px-2.5 py-1 bg-white hover:bg-slate-100 text-[#0F172A] font-bold rounded-lg text-xs border border-[#E2E8F0] flex items-center space-x-1" title="View Full Quotation & Format"><i class="fa-solid fa-eye text-[#2563EB] text-xs"></i><span>View</span></button>
                    \` : \`
                      \${todo.viewFn ? \`<button onclick="\${todo.viewFn}" class="px-2.5 py-1 bg-white hover:bg-slate-100 text-[#0F172A] font-bold rounded-lg text-xs border border-[#E2E8F0] flex items-center space-x-1"><i class="fa-solid fa-eye text-[#2563EB] text-xs"></i><span>View</span></button>\` : ''}
                      \${todo.secondaryActionFn ? \`<button onclick="\${todo.secondaryActionFn}" class="px-2.5 py-1 bg-[#F59E0B] hover:bg-amber-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-rotate text-xs"></i><span>\${todo.secondaryActionLabel || 'Client Revision'}</span></button>\` : ''}
                      <button onclick="\${todo.actionFn}" class="px-3.5 py-1 rounded-lg text-xs font-bold shadow-xs bg-[#2563EB] hover:bg-blue-700 text-white flex items-center space-x-1">\${todo.actionLabel}</button>
                    \`}
                  </div>`;

if (content.includes(oldRenderActions)) {
  content = content.replace(oldRenderActions, newRenderActions);
  console.log('[PASS 1] renderTodos action buttons successfully modernized');
} else {
  console.log('[FAIL 1] Could not find oldRenderActions in content');
}

// 2. UPDATE getPersonaTodoList for SHARED_WITH_CUSTOMER (add viewFn)
const oldSharedTodo = `          actionLabel: '📥 Client Shared PO & Attach File',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openRecordPOModal('" + q.id + "')",
          secondaryActionLabel: '🔄 Client Revision (V2)',
          secondaryActionColor: 'bg-amber-600 hover:bg-amber-700 text-white font-bold',
          secondaryActionFn: "openClientRevisionModal('" + q.id + "')",
        });`;

const newSharedTodo = `          actionLabel: 'Client Shared PO & Attach File',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openRecordPOModal('" + q.id + "')",
          secondaryActionLabel: 'Client Revision (V2)',
          secondaryActionColor: 'bg-amber-600 hover:bg-amber-700 text-white font-bold',
          secondaryActionFn: "openClientRevisionModal('" + q.id + "')",
          viewFn: "openQuotePrintPreview('" + q.id + "')",
        });`;

if (content.includes(oldSharedTodo)) {
  content = content.replace(oldSharedTodo, newSharedTodo);
  console.log('[PASS 2] SHARED_WITH_CUSTOMER todo updated with viewFn and clean labels');
} else {
  console.log('[FAIL 2] Could not find oldSharedTodo');
}

// 3. UPDATE Sales Coordinator SO verification in getPersonaTodoList
const oldCoordVerify = `    // Stage 3: ASSIGNED_TO_SALES_COORDINATOR -> Strictly for SERVICE_COORDINATOR to verify order & notify accounts
    if (so.status === 'ASSIGNED_TO_SALES_COORDINATOR' && !so.coordinatorVerified) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR' || role === 'MD') {
        todos.push({
          id: 'todo-so-coord-verify-' + so.id,
          module: 'sales',
          moduleName: 'Coordinator Verification',
          category: 'approvals',
          icon: 'fa-clipboard-check',
          badge: 'COORDINATOR VERIFICATION',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          priority: 'HIGH',
          title: 'Verify Sales Order & Notify Accounts: ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • PO Ref: ' + so.poNumber,
          meta: 'Finance approved by ' + (so.financeApprovedBy || 'Finance User') + ' • Verify BOM & delivery specifications to notify Accounts for Proforma Invoice.',
          actionLabel: '✓ Verify SO & Notify Accounts',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "coordinatorVerifySalesOrder('" + so.id + "')",
        });
      }
    }`;

const newCoordVerify = `    // Stage 3: ASSIGNED_TO_SALES_COORDINATOR -> View and Verify SO by Sales Coordinator
    if (so.status === 'ASSIGNED_TO_SALES_COORDINATOR' && !so.coordinatorVerified) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR' || role === 'MD') {
        todos.push({
          id: 'todo-so-coord-verify-' + so.id,
          module: 'sales',
          moduleName: 'Coordinator Verification',
          category: 'approvals',
          icon: 'fa-clipboard-check',
          badge: 'COORDINATOR VERIFICATION',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          priority: 'HIGH',
          title: 'Review & Verify Sales Order: ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • PO Ref: ' + so.poNumber,
          meta: 'Finance approved by ' + (so.financeApprovedBy || 'Finance User') + ' • View full BOM, commercial terms & PO attachment before approving and notifying Accounts for PI.',
          actionLabel: 'Review & Verify SO',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "openSOReviewModal('" + so.id + "')",
          viewFn: "openSOReviewModal('" + so.id + "')",
        });
      }
    }`;

if (content.includes(oldCoordVerify)) {
  content = content.replace(oldCoordVerify, newCoordVerify);
  console.log('[PASS 3] Sales Coordinator todo now opens SO Review Modal');
} else {
  console.log('[FAIL 3] Could not find oldCoordVerify');
}

// 4. ADD viewFn TO PROFORMA & GST INVOICE TODOS
const oldPIShare = `    if (so.status === 'PROFORMA_INVOICE_GENERATED' && !so.piSharedWithCustomer) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR') {
        todos.push({
          id: 'todo-so-pi-share-' + so.id,
          module: 'sales',
          moduleName: 'Coordinator Dispatch',
          category: 'workflows',
          icon: 'fa-paper-plane',
          badge: 'SHARE PROFORMA INVOICE',
          badgeColor: 'bg-sky-100 text-sky-900 border-sky-300',
          priority: 'HIGH',
          title: 'Share Proforma Invoice with Customer in Mail: ' + (so.proformaInvoice ? so.proformaInvoice.piNumber : so.soNumber),
          subtitle: 'Customer: ' + so.customerName + ' (' + so.email + ') • Value: ₹' + so.grandTotal.toLocaleString('en-IN'),
          meta: 'PI generated by Accounts. E-mail official PI document to customer with Indian Bank Barur remittance instructions.',
          actionLabel: '📧 Share PI in Mail',
          actionColor: 'bg-sky-600 hover:bg-sky-700 text-white font-bold',
          actionFn: "openSharePIModal('" + so.id + "')",
        });
      }
    }`;

const newPIShare = `    if (so.status === 'PROFORMA_INVOICE_GENERATED' && !so.piSharedWithCustomer) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR') {
        todos.push({
          id: 'todo-so-pi-share-' + so.id,
          module: 'sales',
          moduleName: 'Coordinator Dispatch',
          category: 'workflows',
          icon: 'fa-paper-plane',
          badge: 'SHARE PROFORMA INVOICE',
          badgeColor: 'bg-sky-100 text-sky-900 border-sky-300',
          priority: 'HIGH',
          title: 'Share Proforma Invoice with Customer in Mail: ' + (so.proformaInvoice ? so.proformaInvoice.piNumber : so.soNumber),
          subtitle: 'Customer: ' + so.customerName + ' (' + so.email + ') • Value: ₹' + so.grandTotal.toLocaleString('en-IN'),
          meta: 'PI generated by Accounts. E-mail official PI document to customer with Indian Bank Barur remittance instructions.',
          actionLabel: 'Share PI in Mail',
          actionColor: 'bg-sky-600 hover:bg-sky-700 text-white font-bold',
          actionFn: "openSharePIModal('" + so.id + "')",
          viewFn: "openViewPIModal('" + so.id + "')",
        });
      }
    }`;

if (content.includes(oldPIShare)) {
  content = content.replace(oldPIShare, newPIShare);
  console.log('[PASS 4] Added viewFn to todo-so-pi-share-');
} else {
  console.log('[FAIL 4] Could not find oldPIShare');
}

// 5. ADD viewFn TO todo-so-payment-
const oldPayment = `    if (so.status === 'PI_SHARED_WITH_CUSTOMER' && !so.advancePaymentConfirmed) {
      if (role === 'ACCOUNTS_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-payment-' + so.id,
          module: 'accounts',
          moduleName: 'Tally Banking & Remittance',
          category: 'workflows',
          icon: 'fa-indian-rupee-sign',
          badge: 'ADVANCE REMITTANCE INTAKE',
          badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
          priority: 'CRITICAL',
          title: 'Confirm Advance Remittance & Issue Receipt: ' + (so.proformaInvoice ? so.proformaInvoice.piNumber : so.soNumber),
          subtitle: 'Customer: ' + so.customerName + ' • Advance Due: ₹' + (so.proformaInvoice ? (so.proformaInvoice.advanceRequired || Math.round(so.grandTotal * 0.3)).toLocaleString('en-IN') : Math.round(so.grandTotal * 0.3).toLocaleString('en-IN')),
          meta: 'Indian Bank Barur A/C 6662833298 • Verify NEFT/RTGS UTR remittance from customer and credit ledger.',
          actionLabel: '💳 Record Advance Remittance',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openConfirmPaymentModal('" + so.id + "')",
        });
      }
    }`;

const newPayment = `    if (so.status === 'PI_SHARED_WITH_CUSTOMER' && !so.advancePaymentConfirmed) {
      if (role === 'ACCOUNTS_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-payment-' + so.id,
          module: 'accounts',
          moduleName: 'Tally Banking & Remittance',
          category: 'workflows',
          icon: 'fa-indian-rupee-sign',
          badge: 'ADVANCE REMITTANCE INTAKE',
          badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
          priority: 'CRITICAL',
          title: 'Confirm Advance Remittance & Issue Receipt: ' + (so.proformaInvoice ? so.proformaInvoice.piNumber : so.soNumber),
          subtitle: 'Customer: ' + so.customerName + ' • Advance Due: ₹' + (so.proformaInvoice ? (so.proformaInvoice.advanceRequired || Math.round(so.grandTotal * 0.3)).toLocaleString('en-IN') : Math.round(so.grandTotal * 0.3).toLocaleString('en-IN')),
          meta: 'Indian Bank Barur A/C 6662833298 • Verify NEFT/RTGS UTR remittance from customer and credit ledger.',
          actionLabel: 'Record Advance Remittance',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openConfirmPaymentModal('" + so.id + "')",
          viewFn: "openViewPIModal('" + so.id + "')",
        });
      }
    }`;

if (content.includes(oldPayment)) {
  content = content.replace(oldPayment, newPayment);
  console.log('[PASS 5] Added viewFn to todo-so-payment-');
} else {
  console.log('[FAIL 5] Could not find oldPayment');
}

// 6. ADD viewFn TO TAX INVOICE & DISPATCH TODOS
const oldTaxInv = `    if (so.status === 'MATERIAL_ALLOCATION_CONFIRMED' && !so.taxInvoice) {
      if (role === 'ACCOUNTS_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-tax-inv-' + so.id,
          module: 'accounts',
          moduleName: 'Tally Sales Billing (F8)',
          category: 'workflows',
          icon: 'fa-file-invoice',
          badge: 'POST TAX INVOICE (TALLY F8)',
          badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
          priority: 'CRITICAL',
          title: 'Generate GST Tax Invoice & E-Way Bill: ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • Taxable Value: ₹' + so.subtotal.toLocaleString('en-IN') + ' + 18% GST',
          meta: 'Stores 3-way check complete. Post official GST Tax Invoice & generate 12-digit NIC E-Way Bill for transport dispatch.',
          actionLabel: '🧾 Create Tax Invoice',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "openCreateTaxInvoiceModal('" + so.id + "')",
        });
      }
    }`;

const newTaxInv = `    if (so.status === 'MATERIAL_ALLOCATION_CONFIRMED' && !so.taxInvoice) {
      if (role === 'ACCOUNTS_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-tax-inv-' + so.id,
          module: 'accounts',
          moduleName: 'Tally Sales Billing (F8)',
          category: 'workflows',
          icon: 'fa-file-invoice',
          badge: 'POST TAX INVOICE (TALLY F8)',
          badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
          priority: 'CRITICAL',
          title: 'Generate GST Tax Invoice & E-Way Bill: ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • Taxable Value: ₹' + so.subtotal.toLocaleString('en-IN') + ' + 18% GST',
          meta: 'Stores 3-way check complete. Post official GST Tax Invoice & generate 12-digit NIC E-Way Bill for transport dispatch.',
          actionLabel: 'Create Tax Invoice',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "openCreateTaxInvoiceModal('" + so.id + "')",
          viewFn: "openViewTaxInvoiceModal('" + so.id + "')",
        });
      }
    }`;

if (content.includes(oldTaxInv)) {
  content = content.replace(oldTaxInv, newTaxInv);
  console.log('[PASS 6] Added viewFn to todo-so-tax-inv-');
} else {
  console.log('[FAIL 6] Could not find oldTaxInv');
}

// 7. SYNC QUOTE V2 PAYMENT TERMS IN submitCreateQuote
const oldQuoteTermsSync = `      q.paymentTerms = terms;
      q.items = JSON.parse(JSON.stringify(quoteModalBOM));
      q.subtotal = subtotal;`;

const newQuoteTermsSync = `      q.paymentTerms = terms;
      q.items = JSON.parse(JSON.stringify(quoteModalBOM));
      q.subtotal = subtotal;
      // Synchronize updated payment terms and totals to any linked Sales Order and Proforma Invoice
      const linkedSO = salesOrders.find(it => it.quoteId === q.id || it.quoteRef === q.quotationNumber || (q.baseQuotationNumber && it.quoteRef && it.quoteRef.startsWith(q.baseQuotationNumber)));
      if (linkedSO) {
        linkedSO.paymentTerms = terms;
        linkedSO.subtotal = subtotal;
        linkedSO.cgst = cgst;
        linkedSO.sgst = sgst;
        linkedSO.igst = igst;
        linkedSO.grandTotal = grandTotal;
        linkedSO.items = JSON.parse(JSON.stringify(quoteModalBOM));
        if (linkedSO.proformaInvoice) {
          linkedSO.proformaInvoice.paymentTerms = terms;
          linkedSO.proformaInvoice.amount = grandTotal;
          const pct = parseAdvancePercentage(terms);
          linkedSO.proformaInvoice.advanceRequired = Math.round(grandTotal * (pct / 100));
        }
      }`;

if (content.includes(oldQuoteTermsSync)) {
  content = content.replace(oldQuoteTermsSync, newQuoteTermsSync);
  console.log('[PASS 7] Quotation V2 payment terms synchronization enabled');
} else {
  console.log('[FAIL 7] Could not find oldQuoteTermsSync');
}

// 8. UPDATE submitCreatePI FOR PAYMENT TERMS PROPAGATION
const oldSubmitPI = `  const piNumber = document.getElementById('piNumberInput').value.trim();
  const piDate = document.getElementById('piDateInput').value;
  const advanceRequired = parseFloat(document.getElementById('piAdvanceInput').value) || (so.grandTotal * 0.3);
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const accountsUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Deepa Sundaram (Accounts User)';

  const attachPdf = 'ELC-PI-2026-27-' + so.soNumber.split('/').pop() + '.pdf';
  so.proformaInvoice = {
    piNumber: piNumber,
    piDate: piDate,
    amount: so.grandTotal,
    advanceRequired: advanceRequired,
    generatedBy: accountsUser,
    generatedAt: nowStr,
    attachedPdf: attachPdf,
  };`;

const newSubmitPI = `  const piNumber = document.getElementById('piNumberInput').value.trim();
  const piDate = document.getElementById('piDateInput').value;
  const piTerms = document.getElementById('piPaymentTermsInput') ? document.getElementById('piPaymentTermsInput').value.trim() : (so.paymentTerms || '30% Advance, 70% against Proforma');
  const advanceRequired = parseFloat(document.getElementById('piAdvanceInput').value) || Math.round(so.grandTotal * (parseAdvancePercentage(piTerms) / 100));
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const accountsUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Deepa Sundaram (Accounts User)';

  so.paymentTerms = piTerms;
  const attachPdf = 'ELC-PI-2026-27-' + so.soNumber.split('/').pop() + '.pdf';
  so.proformaInvoice = {
    piNumber: piNumber,
    piDate: piDate,
    amount: so.grandTotal,
    advanceRequired: advanceRequired,
    paymentTerms: piTerms,
    generatedBy: accountsUser,
    generatedAt: nowStr,
    attachedPdf: attachPdf,
  };`;

if (content.includes(oldSubmitPI)) {
  content = content.replace(oldSubmitPI, newSubmitPI);
  console.log('[PASS 8] submitCreatePI updated to store payment terms and advance accurately');
} else {
  console.log('[FAIL 8] Could not find oldSubmitPI');
}

// 9. UPDATE MODAL 8 (PREPARE PROFORMA INVOICE)
const oldModal8 = `  // -------------------------------------------------------------
  // MODAL 8: PREPARE PROFORMA INVOICE (PI)
  // -------------------------------------------------------------
  if (isPIModalOpen) {
    const so = salesOrders.find(it => it.id === piTargetSOId) || {};
    const defaultPINo = 'ELC/PI/2026-27/' + (so.soNumber ? so.soNumber.split('/').pop() : '0048');
    const defaultAdvance = (so.grandTotal || 0) * 0.3;`;

const newModal8 = `  // -------------------------------------------------------------
  // MODAL 8: PREPARE PROFORMA INVOICE (PI)
  // -------------------------------------------------------------
  if (isPIModalOpen) {
    const so = salesOrders.find(it => it.id === piTargetSOId) || {};
    const linkedQuote = salesQuotations.find(q => q.id === so.quoteId || q.quotationNumber === so.quoteRef || (so.quoteRef && q.baseQuotationNumber && so.quoteRef.startsWith(q.baseQuotationNumber)));
    if (linkedQuote && linkedQuote.paymentTerms) {
      so.paymentTerms = linkedQuote.paymentTerms;
    }
    const defaultPINo = 'ELC/PI/2026-27/' + (so.soNumber ? so.soNumber.split('/').pop() : '0048');
    const terms = so.paymentTerms || (linkedQuote ? linkedQuote.paymentTerms : '30% Advance, 70% against Proforma');
    const advPct = parseAdvancePercentage(terms);
    const defaultAdvance = Math.round((so.grandTotal || 0) * (advPct / 100));`;

if (content.includes(oldModal8)) {
  content = content.replace(oldModal8, newModal8);
  console.log('[PASS 9] Modal 8 updated to read linked quote terms');
} else {
  console.log('[FAIL 9] Could not find oldModal8');
}

const oldModal8Fields = `            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Total PI Value (₹) *</label>
                <input
                  type="text"
                  readonly
                  value="₹\${(so.grandTotal || 0).toLocaleString('en-IN')}.00"
                  class="w-full bg-slate-100 border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-700"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Advance Payment Required (₹) *</label>
                <input
                  id="piAdvanceInput"
                  type="number"
                  required
                  value="\${defaultAdvance}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-blue-900 focus:outline-none focus:border-amber-500"
                />
                <span class="text-[10px] text-slate-500">Default 30% advance as per commercial payment terms</span>
              </div>
            </div>`;

const newModal8Fields = `            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Commercial Payment Terms *</label>
                <input
                  id="piPaymentTermsInput"
                  type="text"
                  required
                  value="\${terms}"
                  oninput="updatePIAdvanceFromTerms()"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium text-slate-900 focus:outline-none focus:border-amber-500"
                />
                <span class="text-[10px] text-slate-500">Auto-synced from Quotation V2. Edit to recalculate advance.</span>
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Advance Payment Required (₹) *</label>
                <input
                  id="piAdvanceInput"
                  type="number"
                  required
                  value="\${defaultAdvance}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-blue-900 focus:outline-none focus:border-amber-500"
                />
                <span id="piAdvanceHelpText" class="text-[10px] text-slate-500">\${advPct}% advance calculated from commercial payment terms</span>
              </div>
            </div>`;

if (content.includes(oldModal8Fields)) {
  content = content.replace(oldModal8Fields, newModal8Fields);
  console.log('[PASS 10] Modal 8 fields updated with dynamic commercial payment terms input');
} else {
  console.log('[FAIL 10] Could not find oldModal8Fields');
}

// 10. UPDATE QUOTATION PRINT PREVIEW HEADER (APPROVE / REVISE / REJECT DIRECTLY IN PREVIEW)
const oldPreviewHeader = `        <div class="flex justify-between items-center bg-slate-900 text-white p-3 rounded-lg no-print">
          <span class="text-xs font-bold">Printable 2-Page Quotation Format: \${q.quotationNumber}</span>
          <div class="flex space-x-2">
            <button onclick="window.print()" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold shadow">🖨️ Print Quotation</button>
            <button onclick="closeQuotePrintPreview()" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-bold">✕ Close Preview</button>
          </div>
        </div>`;

const newPreviewHeader = `        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-slate-900 text-white p-3 rounded-lg no-print">
          <div class="flex items-center space-x-2">
            <span class="text-xs font-bold">Official Quotation Format: \${q.quotationNumber}</span>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold \${q.status === 'APPROVED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'}">\${q.status}</span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            \${(q.status === 'PENDING_SALES_MANAGER_APPROVAL' || q.status === 'APPROVAL_PENDING') && (currentRole === 'SALES_MANAGER' || currentRole === 'MD') ? \`
              <button onclick="approveQuotationAsManager('\${q.id}'); closeQuotePrintPreview();" class="px-3 py-1.5 bg-[#10B981] hover:bg-emerald-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-check"></i><span>Approve Quotation</span></button>
              <button onclick="openRevisionModal('\${q.id}')" class="px-3 py-1.5 bg-[#F59E0B] hover:bg-amber-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-rotate"></i><span>Request Revision</span></button>
              <button onclick="openRejectModal('\${q.id}')" class="px-3 py-1.5 bg-[#EF4444] hover:bg-rose-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-xmark"></i><span>Reject</span></button>
            \` : ''}
            <button onclick="window.print()" class="px-3 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-xs flex items-center space-x-1"><i class="fa-solid fa-print"></i><span>Print Document</span></button>
            <button onclick="closeQuotePrintPreview()" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-xs font-bold flex items-center space-x-1"><i class="fa-solid fa-xmark"></i><span>Close</span></button>
          </div>
        </div>`;

if (content.includes(oldPreviewHeader)) {
  content = content.replace(oldPreviewHeader, newPreviewHeader);
  console.log('[PASS 11] Quotation preview header updated with direct approval actions');
} else {
  console.log('[FAIL 11] Could not find oldPreviewHeader');
}

// 11. IN SALES INVOICES & DISPATCHES SUBTAB: ADD VIEW PI AND VIEW TAX INVOICE BUTTONS
const oldInvRowActions = `<button onclick="openInspectionDrawer('invoice', '\${inv.soId}')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300 shadow-2xs flex items-center space-x-1" title="Quick Inspect Drawer"><i class="fa-solid fa-eye text-[10px] text-slate-500"></i><span>Inspect</span></button>`;
const newInvRowActions = `<button onclick="openViewPIModal('\${inv.soId}')" class="px-2 py-1 bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold rounded text-[11px] border border-sky-300 flex items-center space-x-1" title="View Proforma Invoice"><i class="fa-solid fa-file-invoice text-sky-600 text-[10px]"></i><span>View PI</span></button>
                      <button onclick="openViewTaxInvoiceModal('\${inv.soId}')" class="px-2 py-1 bg-purple-50 hover:bg-purple-100 text-purple-800 font-bold rounded text-[11px] border border-purple-300 flex items-center space-x-1" title="View GST Tax Invoice"><i class="fa-solid fa-receipt text-purple-600 text-[10px]"></i><span>View Tax Invoice</span></button>
                      <button onclick="openInspectionDrawer('invoice', '\${inv.soId}')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300 shadow-2xs flex items-center space-x-1" title="Quick Inspect Drawer"><i class="fa-solid fa-eye text-[10px] text-slate-500"></i><span>Inspect</span></button>`;

if (content.includes(oldInvRowActions)) {
  content = content.replace(oldInvRowActions, newInvRowActions);
  console.log('[PASS 12] Sales Invoices Register updated with View PI and View Tax Invoice buttons');
} else {
  console.log('[FAIL 12] Could not find oldInvRowActions');
}

// Write back with original line endings
const finalOutput = isCRLF ? content.replace(/\n/g, '\r\n') : content;
fs.writeFileSync(clientAppPath, finalOutput, 'utf8');
console.log('--- Targeted Updates Complete! ---');
