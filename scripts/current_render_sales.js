function renderSales() {
  if (previewQuoteId) {
    const q = salesQuotations.find(it => it.id === previewQuoteId) || salesQuotations[0];
    return `
      <div class="space-y-4">
        <div class="flex justify-between items-center bg-slate-900 text-white p-3 rounded-lg no-print">
          <span class="text-xs font-bold">Printable 2-Page Quotation Format: ${q.quotationNumber}</span>
          <div class="flex space-x-2">
            <button onclick="window.print()" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold shadow">🖨️ Print Quotation</button>
            <button onclick="closeQuotePrintPreview()" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-bold">✕ Close Preview</button>
          </div>
        </div>

        <div class="bg-white border border-slate-300 p-8 shadow-sm space-y-4 text-xs font-sans">
          <div class="border-b-2 border-slate-900 pb-3 flex justify-between items-start">
            <div>
              <h1 class="text-xl font-black text-slate-900 uppercase tracking-tight">${COMPANY.name}</h1>
              <p class="text-[11px] font-bold text-slate-600">${COMPANY.subtitle}</p>
              <p class="text-[10px] text-slate-500 mt-1">Works: ${COMPANY.worksAddress}</p>
              <p class="text-[10px] text-slate-500">Phone: ${COMPANY.phones} | Email: ${COMPANY.emails}</p>
            </div>
            <div class="text-right text-[10px] font-mono text-slate-700">
              <p><strong>GSTIN:</strong> ${COMPANY.gstin}</p>
              <p><strong>PAN:</strong> ${COMPANY.pan}</p>
              <p><strong>CIN:</strong> ${COMPANY.cin}</p>
              <p class="text-blue-800 font-bold mt-1">ISO 9001:2015 Certified</p>
            </div>
          </div>

          <div class="flex justify-between items-center text-xs border-b border-slate-200 pb-2">
            <p><strong>Ref No:</strong> <span class="font-mono text-blue-900 font-bold">${q.quotationNumber}</span></p>
            <p><strong>Date:</strong> ${q.date}</p>
          </div>

          <div class="bg-slate-50 p-3 rounded border border-slate-200">
            <p class="font-bold text-slate-900 uppercase">To:</p>
            <p class="font-bold text-slate-900 text-sm">${q.customerName}</p>
            <p class="text-slate-700">${q.siteAddress}</p>
            <p class="text-slate-600"><strong>Attn:</strong> ${q.contactPerson} | <strong>Mobile:</strong> +91 ${q.phone} | <strong>GSTIN:</strong> ${q.gstin}</p>
          </div>

          <div class="bg-blue-50/50 p-2 border-l-4 border-blue-600 text-xs">
            <strong>Subject:</strong> ${q.subject}
          </div>

          <div>
            <p class="font-bold text-slate-900 uppercase text-xs mb-1.5">Schedule of Supply & Technical Estimation:</p>
            <table class="w-full text-left text-xs border-collapse border border-slate-300">
              <thead class="bg-slate-100 font-bold text-slate-800">
                <tr class="border-b border-slate-300">
                  <th class="p-2 border-r text-center w-12">S.No</th>
                  <th class="p-2 border-r">Description of Materials / Scope</th>
                  <th class="p-2 border-r text-center w-24">HSN / SAC</th>
                  <th class="p-2 border-r text-center w-16">Qty</th>
                  <th class="p-2 border-r text-center w-16">UOM</th>
                  <th class="p-2 border-r text-right w-28">Rate (₹)</th>
                  <th class="p-2 text-right w-32">Amount (₹)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${q.items.map(it => `
                  <tr>
                    <td class="p-2 text-center border-r font-mono">${it.itemNo}</td>
                    <td class="p-2 border-r font-medium text-slate-900">${it.description}</td>
                    <td class="p-2 text-center border-r font-mono text-slate-600">${it.hsnCode}</td>
                    <td class="p-2 text-center border-r font-bold">${it.qty}</td>
                    <td class="p-2 text-center border-r">${it.uom}</td>
                    <td class="p-2 text-right border-r font-mono">₹${it.rate.toLocaleString('en-IN')}.00</td>
                    <td class="p-2 text-right font-mono font-bold">₹${it.amount.toLocaleString('en-IN')}.00</td>
                  </tr>
                `).join('')}
              </tbody>
              <tfoot class="border-t-2 border-slate-400 bg-slate-50 font-bold">
                <tr>
                  <td colspan="6" class="p-2 text-right border-r">Subtotal Taxable Value:</td>
                  <td class="p-2 text-right font-mono">₹${q.subtotal.toLocaleString('en-IN')}.00</td>
                </tr>
                ${!q.isInterstate ? `
                  <tr>
                    <td colspan="6" class="p-2 text-right border-r text-slate-600">Add: CGST @ 9%:</td>
                    <td class="p-2 text-right font-mono text-slate-700">₹${q.cgst.toLocaleString('en-IN')}.00</td>
                  </tr>
                  <tr>
                    <td colspan="6" class="p-2 text-right border-r text-slate-600">Add: SGST @ 9%:</td>
                    <td class="p-2 text-right font-mono text-slate-700">₹${q.sgst.toLocaleString('en-IN')}.00</td>
                  </tr>
                ` : `
                  <tr>
                    <td colspan="6" class="p-2 text-right border-r text-slate-600">Add: IGST @ 18%:</td>
                    <td class="p-2 text-right font-mono text-slate-700">₹${q.igst.toLocaleString('en-IN')}.00</td>
                  </tr>
                `}
                <tr class="text-sm bg-blue-50/50">
                  <td colspan="6" class="p-2 text-right border-r text-slate-900 font-black uppercase">Grand Total (Inclusive of GST):</td>
                  <td class="p-2 text-right font-mono text-blue-900 font-black">₹${q.grandTotal.toLocaleString('en-IN')}.00</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div class="border-t border-slate-300 pt-3 space-y-2 text-[11px] text-slate-700">
            <p class="font-bold text-slate-900 uppercase">Commercial Terms & Conditions:</p>
            <div class="grid grid-cols-2 gap-2">
              <div><strong>1. Delivery Period:</strong> ${q.deliveryPeriod} from the date of confirmed PO.</div>
              <div><strong>2. Payment Terms:</strong> ${q.paymentTerms}.</div>
              <div><strong>3. Quotation Validity:</strong> ${q.validityDays} from quotation date.</div>
              <div><strong>4. Freight & Handling:</strong> Customer Scope / To Pay basis unless specified.</div>
              <div><strong>5. Warranty Clause:</strong> 12 Months from commissioning against manufacturing defects.</div>
              <div><strong>6. Bank Details:</strong> ${COMPANY.bank}.</div>
            </div>

            <div class="pt-6 flex justify-between items-end border-t border-slate-200 mt-4">
              <div class="text-[10px] text-slate-500">
                <p>Customer Acceptance Signature & Stamp:</p>
                <div class="h-10"></div>
                <p>Name & Designation: _______________________</p>
              </div>
              <div class="text-right">
                <p class="font-bold text-slate-900 uppercase">For ${COMPANY.name}</p>
                <div class="h-10 flex items-center justify-end">
                  <span class="font-serif italic text-blue-900 font-bold text-xs">[Venugopal S]</span>
                </div>
                <p class="font-bold text-slate-900">Venugopal S</p>
                <p class="text-[10px] text-slate-500">Managing Director / CEO</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 gap-3">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-blue-800 rounded-full">Module 2: Sales</span>
            <span class="text-xs font-semibold text-slate-500">Quotation Approval Matrix & IWO Pipeline</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">2-Page Quotation Engineering & Pipeline</h2>
          <p class="text-xs text-slate-600 mt-0.5">Approve, Revise, Reject Matrix with Sales User Intimation & IWO Creation</p>
        </div>
        <button onclick="openCreateQuoteModal()" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center space-x-2">
          <i class="fa-solid fa-plus text-sm"></i>
          <span>+ Create New Quotation</span>
        </button>
      </div>

      <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
              <th class="p-3">Quotation Ref</th>
              <th class="p-3">Customer & Location</th>
              <th class="p-3">Date</th>
              <th class="p-3">Scope / Subject</th>
              <th class="p-3 text-right">Grand Total (₹)</th>
              <th class="p-3 text-center">Status</th>
              <th class="p-3 text-center">Approval Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${salesQuotations.map(q => `
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="p-3 font-mono font-bold text-blue-900">${q.quotationNumber}</td>
                <td class="p-3">
                  <strong class="text-slate-900 block">${q.customerName}</strong>
                  <span class="text-slate-500 text-[11px]">${q.contactPerson} • +91 ${q.phone}</span>
                </td>
                <td class="p-3 font-mono text-slate-600 whitespace-nowrap">${q.date}</td>
                <td class="p-3 text-slate-700 max-w-xs truncate" title="${q.subject}">
                  <span class="block truncate">${q.subject}</span>
                  ${q.revisionNotes ? `<span class="inline-block mt-0.5 px-2 py-0.5 bg-amber-50 text-amber-800 text-[10px] rounded border border-amber-200">Revision Notes: "${q.revisionNotes}"</span>` : ''}
                  ${q.rejectionReason ? `<span class="inline-block mt-0.5 px-2 py-0.5 bg-rose-50 text-rose-800 text-[10px] rounded border border-rose-200">Rejected: "${q.rejectionReason}"</span>` : ''}
                </td>
                <td class="p-3 text-right font-mono font-black text-slate-900">₹${q.grandTotal.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-center">
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    q.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800' :
                    q.status === 'REVISION_REQUESTED' ? 'bg-amber-100 text-amber-900 border border-amber-300 font-black' :
                    q.status === 'REJECTED' ? 'bg-rose-100 text-rose-800 border border-rose-300' :
                    q.status === 'CLIENT_APPROVED' ? 'bg-blue-100 text-blue-800' :
                    q.status === 'IWO_CREATED' ? 'bg-purple-100 text-purple-800' :
                    'bg-amber-100 text-amber-800 animate-pulse'
                  }">
                    ${q.status.replace(/_/g, ' ')}
                  </span>
                </td>
                <td class="p-3 text-center">
                  <div class="flex items-center justify-center space-x-1.5 flex-wrap gap-y-1">
                    ${q.status === 'PENDING_SALES_MANAGER_APPROVAL' ? `
                      <button onclick="approveQuotationAsManager('${q.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs" title="Approve Quotation">✓ Approve</button>
                      <button onclick="openRevisionModal('${q.id}')" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[11px] shadow-xs" title="Request Revision">⚠️ Revise</button>
                      <button onclick="openRejectModal('${q.id}')" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded text-[11px] shadow-xs" title="Reject Quotation">✕ Reject</button>
                    ` : ''}

                    ${q.status === 'REVISION_REQUESTED' ? `
                      <button onclick="openEditResubmitQuote('${q.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                        <i class="fa-solid fa-pen-to-square"></i>
                        <span>Edit & Resubmit</span>
                      </button>
                    ` : ''}

                    ${q.status === 'APPROVED' ? `
                      <button onclick="markQuotationClientApproved('${q.id}')" class="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs">✓ Client PO Won</button>
                    ` : ''}

                    ${q.status === 'CLIENT_APPROVED' ? `
                      <button onclick="createIWOFromQuote('${q.id}')" class="px-2.5 py-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                        <i class="fa-solid fa-gears"></i>
                        <span>⚙️ Create IWO</span>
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
    </div>
  `;
}

