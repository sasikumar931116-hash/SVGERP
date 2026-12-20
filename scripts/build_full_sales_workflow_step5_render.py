import os
import sys

def main():
    source_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    with open(source_path, 'r', encoding='utf-8') as f:
        code = f.read()

    # Locate where previewQuoteId finishes in renderSales
    marker = "function renderSales() {"
    if marker not in code:
        print("[FAIL] function renderSales() not found!")
        return

    idx_start = code.find(marker)
    idx_preview_end = code.find("  return `\n    <div class=\"space-y-6\">", idx_start)
    if idx_preview_end == -1:
        idx_preview_end = code.find("  return `", idx_start + 100)

    idx_purchase = code.find("function renderPurchase() {")
    if idx_purchase == -1:
        print("[FAIL] function renderPurchase() not found!")
        return

    # Find the end of renderSales before renderPurchase
    idx_sales_end = code.rfind("}", idx_start, idx_purchase) + 1

    # Read the existing preview block from current_render_sales.js lines 1 to 132
    with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\scripts\current_render_sales.js', 'r', encoding='utf-8') as f:
        orig_sales = f.read()

    preview_end_str = "    `;\n  }\n"
    idx_split = orig_sales.find(preview_end_str) + len(preview_end_str)
    preview_block = orig_sales[:idx_split]

    new_render_sales_body = r"""
  return `
    <div class="space-y-6">
      <!-- HEADER -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 gap-3">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-blue-800 rounded-full">Module 2: Sales & Commercial Execution</span>
            <span class="text-xs font-semibold text-slate-500">8-Stage Industrial Sales Pipeline</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Quotation Approval, Client PO & Zero-Input Sales Orders</h2>
          <p class="text-xs text-slate-600 mt-0.5">Manager Approval ➔ Email Dispatch ➔ Revision V2 ➔ Client PO ➔ Auto Sales Order ➔ Compliance Checklist ➔ Finance Sign-off ➔ Sales Coordinator</p>
        </div>
        <button onclick="openCreateQuoteModal()" class="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center space-x-2">
          <i class="fa-solid fa-plus text-sm"></i>
          <span>+ Create New Quotation</span>
        </button>
      </div>

      <!-- SUB-NAVIGATION TABS -->
      <div class="flex items-center space-x-2 border-b border-slate-200 pb-2">
        <button
          onclick="setSalesSubTab('quotations')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 ${
            activeSalesSubTab === 'quotations'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-file-lines"></i>
          <span>Quotations Pipeline (${salesQuotations.length})</span>
        </button>

        <button
          onclick="setSalesSubTab('orders')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 ${
            activeSalesSubTab === 'orders'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-file-invoice-dollar"></i>
          <span>Sales Orders (SO Register) (${salesOrders.length})</span>
        </button>

        <button
          onclick="setSalesSubTab('logs')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 ${
            activeSalesSubTab === 'logs'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-clock-rotate-left"></i>
          <span>Audit Trail & Lifecycle Logs (${systemAuditLogs.length})</span>
        </button>
      </div>

      <!-- TAB 1: QUOTATIONS PIPELINE -->
      ${activeSalesSubTab === 'quotations' ? `
        <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                <th class="p-3">Quotation Ref & Version</th>
                <th class="p-3">Customer & Contact</th>
                <th class="p-3">Scope / Subject & Milestones</th>
                <th class="p-3 text-right">Grand Total (₹)</th>
                <th class="p-3 text-center">Status</th>
                <th class="p-3 text-center">Workflow Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${salesQuotations.map(q => `
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-3">
                    <div class="flex items-center space-x-1.5">
                      <span class="font-mono font-bold text-blue-900">${q.quotationNumber}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        (q.version || 1) > 1 ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-slate-100 text-slate-700'
                      }">V${q.version || 1}</span>
                    </div>
                    <span class="text-slate-500 text-[11px] block mt-0.5 font-mono">${q.date}</span>
                    ${q.emailDispatchedAt ? `
                      <span class="inline-flex items-center space-x-1 mt-1 px-2 py-0.5 bg-blue-50 text-blue-800 rounded text-[10px] border border-blue-200">
                        <i class="fa-solid fa-paper-plane text-blue-600"></i>
                        <span>Emailed: ${q.emailDispatchedAt.slice(5)}</span>
                      </span>
                    ` : ''}
                  </td>

                  <td class="p-3">
                    <strong class="text-slate-900 block">${q.customerName}</strong>
                    <span class="text-slate-500 text-[11px]">${q.contactPerson} • +91 ${q.phone}</span>
                    <span class="text-slate-400 text-[10px] block truncate max-w-xs">${q.siteAddress}</span>
                  </td>

                  <td class="p-3 text-slate-700 max-w-xs">
                    <span class="block font-medium truncate" title="${q.subject}">${q.subject}</span>
                    ${q.revisionNotes ? `
                      <div class="mt-1 p-1.5 bg-amber-50 text-amber-900 text-[10px] rounded border border-amber-200">
                        <strong>Revision Notes:</strong> "${q.revisionNotes}"
                        <span class="text-amber-700 block text-[9px] mt-0.5">by ${q.revisionRequestedBy || 'Approver'}</span>
                      </div>
                    ` : ''}
                    ${q.rejectionReason ? `
                      <div class="mt-1 p-1.5 bg-rose-50 text-rose-800 text-[10px] rounded border border-rose-200">
                        <strong>Rejected:</strong> "${q.rejectionReason}"
                      </div>
                    ` : ''}
                    ${q.clientPo ? `
                      <div class="mt-1 p-1.5 bg-emerald-50 text-emerald-900 text-[10px] rounded border border-emerald-200 flex items-center space-x-1.5">
                        <i class="fa-solid fa-paperclip text-emerald-600"></i>
                        <span><strong>PO Confirmed:</strong> ${q.clientPo.poNumber} (${q.clientPo.attachedFileName})</span>
                      </div>
                    ` : ''}
                  </td>

                  <td class="p-3 text-right font-mono font-black text-slate-900">₹${q.grandTotal.toLocaleString('en-IN')}.00</td>

                  <td class="p-3 text-center">
                    <span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      q.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800' :
                      q.status === 'SHARED_WITH_CUSTOMER' ? 'bg-sky-100 text-sky-900 border border-sky-300 font-black' :
                      q.status === 'REVISION_REQUESTED' ? 'bg-amber-100 text-amber-900 border border-amber-300 font-black' :
                      q.status === 'CLIENT_PO_RECEIVED' ? 'bg-indigo-100 text-indigo-900 border border-indigo-300 font-black' :
                      q.status === 'SO_CREATED' ? 'bg-purple-100 text-purple-900 font-black' :
                      q.status === 'REJECTED' ? 'bg-rose-100 text-rose-800 border border-rose-300' :
                      'bg-amber-100 text-amber-800 animate-pulse'
                    }">
                      ${q.status.replace(/_/g, ' ')}
                    </span>
                  </td>

                  <td class="p-3 text-center">
                    <div class="flex items-center justify-center space-x-1.5 flex-wrap gap-y-1">
                      <!-- Stage 1: Manager Review -->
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
                      ` : ''}

                      <!-- Stage 5: Client PO Received -> Zero-Manual-Entry Auto Sales Order -->
                      ${q.status === 'CLIENT_PO_RECEIVED' ? `
                        <button onclick="autoGenerateSalesOrder('${q.id}')" class="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-bolt"></i>
                          <span>⚡ Auto-Create SO</span>
                        </button>
                      ` : ''}

                      <!-- Stage 6: SO Created -> View in Register -->
                      ${q.status === 'SO_CREATED' ? `
                        <button onclick="setSalesSubTab('orders')" class="px-2.5 py-1 bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold rounded text-[11px] border border-purple-300">
                          📑 View SO
                        </button>
                      ` : ''}

                      <button onclick="openQuotePrintPreview('${q.id}')" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300">🖨️ Format</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : ''}

      <!-- TAB 2: SALES ORDERS REGISTER -->
      ${activeSalesSubTab === 'orders' ? `
        <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="bg-purple-50/70 text-slate-800 font-bold border-b border-purple-200">
                <th class="p-3">Sales Order Ref</th>
                <th class="p-3">Linked Quote & Client PO</th>
                <th class="p-3">Customer & Works Site</th>
                <th class="p-3 text-right">Order Value (₹)</th>
                <th class="p-3 text-center">Compliance Checklist</th>
                <th class="p-3 text-center">Pipeline Status</th>
                <th class="p-3 text-center">Actions & Hand-off</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${salesOrders.map(so => `
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-3">
                    <span class="font-mono font-black text-purple-900 text-sm block">${so.soNumber}</span>
                    <span class="text-slate-500 text-[11px] font-mono">${so.date}</span>
                  </td>

                  <td class="p-3">
                    <div class="space-y-1">
                      <span class="text-slate-700 text-[11px] block"><strong>Quote:</strong> <span class="font-mono text-blue-900">${so.quoteRef}</span></span>
                      <span class="text-slate-700 text-[11px] block"><strong>PO:</strong> <span class="font-mono font-bold">${so.poNumber}</span> (${so.poDate})</span>
                      <span class="inline-flex items-center space-x-1 px-2 py-0.5 bg-emerald-50 text-emerald-900 rounded border border-emerald-200 text-[10px] font-bold">
                        <i class="fa-solid fa-paperclip text-emerald-600"></i>
                        <span>${so.attachedFileName}</span>
                      </span>
                    </div>
                  </td>

                  <td class="p-3">
                    <strong class="text-slate-900 block">${so.customerName}</strong>
                    <span class="text-slate-500 text-[11px] block">${so.contactPerson} • +91 ${so.phone}</span>
                    <span class="text-slate-400 text-[10px] block truncate max-w-xs">${so.shippingAddress}</span>
                  </td>

                  <td class="p-3 text-right font-mono">
                    <span class="font-black text-slate-900 block text-sm">₹${so.grandTotal.toLocaleString('en-IN')}.00</span>
                    <span class="text-slate-500 text-[10px]">Taxable: ₹${so.subtotal.toLocaleString('en-IN')}</span>
                  </td>

                  <td class="p-3 text-center">
                    <div class="inline-flex flex-col space-y-1 text-left text-[10px]">
                      <span class="flex items-center space-x-1 ${so.checklist.customerDetailsVerified ? 'text-emerald-700 font-bold' : 'text-amber-700'}">
                        <i class="fa-solid ${so.checklist.customerDetailsVerified ? 'fa-circle-check text-emerald-600' : 'fa-circle-question text-amber-500'}"></i>
                        <span>Customer KYC & Works</span>
                      </span>
                      <span class="flex items-center space-x-1 ${so.checklist.bankDetailsVerified ? 'text-emerald-700 font-bold' : 'text-amber-700'}">
                        <i class="fa-solid ${so.checklist.bankDetailsVerified ? 'fa-circle-check text-emerald-600' : 'fa-circle-question text-amber-500'}"></i>
                        <span>Indian Bank Barur</span>
                      </span>
                      <span class="flex items-center space-x-1 ${so.checklist.gstDetailsVerified ? 'text-emerald-700 font-bold' : 'text-amber-700'}">
                        <i class="fa-solid ${so.checklist.gstDetailsVerified ? 'fa-circle-check text-emerald-600' : 'fa-circle-question text-amber-500'}"></i>
                        <span>GSTIN 18% Compliance</span>
                      </span>
                    </div>
                  </td>

                  <td class="p-3 text-center">
                    <span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      so.status === 'DRAFT_CHECKLIST_PENDING' ? 'bg-amber-100 text-amber-900 border border-amber-300 animate-pulse' :
                      so.status === 'PENDING_FINANCE_APPROVAL' ? 'bg-blue-100 text-blue-900 border border-blue-300 font-black' :
                      'bg-emerald-100 text-emerald-900 font-black border border-emerald-300'
                    }">
                      ${
                        so.status === 'DRAFT_CHECKLIST_PENDING' ? 'CHECKLIST PENDING' :
                        so.status === 'PENDING_FINANCE_APPROVAL' ? 'PENDING FINANCE SIGN-OFF' :
                        'ASSIGNED TO COORDINATOR'
                      }
                    </span>
                    ${so.financeApprovedBy ? `
                      <span class="block text-[9px] text-slate-500 mt-0.5">Approved by ${so.financeApprovedBy}</span>
                    ` : ''}
                  </td>

                  <td class="p-3 text-center">
                    <div class="flex items-center justify-center space-x-1.5 flex-wrap gap-y-1">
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
                        <div class="flex flex-col space-y-1">
                          <button onclick="salesCoordinatorTriggerRequisition('${so.id}')" class="px-2.5 py-0.5 ${so.coordinatorActions.materialRequisitionRaised ? 'bg-slate-200 text-slate-700 cursor-default' : 'bg-purple-600 hover:bg-purple-700 text-white'} font-bold rounded text-[10px] shadow-xs">
                            ${so.coordinatorActions.materialRequisitionRaised ? '✓ Requisition Raised' : '📦 Stores Requisition'}
                          </button>
                          <button onclick="salesCoordinatorScheduleProduction('${so.id}')" class="px-2.5 py-0.5 ${so.coordinatorActions.productionScheduled ? 'bg-slate-200 text-slate-700 cursor-default' : 'bg-blue-600 hover:bg-blue-700 text-white'} font-bold rounded text-[10px] shadow-xs">
                            ${so.coordinatorActions.productionScheduled ? '✓ Production Scheduled' : '🏭 Schedule Assembly'}
                          </button>
                        </div>
                      ` : ''}
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : ''}

      <!-- ============================================================= -->
      <!-- COMPREHENSIVE END-OF-PAGE AUDIT TRAIL & LOG HISTORY           -->
      <!-- ============================================================= -->
      <div class="mt-8 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-4">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-3 gap-2">
          <div>
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-timeline text-blue-600"></i>
              <span>Lifecycle Audit Trail & Log History</span>
            </h3>
            <p class="text-xs text-slate-500">Full chronological log of Quotations, Email Dispatches, Version 2 Revisions, Client PO Attachments, Auto Sales Orders, Compliance & Approvals</p>
          </div>
          <span class="px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-mono font-bold text-xs">
            ${systemAuditLogs.length} Events Logged
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                <th class="p-3 w-36">Timestamp</th>
                <th class="p-3 w-44">Document Ref</th>
                <th class="p-3 w-56">Workflow Stage</th>
                <th class="p-3 w-48">Actor & Role</th>
                <th class="p-3">Action Description & Notes</th>
                <th class="p-3 text-center w-48">Attachment / File</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 font-sans">
              ${systemAuditLogs.map((log, idx) => `
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-3 font-mono text-slate-600 whitespace-nowrap text-[11px]">${log.timestamp}</td>
                  <td class="p-3 font-mono font-bold text-blue-900 text-[11px]">${log.docRef}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${
                      log.stage.includes('Approved') ? 'bg-emerald-100 text-emerald-800' :
                      log.stage.includes('Mail') ? 'bg-sky-100 text-sky-900' :
                      log.stage.includes('Revision') ? 'bg-amber-100 text-amber-900 border border-amber-300' :
                      log.stage.includes('PO') ? 'bg-indigo-100 text-indigo-900' :
                      log.stage.includes('Sales Order') ? 'bg-purple-100 text-purple-900' :
                      'bg-slate-100 text-slate-800'
                    }">
                      ${log.stage}
                    </span>
                  </td>
                  <td class="p-3 font-medium text-slate-800 text-[11px]">${log.actor}</td>
                  <td class="p-3 text-slate-700">${log.notes}</td>
                  <td class="p-3 text-center">
                    ${log.attachment ? `
                      <span class="inline-flex items-center space-x-1 px-2.5 py-1 bg-slate-100 text-slate-800 rounded font-mono font-bold text-[10px] border border-slate-300">
                        <i class="fa-solid fa-paperclip text-slate-500"></i>
                        <span>${log.attachment}</span>
                      </span>
                    ` : '<span class="text-slate-400 text-[11px]">—</span>'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}
"""

    code = code[:idx_start] + preview_block + new_render_sales_body + code[idx_purchase:]
    print("[OK] Replaced renderSales cleanly!")

    with open(source_path, 'w', encoding='utf-8') as f:
        f.write(code)

if __name__ == '__main__':
    main()
