const fs = require('fs');
const path = require('path');

const clientAppPath = path.join(__dirname, '..', 'server', 'client_app.js');
let content = fs.readFileSync(clientAppPath, 'utf8');

// Modal renderers for SO Review, View PI, and View Tax Invoice
const modalsCode = `
  // -------------------------------------------------------------
  // MODAL: SALES ORDER DETAILED REVIEW FOR SALES COORDINATOR
  // -------------------------------------------------------------
  if (isSOReviewModalOpen) {
    const so = salesOrders.find(it => it.id === soReviewTargetSOId) || {};
    const linkedQuote = salesQuotations.find(q => q.id === so.quoteId || q.quotationNumber === so.quoteRef);
    modalHtml += \`
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col border border-slate-200 overflow-hidden">
          <div class="p-4 bg-slate-900 text-white flex justify-between items-center">
            <div class="flex items-center space-x-2">
              <i class="fa-solid fa-clipboard-check text-blue-400 text-lg"></i>
              <div>
                <h3 class="text-sm font-bold">Sales Order Verification & Technical Sign-off</h3>
                <p class="text-[11px] text-slate-300">Sales Coordinator • Verify customer KYC, attached PO, BOM specifications & commercial terms</p>
              </div>
            </div>
            <button onclick="closeSOReviewModal()" class="text-slate-400 hover:text-white font-bold text-lg">✕</button>
          </div>

          <div class="p-5 overflow-y-auto space-y-4 text-xs">
            <!-- Header Badges -->
            <div class="flex flex-wrap items-center justify-between gap-2 p-3 bg-blue-50/70 border border-blue-200 rounded-xl text-blue-950">
              <div>
                <span class="text-[10px] uppercase font-bold text-blue-700 tracking-wider">Sales Order Reference</span>
                <h4 class="text-base font-black font-mono text-slate-900">\${so.soNumber || ''}</h4>
              </div>
              <div class="text-right">
                <span class="text-[10px] text-slate-500">Order Date: <strong>\${so.date || ''}</strong></span>
                <span class="block px-2.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-300 mt-0.5">\${so.status || ''}</span>
              </div>
            </div>

            <!-- Customer KYC & PO Information -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <h5 class="font-bold text-slate-900 uppercase text-[10px] tracking-wider text-slate-500">Customer & Site Details</h5>
                <p class="font-bold text-slate-900 text-sm">\${so.customerName || ''}</p>
                <p class="text-slate-600">Contact: <strong>\${so.contactPerson || 'Purchasing Manager'}</strong> | Tel: \${so.phone || ''}</p>
                <p class="text-slate-600">Site/Billing: \${so.billingAddress || so.shippingAddress || ''}</p>
                <p class="text-slate-700 font-mono text-[11px] mt-1">GSTIN: <strong>\${so.customerGstin || '33AAACD8991P1Z8'}</strong> | PAN: <strong>\${so.customerPan || 'AAACD8991P'}</strong></p>
              </div>

              <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <h5 class="font-bold text-slate-900 uppercase text-[10px] tracking-wider text-slate-500">Customer Purchase Order (PO) Intake</h5>
                <p class="text-slate-700">Client PO Number: <strong class="font-mono text-blue-900 font-bold">\${so.poNumber || 'Not Logged'}</strong></p>
                <p class="text-slate-700">PO Date: <strong>\${so.poDate || so.date || ''}</strong> | PO Value: <strong>₹\${(so.poValue || so.grandTotal || 0).toLocaleString('en-IN')}.00</strong></p>
                <div class="mt-2 pt-2 border-t border-slate-200 flex items-center space-x-2">
                  <span class="text-slate-500 text-[11px]">Attached PO Document:</span>
                  <span class="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-300 rounded font-bold text-[11px] flex items-center space-x-1">
                    <i class="fa-solid fa-paperclip text-emerald-600"></i>
                    <span>\${so.attachedFileName || 'Customer_PO.pdf'}</span>
                    <span class="text-[9px] text-emerald-600 font-normal">(\${so.attachedFileSize || '245 KB'})</span>
                  </span>
                </div>
              </div>
            </div>

            <!-- Commercial Terms -->
            <div class="p-3 bg-amber-50/60 rounded-xl border border-amber-200 text-slate-800 space-y-1">
              <div class="flex justify-between items-center">
                <h5 class="font-bold text-amber-900 text-xs">Commercial Terms & Payment Conditions</h5>
                <span class="px-2 py-0.5 bg-amber-100 text-amber-900 rounded text-[10px] font-bold">Quotation Ref: \${so.quoteRef || ''}</span>
              </div>
              <p><strong>Payment Terms:</strong> <span class="text-blue-900 font-bold">\${so.paymentTerms || (linkedQuote ? linkedQuote.paymentTerms : '30% Advance, 70% against Proforma')}</span></p>
              <p><strong>Delivery Period:</strong> \${so.deliveryPeriod || '2 - 3 Weeks from advance remittance'}</p>
              <p><strong>Remittance Account:</strong> Indian Bank, Barur Branch (A/C: 6662833298, IFSC: IDIB000B012)</p>
            </div>

            <!-- BOM Line Items -->
            <div class="border border-slate-200 rounded-xl overflow-hidden">
              <div class="p-2.5 bg-slate-100 font-bold text-slate-800 text-[11px]">Bill of Materials (BOM) & Line Item Scope</div>
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-slate-50 border-b border-slate-200 text-slate-600 text-[10px] uppercase font-bold">
                  <tr>
                    <th class="p-2 w-10 text-center">#</th>
                    <th class="p-2">Item Description & Specifications</th>
                    <th class="p-2 w-20">HSN</th>
                    <th class="p-2 w-16 text-right">Qty</th>
                    <th class="p-2 w-14 text-center">UOM</th>
                    <th class="p-2 w-24 text-right">Unit Rate (₹)</th>
                    <th class="p-2 w-28 text-right">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  \${(so.items || []).map((it, idx) => \`
                    <tr class="hover:bg-slate-50">
                      <td class="p-2 text-center text-slate-400 font-mono">\${idx + 1}</td>
                      <td class="p-2 font-semibold text-slate-800">\${it.description}</td>
                      <td class="p-2 font-mono text-slate-500 text-[11px]">\${it.hsnCode || '85372000'}</td>
                      <td class="p-2 text-right font-mono font-bold">\${it.qty}</td>
                      <td class="p-2 text-center text-slate-500">\${it.uom || 'Nos'}</td>
                      <td class="p-2 text-right font-mono text-slate-600">\${(it.rate || 0).toLocaleString('en-IN')}.00</td>
                      <td class="p-2 text-right font-mono font-bold text-slate-900">\${(it.amount || 0).toLocaleString('en-IN')}.00</td>
                    </tr>
                  \`).join('')}
                </tbody>
                <tfoot class="bg-slate-50 border-t border-slate-200 font-bold text-slate-800">
                  <tr>
                    <td colspan="6" class="p-2 text-right">Taxable Subtotal:</td>
                    <td class="p-2 text-right font-mono">₹\${(so.subtotal || 0).toLocaleString('en-IN')}.00</td>
                  </tr>
                  <tr>
                    <td colspan="6" class="p-2 text-right text-slate-600 font-normal">GST (18% - CGST 9% + SGST 9% / IGST 18%):</td>
                    <td class="p-2 text-right font-mono text-slate-600 font-normal">₹\${((so.cgst || 0) + (so.sgst || 0) + (so.igst || 0)).toLocaleString('en-IN')}.00</td>
                  </tr>
                  <tr class="bg-blue-50/50 text-slate-900 text-sm">
                    <td colspan="6" class="p-2 text-right font-black">Grand Total (Inclusive of Taxes):</td>
                    <td class="p-2 text-right font-mono font-black text-blue-900">₹\${(so.grandTotal || 0).toLocaleString('en-IN')}.00</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <!-- Compliance Sign-off History -->
            <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-950 flex items-center justify-between text-xs">
              <div class="flex items-center space-x-2">
                <i class="fa-solid fa-circle-check text-emerald-600 text-base"></i>
                <div>
                  <span class="font-bold">Finance Verification Completed</span>
                  <p class="text-[11px] text-emerald-800">Approved by \${so.financeApprovedBy || 'Srinivasan R (Finance User)'} • KYC, PAN & 15-char GSTIN validated.</p>
                </div>
              </div>
              <span class="px-2 py-1 bg-emerald-200 text-emerald-900 rounded font-bold text-[10px]">Ready for Coordinator Sign-off</span>
            </div>
          </div>

          <div class="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
            <button onclick="closeSOReviewModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-white text-xs font-semibold">Close</button>
            <button onclick="coordinatorVerifySalesOrder('\${so.id}'); closeSOReviewModal();" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1.5">
              <i class="fa-solid fa-check"></i>
              <span>✓ Approve & Notify Accounts for Proforma Invoice</span>
            </button>
          </div>
        </div>
      </div>
    \`;
  }

  // -------------------------------------------------------------
  // MODAL: OFFICIAL PROFORMA INVOICE (PI) PREVIEW & PRINT
  // -------------------------------------------------------------
  if (isViewPIModalOpen) {
    const so = salesOrders.find(it => it.id === viewPITargetSOId) || {};
    const pi = so.proformaInvoice || {
      piNumber: 'ELC/PI/2026-27/' + (so.soNumber ? so.soNumber.split('/').pop() : '0048'),
      piDate: so.date || new Date().toISOString().split('T')[0],
      amount: so.grandTotal || 0,
      advanceRequired: Math.round((so.grandTotal || 0) * (parseAdvancePercentage(so.paymentTerms) / 100)),
      paymentTerms: so.paymentTerms || '30% Advance, 70% against Proforma',
      generatedBy: 'Accounts Department'
    };
    modalHtml += \`
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-slate-200 overflow-hidden">
          <div class="p-3.5 bg-slate-900 text-white flex justify-between items-center no-print">
            <div class="flex items-center space-x-2">
              <i class="fa-solid fa-file-invoice text-amber-400"></i>
              <span class="text-xs font-bold">Official Proforma Invoice: \${pi.piNumber}</span>
            </div>
            <div class="flex space-x-2">
              <button onclick="window.print()" class="px-3 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded text-xs font-bold shadow flex items-center space-x-1">
                <i class="fa-solid fa-print"></i>
                <span>Print Document</span>
              </button>
              <button onclick="closeViewPIModal()" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-bold">✕ Close</button>
            </div>
          </div>

          <div class="p-6 overflow-y-auto space-y-4 text-xs font-sans">
            <!-- Header Letterhead -->
            <div class="border-b-2 border-slate-900 pb-3 flex justify-between items-start">
              <div class="flex items-start space-x-4">
                <div class="flex flex-col">
                  <div class="flex items-baseline text-2xl font-black tracking-tight leading-none">
                    <span class="text-rose-600 font-extrabold tracking-tighter">Elect</span><span class="text-slate-900 font-bold tracking-tight">Care</span>
                  </div>
                  <div class="flex items-center space-x-1 mt-0.5">
                    <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
                    <span class="text-[7.5px] uppercase tracking-[0.2em] text-slate-500 font-bold">FEEL THE EXCELLENCE</span>
                    <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
                  </div>
                </div>
                <div class="border-l border-slate-300 pl-4">
                  <h1 class="text-sm font-black text-slate-900 uppercase tracking-tight">\${COMPANY.name}</h1>
                  <p class="text-[10px] font-bold text-slate-600"># 1/22 Perumal Kovil Street, Barur (Po), Krishnagiri (Dt) - 635201, Tamil Nadu, India.</p>
                  <p class="text-[9.5px] text-slate-500">Phone: \${COMPANY.phones} | Email: \${COMPANY.emails}</p>
                  <p class="text-[9.5px] text-slate-500">Works: \${COMPANY.worksAddress}</p>
                </div>
              </div>
              <div class="text-right text-[10px] font-mono text-slate-700 border-l border-slate-300 pl-4">
                <p><strong>GSTIN:</strong> \${COMPANY.gstin}</p>
                <p><strong>PAN:</strong> \${COMPANY.pan}</p>
                <p class="text-blue-800 font-bold mt-1">PROFORMA INVOICE</p>
              </div>
            </div>

            <!-- Document Meta Details -->
            <div class="grid grid-cols-2 gap-4 border-b border-slate-200 pb-3">
              <div>
                <p class="font-bold text-slate-900 uppercase text-[10px]">Billed To / Buyer:</p>
                <p class="font-bold text-slate-900 text-sm mt-0.5">\${so.customerName || 'Customer Client'}</p>
                <p class="text-slate-600">\${so.billingAddress || so.shippingAddress || 'Client Works, Tamil Nadu'}</p>
                <p class="text-slate-700 font-mono text-[11px] mt-1">Customer GSTIN: <strong>\${so.customerGstin || '33AAACD9999P1Z8'}</strong></p>
              </div>
              <div class="text-right font-mono text-xs space-y-1">
                <p><strong>PI No:</strong> <span class="text-blue-900 font-bold">\${pi.piNumber}</span></p>
                <p><strong>PI Date:</strong> \${pi.piDate || so.date}</p>
                <p><strong>Sales Order Ref:</strong> \${so.soNumber}</p>
                <p><strong>Customer PO Ref:</strong> \${so.poNumber || 'Confirmed'}</p>
              </div>
            </div>

            <!-- BOM Table -->
            <table class="w-full text-left text-xs border border-slate-300 border-collapse">
              <thead class="bg-slate-100 text-slate-700 font-bold border-b border-slate-300">
                <tr>
                  <th class="p-2 border-r border-slate-300 text-center w-10">#</th>
                  <th class="p-2 border-r border-slate-300">Description of Goods / Scope</th>
                  <th class="p-2 border-r border-slate-300 w-20">HSN</th>
                  <th class="p-2 border-r border-slate-300 text-right w-16">Qty</th>
                  <th class="p-2 border-r border-slate-300 text-center w-14">UOM</th>
                  <th class="p-2 border-r border-slate-300 text-right w-24">Rate (₹)</th>
                  <th class="p-2 text-right w-28">Amount (₹)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                \${(so.items || []).map((it, idx) => \`
                  <tr>
                    <td class="p-2 border-r border-slate-300 text-center text-slate-500">\${idx + 1}</td>
                    <td class="p-2 border-r border-slate-300 font-semibold text-slate-900">\${it.description}</td>
                    <td class="p-2 border-r border-slate-300 font-mono text-slate-600">\${it.hsnCode || '85372000'}</td>
                    <td class="p-2 border-r border-slate-300 text-right font-mono font-bold">\${it.qty}</td>
                    <td class="p-2 border-r border-slate-300 text-center text-slate-600">\${it.uom || 'Nos'}</td>
                    <td class="p-2 border-r border-slate-300 text-right font-mono">\${(it.rate || 0).toLocaleString('en-IN')}.00</td>
                    <td class="p-2 text-right font-mono font-bold text-slate-900">\${(it.amount || 0).toLocaleString('en-IN')}.00</td>
                  </tr>
                \`).join('')}
              </tbody>
              <tfoot class="bg-slate-50 border-t border-slate-300 font-bold">
                <tr>
                  <td colspan="6" class="p-2 text-right border-r border-slate-300">Taxable Subtotal:</td>
                  <td class="p-2 text-right font-mono">₹\${(so.subtotal || 0).toLocaleString('en-IN')}.00</td>
                </tr>
                <tr>
                  <td colspan="6" class="p-2 text-right border-r border-slate-300 text-slate-600 font-normal">GST (CGST 9% + SGST 9% / IGST 18%):</td>
                  <td class="p-2 text-right font-mono text-slate-600 font-normal">₹\${((so.cgst || 0) + (so.sgst || 0) + (so.igst || 0)).toLocaleString('en-IN')}.00</td>
                </tr>
                <tr class="bg-blue-50/70 text-slate-900 font-black">
                  <td colspan="6" class="p-2 text-right border-r border-slate-300">Grand Total:</td>
                  <td class="p-2 text-right font-mono text-blue-900">₹\${(so.grandTotal || 0).toLocaleString('en-IN')}.00</td>
                </tr>
                <tr class="bg-amber-50 text-amber-950 font-black">
                  <td colspan="6" class="p-2 text-right border-r border-slate-300">Advance Amount Payable Now:</td>
                  <td class="p-2 text-right font-mono text-amber-900">₹\${(pi.advanceRequired || Math.round((so.grandTotal || 0) * 0.3)).toLocaleString('en-IN')}.00</td>
                </tr>
              </tfoot>
            </table>

            <!-- Commercial Terms & Remittance Account -->
            <div class="grid grid-cols-2 gap-4 pt-2">
              <div class="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
                <p class="font-bold text-slate-900">Commercial Terms:</p>
                <p>1. Payment Terms: <strong>\${pi.paymentTerms || so.paymentTerms || '30% Advance, 70% against Proforma'}</strong></p>
                <p>2. Delivery Period: <strong>\${so.deliveryPeriod || '2 - 3 Weeks'}</strong></p>
                <p>3. Validity: <strong>30 Days</strong></p>
              </div>
              <div class="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
                <p class="font-bold text-slate-900">Remittance Bank Coordinates:</p>
                <p>Bank: <strong>Indian Bank</strong> | Branch: <strong>Barur Branch</strong></p>
                <p>Current A/C No: <strong class="font-mono text-blue-900">6662833298</strong></p>
                <p>IFSC Code: <strong class="font-mono text-blue-900">IDIB000B012</strong></p>
                <p>Beneficiary: <strong>FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED</strong></p>
              </div>
            </div>

            <!-- Footer Signatory -->
            <div class="pt-6 flex justify-between items-end border-t border-slate-200">
              <div class="text-[10px] text-slate-500">
                <p>This is a computer generated Proforma Invoice.</p>
                <p>Prepared by: \${pi.generatedBy || 'Accounts Department'}</p>
              </div>
              <div class="text-center">
                <p class="font-bold text-slate-900">For FQ ELECTCARE GLOBAL SOLUTIONS PVT LTD</p>
                <div class="h-10"></div>
                <p class="text-xs font-bold border-t border-slate-300 pt-1">Authorized Signatory</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    \`;
  }

  // -------------------------------------------------------------
  // MODAL: OFFICIAL GST TAX INVOICE PREVIEW & PRINT
  // -------------------------------------------------------------
  if (isViewTaxInvoiceModalOpen) {
    const so = salesOrders.find(it => it.id === viewTaxInvoiceTargetSOId) || {};
    const taxInv = so.taxInvoice || {
      invoiceNumber: 'ELC/INV/2026-27/' + (so.soNumber ? so.soNumber.split('/').pop() : '0048'),
      invoiceDate: so.date || new Date().toISOString().split('T')[0],
      amount: so.grandTotal || 0,
      ewayBillNumber: '331889410294',
      generatedBy: 'Accounts Department'
    };
    modalHtml += \`
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-slate-200 overflow-hidden">
          <div class="p-3.5 bg-slate-900 text-white flex justify-between items-center no-print">
            <div class="flex items-center space-x-2">
              <i class="fa-solid fa-receipt text-purple-400"></i>
              <span class="text-xs font-bold">Official GST Tax Invoice: \${taxInv.invoiceNumber}</span>
            </div>
            <div class="flex space-x-2">
              <button onclick="window.print()" class="px-3 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded text-xs font-bold shadow flex items-center space-x-1">
                <i class="fa-solid fa-print"></i>
                <span>Print Document</span>
              </button>
              <button onclick="closeViewTaxInvoiceModal()" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-bold">✕ Close</button>
            </div>
          </div>

          <div class="p-6 overflow-y-auto space-y-4 text-xs font-sans">
            <!-- Header Letterhead -->
            <div class="border-b-2 border-slate-900 pb-3 flex justify-between items-start">
              <div class="flex items-start space-x-4">
                <div class="flex flex-col">
                  <div class="flex items-baseline text-2xl font-black tracking-tight leading-none">
                    <span class="text-rose-600 font-extrabold tracking-tighter">Elect</span><span class="text-slate-900 font-bold tracking-tight">Care</span>
                  </div>
                  <div class="flex items-center space-x-1 mt-0.5">
                    <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
                    <span class="text-[7.5px] uppercase tracking-[0.2em] text-slate-500 font-bold">FEEL THE EXCELLENCE</span>
                    <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
                  </div>
                </div>
                <div class="border-l border-slate-300 pl-4">
                  <h1 class="text-sm font-black text-slate-900 uppercase tracking-tight">\${COMPANY.name}</h1>
                  <p class="text-[10px] font-bold text-slate-600"># 1/22 Perumal Kovil Street, Barur (Po), Krishnagiri (Dt) - 635201, Tamil Nadu, India.</p>
                  <p class="text-[9.5px] text-slate-500">Phone: \${COMPANY.phones} | Email: \${COMPANY.emails}</p>
                  <p class="text-[9.5px] text-slate-500">Works: \${COMPANY.worksAddress}</p>
                </div>
              </div>
              <div class="text-right text-[10px] font-mono text-slate-700 border-l border-slate-300 pl-4">
                <p><strong>GSTIN:</strong> \${COMPANY.gstin}</p>
                <p><strong>PAN:</strong> \${COMPANY.pan}</p>
                <p class="text-purple-800 font-black text-xs mt-1">TAX INVOICE</p>
                <p class="text-slate-500">(ORIGINAL FOR RECIPIENT)</p>
              </div>
            </div>

            <!-- Tax Invoice Metadata -->
            <div class="grid grid-cols-2 gap-4 border-b border-slate-200 pb-3">
              <div>
                <p class="font-bold text-slate-900 uppercase text-[10px]">Details of Receiver / Billed To:</p>
                <p class="font-bold text-slate-900 text-sm mt-0.5">\${so.customerName || 'Customer Client'}</p>
                <p class="text-slate-600">\${so.billingAddress || 'Client Works, Tamil Nadu'}</p>
                <p class="text-slate-700 font-mono text-[11px] mt-1">GSTIN: <strong>\${so.customerGstin || '33AAACD9999P1Z8'}</strong> | State Code: 33</p>
              </div>
              <div class="text-right font-mono text-xs space-y-1">
                <p><strong>Invoice No:</strong> <span class="text-purple-900 font-bold">\${taxInv.invoiceNumber}</span></p>
                <p><strong>Invoice Date:</strong> \${taxInv.invoiceDate || so.date}</p>
                <p><strong>E-Way Bill No:</strong> \${taxInv.ewayBillNumber || '331889410294'}</p>
                <p><strong>Customer PO:</strong> \${so.poNumber || 'Confirmed'}</p>
                <p><strong>Transporter / LR:</strong> \${so.logistics && so.logistics.lrNumber ? (so.logistics.transporterName + ' / ' + so.logistics.lrNumber) : 'VRL Logistics (LR: VRL-89412)'}</p>
              </div>
            </div>

            <!-- Tax Invoice Item Table -->
            <table class="w-full text-left text-xs border border-slate-300 border-collapse">
              <thead class="bg-slate-100 text-slate-700 font-bold border-b border-slate-300">
                <tr>
                  <th class="p-2 border-r border-slate-300 text-center w-10">#</th>
                  <th class="p-2 border-r border-slate-300">Description of Goods</th>
                  <th class="p-2 border-r border-slate-300 w-20">HSN</th>
                  <th class="p-2 border-r border-slate-300 text-right w-16">Qty</th>
                  <th class="p-2 border-r border-slate-300 text-center w-14">UOM</th>
                  <th class="p-2 border-r border-slate-300 text-right w-24">Rate (₹)</th>
                  <th class="p-2 text-right w-28">Taxable Value (₹)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                \${(so.items || []).map((it, idx) => \`
                  <tr>
                    <td class="p-2 border-r border-slate-300 text-center text-slate-500">\${idx + 1}</td>
                    <td class="p-2 border-r border-slate-300 font-semibold text-slate-900">\${it.description}</td>
                    <td class="p-2 border-r border-slate-300 font-mono text-slate-600">\${it.hsnCode || '85372000'}</td>
                    <td class="p-2 border-r border-slate-300 text-right font-mono font-bold">\${it.qty}</td>
                    <td class="p-2 border-r border-slate-300 text-center text-slate-600">\${it.uom || 'Nos'}</td>
                    <td class="p-2 border-r border-slate-300 text-right font-mono">\${(it.rate || 0).toLocaleString('en-IN')}.00</td>
                    <td class="p-2 text-right font-mono font-bold text-slate-900">\${(it.amount || 0).toLocaleString('en-IN')}.00</td>
                  </tr>
                \`).join('')}
              </tbody>
              <tfoot class="bg-slate-50 border-t border-slate-300 font-bold">
                <tr>
                  <td colspan="6" class="p-2 text-right border-r border-slate-300">Total Taxable Value:</td>
                  <td class="p-2 text-right font-mono">₹\${(so.subtotal || 0).toLocaleString('en-IN')}.00</td>
                </tr>
                <tr>
                  <td colspan="6" class="p-2 text-right border-r border-slate-300 text-slate-600 font-normal">Central Tax (CGST @ 9%):</td>
                  <td class="p-2 text-right font-mono text-slate-600 font-normal">₹\${(so.cgst || Math.round((so.subtotal || 0) * 0.09)).toLocaleString('en-IN')}.00</td>
                </tr>
                <tr>
                  <td colspan="6" class="p-2 text-right border-r border-slate-300 text-slate-600 font-normal">State Tax (SGST @ 9%):</td>
                  <td class="p-2 text-right font-mono text-slate-600 font-normal">₹\${(so.sgst || Math.round((so.subtotal || 0) * 0.09)).toLocaleString('en-IN')}.00</td>
                </tr>
                <tr class="bg-purple-50/70 text-slate-900 font-black text-sm">
                  <td colspan="6" class="p-2 text-right border-r border-slate-300">Total Invoice Value (in Figures):</td>
                  <td class="p-2 text-right font-mono text-purple-900">₹\${(so.grandTotal || 0).toLocaleString('en-IN')}.00</td>
                </tr>
              </tfoot>
            </table>

            <!-- Bank & Terms -->
            <div class="grid grid-cols-2 gap-4 pt-2">
              <div class="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
                <p class="font-bold text-slate-900">Payment Terms & Declaration:</p>
                <p>Terms: <strong>\${so.paymentTerms || 'Payment as agreed'}</strong></p>
                <p class="text-[10.5px] text-slate-600">We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.</p>
              </div>
              <div class="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
                <p class="font-bold text-slate-900">Electronic Bank Remittance:</p>
                <p>Bank: <strong>Indian Bank</strong> | Branch: <strong>Barur Branch, Krishnagiri</strong></p>
                <p>A/C No: <strong class="font-mono text-purple-900">6662833298</strong> | IFSC: <strong class="font-mono text-purple-900">IDIB000B012</strong></p>
              </div>
            </div>

            <!-- Signatory -->
            <div class="pt-6 flex justify-between items-end border-t border-slate-200">
              <div class="text-[10px] text-slate-500">
                <p>GST Compliant E-Invoice • Barur, Krishnagiri (Dt) - 635201</p>
                <p>Generated by: \${taxInv.generatedBy || 'Accounts Department'}</p>
              </div>
              <div class="text-center">
                <p class="font-bold text-slate-900">For FQ ELECTCARE GLOBAL SOLUTIONS PVT LTD</p>
                <div class="h-10"></div>
                <p class="text-xs font-bold border-t border-slate-300 pt-1">Authorized Signatory</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    \`;
  }
`;

const target = 'container.innerHTML = modalHtml;';
const idx = content.lastIndexOf(target);
if (idx !== -1) {
  content = content.slice(0, idx) + modalsCode + '\n  ' + content.slice(idx);
  fs.writeFileSync(clientAppPath, content, 'utf8');
  console.log('[✓] Successfully injected all 3 missing modals into renderModals()!');
} else {
  console.error('[!] Could not find target in client_app.js');
}
