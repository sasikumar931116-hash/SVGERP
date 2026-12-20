import os
import sys

def main():
    path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    with open(path, 'r', encoding='utf-8') as f:
        code = f.read()

    target = "  container.innerHTML = modalHtml;\n}"
    idx = code.rfind(target)
    if idx == -1:
        print("[FAIL] container.innerHTML target not found!")
        return

    new_modals = r"""
  // -------------------------------------------------------------
  // MODAL 8: PREPARE PROFORMA INVOICE (PI)
  // -------------------------------------------------------------
  if (isPIModalOpen) {
    const so = salesOrders.find(it => it.id === piTargetSOId) || {};
    const defaultPINo = 'ELC/PI/2026-27/' + (so.soNumber ? so.soNumber.split('/').pop() : '0048');
    const defaultAdvance = (so.grandTotal || 0) * 0.3;
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-file-invoice text-amber-600"></i>
                <span>Prepare Proforma Invoice (PI)</span>
              </h3>
              <p class="text-xs text-slate-500">Accounts User • Issue official PI with Indian Bank Barur remittance details</p>
            </div>
            <button onclick="closeCreatePIModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitCreatePI(event)" class="space-y-3.5 text-xs">
            <div class="bg-amber-50 p-3 rounded-lg border border-amber-200 text-amber-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Sales Order:</strong> <span class="font-mono font-bold">${so.soNumber || ''}</span></span>
                <span class="px-2 py-0.5 bg-amber-200 text-amber-900 rounded font-bold text-[10px]">Coordinator Verified ✓</span>
              </div>
              <p><strong>Customer:</strong> ${so.customerName || ''}</p>
              <p><strong>Total Value:</strong> ₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00 (Taxable: ₹${(so.subtotal || 0).toLocaleString('en-IN')} + 18% GST)</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Proforma Invoice Number *</label>
                <input
                  id="piNumberInput"
                  type="text"
                  required
                  value="${defaultPINo}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">PI Date *</label>
                <input
                  id="piDateInput"
                  type="date"
                  required
                  value="${new Date().toISOString().split('T')[0]}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Total PI Value (₹) *</label>
                <input
                  type="text"
                  readonly
                  value="₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00"
                  class="w-full bg-slate-100 border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-700"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Advance Payment Required (₹) *</label>
                <input
                  id="piAdvanceInput"
                  type="number"
                  required
                  value="${defaultAdvance}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-blue-900 focus:outline-none focus:border-amber-500"
                />
                <span class="text-[10px] text-slate-500">Default 30% advance as per commercial payment terms</span>
              </div>
            </div>

            <div class="bg-slate-50 p-3 rounded-lg border text-[11px] text-slate-700 space-y-1">
              <p class="font-bold text-slate-900">Remittance Bank Account (Pre-printed on PI):</p>
              <p>Bank: <strong>Indian Bank</strong> | Branch: <strong>Barur Branch, Krishnagiri Dt</strong></p>
              <p>Current A/C: <span class="font-mono font-bold text-blue-900">6662833298</span> | IFSC: <span class="font-mono font-bold text-blue-900">IDIB000B012</span></p>
              <p>Beneficiary: <strong>FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED</strong></p>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeCreatePIModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-file-invoice"></i>
                <span>Generate PI & Forward to Coordinator</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 9: SHARE PROFORMA INVOICE WITH CUSTOMER IN MAIL
  // -------------------------------------------------------------
  if (isSharePIModalOpen) {
    const so = salesOrders.find(it => it.id === sharePITargetSOId) || {};
    const pi = so.proformaInvoice || {};
    const defaultSubject = 'Proforma Invoice: ' + (pi.piNumber || 'ELC/PI') + ' for ' + (so.items && so.items[0] ? so.items[0].description : 'Control Panel') + ' | FQ ELECTCARE GLOBAL SOLUTIONS';
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-envelope-open-text text-sky-600"></i>
                <span>Share Proforma Invoice with Customer in Mail</span>
              </h3>
              <p class="text-xs text-slate-500">Sales Coordinator • Email PI document & Indian Bank Barur remittance details</p>
            </div>
            <button onclick="closeSharePIModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitSharePI(event)" class="space-y-3.5 text-xs">
            <div class="bg-sky-50 p-3 rounded-lg border border-sky-200 text-sky-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Proforma Invoice:</strong> <span class="font-mono font-bold">${pi.piNumber || ''}</span></span>
                <span class="font-mono font-bold text-emerald-800">Total: ₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00</span>
              </div>
              <p><strong>Customer:</strong> ${so.customerName || ''} (${so.contactPerson || ''})</p>
              <p><strong>Advance Amount Requested:</strong> ₹${(pi.advanceRequired || 0).toLocaleString('en-IN')}.00</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">To (Client Email) *</label>
                <input
                  id="piMailTo"
                  type="email"
                  required
                  value="${so.email || ''}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">CC Email(s)</label>
                <input
                  type="text"
                  value="accounts@svgelectric.com, venugopal@svgelectric.com"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Subject *</label>
              <input
                id="piMailSubject"
                type="text"
                required
                value="${defaultSubject}"
                class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Message Body *</label>
              <textarea
                rows="4"
                class="w-full border border-slate-300 rounded-lg p-2 font-sans focus:outline-none focus:border-sky-500 text-slate-700"
              >Dear ${so.contactPerson || 'Customer'},

Greetings from FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED.
Please find attached Proforma Invoice ${pi.piNumber || ''} against your Purchase Order #${so.poNumber || ''}.

• Total Order Value: ₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00
• Advance Payment Due: ₹${(pi.advanceRequired || 0).toLocaleString('en-IN')}.00

Kindly remit the advance payment to our official Indian Bank account:
- Bank: Indian Bank, Barur Branch
- Current A/C: 6662833298
- IFSC Code: IDIB000B012
- Beneficiary: FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED

Please share the UTR reference number once remitted so we can issue your official GST Tax Invoice and initiate dispatch.

Warm regards,
Karthikeyan M | Sales & Service Coordinator
FQ ELECTCARE GLOBAL SOLUTIONS PVT LTD</textarea>
            </div>

            <div class="bg-slate-50 p-2.5 rounded-lg border flex items-center justify-between">
              <span class="font-semibold text-slate-700 flex items-center space-x-1.5">
                <i class="fa-solid fa-paperclip text-slate-500"></i>
                <span>Attached Document:</span>
                <span class="font-mono text-blue-900 font-bold">${pi.attachedPdf || 'ELC-PI-DOC.pdf'} (175 KB)</span>
              </span>
              <span class="text-[10px] text-slate-500">Pre-generated PDF</span>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeSharePIModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-paper-plane"></i>
                <span>Dispatch PI to Customer & Log</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 10: CONFIRM PAYMENT RECEIVED WITH ACCOUNTS
  // -------------------------------------------------------------
  if (isPaymentModalOpen) {
    const so = salesOrders.find(it => it.id === paymentTargetSOId) || {};
    const defaultAmount = so.proformaInvoice ? so.proformaInvoice.amount : so.grandTotal;
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-receipt text-emerald-600"></i>
                <span>Confirm Payment Received (Bank Remittance)</span>
              </h3>
              <p class="text-xs text-slate-500">Record customer UTR remittance into Indian Bank Barur (A/C: 6662833298)</p>
            </div>
            <button onclick="closeConfirmPaymentModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitConfirmPayment(event)" class="space-y-3.5 text-xs">
            <div class="bg-emerald-50 p-3 rounded-lg border border-emerald-200 text-emerald-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Sales Order:</strong> <span class="font-mono font-bold">${so.soNumber || ''}</span></span>
                <span class="font-mono font-bold text-blue-900">PO: ${so.poNumber || ''}</span>
              </div>
              <p><strong>Customer:</strong> ${so.customerName || ''}</p>
              <p><strong>Total Value:</strong> ₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Bank UTR / Transaction Ref *</label>
                <input
                  id="payUtrInput"
                  type="text"
                  required
                  placeholder="e.g. NEFT/IB/2026/99812"
                  value="NEFT/IB/2026/99812"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Payment Mode *</label>
                <select id="payModeInput" class="w-full border border-slate-300 rounded-lg p-2 font-semibold">
                  <option value="NEFT / RTGS" selected>NEFT / RTGS (Online Bank Transfer)</option>
                  <option value="IMPS">IMPS Immediate Payment</option>
                  <option value="Cheque / DD">Cheque / Demand Draft</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Amount Received (₹) *</label>
                <input
                  id="payAmountInput"
                  type="number"
                  required
                  value="${defaultAmount}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-emerald-900 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Date of Receipt *</label>
                <input
                  id="payDateInput"
                  type="date"
                  required
                  value="${new Date().toISOString().split('T')[0]}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div class="bg-slate-50 p-3 rounded-lg border text-[11px] text-slate-700">
              <p><strong>Credited to:</strong> Indian Bank, Barur Branch | Current A/C: <span class="font-mono font-bold text-blue-900">6662833298</span></p>
              <p class="text-[10px] text-slate-500 mt-1">Confirming payment will automatically post a Receipt Voucher (F6) into Tally Accounts.</p>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeConfirmPaymentModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-check"></i>
                <span>Confirm Payment & Post F6 Receipt</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 11: GENERATE OFFICIAL GST TAX INVOICE
  // -------------------------------------------------------------
  if (isTaxInvoiceModalOpen) {
    const so = salesOrders.find(it => it.id === taxInvoiceTargetSOId) || {};
    const defaultInvNo = 'ELC/INV/2026-27/' + (so.soNumber ? so.soNumber.split('/').pop() : '0048');
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-file-invoice-dollar text-purple-600"></i>
                <span>Generate Official GST Tax Invoice</span>
              </h3>
              <p class="text-xs text-slate-500">Accounts User • Issue Tax Invoice with 18% GST and post F8 Sales Voucher in Tally</p>
            </div>
            <button onclick="closeCreateTaxInvoiceModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitCreateTaxInvoice(event)" class="space-y-3.5 text-xs">
            <div class="bg-purple-50 p-3 rounded-lg border border-purple-200 text-purple-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Sales Order:</strong> <span class="font-mono font-bold">${so.soNumber || ''}</span></span>
                <span class="px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded font-bold text-[10px]">Payment Confirmed ✓</span>
              </div>
              <p><strong>Customer:</strong> ${so.customerName || ''}</p>
              <p><strong>Customer GSTIN:</strong> <span class="font-mono font-bold">${so.customerGstin || ''}</span></p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">GST Tax Invoice Number *</label>
                <input
                  id="taxInvNumberInput"
                  type="text"
                  required
                  value="${defaultInvNo}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-purple-950 focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Invoice Date *</label>
                <input
                  id="taxInvDateInput"
                  type="date"
                  required
                  value="${new Date().toISOString().split('T')[0]}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div class="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5 font-mono text-[11px]">
              <div class="flex justify-between text-slate-700">
                <span>Taxable Subtotal (HSN 85372000):</span>
                <strong>₹${(so.subtotal || 0).toLocaleString('en-IN')}.00</strong>
              </div>
              <div class="flex justify-between text-slate-600">
                <span>CGST @ 9%:</span>
                <span>₹${(so.cgst || 0).toLocaleString('en-IN')}.00</span>
              </div>
              <div class="flex justify-between text-slate-600">
                <span>SGST @ 9%:</span>
                <span>₹${(so.sgst || 0).toLocaleString('en-IN')}.00</span>
              </div>
              <div class="flex justify-between text-slate-900 border-t pt-1 font-bold text-xs">
                <span>Total Tax Invoice Value:</span>
                <span class="text-purple-900">₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00</span>
              </div>
            </div>

            <div class="text-[10px] text-slate-500 flex items-center space-x-1.5">
              <i class="fa-solid fa-circle-info text-blue-500"></i>
              <span>Will post F8 Sales Register Voucher in Tally and notify Sales Coordinator to coordinate material check with Stores.</span>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeCreateTaxInvoiceModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-file-invoice-dollar"></i>
                <span>Issue Tax Invoice & Post to Tally</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 12: CREATE DISPATCH REQUEST (DR)
  // -------------------------------------------------------------
  if (isDRModalOpen) {
    const so = salesOrders.find(it => it.id === drTargetSOId) || {};
    const defaultDRNo = 'ELC/DR/2026-27/' + (so.soNumber ? so.soNumber.split('/').pop() : '0048');
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-truck-fast text-purple-600"></i>
                <span>Create Dispatch Request (DR)</span>
              </h3>
              <p class="text-xs text-slate-500">Sales Coordinator • Route package details to Logistics Desk (Murugan V)</p>
            </div>
            <button onclick="closeCreateDRModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitCreateDR(event)" class="space-y-3.5 text-xs">
            <div class="bg-purple-50 p-3 rounded-lg border border-purple-200 text-purple-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Sales Order:</strong> <span class="font-mono font-bold">${so.soNumber || ''}</span></span>
                <span class="px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded font-bold text-[10px]">Materials Available ✓</span>
              </div>
              <p><strong>Customer:</strong> ${so.customerName || ''}</p>
              <p><strong>Delivery Location:</strong> ${so.shippingAddress || ''}</p>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Dispatch Request Number *</label>
              <input
                id="drNumberInput"
                type="text"
                required
                value="${defaultDRNo}"
                class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Consignment Packaging *</label>
                <input
                  id="drPackagesInput"
                  type="text"
                  required
                  value="1 Heavy Wooden Crate (1800x800x2000 mm)"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Total Weight *</label>
                <input
                  id="drWeightInput"
                  type="text"
                  required
                  value="450 kg (Approx)"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Special Handling Instructions</label>
              <textarea
                id="drInstructionsInput"
                rows="2"
                class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-purple-500 text-slate-700"
              >Fragile microprocessor controllers & capacitor bank. Keep upright, tarp covered. Require crane/forklift unloading.</textarea>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeCreateDRModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-dolly"></i>
                <span>Submit to Logistics Desk</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 13: LOGISTICS DISPATCH & LR DOCUMENT UPLOAD
  // -------------------------------------------------------------
  if (isLogisticsModalOpen) {
    const so = salesOrders.find(it => it.id === logisticsTargetSOId) || {};
    const dr = so.dispatchRequest || {};
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200 max-h-[90vh] overflow-y-auto">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-truck-front text-blue-600"></i>
                <span>Logistics Dispatch & Lorry Receipt (LR) Details</span>
              </h3>
              <p class="text-xs text-slate-500">Logistics Desk • Record transport booking, vehicle, driver & upload LR document</p>
            </div>
            <button onclick="closeLogisticsDispatchModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitLogisticsDispatch(event)" class="space-y-3.5 text-xs">
            <div class="bg-blue-50 p-3 rounded-lg border border-blue-200 text-blue-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Dispatch Request:</strong> <span class="font-mono font-bold">${dr.drNumber || ''}</span></span>
                <span class="font-mono text-slate-600">${dr.packages || '1 Crate'} (${dr.weight || '450 kg'})</span>
              </div>
              <p><strong>Destination:</strong> ${so.shippingAddress || ''}</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Transporter Name *</label>
                <input
                  id="logTransporterInput"
                  type="text"
                  required
                  value="VRL Logistics Ltd"
                  class="w-full border border-slate-300 rounded-lg p-2 font-semibold text-slate-900 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Vehicle / Truck Number *</label>
                <input
                  id="logVehicleInput"
                  type="text"
                  required
                  value="TN 70 AZ 4591"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Lorry Receipt (LR / CN) Number *</label>
                <input
                  id="logLrNumberInput"
                  type="text"
                  required
                  value="LR/VRL/2026/88410"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-blue-900 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">LR Date *</label>
                <input
                  id="logLrDateInput"
                  type="date"
                  required
                  value="${new Date().toISOString().split('T')[0]}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Driver Name *</label>
                <input
                  id="logDriverNameInput"
                  type="text"
                  required
                  value="Mr. M. Kumar"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Driver Mobile Number *</label>
                <input
                  id="logDriverPhoneInput"
                  type="text"
                  required
                  value="9443188720"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">E-Way Bill Number *</label>
              <input
                id="logEwayBillInput"
                type="text"
                required
                value="1814 9920 4812"
                class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Attach Lorry Receipt (LR / Consignment Note) Document *</label>
              <div class="border-2 border-dashed border-slate-300 rounded-lg p-3 text-center bg-slate-50 space-y-2">
                <input
                  type="file"
                  id="lrFileInput"
                  accept=".pdf,image/*"
                  onchange="handleLRFileUpload(event)"
                  class="hidden"
                />
                <div class="flex items-center justify-center space-x-2">
                  <button
                    type="button"
                    onclick="document.getElementById('lrFileInput').click()"
                    class="px-3 py-1.5 bg-slate-700 hover:bg-slate-800 text-white rounded text-xs font-bold"
                  >
                    <i class="fa-solid fa-cloud-arrow-up mr-1"></i> Choose File
                  </button>
                  <button
                    type="button"
                    onclick="attachSampleLRFile('LR_VRL_LOGISTICS_88410.pdf', '185 KB')"
                    class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold"
                  >
                    📎 Attach Sample LR PDF (185 KB)
                  </button>
                </div>
                <div id="lrFileAttachmentTag" class="flex justify-center pt-1">
                  <span class="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-lg font-bold border border-emerald-300 flex items-center space-x-1.5">
                    <i class="fa-solid fa-paperclip text-emerald-600"></i>
                    <span>${attachedLRFileName} (${attachedLRFileSize})</span>
                    <span class="text-emerald-600 ml-1">✓ Attached</span>
                  </span>
                </div>
              </div>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeLogisticsDispatchModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-truck"></i>
                <span>Submit Dispatch Details & Hand over to Coordinator</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 14: SHARE DISPATCH & LR WITH CUSTOMER IN MAIL
  // -------------------------------------------------------------
  if (isShareDispatchModalOpen) {
    const so = salesOrders.find(it => it.id === shareDispatchTargetSOId) || {};
    const log = so.logisticsDispatch || {};
    const inv = so.taxInvoice || {};
    const defaultSubject = 'Consignment Dispatched & Lorry Receipt (LR #' + (log.lrNumber || '') + '): ' + so.soNumber + ' | FQ ELECTCARE GLOBAL SOLUTIONS';
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-paper-plane text-emerald-600"></i>
                <span>Share Dispatch & Tracking Details with Customer</span>
              </h3>
              <p class="text-xs text-slate-500">Sales Coordinator • Email LR document, driver contact, vehicle & Tax Invoice to client</p>
            </div>
            <button onclick="closeShareDispatchModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitShareDispatch(event)" class="space-y-3.5 text-xs">
            <div class="bg-emerald-50 p-3 rounded-lg border border-emerald-200 text-emerald-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Consignment:</strong> <span class="font-mono font-bold">${so.soNumber || ''}</span></span>
                <span class="font-mono font-bold text-blue-900">LR #${log.lrNumber || ''}</span>
              </div>
              <p><strong>Transporter:</strong> ${log.transporter || ''} (Truck: ${log.vehicleNo || ''})</p>
              <p><strong>Driver:</strong> ${log.driverName || ''} (+91 ${log.driverPhone || ''})</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">To (Client Email) *</label>
                <input
                  id="dispMailTo"
                  type="email"
                  required
                  value="${so.email || ''}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">CC Email(s)</label>
                <input
                  type="text"
                  value="logistics@svgelectric.com, venugopal@svgelectric.com"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Subject *</label>
              <input
                id="dispMailSubject"
                type="text"
                required
                value="${defaultSubject}"
                class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Message Body *</label>
              <textarea
                rows="4"
                class="w-full border border-slate-300 rounded-lg p-2 font-sans focus:outline-none focus:border-emerald-500 text-slate-700"
              >Dear ${so.contactPerson || 'Customer'},

Greetings from FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED.
We are pleased to inform you that your consignment against Sales Order ${so.soNumber || ''} (PO #${so.poNumber || ''}) has been dispatched from our Hosur Works.

• Transporter: ${log.transporter || 'VRL Logistics Ltd'}
• Vehicle / Truck No: ${log.vehicleNo || ''}
• Lorry Receipt (LR) No: ${log.lrNumber || ''} dated ${log.lrDate || ''}
• Driver Contact: ${log.driverName || ''} (+91 ${log.driverPhone || ''})
• E-Way Bill Number: ${log.ewayBill || ''}
• Tax Invoice Ref: ${inv.invoiceNumber || 'ELC/INV/2026-27/0048'}

Expected delivery at your site: 24 - 48 Hours.
Please find attached copies of the Lorry Receipt (LR) and official GST Tax Invoice.

Kindly arrange necessary unloading equipment (crane/forklift) upon vehicle arrival at your works.

Warm regards,
Karthikeyan M | Sales & Service Coordinator
FQ ELECTCARE GLOBAL SOLUTIONS PVT LTD</textarea>
            </div>

            <div class="bg-slate-50 p-2.5 rounded-lg border space-y-1">
              <div class="flex items-center space-x-2 text-[11px] text-slate-700">
                <i class="fa-solid fa-paperclip text-emerald-600"></i>
                <span class="font-bold">Attached Documents:</span>
                <span class="font-mono text-slate-900 font-bold">${log.attachedDoc || 'LR_DOCUMENT.pdf'}</span>
                <span>&</span>
                <span class="font-mono text-slate-900 font-bold">${inv.attachedPdf || 'ELC-INV-DOC.pdf'}</span>
              </div>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeShareDispatchModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-paper-plane"></i>
                <span>Email Tracking & LR to Customer</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }
"""

    code = code[:idx] + new_modals + code[idx:]
    print("[OK] Injected all 7 new industrial dispatch & invoicing modals!")

    with open(path, 'w', encoding='utf-8') as f:
        f.write(code)

if __name__ == '__main__':
    main()
