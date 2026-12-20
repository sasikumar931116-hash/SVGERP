import os
import sys

def main():
    source_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    with open(source_path, 'r', encoding='utf-8') as f:
        code = f.read()

    target_marker = "  container.innerHTML = modalHtml;\n}"

    if target_marker not in code:
        print("[FAIL] target_marker not found in client_app.js!")
        return

    idx = code.find(target_marker)

    new_modals_code = r"""
  // -------------------------------------------------------------
  // MODAL 4: SHARE QUOTATION IN MAIL
  // -------------------------------------------------------------
  if (isShareEmailModalOpen) {
    const q = salesQuotations.find(it => it.id === shareEmailTargetQuoteId) || {};
    const defaultSubject = 'Official Quotation: ' + (q.quotationNumber || '') + ' - ' + (q.subject || '') + ' | FQ ELECTCARE GLOBAL SOLUTIONS';
    const attachName = (q.quotationNumber || 'ELC-QTN').replace(/\//g, '-') + '.pdf';
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-envelope-open-text text-blue-600"></i>
                <span>Share Quotation with Customer in Mail</span>
              </h3>
              <p class="text-xs text-slate-500">Dispatch approved techno-commercial quotation directly to client</p>
            </div>
            <button onclick="closeShareEmailModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitShareEmail(event)" class="space-y-3.5 text-xs">
            <div class="bg-blue-50/70 p-3 rounded-lg border border-blue-200 text-blue-900 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Quotation Ref:</strong> <span class="font-mono font-bold">${q.quotationNumber || ''}</span></span>
                <span class="px-2 py-0.5 bg-blue-200 text-blue-900 rounded font-bold text-[10px]">Version ${q.version || 1}</span>
              </div>
              <p><strong>Customer:</strong> ${q.customerName || ''} (${q.contactPerson || ''})</p>
              <p><strong>Grand Total:</strong> ₹${(q.grandTotal || 0).toLocaleString('en-IN')}.00 (Incl. 18% GST)</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">To (Client Email) *</label>
                <input
                  id="mailTo"
                  type="email"
                  required
                  value="${q.email || ''}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">CC Email(s)</label>
                <input
                  id="mailCc"
                  type="text"
                  value="sales@svgelectric.com, venugopal@svgelectric.com"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Email Subject *</label>
              <input
                id="mailSubject"
                type="text"
                required
                value="${defaultSubject}"
                class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Email Message Body *</label>
              <textarea
                id="mailBody"
                required
                rows="4"
                class="w-full border border-slate-300 rounded-lg p-2 font-sans focus:outline-none focus:border-blue-500 text-slate-700"
              >Dear ${q.contactPerson || 'Sir/Madam'},

Greetings from FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED.
Please find attached our official techno-commercial quotation for:
${q.subject || ''}

• Quotation Number: ${q.quotationNumber || ''} (Version ${q.version || 1})
• Total Value: ₹${(q.grandTotal || 0).toLocaleString('en-IN')}.00 (Incl. 18% GST)
• Delivery Period: ${q.deliveryPeriod || '3 - 4 Weeks'}
• Payment Terms: ${q.paymentTerms || '30% Advance, 70% against proforma'}

Kindly review the attached PDF and share your confirmed Purchase Order (PO) to initiate engineering & shop-floor scheduling.

Bank Details: Indian Bank, Barur Branch, A/C: 6662833298, IFSC: IDIB000B012.

Warm regards,
Sales & Engineering Team
FQ ELECTCARE GLOBAL SOLUTIONS PVT LTD
Phone: +91 88707 19804 / +91 63827 92780</textarea>
            </div>

            <div class="bg-slate-50 p-2.5 rounded-lg border flex items-center justify-between">
              <span class="font-semibold text-slate-700 flex items-center space-x-1.5">
                <i class="fa-solid fa-paperclip text-slate-500"></i>
                <span>Attached PDF:</span>
                <span class="font-mono text-blue-900 font-bold">${attachName} (180 KB)</span>
              </span>
              <span class="text-[10px] text-slate-500">System generated</span>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeShareEmailModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-paper-plane"></i>
                <span>Send Email to Customer & Log</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 5: CLIENT REVISION REQUEST (ADVANCES TO VERSION 2)
  // -------------------------------------------------------------
  if (isClientRevisionModalOpen) {
    const q = salesQuotations.find(it => it.id === clientRevisionTargetQuoteId) || {};
    const nextVer = (q.version || 1) + 1;
    const targetQuoteNo = (q.baseQuotationNumber || q.quotationNumber || '') + '-V' + nextVer;
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-amber-900 flex items-center space-x-2">
                <i class="fa-solid fa-rotate text-amber-600"></i>
                <span>Customer Requested Revision (Version ${nextVer})</span>
              </h3>
              <p class="text-xs text-slate-500">Record client revision notes. Quotation ID will advance to Version ${nextVer}.</p>
            </div>
            <button onclick="closeClientRevisionModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitClientRevision(event)" class="space-y-4 text-xs">
            <div class="bg-amber-50 p-3 rounded-lg border border-amber-200 text-amber-950 space-y-1.5">
              <div class="flex justify-between items-center">
                <span><strong>Current Quotation:</strong> <span class="font-mono font-bold">${q.quotationNumber || ''}</span></span>
                <span class="px-2 py-0.5 bg-amber-200 text-amber-900 font-bold rounded text-[10px]">V${q.version || 1}</span>
              </div>
              <div class="p-2 bg-white rounded border border-amber-300 flex justify-between items-center">
                <span class="text-slate-700 font-medium">New Quotation ID upon submission:</span>
                <span class="font-mono font-black text-amber-900 text-sm">${targetQuoteNo}</span>
              </div>
              <p><strong>Customer:</strong> ${q.customerName || ''}</p>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Customer Revision Notes & Commercial Feedback *</label>
              <textarea
                id="clientRevNotes"
                required
                rows="4"
                placeholder="e.g. Client requested 5% commercial discount on APFC panel, delivery timeline reduced to 2 weeks, and addition of spare fuses."
                class="w-full border border-slate-300 rounded-lg p-2.5 font-medium focus:outline-none focus:border-amber-500"
              ></textarea>
              <span class="text-[10px] text-slate-400 block mt-1">This will update the quotation to ${targetQuoteNo}, set status to REVISION_REQUESTED, and notify the Sales Executive for editing and manager re-approval.</span>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeClientRevisionModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-code-branch"></i>
                <span>Advance to Version ${nextVer} & Log</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 6: RECORD CLIENT PO & ATTACH PO FILE
  // -------------------------------------------------------------
  if (isRecordPOModalOpen) {
    const q = salesQuotations.find(it => it.id === recordPOTargetQuoteId) || {};
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-file-invoice text-emerald-600"></i>
                <span>Record Client Purchase Order (PO)</span>
              </h3>
              <p class="text-xs text-slate-500">Intake confirmed customer PO & attach scanned PO document</p>
            </div>
            <button onclick="closeRecordPOModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitCustomerPO(event)" class="space-y-3.5 text-xs">
            <div class="bg-emerald-50 p-3 rounded-lg border border-emerald-200 text-emerald-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Quotation:</strong> <span class="font-mono font-bold">${q.quotationNumber || ''}</span></span>
                <span class="px-2 py-0.5 bg-emerald-200 text-emerald-900 rounded font-bold text-[10px]">V${q.version || 1}</span>
              </div>
              <p><strong>Customer:</strong> ${q.customerName || ''}</p>
              <p><strong>Quoted Total:</strong> ₹${(q.grandTotal || 0).toLocaleString('en-IN')}.00</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Customer PO Number *</label>
                <input
                  id="custPoNumber"
                  type="text"
                  required
                  placeholder="e.g. PO/SSP/2026/8941"
                  value="PO/SSP/2026/8941"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">PO Date *</label>
                <input
                  id="custPoDate"
                  type="date"
                  required
                  value="${new Date().toISOString().split('T')[0]}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Confirmed PO Value (₹) *</label>
                <input
                  id="custPoValue"
                  type="number"
                  required
                  value="${q.grandTotal || 0}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Delivery Timeline as per PO</label>
                <input
                  id="custPoDelivery"
                  type="text"
                  value="${q.deliveryPeriod || '3 - 4 Weeks'}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Attach Customer PO Document (PDF / Scan) *</label>
              <div class="border-2 border-dashed border-slate-300 rounded-lg p-3 text-center bg-slate-50 space-y-2">
                <input
                  type="file"
                  id="poFileInput"
                  accept=".pdf,image/*"
                  onchange="handlePOFileUpload(event)"
                  class="hidden"
                />
                <div class="flex items-center justify-center space-x-2">
                  <button
                    type="button"
                    onclick="document.getElementById('poFileInput').click()"
                    class="px-3 py-1.5 bg-slate-700 hover:bg-slate-800 text-white rounded text-xs font-bold"
                  >
                    <i class="fa-solid fa-cloud-arrow-up mr-1"></i> Choose File
                  </button>
                  <button
                    type="button"
                    onclick="attachSamplePOFile('PO_SALEM_STEEL_8941.pdf', '245 KB')"
                    class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-bold"
                  >
                    📎 Attach Sample PO PDF (245 KB)
                  </button>
                </div>
                <div id="poFileAttachmentTag" class="flex justify-center pt-1">
                  <span class="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-lg font-bold border border-emerald-300 flex items-center space-x-1.5">
                    <i class="fa-solid fa-paperclip text-emerald-600"></i>
                    <span>${attachedPOFileName} (${attachedPOFileSize})</span>
                    <span class="text-emerald-600 ml-1">✓ Attached</span>
                  </span>
                </div>
              </div>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeRecordPOModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-check"></i>
                <span>Save Client PO & Proceed</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 7: SO COMPLIANCE CHECKLIST (CUSTOMER, BANK, GST)
  // -------------------------------------------------------------
  if (isSOChecklistModalOpen) {
    const so = salesOrders.find(it => it.id === soChecklistTargetSOId) || {};
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-4 border border-slate-200 max-h-[90vh] overflow-y-auto">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-clipboard-check text-blue-600"></i>
                <span>Sales Order Verification & Compliance Checklist</span>
              </h3>
              <p class="text-xs text-slate-500">Mandatory 3-point check before routing to Finance User (Srinivasan R) for sign-off</p>
            </div>
            <button onclick="closeSOChecklistModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitSOChecklist(event)" class="space-y-4 text-xs">
            <div class="bg-slate-50 p-3 rounded-xl border flex justify-between items-center">
              <div>
                <span class="text-slate-500 text-[11px]">Sales Order:</span>
                <span class="font-mono font-bold text-blue-900 text-sm ml-1">${so.soNumber || ''}</span>
                <span class="text-slate-400 mx-2">|</span>
                <span class="text-slate-500 text-[11px]">Quote:</span>
                <span class="font-mono font-medium ml-1">${so.quoteRef || ''}</span>
              </div>
              <div class="text-right">
                <span class="text-slate-500 text-[11px]">Order Value:</span>
                <span class="font-mono font-black text-emerald-800 text-sm ml-1">₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00</span>
              </div>
            </div>

            <!-- CHECK 1: CUSTOMER DETAILS -->
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
              <div class="flex items-center justify-between">
                <h4 class="font-bold text-slate-900 flex items-center space-x-2">
                  <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black">1</span>
                  <span>Customer Details & Delivery Location Verification</span>
                </h4>
                <label class="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" id="chkCustomerDetails" required class="w-4 h-4 text-emerald-600 rounded" checked />
                  <span class="font-bold text-emerald-800 text-[11px]">✓ Verified</span>
                </label>
              </div>
              <div class="bg-white p-3 rounded-lg border text-slate-700 grid grid-cols-2 gap-2 text-[11px]">
                <div><strong>Customer Name:</strong> ${so.customerName || ''}</div>
                <div><strong>Contact Person:</strong> ${so.contactPerson || ''} (+91 ${so.phone || ''})</div>
                <div class="col-span-2"><strong>Works / Shipping Address:</strong> ${so.shippingAddress || ''}</div>
                <div><strong>Email:</strong> ${so.email || ''}</div>
                <div><strong>Client PO Ref:</strong> ${so.poNumber || ''} dated ${so.poDate || ''}</div>
              </div>
            </div>

            <!-- CHECK 2: BANK DETAILS -->
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
              <div class="flex items-center justify-between">
                <h4 class="font-bold text-slate-900 flex items-center space-x-2">
                  <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black">2</span>
                  <span>Company Bank Details Verification (Indian Bank Barur)</span>
                </h4>
                <label class="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" id="chkBankDetails" required class="w-4 h-4 text-emerald-600 rounded" checked />
                  <span class="font-bold text-emerald-800 text-[11px]">✓ Verified</span>
                </label>
              </div>
              <div class="bg-white p-3 rounded-lg border text-slate-700 grid grid-cols-2 gap-2 text-[11px]">
                <div><strong>Bank Name:</strong> Indian Bank</div>
                <div><strong>Branch:</strong> Barur Branch, Krishnagiri Dt</div>
                <div><strong>Current A/C Number:</strong> <span class="font-mono font-bold text-blue-900">6662833298</span></div>
                <div><strong>IFSC Code:</strong> <span class="font-mono font-bold text-blue-900">IDIB000B012</span></div>
                <div class="col-span-2"><strong>Beneficiary:</strong> FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED</div>
              </div>
            </div>

            <!-- CHECK 3: GST DETAILS -->
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
              <div class="flex items-center justify-between">
                <h4 class="font-bold text-slate-900 flex items-center space-x-2">
                  <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black">3</span>
                  <span>GSTIN & Statutory Tax Compliance Verification</span>
                </h4>
                <label class="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" id="chkGstDetails" required class="w-4 h-4 text-emerald-600 rounded" checked />
                  <span class="font-bold text-emerald-800 text-[11px]">✓ Verified</span>
                </label>
              </div>
              <div class="bg-white p-3 rounded-lg border text-slate-700 grid grid-cols-2 gap-2 text-[11px]">
                <div><strong>Customer GSTIN:</strong> <span class="font-mono font-bold text-slate-900">${so.customerGstin || ''}</span> (Valid 15-char structure)</div>
                <div><strong>Company GSTIN:</strong> <span class="font-mono font-bold text-blue-900">${so.companyGstin || ''}</span></div>
                <div><strong>HSN Code:</strong> 85372000 (Electrical Control Panels)</div>
                <div><strong>Tax Breakdown:</strong> 18% GST (CGST: ₹${(so.cgst || 0).toLocaleString('en-IN')} + SGST: ₹${(so.sgst || 0).toLocaleString('en-IN')})</div>
                <div class="col-span-2 flex items-center space-x-2 text-slate-600">
                  <i class="fa-solid fa-paperclip text-emerald-600"></i>
                  <span>Attached PO Document:</span>
                  <span class="font-mono font-bold text-slate-900">${so.attachedFileName || 'PO_DOCUMENT.pdf'}</span>
                </div>
              </div>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeSOChecklistModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow flex items-center space-x-2">
                <i class="fa-solid fa-check-double"></i>
                <span>Verify All & Submit to Finance</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }
"""

    code = code[:idx] + new_modals_code + code[idx:]
    print("[OK] Injected all 4 new modals into renderModals!")

    with open(source_path, 'w', encoding='utf-8') as f:
        f.write(code)

if __name__ == '__main__':
    main()
