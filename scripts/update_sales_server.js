const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../server/local_erp_server.js');
let code = fs.readFileSync(filePath, 'utf-8');

// 1. Add salesQuotations data store near crmLeads
const dataStoreInjection = `
    let salesQuotations = [
      {
        id: 'qt-0042',
        quotationNumber: 'ELC/QTN/2026-27/0042',
        date: '2026-05-20',
        customerName: 'Davangere Sugar Company Limited',
        contactPerson: 'Mr. Srinivassolapuri (DGM)',
        phone: '9845012345',
        email: 'srinivas@davangeresugar.com',
        gstin: '29AABCD1234E1Z5',
        siteAddress: 'Kukkuwada - 577525, Davangere Taluk & District, Karnataka.',
        subject: 'Supply of DCS800 Motherboard Card & On-site Centrifuge Parameter Reprogramming',
        status: 'APPROVED',
        approvedBy: 'Rajesh Nathan (Sales Manager)',
        deliveryPeriod: '1 - 2 Weeks',
        validityDays: '30 Days',
        paymentTerms: '100% Against Tax Invoice within 15 Days',
        isInterstate: false,
        subtotal: 53000,
        cgst: 4770,
        sgst: 4770,
        igst: 0,
        grandTotal: 62540,
        items: [
          { itemNo: 1, description: 'DCS800 Drive Controller Motherboard Card (SDCS-CON-H01)', hsnCode: '85049090', qty: 1, uom: 'Nos', rate: 38000, amount: 38000 },
          { itemNo: 2, description: 'On-site Field Service & Engineering Consultation', hsnCode: '9987', qty: 1, uom: 'Lumpsum', rate: 15000, amount: 15000 },
        ],
      },
      {
        id: 'qt-0045',
        quotationNumber: 'ELC/QTN/2026-27/0045',
        date: '2026-06-01',
        customerName: 'Ishaa Solution Industries',
        contactPerson: 'Mr. B. Ravichandran',
        phone: '9443218765',
        email: 'ravi@ishaasolution.com',
        gstin: '33AAIFI5432K1ZP',
        siteAddress: 'S.F. 102/3C, Shoolagiri Village & Post, Hosur (Tk), Krishnagiri Dt, Tamil Nadu - 635117',
        subject: 'Supply of ABB ACS560 12A VFD & Urgent Commissioning Support',
        status: 'CLIENT_APPROVED',
        approvedBy: 'Rajesh Nathan (Sales Manager)',
        deliveryPeriod: 'Ex-Stock / Immediate',
        validityDays: '15 Days',
        paymentTerms: '100% Advance Payment before Dispatch (Flow 3)',
        isInterstate: false,
        subtotal: 3900,
        cgst: 351,
        sgst: 351,
        igst: 0,
        grandTotal: 4602,
        items: [
          { itemNo: 1, description: 'VFD_ABB_ACS560-01-12A6-4 with Display', hsnCode: '85044010', qty: 1, uom: 'Nos', rate: 3400, amount: 3400 },
          { itemNo: 2, description: 'Freight & Express Handling Charges', hsnCode: '87055010', qty: 1, uom: 'Lumpsum', rate: 500, amount: 500 },
        ],
      },
      {
        id: 'qt-0048',
        quotationNumber: 'ELC/QTN/2026-27/0048',
        date: '2026-06-10',
        customerName: 'Salem Steel & Ferro Alloys',
        contactPerson: 'Mr. K. Perumal',
        phone: '9842109876',
        email: 'perumal@salemsteel.in',
        gstin: '33AABCS8891J1ZL',
        siteAddress: 'SIDCO Industrial Estate, Salem, Tamil Nadu - 636030',
        subject: 'Supply & Commissioning of 400kVAR Automatic Power Factor Capacitor (APFC) Panel',
        status: 'PENDING_SALES_MANAGER_APPROVAL',
        approvedBy: null,
        deliveryPeriod: '3 - 4 Weeks',
        validityDays: '30 Days',
        paymentTerms: '30% Advance, 70% Against Proforma before Dispatch',
        isInterstate: false,
        subtotal: 285000,
        cgst: 25650,
        sgst: 25650,
        igst: 0,
        grandTotal: 336300,
        items: [
          { itemNo: 1, description: '400kVAR APFC Panel with 12-Stage Microprocessor Controller, Detuned Reactor 7%', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 285000, amount: 285000 },
        ],
      },
    ];

    let quoteModalBOM = [
      { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
      { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 },
    ];

    let previewQuoteId = null;
    let isCreateQuoteModalOpen = false;
`;

if (!code.includes('let salesQuotations = [')) {
  code = code.replace('const crmLeads = [', dataStoreInjection + '\n    const crmLeads = [');
}

// 2. Add Quotation Handlers
const salesHandlers = `
    // -------------------------------------------------------------
    // QUOTATION BUILDER & WORKFLOW ACTIONS
    // -------------------------------------------------------------
    function openCreateQuoteModal() {
      isCreateQuoteModalOpen = true;
      renderContent();
    }

    function closeCreateQuoteModal() {
      isCreateQuoteModalOpen = false;
      renderContent();
    }

    function addQuoteBOMRow() {
      const nextNo = quoteModalBOM.length + 1;
      quoteModalBOM.push({
        itemNo: nextNo,
        description: 'Electrical Control Component / Spares',
        hsnCode: '85372000',
        qty: 1,
        uom: 'Nos',
        rate: 5000,
        amount: 5000,
      });
      renderContent();
    }

    function removeQuoteBOMRow(idx) {
      if (quoteModalBOM.length <= 1) {
        alert('Quotation must contain at least 1 line item.');
        return;
      }
      quoteModalBOM.splice(idx, 1);
      quoteModalBOM.forEach((it, i) => it.itemNo = i + 1);
      renderContent();
    }

    function updateQuoteRow(idx, field, val) {
      if (field === 'qty') quoteModalBOM[idx].qty = Number(val) || 1;
      else if (field === 'rate') quoteModalBOM[idx].rate = Number(val) || 0;
      else if (field === 'desc') quoteModalBOM[idx].description = val;
      else if (field === 'hsn') quoteModalBOM[idx].hsnCode = val;
      else if (field === 'uom') quoteModalBOM[idx].uom = val;
      quoteModalBOM[idx].amount = quoteModalBOM[idx].qty * quoteModalBOM[idx].rate;
      renderContent();
    }

    function saveNewQuotationSubmit(event) {
      if (event) event.preventDefault();
      const customer = document.getElementById('qCustName').value.trim();
      const contact = document.getElementById('qContact').value.trim();
      const phone = document.getElementById('qPhone').value.trim();
      const email = document.getElementById('qEmail').value.trim();
      const gstin = document.getElementById('qGstin').value.trim();
      const address = document.getElementById('qAddress').value.trim();
      const subject = document.getElementById('qSubject').value.trim();
      const isInter = document.getElementById('qIsInterstate').checked;
      const delivery = document.getElementById('qDelivery').value.trim();
      const validity = document.getElementById('qValidity').value.trim();
      const terms = document.getElementById('qTerms').value.trim();

      // Mobile check (strict 10 digits)
      if (!/^[6-9]\\d{9}$/.test(phone)) {
        alert('Validation Error: Mobile number must be exactly 10 numerical digits starting with 6-9! Provided: ' + phone);
        return;
      }

      // GSTIN check (if entered)
      if (gstin && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gstin)) {
        alert('Validation Error: GSTIN must match the standard 15-character format! (e.g. 33AAGCF3971J1ZH)');
        return;
      }

      let subtotal = 0;
      quoteModalBOM.forEach(it => subtotal += (it.qty * it.rate));
      const cgst = isInter ? 0 : Number((subtotal * 0.09).toFixed(2));
      const sgst = isInter ? 0 : Number((subtotal * 0.09).toFixed(2));
      const igst = isInter ? Number((subtotal * 0.18).toFixed(2)) : 0;
      const grandTotal = Number((subtotal + cgst + sgst + igst).toFixed(2));

      const nextNum = 'ELC/QTN/2026-27/' + String(salesQuotations.length + 42).padStart(4, '0');
      const newQuote = {
        id: 'qt-' + Date.now().toString().slice(-4),
        quotationNumber: nextNum,
        date: new Date().toISOString().split('T')[0],
        customerName: customer || 'Customer Client',
        contactPerson: contact || 'Plant Engineer',
        phone,
        email,
        gstin: gstin || '33AAACD9999P1Z8',
        siteAddress: address || 'Client Works, Tamil Nadu',
        subject: subject || 'Supply & Commissioning of Electrical Control Panel',
        status: 'PENDING_SALES_MANAGER_APPROVAL',
        approvedBy: null,
        deliveryPeriod: delivery || '2 - 3 Weeks',
        validityDays: validity || '30 Days',
        paymentTerms: terms || '100% Against Tax Invoice',
        isInterstate: isInter,
        subtotal,
        cgst,
        sgst,
        igst,
        grandTotal,
        items: JSON.parse(JSON.stringify(quoteModalBOM)),
      };

      salesQuotations.unshift(newQuote);
      isCreateQuoteModalOpen = false;
      alert('✓ Quotation ' + nextNum + ' created successfully! Dispatched to Sales Manager (Anandhan P) for Review & Approval.');
      renderContent();
    }

    function approveQuotationAsManager(qId) {
      const q = salesQuotations.find(item => item.id === qId);
      if (q) {
        q.status = 'APPROVED';
        q.approvedBy = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Anandhan P (Sales Manager)';
        alert('✓ Quotation ' + q.quotationNumber + ' approved by ' + q.approvedBy + '! Ready to send to Client.');
        renderContent();
      }
    }

    function markQuotationClientApproved(qId) {
      const q = salesQuotations.find(item => item.id === qId);
      if (q) {
        q.status = 'CLIENT_APPROVED';
        alert('✓ Client PO confirmed for ' + q.quotationNumber + '! Ready to generate Internal Work Order (IWO).');
        renderContent();
      }
    }

    function createIWOFromQuote(qId) {
      const q = salesQuotations.find(item => item.id === qId);
      if (q) {
        q.status = 'IWO_CREATED';
        alert('✓ Internal Work Order created for ' + q.quotationNumber + '! Material Requisition dispatched to Stores & Visit scheduled for Service Coordinator.');
        renderContent();
      }
    }

    function openQuotePrintPreview(qId) {
      previewQuoteId = qId;
      renderContent();
    }

    function closeQuotePrintPreview() {
      previewQuoteId = null;
      renderContent();
    }
`;

// Insert handlers before renderSales
if (!code.includes('function openCreateQuoteModal')) {
  code = code.replace('function renderSales() {', salesHandlers + '\n    function renderSales() {');
}

// 3. Complete renderSales implementation with UI and Modals
const newRenderSales = `function renderSales() {
      // If viewing printable quotation preview
      if (previewQuoteId) {
        const q = salesQuotations.find(item => item.id === previewQuoteId) || salesQuotations[0];
        return \`
          <div class="space-y-4">
            <div class="flex justify-between items-center bg-slate-900 text-white p-3 rounded-lg no-print">
              <span class="text-xs font-bold">Quotation Printable View: \${q.quotationNumber}</span>
              <div class="flex space-x-2">
                <button onclick="window.print()" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold shadow">
                  🖨️ Print Quotation (2-Page BOM)
                </button>
                <button onclick="closeQuotePrintPreview()" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-bold">
                  ✕ Close Preview
                </button>
              </div>
            </div>

            <!-- Page 1 of Quotation (Format matching QUOTATION FORMAT.pdf) -->
            <div class="bg-white border border-slate-300 p-8 shadow-sm space-y-4 text-xs font-sans">
              <!-- Letterhead -->
              <div class="border-b-2 border-slate-900 pb-3 flex justify-between items-start">
                <div>
                  <h1 class="text-xl font-black text-slate-900 uppercase tracking-tight">\${COMPANY.name}</h1>
                  <p class="text-[11px] font-bold text-slate-600">\${COMPANY.subtitle}</p>
                  <p class="text-[10px] text-slate-500 mt-1">Works: \${COMPANY.worksAddress}</p>
                  <p class="text-[10px] text-slate-500">Phone: \${COMPANY.phones} | Email: \${COMPANY.emails}</p>
                </div>
                <div class="text-right text-[10px] font-mono text-slate-700">
                  <p><strong>GSTIN:</strong> \${COMPANY.gstin}</p>
                  <p><strong>PAN:</strong> \${COMPANY.pan}</p>
                  <p><strong>CIN:</strong> \${COMPANY.cin}</p>
                  <p class="text-blue-800 font-bold mt-1">ISO 9001:2015 Certified</p>
                </div>
              </div>

              <!-- Ref & Date -->
              <div class="flex justify-between items-center text-xs border-b border-slate-200 pb-2">
                <p><strong>Ref No:</strong> <span class="font-mono text-blue-900 font-bold">\${q.quotationNumber}</span></p>
                <p><strong>Date:</strong> \${q.date}</p>
              </div>

              <!-- Customer Address Block -->
              <div class="bg-slate-50 p-3 rounded border border-slate-200">
                <p class="font-bold text-slate-900 uppercase">To:</p>
                <p class="font-bold text-slate-900 text-sm">\${q.customerName}</p>
                <p class="text-slate-700">\${q.siteAddress}</p>
                <p class="text-slate-600"><strong>Attn:</strong> \${q.contactPerson} | <strong>Mobile:</strong> +91 \${q.phone} | <strong>GSTIN:</strong> \${q.gstin}</p>
              </div>

              <!-- Subject -->
              <div class="bg-blue-50/50 p-2 border-l-4 border-blue-600 text-xs">
                <strong>Subject:</strong> \${q.subject}
              </div>

              <!-- Itemized BOM Table -->
              <div>
                <p class="font-bold text-slate-900 uppercase text-xs mb-1.5">Schedule of Supply & Technical Estimation:</p>
                <table class="w-full text-left text-xs border-collapse border border-slate-300">
                  <thead class="bg-slate-100 font-bold text-slate-800">
                    <tr class="border-b border-slate-300">
                      <th class="p-2 border-r border-slate-300 text-center w-12">S.No</th>
                      <th class="p-2 border-r border-slate-300">Description of Materials / Panel Scope</th>
                      <th class="p-2 border-r border-slate-300 text-center w-24">HSN / SAC</th>
                      <th class="p-2 border-r border-slate-300 text-center w-16">Qty</th>
                      <th class="p-2 border-r border-slate-300 text-center w-16">UOM</th>
                      <th class="p-2 border-r border-slate-300 text-right w-28">Rate (₹)</th>
                      <th class="p-2 text-right w-32">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200">
                    \${q.items.map(it => \`
                      <tr>
                        <td class="p-2 text-center border-r border-slate-300 font-mono">\${it.itemNo}</td>
                        <td class="p-2 border-r border-slate-300 font-medium text-slate-900">\${it.description}</td>
                        <td class="p-2 text-center border-r border-slate-300 font-mono text-slate-600">\${it.hsnCode}</td>
                        <td class="p-2 text-center border-r border-slate-300 font-bold">\${it.qty}</td>
                        <td class="p-2 text-center border-r border-slate-300">\${it.uom}</td>
                        <td class="p-2 text-right border-r border-slate-300 font-mono">₹\${it.rate.toLocaleString('en-IN')}.00</td>
                        <td class="p-2 text-right font-mono font-bold">₹\${it.amount.toLocaleString('en-IN')}.00</td>
                      </tr>
                    \`).join('')}
                  </tbody>
                  <tfoot class="border-t-2 border-slate-400 bg-slate-50 font-bold">
                    <tr>
                      <td colspan="6" class="p-2 text-right border-r border-slate-300">Subtotal Taxable Value:</td>
                      <td class="p-2 text-right font-mono">₹\${q.subtotal.toLocaleString('en-IN')}.00</td>
                    </tr>
                    \${!q.isInterstate ? \`
                      <tr>
                        <td colspan="6" class="p-2 text-right border-r border-slate-300 text-slate-600">Add: CGST @ 9%:</td>
                        <td class="p-2 text-right font-mono text-slate-700">₹\${q.cgst.toLocaleString('en-IN')}.00</td>
                      </tr>
                      <tr>
                        <td colspan="6" class="p-2 text-right border-r border-slate-300 text-slate-600">Add: SGST @ 9%:</td>
                        <td class="p-2 text-right font-mono text-slate-700">₹\${q.sgst.toLocaleString('en-IN')}.00</td>
                      </tr>
                    \` : \`
                      <tr>
                        <td colspan="6" class="p-2 text-right border-r border-slate-300 text-slate-600">Add: IGST @ 18%:</td>
                        <td class="p-2 text-right font-mono text-slate-700">₹\${q.igst.toLocaleString('en-IN')}.00</td>
                      </tr>
                    \`}
                    <tr class="text-sm bg-blue-50/50">
                      <td colspan="6" class="p-2 text-right border-r border-slate-300 text-slate-900 font-black uppercase">Grand Total (Inclusive of GST):</td>
                      <td class="p-2 text-right font-mono text-blue-900 font-black">₹\${q.grandTotal.toLocaleString('en-IN')}.00</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <!-- Commercial Terms & Sign-off Block (Page 2) -->
              <div class="border-t border-slate-300 pt-3 space-y-2 text-[11px] text-slate-700">
                <p class="font-bold text-slate-900 uppercase">Commercial Terms & Conditions:</p>
                <div class="grid grid-cols-2 gap-2">
                  <div><strong>1. Delivery Period:</strong> \${q.deliveryPeriod} from the date of confirmed PO.</div>
                  <div><strong>2. Payment Terms:</strong> \${q.paymentTerms}.</div>
                  <div><strong>3. Quotation Validity:</strong> \${q.validityDays} from quotation date.</div>
                  <div><strong>4. Freight & Handling:</strong> Customer Scope / To Pay basis unless specified.</div>
                  <div><strong>5. Warranty Clause:</strong> 12 Months from commissioning against manufacturing defects.</div>
                  <div><strong>6. Bank Details:</strong> \${COMPANY.bank}.</div>
                </div>

                <div class="pt-6 flex justify-between items-end border-t border-slate-200 mt-4">
                  <div class="text-[10px] text-slate-500">
                    <p>Customer Acceptance Signature & Stamp:</p>
                    <div class="h-10"></div>
                    <p>Name & Designation: _______________________</p>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-slate-900 uppercase">For \${COMPANY.name}</p>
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
        \`;
      }

      // Main Sales Console
      return \`
        <div class="space-y-6">
          <!-- Top Header & Primary Action Button -->
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 gap-3">
            <div>
              <div class="flex items-center space-x-2">
                <span class="px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-blue-800 rounded-full">Module 2: Sales</span>
                <span class="text-xs font-semibold text-slate-500">Estimation & Quotation Engineering</span>
              </div>
              <h2 class="text-xl font-black text-slate-900 mt-1">2-Page Quotation Engineering & Pipeline</h2>
              <p class="text-xs text-slate-600 mt-0.5">BOM Costing, Sales Manager Approval, Client PO Acceptance & IWO Flow 2/3 Branching</p>
            </div>

            <!-- THE PROMINENT CREATE QUOTATION BUTTON -->
            <button
              onclick="openCreateQuoteModal()"
              class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg flex items-center space-x-2 transition-all transform hover:-translate-y-0.5"
            >
              <i class="fa-solid fa-plus text-sm"></i>
              <span>+ Create New Quotation</span>
            </button>
          </div>

          <!-- Pipeline KPI Cards -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
              <span class="text-slate-500 block text-[10px] uppercase font-bold">Total Quotations</span>
              <span class="text-xl font-black text-slate-900 font-mono">\${salesQuotations.length}</span>
              <span class="text-slate-500 block text-[10px] mt-0.5">Pipeline in progress</span>
            </div>
            <div class="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl">
              <span class="text-emerald-700 block text-[10px] uppercase font-bold">Approved / Won</span>
              <span class="text-xl font-black text-emerald-950 font-mono">
                \${salesQuotations.filter(q => q.status === 'APPROVED' || q.status === 'CLIENT_APPROVED' || q.status === 'IWO_CREATED').length}
              </span>
              <span class="text-emerald-600 block text-[10px] mt-0.5">Manager Sanctioned</span>
            </div>
            <div class="p-3.5 bg-amber-50 border border-amber-200 rounded-xl">
              <span class="text-amber-700 block text-[10px] uppercase font-bold">Awaiting Approval</span>
              <span class="text-xl font-black text-amber-950 font-mono">
                \${salesQuotations.filter(q => q.status === 'PENDING_SALES_MANAGER_APPROVAL').length}
              </span>
              <span class="text-amber-600 block text-[10px] mt-0.5">Sales Manager Review</span>
            </div>
            <div class="p-3.5 bg-purple-50 border border-purple-200 rounded-xl">
              <span class="text-purple-700 block text-[10px] uppercase font-bold">Total Pipeline Value</span>
              <span class="text-xl font-black text-purple-950 font-mono">
                ₹\${salesQuotations.reduce((sum, q) => sum + q.grandTotal, 0).toLocaleString('en-IN')}.00
              </span>
              <span class="text-purple-600 block text-[10px] mt-0.5">Incl. 18% GST</span>
            </div>
          </div>

          <!-- Quotations List Table -->
          <div class="space-y-3">
            <div class="flex justify-between items-center">
              <h3 class="text-xs font-bold uppercase tracking-wider text-slate-700">Quotations Register</h3>
              <span class="text-[11px] text-slate-500">Click any row actions to approve, confirm PO, or print 2-page quotation</span>
            </div>

            <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
              <table class="w-full text-left text-xs border-collapse">
                <thead>
                  <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <th class="p-3">Quotation Ref</th>
                    <th class="p-3">Customer & Location</th>
                    <th class="p-3">Date</th>
                    <th class="p-3">Scope / Subject</th>
                    <th class="p-3 text-right">Taxable (₹)</th>
                    <th class="p-3 text-right">Grand Total (₹)</th>
                    <th class="p-3 text-center">Status</th>
                    <th class="p-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  \${salesQuotations.map(q => \`
                    <tr class="hover:bg-slate-50 transition-colors">
                      <td class="p-3 font-mono font-bold text-blue-900">\${q.quotationNumber}</td>
                      <td class="p-3">
                        <strong class="text-slate-900 block">\${q.customerName}</strong>
                        <span class="text-slate-500 text-[11px]">\${q.contactPerson} • +91 \${q.phone}</span>
                      </td>
                      <td class="p-3 font-mono text-slate-600 whitespace-nowrap">\${q.date}</td>
                      <td class="p-3 text-slate-700 max-w-xs truncate" title="\${q.subject}">\${q.subject}</td>
                      <td class="p-3 text-right font-mono font-bold text-slate-700">₹\${q.subtotal.toLocaleString('en-IN')}.00</td>
                      <td class="p-3 text-right font-mono font-black text-slate-900">₹\${q.grandTotal.toLocaleString('en-IN')}.00</td>
                      <td class="p-3 text-center">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold \${
                          q.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800' :
                          q.status === 'CLIENT_APPROVED' ? 'bg-blue-100 text-blue-800' :
                          q.status === 'IWO_CREATED' ? 'bg-purple-100 text-purple-800' :
                          'bg-amber-100 text-amber-800 animate-pulse'
                        }">
                          \${q.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td class="p-3 text-center">
                        <div class="flex items-center justify-center space-x-1.5">
                          \${q.status === 'PENDING_SALES_MANAGER_APPROVAL' ? \`
                            <button
                              onclick="approveQuotationAsManager('\${q.id}')"
                              class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs"
                              title="Sales Manager / MD Approval"
                            >
                              ✓ Approve
                            </button>
                          \` : ''}

                          \${q.status === 'APPROVED' ? \`
                            <button
                              onclick="markQuotationClientApproved('\${q.id}')"
                              class="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs"
                              title="Client PO Received"
                            >
                              ✓ Client Won
                            </button>
                          \` : ''}

                          \${q.status === 'CLIENT_APPROVED' ? \`
                            <button
                              onclick="createIWOFromQuote('\${q.id}')"
                              class="px-2.5 py-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-[11px] shadow-xs"
                              title="Generate Internal Work Order"
                            >
                              ⚙️ Create IWO
                            </button>
                          \` : ''}

                          <button
                            onclick="openQuotePrintPreview('\${q.id}')"
                            class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300"
                            title="View 2-Page Quotation Document"
                          >
                            🖨️ View Format
                          </button>
                        </div>
                      </td>
                    </tr>
                  \`).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- MODAL: CREATE NEW QUOTATION (BOM BUILDER & NATURE VALIDATIONS) -->
          \${isCreateQuoteModalOpen ? \`
            <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div class="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-6 space-y-4 max-h-[92vh] overflow-y-auto border border-slate-200">
                <div class="flex justify-between items-center border-b pb-3">
                  <div>
                    <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                      <i class="fa-solid fa-file-invoice-dollar text-blue-600"></i>
                      <span>Create New 2-Page Engineering Quotation</span>
                    </h3>
                    <p class="text-xs text-slate-500">Strict field nature validations (10-digit mobile, 15-char GSTIN) & Dynamic BOM itemization</p>
                  </div>
                  <button onclick="closeCreateQuoteModal()" class="text-slate-400 hover:text-slate-600 text-lg font-bold">✕</button>
                </div>

                <form onsubmit="saveNewQuotationSubmit(event)" class="space-y-4 text-xs">
                  <!-- Section 1: Customer & Site Details -->
                  <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-3">
                    <span class="text-xs font-bold text-slate-900 uppercase block">1. Customer & Site Identification:</span>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label class="block font-semibold text-slate-700 mb-1">Customer / Company Name *</label>
                        <input
                          id="qCustName"
                          type="text"
                          required
                          value="Apex Steels & Forgings Limited"
                          placeholder="e.g. Apex Steels & Forgings Limited"
                          class="w-full border border-slate-300 rounded px-2.5 py-1.5 font-bold"
                        />
                      </div>
                      <div>
                        <label class="block font-semibold text-slate-700 mb-1">Contact Person *</label>
                        <input
                          id="qContact"
                          type="text"
                          required
                          value="Mr. K. Senthil Kumar (DGM - Electrical)"
                          class="w-full border border-slate-300 rounded px-2.5 py-1.5"
                        />
                      </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label class="block font-semibold text-slate-700 mb-1">Mobile (10 Digits Only) *</label>
                        <input
                          id="qPhone"
                          type="tel"
                          required
                          maxlength="10"
                          value="9845012345"
                          placeholder="9845012345"
                          class="w-full border border-slate-300 rounded px-2.5 py-1.5 font-mono"
                        />
                        <span class="text-[10px] text-slate-400">Exact 10 digits required</span>
                      </div>
                      <div>
                        <label class="block font-semibold text-slate-700 mb-1">Email Address *</label>
                        <input
                          id="qEmail"
                          type="email"
                          required
                          value="senthil@apexsteels.com"
                          class="w-full border border-slate-300 rounded px-2.5 py-1.5"
                        />
                      </div>
                      <div>
                        <label class="block font-semibold text-slate-700 mb-1">Customer GSTIN (15 Chars)</label>
                        <input
                          id="qGstin"
                          type="text"
                          maxlength="15"
                          value="33AAACA1122K1Z9"
                          class="w-full border border-slate-300 rounded px-2.5 py-1.5 font-mono uppercase"
                        />
                      </div>
                    </div>

                    <div>
                      <label class="block font-semibold text-slate-700 mb-1">Site Delivery / Works Address *</label>
                      <input
                        id="qAddress"
                        type="text"
                        required
                        value="Plot No. 45, Phase II, SIPCOT Industrial Complex, Hosur - 635126, Tamil Nadu"
                        class="w-full border border-slate-300 rounded px-2.5 py-1.5"
                      />
                    </div>
                  </div>

                  <!-- Section 2: Subject & Commercial Terms -->
                  <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-3">
                    <span class="text-xs font-bold text-slate-900 uppercase block">2. Subject & Commercial Parameters:</span>
                    <div>
                      <label class="block font-semibold text-slate-700 mb-1">Quotation Subject / Scope Headline *</label>
                      <input
                        id="qSubject"
                        type="text"
                        required
                        value="Design, Fabrication, Supply & Testing of 1600A Main PCC Panel with Schneider ACB"
                        class="w-full border border-slate-300 rounded px-2.5 py-1.5 font-semibold text-slate-900"
                      />
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <div>
                        <label class="block font-semibold text-slate-700 mb-1">Delivery Period</label>
                        <input id="qDelivery" type="text" value="3 - 4 Weeks" class="w-full border border-slate-300 rounded px-2.5 py-1.5" />
                      </div>
                      <div>
                        <label class="block font-semibold text-slate-700 mb-1">Validity Days</label>
                        <input id="qValidity" type="text" value="30 Days" class="w-full border border-slate-300 rounded px-2.5 py-1.5" />
                      </div>
                      <div class="md:col-span-2">
                        <label class="block font-semibold text-slate-700 mb-1">Payment Terms</label>
                        <input id="qTerms" type="text" value="30% Advance, 70% Against Proforma before Dispatch" class="w-full border border-slate-300 rounded px-2.5 py-1.5" />
                      </div>
                    </div>

                    <div class="flex items-center space-x-2 pt-1">
                      <input id="qIsInterstate" type="checkbox" onchange="renderContent()" class="rounded text-blue-600 w-4 h-4 cursor-pointer" />
                      <label for="qIsInterstate" class="font-bold text-slate-800 cursor-pointer">
                        Interstate Supply (Apply IGST 18% instead of Intra-state CGST 9% + SGST 9%)
                      </label>
                    </div>
                  </div>

                  <!-- Section 3: Itemized BOM Table Editor -->
                  <div class="border border-slate-200 rounded-xl p-4 space-y-3 bg-white">
                    <div class="flex justify-between items-center border-b pb-2">
                      <div>
                        <span class="text-xs font-bold text-slate-900 uppercase">3. Itemized Technical BOM Schedule:</span>
                        <p class="text-[11px] text-slate-500">Add materials, switchgears, or field engineering services</p>
                      </div>
                      <button
                        type="button"
                        onclick="addQuoteBOMRow()"
                        class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-xs shadow-xs"
                      >
                        + Add BOM Item
                      </button>
                    </div>

                    <div class="space-y-2">
                      \${quoteModalBOM.map((it, idx) => \`
                        <div class="p-2.5 border rounded-lg bg-slate-50 grid grid-cols-12 gap-2 items-center text-xs">
                          <div class="col-span-1 text-center font-bold font-mono text-slate-500">#\${it.itemNo}</div>
                          <div class="col-span-5">
                            <input
                              type="text"
                              value="\${it.description}"
                              onchange="updateQuoteRow(\${idx}, 'desc', this.value)"
                              placeholder="Description of item"
                              class="w-full border rounded px-2 py-1 bg-white font-medium"
                            />
                          </div>
                          <div class="col-span-2">
                            <input
                              type="text"
                              value="\${it.hsnCode}"
                              onchange="updateQuoteRow(\${idx}, 'hsn', this.value)"
                              placeholder="HSN Code"
                              class="w-full border rounded px-2 py-1 bg-white font-mono text-center"
                            />
                          </div>
                          <div class="col-span-1">
                            <input
                              type="number"
                              min="1"
                              value="\${it.qty}"
                              onchange="updateQuoteRow(\${idx}, 'qty', this.value)"
                              class="w-full border rounded px-1.5 py-1 bg-white font-bold text-center"
                            />
                          </div>
                          <div class="col-span-2">
                            <input
                              type="number"
                              value="\${it.rate}"
                              onchange="updateQuoteRow(\${idx}, 'rate', this.value)"
                              class="w-full border rounded px-2 py-1 bg-white font-mono text-right"
                            />
                          </div>
                          <div class="col-span-1 text-center">
                            <button
                              type="button"
                              onclick="removeQuoteBOMRow(\${idx})"
                              class="text-rose-600 hover:text-rose-800 font-black text-sm"
                              title="Delete row"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      \`).join('')}
                    </div>

                    <!-- Live Tax & Total Computation Preview -->
                    <div class="p-3 bg-slate-900 text-white rounded-xl space-y-1 text-right font-mono text-xs">
                      <div class="flex justify-between">
                        <span class="text-slate-400 font-sans">Subtotal Taxable Value:</span>
                        <strong class="text-white">₹\${quoteModalBOM.reduce((sum, it) => sum + (it.qty * it.rate), 0).toLocaleString('en-IN')}.00</strong>
                      </div>
                      <div class="flex justify-between text-slate-300">
                        <span class="text-slate-400 font-sans">GST 18% (CGST 9% + SGST 9% or IGST 18%):</span>
                        <span>₹\${(quoteModalBOM.reduce((sum, it) => sum + (it.qty * it.rate), 0) * 0.18).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                      </div>
                      <div class="flex justify-between text-base border-t border-slate-700 pt-1.5 text-emerald-400 font-black">
                        <span class="font-sans uppercase text-xs">Grand Total:</span>
                        <span>₹\${(quoteModalBOM.reduce((sum, it) => sum + (it.qty * it.rate), 0) * 1.18).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                      </div>
                    </div>
                  </div>

                  <!-- Modal Footer Actions -->
                  <div class="flex justify-end space-x-3 pt-3 border-t">
                    <button
                      type="button"
                      onclick="closeCreateQuoteModal()"
                      class="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-md"
                    >
                      ✓ Save & Submit Quotation for Review
                    </button>
                  </div>
                </form>
              </div>
            </div>
          \` : ''}
        </div>
      \`;
    }`;

// Replace the old renderSales with newRenderSales
const oldRenderMarker = 'function renderSales() {';
const oldRenderEnd = 'function renderPurchase() {';

const startIdx = code.indexOf(oldRenderMarker);
const endIdx = code.indexOf(oldRenderEnd);

if (startIdx !== -1 && endIdx !== -1) {
  code = code.substring(0, startIdx) + newRenderSales + '\n\n    ' + code.substring(endIdx);
  fs.writeFileSync(filePath, code, 'utf-8');
  console.log('Successfully updated local_erp_server.js with full Quotation Builder and Preview!');
} else {
  console.error('Could not find renderSales marker in code!');
}
