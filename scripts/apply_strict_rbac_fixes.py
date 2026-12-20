# scripts/apply_strict_rbac_fixes.py
import sys

path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# -------------------------------------------------------------
# FIX 1: getPersonaTodoList - Move SO Acc & GST Verification strictly to FINANCE_USER & MD, remove from SALES_USER
# -------------------------------------------------------------
target_todo_so = '''    // Stage 1: DRAFT_CHECKLIST_PENDING -> Strictly for SALES_USER
    if (so.status === 'DRAFT_CHECKLIST_PENDING') {
      if (role === 'SALES_USER') {
        todos.push({
          id: 'todo-so-chk-' + so.id,
          module: 'sales',
          moduleName: 'Sales Execution',
          category: 'approvals',
          icon: 'fa-list-check',
          badge: 'COMPLIANCE CHECKLIST',
          badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
          priority: 'HIGH',
          title: 'Verify Customer, Bank & GST Details: ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • PO Ref: ' + so.poNumber + ' (₹' + so.grandTotal.toLocaleString('en-IN') + ')',
          meta: 'Interactive check of Works Address, Indian Bank Barur (A/C: 6662833298), and 15-char GSTIN structure before Finance Approval.',
          actionLabel: '🔍 Check Details & Submit to Finance',
          actionColor: 'bg-amber-600 hover:bg-amber-700 text-white font-bold',
          actionFn: "openSOChecklistModal('" + so.id + "')",
        });
      }
    }

    // Stage 2: PENDING_FINANCE_APPROVAL -> Strictly for FINANCE_USER (and MD)
    if (so.status === 'PENDING_FINANCE_APPROVAL') {
      if (role === 'FINANCE_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-fin-' + so.id,
          module: 'accounts',
          moduleName: 'Finance Approval',
          category: 'approvals',
          icon: 'fa-stamp',
          badge: 'FINANCE SIGN-OFF',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'CRITICAL',
          title: 'Finance User Verification & Approval: ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • Value: ₹' + so.grandTotal.toLocaleString('en-IN') + ' • PO: ' + so.poNumber,
          meta: 'Customer details, Indian Bank A/C 6662833298, and GST validated. Attached: ' + so.attachedFileName + '. Finance sign-off required.',
          actionLabel: '✓ Finance Verify & Approve SO',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "approveSalesOrderByFinance('" + so.id + "')",
        });
      }
    }'''

replacement_todo_so = '''    // Stage 1 & 2: PENDING FINANCE VERIFICATION & APPROVAL -> Strictly for FINANCE_USER (and MD)
    // NOTE: Verifying customer KYC, Indian Bank accounts, and GST compliance is strictly a Finance User task.
    // SALES_USER does NOT see this task!
    if (so.status === 'DRAFT_CHECKLIST_PENDING' || so.status === 'PENDING_FINANCE_APPROVAL') {
      if (role === 'FINANCE_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-fin-' + so.id,
          module: 'accounts',
          moduleName: 'Finance Verification & Approval',
          category: 'approvals',
          icon: 'fa-stamp',
          badge: 'FINANCE VERIFICATION & SIGN-OFF',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'CRITICAL',
          title: 'Verify Customer, Bank & GST Details: ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • Value: ₹' + so.grandTotal.toLocaleString('en-IN') + ' • PO: ' + so.poNumber,
          meta: 'Verify Customer KYC, Indian Bank Barur (A/C: 6662833298), and 15-char GSTIN compliance before sign-off. Attached: ' + so.attachedFileName + '.',
          actionLabel: '🔍 Check Acc & GST Details & Approve',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openSOChecklistModal('" + so.id + "')",
        });
      }
    }'''

if target_todo_so in content:
    content = content.replace(target_todo_so, replacement_todo_so, 1)
    print('[OK] Updated getPersonaTodoList SO verification task strictly for FINANCE_USER & MD!')
else:
    print('[FAIL] target_todo_so not found')
    sys.exit(1)

# -------------------------------------------------------------
# FIX 2: Guard quotation approval functions with strict role checks
# -------------------------------------------------------------
target_q_approval_fn = '''function approveQuotationAsManager(qId) {
  const q = salesQuotations.find(item => item.id === qId);'''

replacement_q_approval_fn = '''function approveQuotationAsManager(qId) {
  if (currentRole !== 'SALES_MANAGER' && currentRole !== 'MD') {
    alert('Access Denied: Quotation approvals can only be performed by the Sales Manager (Anandhan P). Current user: ' + currentRole);
    return;
  }
  const q = salesQuotations.find(item => item.id === qId);'''

if target_q_approval_fn in content:
    content = content.replace(target_q_approval_fn, replacement_q_approval_fn, 1)
    print('[OK] Added strict role check to approveQuotationAsManager!')
else:
    print('[FAIL] target_q_approval_fn not found')
    sys.exit(1)

target_q_rev_fn = '''function openRevisionModal(qId) {
  revisionTargetQuoteId = qId;'''

replacement_q_rev_fn = '''function openRevisionModal(qId) {
  if (currentRole !== 'SALES_MANAGER' && currentRole !== 'MD') {
    alert('Access Denied: Requesting quotation revisions can only be performed by the Sales Manager (Anandhan P).');
    return;
  }
  revisionTargetQuoteId = qId;'''

if target_q_rev_fn in content:
    content = content.replace(target_q_rev_fn, replacement_q_rev_fn, 1)
    print('[OK] Added strict role check to openRevisionModal!')
else:
    print('[FAIL] target_q_rev_fn not found')
    sys.exit(1)

target_q_rej_fn = '''function openRejectModal(qId) {
  rejectTargetQuoteId = qId;'''

replacement_q_rej_fn = '''function openRejectModal(qId) {
  if (currentRole !== 'SALES_MANAGER' && currentRole !== 'MD') {
    alert('Access Denied: Rejecting quotations can only be performed by the Sales Manager (Anandhan P).');
    return;
  }
  rejectTargetQuoteId = qId;'''

if target_q_rej_fn in content:
    content = content.replace(target_q_rej_fn, replacement_q_rej_fn, 1)
    print('[OK] Added strict role check to openRejectModal!')
else:
    print('[FAIL] target_q_rej_fn not found')
    sys.exit(1)

# -------------------------------------------------------------
# FIX 3: openSOChecklistModal and submitSOChecklist - strictly FINANCE_USER & MD
# -------------------------------------------------------------
target_so_chk_modal = '''function openSOChecklistModal(soId) {
  soChecklistTargetSOId = soId;
  isSOChecklistModalOpen = true;
  renderModals();
}

function closeSOChecklistModal() {
  soChecklistTargetSOId = null;
  isSOChecklistModalOpen = false;
  renderModals();
}

function submitSOChecklist(event) {
  if (event) event.preventDefault();
  const so = salesOrders.find(item => item.id === soChecklistTargetSOId);
  if (!so) return;

  const chkCust = document.getElementById('chkCustomerDetails').checked;
  const chkBank = document.getElementById('chkBankDetails').checked;
  const chkGst = document.getElementById('chkGstDetails').checked;

  if (!chkCust || !chkBank || !chkGst) {
    alert('Please verify all 3 mandatory compliance checks (Customer, Bank, and GST details) before proceeding.');
    return;
  }

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const verifier = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Suresh Kumar (Sales Executive)';

  so.checklist.customerDetailsVerified = true;
  so.checklist.bankDetailsVerified = true;
  so.checklist.gstDetailsVerified = true;
  so.checklist.verifiedBy = verifier;
  so.checklist.verifiedAt = nowStr;
  so.status = 'PENDING_FINANCE_APPROVAL';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Compliance Verified & Submitted to Finance',
    actor: verifier,
    notes: 'Customer works address, Indian Bank Barur (A/C: 6662833298), and GSTIN (' + so.customerGstin + ') verified. Submitted to Finance User (Srinivasan R) for sign-off.',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('✓ Compliance Checklist Verified!\\nSales Order ' + so.soNumber + ' submitted to Finance User (Srinivasan R) for review and sign-off.');
  closeSOChecklistModal();
  renderNavigation();
  renderContent();
}'''

replacement_so_chk_modal = '''function openSOChecklistModal(soId) {
  if (currentRole !== 'FINANCE_USER' && currentRole !== 'MD') {
    alert('Access Denied: Verifying customer KYC, Indian Bank accounts, and GST compliance is reserved strictly for Finance User (Srinivasan R).');
    return;
  }
  soChecklistTargetSOId = soId;
  isSOChecklistModalOpen = true;
  renderModals();
}

function closeSOChecklistModal() {
  soChecklistTargetSOId = null;
  isSOChecklistModalOpen = false;
  renderModals();
}

function submitSOChecklist(event) {
  if (event) event.preventDefault();
  const so = salesOrders.find(item => item.id === soChecklistTargetSOId);
  if (!so) return;

  if (currentRole !== 'FINANCE_USER' && currentRole !== 'MD') {
    alert('Access Denied: Only Finance User (Srinivasan R) can verify and sign off Sales Orders.');
    return;
  }

  const chkCust = document.getElementById('chkCustomerDetails').checked;
  const chkBank = document.getElementById('chkBankDetails').checked;
  const chkGst = document.getElementById('chkGstDetails').checked;

  if (!chkCust || !chkBank || !chkGst) {
    alert('Please verify all 3 mandatory compliance checks (Customer KYC, Indian Bank Barur A/C 6662833298, and 15-character GSTIN) before sign-off.');
    return;
  }

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const financeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Srinivasan R (Finance User)';

  so.checklist.customerDetailsVerified = true;
  so.checklist.bankDetailsVerified = true;
  so.checklist.gstDetailsVerified = true;
  so.checklist.verifiedBy = financeUser;
  so.checklist.verifiedAt = nowStr;
  so.financeApprovedBy = financeUser;
  so.financeApprovedAt = nowStr;
  so.status = 'ASSIGNED_TO_SALES_COORDINATOR';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Finance Verified & Approved',
    actor: financeUser,
    notes: 'Finance User verified Customer KYC works site, Indian Bank Barur (A/C: 6662833298), and GSTIN (' + (so.customerGstin || '') + '). Sales Order approved and assigned to Sales Coordinator (Karthikeyan M).',
    attachment: so.attachedFileName,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('✓ Sales Order ' + so.soNumber + ' Verified & Approved by Finance User!\\nSigned off by ' + financeUser + '.\\nSales Order is now received by Sales Coordinator (Karthikeyan M) for stores coordination & PI preparation.');
  closeSOChecklistModal();
  renderNavigation();
  renderContent();
}'''

if target_so_chk_modal in content:
    content = content.replace(target_so_chk_modal, replacement_so_chk_modal, 1)
    print('[OK] Updated openSOChecklistModal & submitSOChecklist strictly for Finance User!')
else:
    print('[FAIL] target_so_chk_modal not found')
    sys.exit(1)

# -------------------------------------------------------------
# FIX 4: Quotation table in renderSales() - Show approval buttons ONLY to SALES_MANAGER & MD
# -------------------------------------------------------------
target_q_table_actions = '''                      <!-- Stage 1: Manager Review -->
                      ${q.status === 'PENDING_SALES_MANAGER_APPROVAL' ? `
                        <button onclick="approveQuotationAsManager('${q.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs" title="Approve Quotation">✓ Approve</button>
                        <button onclick="openRevisionModal('${q.id}')" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[11px] shadow-xs" title="Request Revision">⚠️ Revise</button>
                        <button onclick="openRejectModal('${q.id}')" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded text-[11px] shadow-xs" title="Reject Quotation">✕ Reject</button>
                      ` : ''}

                      <!-- Stage 2: Approved -> Share with Customer in Mail -->
                      ${q.status === 'APPROVED' ? `
                        <button onclick="openShareEmailModal('${q.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1.5">
                          <i class="fa-solid fa-paper-plane"></i>
                          <span>📧 Share in Mail</span>
                        </button>
                      ` : ''}

                      <!-- Stage 3: Shared with Customer -> Record PO or Client Revision -->
                      ${q.status === 'SHARED_WITH_CUSTOMER' ? `
                        <button onclick="openRecordPOModal('${q.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-file-circle-check"></i>
                          <span>📥 Client Shared PO</span>
                        </button>
                        <button onclick="openClientRevisionModal('${q.id}')" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-rotate"></i>
                          <span>🔄 Client Revision</span>
                        </button>
                      ` : ''}

                      <!-- Stage 4: Revision Requested -> Edit & Resubmit -->
                      ${q.status === 'REVISION_REQUESTED' ? `
                        <button onclick="openEditResubmitQuote('${q.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-pen-to-square"></i>
                          <span>Edit & Resubmit (V${q.version || 2})</span>
                        </button>
                      ` : ''}'''

replacement_q_table_actions = '''                      <!-- Stage 1: Manager Review (ONLY SALES_MANAGER and MD) -->
                      ${q.status === 'PENDING_SALES_MANAGER_APPROVAL' ? `
                        ${currentRole === 'SALES_MANAGER' || currentRole === 'MD' ? `
                          <button onclick="approveQuotationAsManager('${q.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs" title="Approve Quotation">✓ Approve</button>
                          <button onclick="openRevisionModal('${q.id}')" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[11px] shadow-xs" title="Request Revision">⚠️ Revise</button>
                          <button onclick="openRejectModal('${q.id}')" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded text-[11px] shadow-xs" title="Reject Quotation">✕ Reject</button>
                        ` : `
                          <span class="px-2.5 py-1 bg-amber-50 text-amber-800 rounded font-bold text-[10px] border border-amber-200 flex items-center space-x-1" title="Only Sales Manager can approve quotations">
                            <i class="fa-solid fa-hourglass-half text-amber-600"></i>
                            <span>Awaiting Manager Approval</span>
                          </span>
                        `}
                      ` : ''}

                      <!-- Stage 2: Approved -> Share with Customer in Mail (SALES_USER and MD) -->
                      ${q.status === 'APPROVED' ? `
                        ${currentRole === 'SALES_USER' || currentRole === 'MD' ? `
                          <button onclick="openShareEmailModal('${q.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1.5">
                            <i class="fa-solid fa-paper-plane"></i>
                            <span>📧 Share in Mail</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-blue-50 text-blue-800 rounded font-bold text-[10px] border border-blue-200 flex items-center space-x-1">
                            <i class="fa-solid fa-circle-check text-blue-600"></i>
                            <span>Approved • Ready for Mail</span>
                          </span>
                        `}
                      ` : ''}

                      <!-- Stage 3: Shared with Customer -> Record PO or Client Revision (SALES_USER and MD) -->
                      ${q.status === 'SHARED_WITH_CUSTOMER' ? `
                        ${currentRole === 'SALES_USER' || currentRole === 'MD' ? `
                          <button onclick="openRecordPOModal('${q.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-file-circle-check"></i>
                            <span>📥 Client Shared PO</span>
                          </button>
                          <button onclick="openClientRevisionModal('${q.id}')" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-rotate"></i>
                            <span>🔄 Client Revision</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-sky-50 text-sky-800 rounded font-bold text-[10px] border border-sky-200 flex items-center space-x-1">
                            <i class="fa-solid fa-envelope-open-text text-sky-600"></i>
                            <span>Shared with Customer</span>
                          </span>
                        `}
                      ` : ''}

                      <!-- Stage 4: Revision Requested -> Edit & Resubmit (SALES_USER and MD) -->
                      ${q.status === 'REVISION_REQUESTED' ? `
                        ${currentRole === 'SALES_USER' || currentRole === 'MD' ? `
                          <button onclick="openEditResubmitQuote('${q.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-pen-to-square"></i>
                            <span>Edit & Resubmit (V${q.version || 2})</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-amber-50 text-amber-800 rounded font-bold text-[10px] border border-amber-200">
                            Revision in Progress
                          </span>
                        `}
                      ` : ''}'''

if target_q_table_actions in content:
    content = content.replace(target_q_table_actions, replacement_q_table_actions, 1)
    print('[OK] Updated Quotation table action buttons with strict role-gating!')
else:
    print('[FAIL] target_q_table_actions not found')
    sys.exit(1)

# -------------------------------------------------------------
# FIX 5: Sales Order table action buttons in renderSales() - Role-gated for respective roles
# -------------------------------------------------------------
target_so_table_actions = '''                  <td class="p-3 text-center">
                    <div class="flex flex-col items-center justify-center space-y-1.5">
                      ${so.status === 'DRAFT_CHECKLIST_PENDING' ? `
                        <button onclick="openSOChecklistModal('${so.id}')" class="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-clipboard-check"></i>
                          <span>Check Details</span>
                        </button>
                      ` : ''}

                      ${so.status === 'PENDING_FINANCE_APPROVAL' ? `
                        <button onclick="approveSalesOrderByFinance('${so.id}')" class="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-stamp"></i>
                          <span>✓ Finance Approve</span>
                        </button>
                      ` : ''}

                      ${so.status === 'ASSIGNED_TO_SALES_COORDINATOR' ? `
                        <button onclick="coordinatorVerifySalesOrder('${so.id}')" class="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-circle-check"></i>
                          <span>✓ Verify SO & Notify Accounts</span>
                        </button>
                      ` : ''}

                      ${so.status === 'SO_VERIFIED_BY_COORDINATOR' ? `
                        <button onclick="openCreatePIModal('${so.id}')" class="px-3 py-1 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-file-invoice"></i>
                          <span>📄 Prepare Proforma Invoice</span>
                        </button>
                      ` : ''}

                      ${so.status === 'PROFORMA_INVOICE_GENERATED' ? `
                        <button onclick="openSharePIModal('${so.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-paper-plane"></i>
                          <span>📧 Share PI via Mail</span>
                        </button>
                      ` : ''}

                      ${so.status === 'PI_SHARED_WITH_CUSTOMER' ? `
                        <button onclick="openConfirmPaymentModal('${so.id}')" class="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-credit-card"></i>
                          <span>💳 Confirm Payment Received</span>
                        </button>
                      ` : ''}

                      ${so.status === 'PAYMENT_CONFIRMED' ? `
                        <button onclick="openCreateTaxInvoiceModal('${so.id}')" class="px-3 py-1 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-file-invoice-dollar"></i>
                          <span>🧾 Generate Tax Invoice</span>
                        </button>
                      ` : ''}

                      ${so.status === 'TAX_INVOICE_GENERATED' ? `
                        <button onclick="coordinatorRequestMaterialCheck('${so.id}')" class="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-boxes-stacked"></i>
                          <span>📦 Check Material Availability</span>
                        </button>
                      ` : ''}

                      ${so.status === 'MATERIAL_CHECK_PENDING' ? `
                        <button onclick="inventoryConfirmMaterialAvailability('${so.id}')" class="px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-box-open"></i>
                          <span>✓ Confirm Materials Ready (Stores)</span>
                        </button>
                      ` : ''}

                      ${so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH' ? `
                        <button onclick="openCreateDRModal('${so.id}')" class="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-truck-ramp-box"></i>
                          <span>🚚 Create Dispatch Request</span>
                        </button>
                      ` : ''}

                      ${so.status === 'DISPATCH_REQUESTED' ? `
                        <button onclick="openLogisticsDispatchModal('${so.id}')" class="px-3 py-1 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-truck-arrow-right"></i>
                          <span>🚛 Record Logistics & LR</span>
                        </button>
                      ` : ''}

                      ${so.status === 'DISPATCHED_PENDING_CLIENT_INTIMATION' ? `
                        <button onclick="openShareDispatchModal('${so.id}')" class="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-envelope-circle-check"></i>
                          <span>📧 Share Dispatch & LR via Mail</span>
                        </button>
                      ` : ''}

                      ${so.status === 'COMPLETED_DISPATCHED' ? `
                        <div class="inline-flex flex-col items-center space-y-1">
                          <span class="px-3 py-1 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded font-black text-[11px] flex items-center space-x-1">
                            <i class="fa-solid fa-circle-check text-emerald-600"></i>
                            <span>Dispatched & Intimated</span>
                          </span>
                          <span class="text-[9px] text-slate-500 font-mono">${so.logisticsDispatch ? so.logisticsDispatch.transporter + ' • LR #' + so.logisticsDispatch.lrNumber : ''}</span>
                        </div>
                      ` : ''}
                    </div>
                  </td>'''

replacement_so_table_actions = '''                  <td class="p-3 text-center">
                    <div class="flex flex-col items-center justify-center space-y-1.5">
                      ${so.status === 'DRAFT_CHECKLIST_PENDING' || so.status === 'PENDING_FINANCE_APPROVAL' ? `
                        ${currentRole === 'FINANCE_USER' || currentRole === 'MD' ? `
                          <button onclick="openSOChecklistModal('${so.id}')" class="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-stamp"></i>
                            <span>Verify Acc & GST & Approve</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-blue-50 text-blue-800 rounded font-bold text-[10px] border border-blue-200 flex items-center space-x-1">
                            <i class="fa-solid fa-hourglass-half text-blue-600"></i>
                            <span>Awaiting Finance Sign-off</span>
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'ASSIGNED_TO_SALES_COORDINATOR' ? `
                        ${currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD' ? `
                          <button onclick="coordinatorVerifySalesOrder('${so.id}')" class="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-circle-check"></i>
                            <span>✓ Verify SO & Notify Accounts</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-indigo-50 text-indigo-800 rounded font-bold text-[10px] border border-indigo-200">
                            With Sales Coordinator
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'SO_VERIFIED_BY_COORDINATOR' ? `
                        ${currentRole === 'ACCOUNTS_USER' || currentRole === 'MD' ? `
                          <button onclick="openCreatePIModal('${so.id}')" class="px-3 py-1 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-file-invoice"></i>
                            <span>📄 Prepare Proforma Invoice</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-sky-50 text-sky-800 rounded font-bold text-[10px] border border-sky-200">
                            Awaiting Accounts PI
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'PROFORMA_INVOICE_GENERATED' ? `
                        ${currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD' ? `
                          <button onclick="openSharePIModal('${so.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-paper-plane"></i>
                            <span>📧 Share PI via Mail</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-blue-50 text-blue-800 rounded font-bold text-[10px] border border-blue-200">
                            PI Ready for Email
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'PI_SHARED_WITH_CUSTOMER' ? `
                        ${currentRole === 'SERVICE_COORDINATOR' || currentRole === 'ACCOUNTS_USER' || currentRole === 'MD' ? `
                          <button onclick="openConfirmPaymentModal('${so.id}')" class="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-credit-card"></i>
                            <span>💳 Confirm Payment Received</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-amber-50 text-amber-800 rounded font-bold text-[10px] border border-amber-200">
                            Awaiting Customer Payment
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'PAYMENT_CONFIRMED' ? `
                        ${currentRole === 'ACCOUNTS_USER' || currentRole === 'MD' ? `
                          <button onclick="openCreateTaxInvoiceModal('${so.id}')" class="px-3 py-1 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-file-invoice-dollar"></i>
                            <span>🧾 Generate Tax Invoice</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-teal-50 text-teal-800 rounded font-bold text-[10px] border border-teal-200">
                            Payment Confirmed • Awaiting Tax Inv
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'TAX_INVOICE_GENERATED' ? `
                        ${currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD' ? `
                          <button onclick="coordinatorRequestMaterialCheck('${so.id}')" class="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-boxes-stacked"></i>
                            <span>📦 Check Material Availability</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-purple-50 text-purple-800 rounded font-bold text-[10px] border border-purple-200">
                            Tax Invoice Generated
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'MATERIAL_CHECK_PENDING' ? `
                        ${currentRole === 'INVENTORY_USER' || currentRole === 'MD' ? `
                          <button onclick="inventoryConfirmMaterialAvailability('${so.id}')" class="px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-box-open"></i>
                            <span>✓ Confirm Materials Ready (Stores)</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-orange-50 text-orange-800 rounded font-bold text-[10px] border border-orange-200 animate-pulse">
                            Stores Staging Inspection
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH' ? `
                        ${currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD' ? `
                          <button onclick="openCreateDRModal('${so.id}')" class="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-truck-ramp-box"></i>
                            <span>🚚 Create Dispatch Request</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded font-bold text-[10px] border border-emerald-200">
                            Materials Staged (Bay 2)
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'DISPATCH_REQUESTED' ? `
                        ${currentRole === 'LOGISTICS_USER' || currentRole === 'MD' ? `
                          <button onclick="openLogisticsDispatchModal('${so.id}')" class="px-3 py-1 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-truck-arrow-right"></i>
                            <span>🚛 Record Logistics & LR</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-cyan-50 text-cyan-800 rounded font-bold text-[10px] border border-cyan-200">
                            With Logistics Desk
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'DISPATCHED_PENDING_CLIENT_INTIMATION' ? `
                        ${currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD' ? `
                          <button onclick="openShareDispatchModal('${so.id}')" class="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-envelope-circle-check"></i>
                            <span>📧 Share Dispatch & LR via Mail</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-indigo-50 text-indigo-800 rounded font-bold text-[10px] border border-indigo-200">
                            Consignment Dispatched
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'COMPLETED_DISPATCHED' ? `
                        <div class="inline-flex flex-col items-center space-y-1">
                          <span class="px-3 py-1 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded font-black text-[11px] flex items-center space-x-1">
                            <i class="fa-solid fa-circle-check text-emerald-600"></i>
                            <span>Dispatched & Intimated</span>
                          </span>
                          <span class="text-[9px] text-slate-500 font-mono">${so.logisticsDispatch ? so.logisticsDispatch.transporter + ' • LR #' + so.logisticsDispatch.lrNumber : ''}</span>
                        </div>
                      ` : ''}
                    </div>
                  </td>'''

if target_so_table_actions in content:
    content = content.replace(target_so_table_actions, replacement_so_table_actions, 1)
    print('[OK] Updated Sales Orders table action buttons with strict role-gating!')
else:
    print('[FAIL] target_so_table_actions not found')
    sys.exit(1)

# -------------------------------------------------------------
# FIX 6: Modal 7 subtitle & submit button text
# -------------------------------------------------------------
target_modal7_sub = '<p class="text-xs text-slate-500">Mandatory 3-point check before routing to Finance User (Srinivasan R) for sign-off</p>'
replacement_modal7_sub = '<p class="text-xs text-slate-500">Mandatory 3-point compliance verification performed by Finance User (Srinivasan R) before sign-off</p>'

if target_modal7_sub in content:
    content = content.replace(target_modal7_sub, replacement_modal7_sub, 1)
    print('[OK] Updated Modal 7 subtitle!')

target_modal7_btn = '<span>Verify All & Submit to Finance</span>'
replacement_modal7_btn = '<span>✓ Verify Compliance & Approve Sales Order</span>'

if target_modal7_btn in content:
    content = content.replace(target_modal7_btn, replacement_modal7_btn, 1)
    print('[OK] Updated Modal 7 submit button text!')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print('[SUCCESS] All strict RBAC approval and To-Do isolation fixes applied cleanly!')
