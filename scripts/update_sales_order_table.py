# scripts/update_sales_order_table.py
import sys

path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

target_start = '''                  <td class="p-3 text-center">
                    <span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      so.status === 'DRAFT_CHECKLIST_PENDING' ? 'bg-amber-100 text-amber-900 border border-amber-300 animate-pulse' :
                      so.status === 'PENDING_FINANCE_APPROVAL' ? 'bg-blue-100 text-blue-900 border border-blue-300 font-black' :
                      'bg-emerald-100 text-emerald-900 font-black border border-emerald-300'
                    }">'''

idx_start = content.find(target_start)
if idx_start == -1:
    print('Error: target_start not found')
    sys.exit(1)

target_end_marker = '''                    </div>
                  </td>
                </tr>'''

idx_end = content.find(target_end_marker, idx_start)
if idx_end == -1:
    print('Error: target_end_marker not found')
    sys.exit(1)

idx_end += len(target_end_marker)

replacement = '''                  <td class="p-3 text-center">
                    <div class="flex flex-col items-center space-y-1">
                      ${
                        so.status === 'DRAFT_CHECKLIST_PENDING' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300 animate-pulse">CHECKLIST PENDING</span>
                        ` :
                        so.status === 'PENDING_FINANCE_APPROVAL' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-100 text-blue-900 border border-blue-300">PENDING FINANCE SIGN-OFF</span>
                        ` :
                        so.status === 'ASSIGNED_TO_SALES_COORDINATOR' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-indigo-100 text-indigo-900 border border-indigo-300">ASSIGNED TO COORDINATOR</span>
                        ` :
                        so.status === 'SO_VERIFIED_BY_COORDINATOR' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-sky-100 text-sky-900 border border-sky-300">SO VERIFIED • PENDING PI</span>
                        ` :
                        so.status === 'PROFORMA_INVOICE_GENERATED' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-100 text-blue-900 border border-blue-300">PI GENERATED • PENDING SHARE</span>
                        ` :
                        so.status === 'PI_SHARED_WITH_CUSTOMER' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-amber-100 text-amber-900 border border-amber-300">PI SHARED • AWAITING PAYMENT</span>
                        ` :
                        so.status === 'PAYMENT_CONFIRMED' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-teal-100 text-teal-900 border border-teal-300">PAYMENT CONFIRMED (F6)</span>
                        ` :
                        so.status === 'TAX_INVOICE_GENERATED' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-purple-100 text-purple-900 border border-purple-300">TAX INV ISSUED (F8)</span>
                        ` :
                        so.status === 'MATERIAL_CHECK_PENDING' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-orange-100 text-orange-900 border border-orange-300 animate-pulse">STORES CHECK PENDING</span>
                        ` :
                        so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-900 border border-emerald-300">MATERIALS STAGED (BAY 2)</span>
                        ` :
                        so.status === 'DISPATCH_REQUESTED' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-cyan-100 text-cyan-900 border border-cyan-300">DR TO LOGISTICS DESK</span>
                        ` :
                        so.status === 'DISPATCHED_PENDING_CLIENT_INTIMATION' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-indigo-100 text-indigo-900 border border-indigo-300">DISPATCHED • SHARE INTIMATION</span>
                        ` :
                        so.status === 'COMPLETED_DISPATCHED' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-200 text-emerald-950 border border-emerald-400">CONSIGNMENT DELIVERED ✓</span>
                        ` : `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-800">${so.status}</span>
                        `
                      }

                      ${so.financeApprovedBy ? `
                        <span class="text-[9px] text-slate-500">Finance: ${so.financeApprovedBy}</span>
                      ` : ''}

                      <!-- Document Pills Summary -->
                      <div class="flex flex-wrap gap-1 justify-center mt-1">
                        ${so.proformaInvoice ? `
                          <span class="inline-flex items-center space-x-0.5 px-1.5 py-0.5 bg-blue-50 text-blue-800 rounded border border-blue-200 text-[9px] font-mono">
                            <i class="fa-solid fa-file-invoice text-blue-600 text-[8px]"></i>
                            <span>${so.proformaInvoice.piNumber}</span>
                          </span>
                        ` : ''}
                        ${so.payment ? `
                          <span class="inline-flex items-center space-x-0.5 px-1.5 py-0.5 bg-teal-50 text-teal-800 rounded border border-teal-200 text-[9px] font-mono">
                            <i class="fa-solid fa-receipt text-teal-600 text-[8px]"></i>
                            <span>UTR: ${so.payment.utrNumber}</span>
                          </span>
                        ` : ''}
                        ${so.taxInvoice ? `
                          <span class="inline-flex items-center space-x-0.5 px-1.5 py-0.5 bg-purple-50 text-purple-800 rounded border border-purple-200 text-[9px] font-mono">
                            <i class="fa-solid fa-file-invoice-dollar text-purple-600 text-[8px]"></i>
                            <span>${so.taxInvoice.invoiceNumber}</span>
                          </span>
                        ` : ''}
                        ${so.logisticsDispatch ? `
                          <span class="inline-flex items-center space-x-0.5 px-1.5 py-0.5 bg-emerald-50 text-emerald-800 rounded border border-emerald-200 text-[9px] font-mono">
                            <i class="fa-solid fa-truck text-emerald-600 text-[8px]"></i>
                            <span>LR: ${so.logisticsDispatch.lrNumber}</span>
                          </span>
                        ` : ''}
                      </div>
                    </div>
                  </td>

                  <td class="p-3 text-center">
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
                  </td>
                </tr>'''

new_content = content[:idx_start] + replacement + content[idx_end:]

with open(path, 'w', encoding='utf-8') as f:
    f.write(new_content)

print('[OK] Updated Sales Orders table columns and action buttons!')
