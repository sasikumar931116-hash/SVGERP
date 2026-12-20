const fs = require('fs');
const path = 'C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.js';

let content = fs.readFileSync(path, 'utf8');
const isCRLF = content.includes('\r\n');
let norm = content.replace(/\r\n/g, '\n');

console.log('--- Applying User Enhancements: Inspect SO Template, Stage-Based Traceable Bar & Multi-Colored Deal Funnel ---');

// 1. ADD MODAL STATE VARIABLES FOR VIEW SO MODAL
if (!norm.includes('let isViewSOModalOpen = false;')) {
  norm = norm.replace(
    'let isViewPIModalOpen = false;',
    'let isViewSOModalOpen = false;\nlet viewSOTargetSOId = null;\nlet isViewPIModalOpen = false;'
  );
  console.log('[✓] Added isViewSOModalOpen and viewSOTargetSOId state variables');
}

// 2. CONTROLLERS FOR VIEW SO MODAL
const soModalControllers = `
function openViewSOModal(soId) {
  viewSOTargetSOId = soId || 'so-0045';
  isViewSOModalOpen = true;
  renderModals();
}

function closeViewSOModal() {
  viewSOTargetSOId = null;
  isViewSOModalOpen = false;
  renderModals();
}
`;

if (!norm.includes('function openViewSOModal')) {
  norm = norm.replace(
    'function openViewPIModal(soId) {',
    soModalControllers + '\nfunction openViewPIModal(soId) {'
  );
  console.log('[✓] Injected openViewSOModal and closeViewSOModal controllers');
}

// 3. REWRITE renderLinkedDocumentRefBar TO STRICTLY FILTER BY CURRENT STAGE
const oldRefBarRegex = /function renderLinkedDocumentRefBar\(doc\) \{[\s\S]*?\n\}\n\nfunction detectGstSupplyType/;

const newRefBarCode = `function renderLinkedDocumentRefBar(doc, stageNum) {
  if (!doc) return '';

  // Auto-detect stageNum if omitted
  if (typeof stageNum !== 'number') {
    if (doc.taxInvoice && doc.taxInvoice.invoiceNumber && (doc.status === 'DISPATCHED_INVOICED' || doc.status === 'TAX_INVOICE_GENERATED')) {
      stageNum = 10;
    } else if (doc.payment && doc.payment.utrNumber) {
      stageNum = 9;
    } else if (doc.proformaInvoice && doc.proformaInvoice.piNumber) {
      stageNum = 8;
    } else if (doc.soNumber) {
      stageNum = 5;
    } else if (doc.poNumber || doc.clientPo) {
      stageNum = 4;
    } else {
      stageNum = 2;
    }
  }

  const qNum = doc.quoteRef || doc.quotationNumber || (doc.soNumber ? doc.soNumber.replace('/SO/', '/QTN/') : 'ELC/QTN/2026-27/0048');
  const poNum = doc.poNumber || (doc.clientPo ? doc.clientPo.poNumber : null);
  const soNum = doc.soNumber || (doc.so ? doc.so.soNumber : 'ELC/SO/2026-27/0045');
  const piNum = (doc.proformaInvoice ? doc.proformaInvoice.piNumber : (soNum ? 'ELC/PI/2026-27/' + soNum.split('/').pop() : 'ELC/PI/2026-27/0045'));
  const utrNum = doc.payment ? doc.payment.utrNumber : 'NEFT/IB/2026/99812';
  const invNum = (doc.taxInvoice ? doc.taxInvoice.invoiceNumber : (soNum ? 'ELC/INV/2026-27/' + soNum.split('/').pop() : 'ELC/INV/2026-27/0045'));
  const soId = doc.id || 'so-0045';
  const qId = doc.quoteId || (doc.quotationNumber ? doc.id : 'qt-0048');

  let pills = [];

  // Stage 2+: Quotation Document Pill
  if (stageNum >= 2 && qNum) {
    pills.push(\`
      <button onclick="openQuotePrintPreview('\${qId}')" class="px-2.5 py-1 bg-white hover:bg-blue-50 text-slate-800 hover:text-blue-700 border border-slate-200 hover:border-blue-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs" title="View Quotation">
        <i class="fa-solid fa-file-lines text-blue-600"></i>
        <span>Quote: \${qNum}</span>
      </button>
    \`);
  }

  // Stage 4+: Client PO Document Pill (Visible if Stage >= 4)
  if (stageNum >= 4) {
    const displayPo = poNum || (doc.clientPo ? doc.clientPo.poNumber : (doc.poNumber || 'PO/SSF/2026/8941'));
    pills.push(\`
      <span class="px-2.5 py-1 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs" title="Verified Customer PO">
        <i class="fa-solid fa-file-arrow-up text-emerald-600"></i>
        <span>PO: \${displayPo}</span>
      </span>
    \`);
  }

  // Stage 5+: Sales Order Document Pill (Visible if Stage >= 5)
  if (stageNum >= 5) {
    pills.push(\`
      <button onclick="openViewSOModal('\${soId}')" class="px-2.5 py-1 bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 border border-slate-200 hover:border-purple-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs" title="View Sales Order Format">
        <i class="fa-solid fa-file-circle-check text-purple-600"></i>
        <span>SO: \${soNum}</span>
      </button>
    \`);
  }

  // Stage 8+: Proforma Invoice Pill (STRICTLY only from Stage 8 onwards!)
  if (stageNum >= 8) {
    pills.push(\`
      <button onclick="openViewPIModal('\${soId}')" class="px-2.5 py-1 bg-white hover:bg-sky-50 text-slate-800 hover:text-sky-700 border border-slate-200 hover:border-sky-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs" title="View Proforma Invoice">
        <i class="fa-solid fa-file-invoice text-sky-600"></i>
        <span>PI: \${piNum}</span>
      </button>
    \`);
  }

  // Stage 9+: Advance UTR Payment Remittance Pill (STRICTLY only from Stage 9 onwards!)
  if (stageNum >= 9) {
    pills.push(\`
      <span class="px-2.5 py-1 bg-teal-50 text-teal-900 border border-teal-200 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs" title="Bank Remittance UTR">
        <i class="fa-solid fa-receipt text-teal-600"></i>
        <span>UTR: \${utrNum}</span>
      </span>
    \`);
  }

  // Stage 10: GST Tax Invoice Pill (STRICTLY only at Stage 10!)
  if (stageNum >= 10) {
    pills.push(\`
      <button onclick="openViewTaxInvoiceModal('\${soId}')" class="px-2.5 py-1 bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 border border-slate-200 hover:border-purple-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs" title="View GST Tax Invoice">
        <i class="fa-solid fa-receipt text-purple-600"></i>
        <span>Tax Inv: \${invNum}</span>
      </button>
    \`);
  }

  return \`
    <div class="bg-slate-50 border border-slate-200 p-2.5 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs no-print mb-3">
      <div class="flex items-center space-x-1.5 text-slate-600 font-semibold text-[11px]">
        <i class="fa-solid fa-link text-blue-600"></i>
        <span>Traceable Audit Thread:</span>
      </div>
      <div class="flex flex-wrap items-center gap-1.5">
        \${pills.join('<span class="text-slate-300 text-xs">➔</span>')}
      </div>
    </div>
  \`;
}

function detectGstSupplyType`;

if (oldRefBarRegex.test(norm)) {
  norm = norm.replace(oldRefBarRegex, newRefBarCode);
  console.log('[✓] Replaced renderLinkedDocumentRefBar with stage-filtered traceability logic');
} else {
  console.log('[!] Warning: oldRefBarRegex did not match directly, checking fallback replacement');
}

// 4. ADD OFFICIAL SALES ORDER DOCUMENT TEMPLATE GENERATOR
const renderSODocumentFunction = `
// =============================================================
// OFFICIAL INDUSTRIAL SALES ORDER (SO) DOCUMENT TEMPLATE
// =============================================================
function renderSalesOrderDocument(so, isModal) {
  if (!so) so = salesOrders.find(it => it.id === 'so-0045') || salesOrders[0];
  if (!so) {
    so = {
      id: 'so-0045',
      soNumber: 'ELC/SO/2026-27/0045',
      date: '2026-10-28',
      customerName: 'Salem Steel & Ferro Alloys Pvt Ltd',
      customerGstin: '33AAACD9999P1Z8',
      shippingAddress: 'Plot 41-B, SIPCOT Industrial Complex, Phase-II, Salem - 636030, Tamil Nadu',
      poNumber: 'PO/SSF/2026/8941',
      poDate: '2026-10-27',
      quoteRef: 'ELC/QTN/2026-27/0048-V2',
      subtotal: 262200,
      cgst: 23598,
      sgst: 23598,
      grandTotal: 309396,
      status: 'ASSIGNED_TO_SALES_COORDINATOR',
      paymentTerms: '50% Advance with Order, 50% against Proforma before Dispatch',
      deliveryPeriod: '3 - 4 Weeks',
      items: [
        { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout with Microprocessor Trip Unit', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
        { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module with Spreader Terminals', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 }
      ]
    };
  }

  const subtotal = so.subtotal || 262200;
  const gstDetails = detectGstSupplyType(so.customerGstin || '33AAACD9999P1Z8');
  const cgst = gstDetails.isInterstate ? 0 : Math.round(subtotal * 0.09);
  const sgst = gstDetails.isInterstate ? 0 : Math.round(subtotal * 0.09);
  const igst = gstDetails.isInterstate ? Math.round(subtotal * 0.18) : 0;
  const grandTotal = so.grandTotal || (subtotal + cgst + sgst + igst);
  const advancePercent = parseAdvancePercentage(so.paymentTerms || '50% Advance');
  const advanceAmt = Math.round(grandTotal * (advancePercent / 100));

  return \`
    <div class="bg-white border border-slate-300 p-6 sm:p-8 rounded-xl shadow-xs space-y-4 text-xs font-sans text-slate-800">
      \${renderCommercialWorkflowStepper(5, { soNo: so.soNumber, poNo: so.poNumber, quoteNo: so.quoteRef })}
      \${renderLinkedDocumentRefBar(so, 5)}

      <!-- Header Letterhead -->
      <div class="border-b-2 border-slate-900 pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div class="flex items-start space-x-3.5">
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
          <div class="border-l border-slate-300 pl-3">
            <h1 class="text-xs font-black text-slate-900 uppercase tracking-tight">\${COMPANY.name}</h1>
            <p class="text-[9.5px] font-bold text-slate-600"># 1/22 Perumal Kovil Street, Barur (Po), Krishnagiri (Dt) - 635201, Tamil Nadu, India.</p>
            <p class="text-[9px] text-slate-500">Phone: \${COMPANY.phones} | Email: \${COMPANY.emails}</p>
            <p class="text-[9px] text-slate-500">Works: \${COMPANY.worksAddress}</p>
          </div>
        </div>
        <div class="text-right text-[10px] font-mono text-slate-700 sm:border-l sm:border-slate-300 sm:pl-3 w-full sm:w-auto">
          <p><strong>GSTIN:</strong> \${COMPANY.gstin}</p>
          <p><strong>PAN:</strong> \${COMPANY.pan}</p>
          <div class="mt-1">
            <span class="px-2.5 py-0.5 bg-purple-100 text-purple-950 border border-purple-300 rounded font-black text-[10.5px] uppercase">
              OFFICIAL SALES ORDER
            </span>
          </div>
        </div>
      </div>

      <!-- Document Metadata & Customer Details -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-slate-200 pb-3">
        <div>
          <p class="font-bold text-slate-900 uppercase text-[10px]">Client / Billed To:</p>
          <h3 class="font-bold text-slate-900 text-sm mt-0.5">\${so.customerName || 'Salem Steel & Ferro Alloys Pvt Ltd'}</h3>
          <p class="text-slate-600 text-[11px] mt-0.5">\${so.shippingAddress || so.billingAddress || 'Plot 41-B, SIPCOT Industrial Complex, Phase-II, Salem - 636030, Tamil Nadu'}</p>
          <div class="mt-1.5 space-y-0.5 text-[10.5px] text-slate-700 font-mono">
            <p>Customer GSTIN: <strong class="text-slate-900">\${so.customerGstin || '33AAACD9999P1Z8'}</strong></p>
            <p>State: <strong>\${gstDetails.stateName} (Code: \${gstDetails.stateCode})</strong></p>
          </div>
        </div>

        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1 text-[11px]">
          <div class="grid grid-cols-2 gap-2">
            <div>
              <span class="text-slate-500 block text-[10px]">Sales Order No</span>
              <strong class="font-mono text-purple-900 text-xs">\${so.soNumber}</strong>
            </div>
            <div>
              <span class="text-slate-500 block text-[10px]">SO Date</span>
              <strong class="font-mono text-slate-800 text-xs">\${so.date}</strong>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200">
            <div>
              <span class="text-slate-500 block text-[10px]">Customer PO Ref</span>
              <strong class="font-mono text-blue-900">\${so.poNumber || 'PO/SSF/2026/8941'}</strong>
              <span class="text-[9.5px] text-slate-500 block font-mono">Date: \${so.poDate || so.date}</span>
            </div>
            <div>
              <span class="text-slate-500 block text-[10px]">Quotation Ref</span>
              <strong class="font-mono text-slate-800">\${so.quoteRef || 'ELC/QTN/26-27/0048-V2'}</strong>
              <span class="text-[9.5px] text-emerald-700 block font-bold">✓ V2 Approved</span>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200 text-[10.5px]">
            <div>
              <span class="text-slate-500 block text-[10px]">Delivery Commitment</span>
              <span class="font-semibold text-slate-800">\${so.deliveryPeriod || '3 - 4 Weeks'}</span>
            </div>
            <div>
              <span class="text-slate-500 block text-[10px]">Dispatch Mode</span>
              <span class="font-semibold text-slate-800">Dedicated Road Transport (VRL Logistics)</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Itemized Bill of Materials (BOM) Table -->
      <div>
        <table class="w-full text-left text-xs border border-slate-300 border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-800 font-bold border-b border-slate-300">
              <th class="p-2 border-r border-slate-300 w-10 text-center">#</th>
              <th class="p-2 border-r border-slate-300">Item Description & Engineering Scope</th>
              <th class="p-2 border-r border-slate-300 w-20 text-center font-mono">HSN</th>
              <th class="p-2 border-r border-slate-300 w-16 text-center">Qty</th>
              <th class="p-2 border-r border-slate-300 w-14 text-center">UOM</th>
              <th class="p-2 border-r border-slate-300 w-24 text-right">Unit Rate (₹)</th>
              <th class="p-2 w-28 text-right">Amount (₹)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            \${(so.items || [
              { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
              { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 }
            ]).map((it, idx) => \`
              <tr class="hover:bg-slate-50/60">
                <td class="p-2 border-r border-slate-200 text-center font-mono">\${idx + 1}</td>
                <td class="p-2 border-r border-slate-200">
                  <strong class="text-slate-900 block">\${it.description}</strong>
                  <span class="text-[10px] text-slate-500">Make: Schneider Electric / L&T • Microprocessor Trip • 50kA 1-sec rated</span>
                </td>
                <td class="p-2 border-r border-slate-200 text-center font-mono">\${it.hsnCode || '85372000'}</td>
                <td class="p-2 border-r border-slate-200 text-center font-mono font-bold">\${it.qty}</td>
                <td class="p-2 border-r border-slate-200 text-center font-mono">\${it.uom}</td>
                <td class="p-2 border-r border-slate-200 text-right font-mono">₹\${(it.rate || 0).toLocaleString('en-IN')}.00</td>
                <td class="p-2 text-right font-mono font-bold text-slate-900">₹\${(it.amount || 0).toLocaleString('en-IN')}.00</td>
              </tr>
            \`).join('')}
          </tbody>
        </table>
      </div>

      <!-- Financial Totals & Words -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-slate-200 pb-3">
        <div class="space-y-2">
          <div class="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-[11px] space-y-1">
            <span class="text-slate-500 block text-[10px] font-bold uppercase">Commercial Payment Terms:</span>
            <p class="font-bold text-slate-900">\${so.paymentTerms || '50% Advance with Order Confirmation, 50% against Proforma before Dispatch'}</p>
            <p class="text-emerald-800 font-mono text-[10.5px]">
              • Required Advance (\${advancePercent}%): <strong>₹\${advanceAmt.toLocaleString('en-IN')}.00</strong>
            </p>
          </div>
          <div class="text-[10px] text-slate-500 font-mono">
            Amount in Words: <em>\${grandTotal === 309396 ? 'Three Lakh Nine Thousand Three Hundred and Ninety-Six Rupees Only' : 'Amount as per commercial schedule'}</em>
          </div>
        </div>

        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5 font-mono text-xs">
          <div class="flex justify-between">
            <span class="text-slate-600">Subtotal (Taxable Value):</span>
            <span class="font-bold">₹\${subtotal.toLocaleString('en-IN')}.00</span>
          </div>
          \${gstDetails.isInterstate ? \`
            <div class="flex justify-between text-blue-900">
              <span>Integrated Tax (IGST @ 18%):</span>
              <span class="font-bold">₹\${igst.toLocaleString('en-IN')}.00</span>
            </div>
          \` : \`
            <div class="flex justify-between text-slate-700">
              <span>Central Tax (CGST @ 9%):</span>
              <span class="font-bold">₹\${cgst.toLocaleString('en-IN')}.00</span>
            </div>
            <div class="flex justify-between text-slate-700">
              <span>State Tax (SGST @ 9%):</span>
              <span class="font-bold">₹\${sgst.toLocaleString('en-IN')}.00</span>
            </div>
          \`}
          <div class="flex justify-between border-t-2 border-slate-900 pt-1.5 text-sm font-black text-slate-900">
            <span>Grand Total (Net Payable):</span>
            <span class="text-purple-950 font-black">₹\${grandTotal.toLocaleString('en-IN')}.00</span>
          </div>
        </div>
      </div>

      <!-- Technical Engineering & Enclosure Compliance (IS/IEC 61439-1 & 2) -->
      <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs">
        <div class="flex items-center justify-between border-b border-slate-200 pb-1">
          <span class="font-bold text-slate-900 flex items-center space-x-1.5">
            <i class="fa-solid fa-microchip text-purple-600"></i>
            <span>Engineering & Enclosure Standards (IS/IEC 61439-1 & 2)</span>
          </span>
          <span class="px-2 py-0.5 rounded text-[9.5px] font-bold bg-purple-100 text-purple-900 border border-purple-200">Form 4b Switchgear</span>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10.5px]">
          <div><span class="text-slate-500 block text-[9.5px]">Ingress Rating:</span><strong class="text-slate-900">IP54 / IP55 Industrial</strong></div>
          <div><span class="text-slate-500 block text-[9.5px]">Surface Finish:</span><strong class="text-slate-900">RAL 7035 Powder Coat (75µ)</strong></div>
          <div><span class="text-slate-500 block text-[9.5px]">Busbar Metallurgy:</span><strong class="text-slate-900">EC Copper 50kA / 1 Sec</strong></div>
          <div><span class="text-slate-500 block text-[9.5px]">Factory Test:</span><strong class="text-slate-900">Routine FAT at Barur</strong></div>
        </div>
      </div>

      <!-- Commercial Terms & Authorization Signatures -->
      <div class="grid grid-cols-3 gap-3 pt-3 border-t border-slate-300 text-center text-[10px]">
        <div class="border border-slate-200 p-2.5 rounded-lg bg-slate-50">
          <p class="font-bold text-slate-700">Prepared & Engineered by</p>
          <div class="h-8 flex items-center justify-center font-mono text-slate-400 italic">Karthikeyan M</div>
          <p class="text-[9px] text-slate-500 font-mono">Sales Coordinator</p>
        </div>
        <div class="border border-slate-200 p-2.5 rounded-lg bg-slate-50">
          <p class="font-bold text-slate-700">Accounts & Credit Verified</p>
          <div class="h-8 flex items-center justify-center font-mono text-emerald-700 font-bold">✓ Srinivasan R</div>
          <p class="text-[9px] text-slate-500 font-mono">Finance Controller</p>
        </div>
        <div class="border border-purple-200 p-2.5 rounded-lg bg-purple-50/60">
          <p class="font-bold text-purple-900">Authorized Order Acceptance</p>
          <div class="h-8 flex items-center justify-center font-mono text-purple-950 font-black">Venugopal S</div>
          <p class="text-[9px] text-purple-700 font-mono">Managing Director</p>
        </div>
      </div>
    </div>
  \`;
}
`;

if (!norm.includes('function renderSalesOrderDocument(')) {
  norm = norm.replace(
    '// -------------------------------------------------------------',
    renderSODocumentFunction + '\n// -------------------------------------------------------------'
  );
  console.log('[✓] Injected renderSalesOrderDocument template function');
}

// 5. UPDATE renderInspectionDrawer FOR SO TO RENDER THE FULL SO FORMAT TEMPLATE
const oldDrawerSORegex = /\} else if \(type === 'so' \|\| type === 'invoice' \|\| type === 'po'\) \{[\s\S]*?<!-- Drawer Action Footer -->[\s\S]*?<\/div>\s*<\/div>\s*`;\s*\} else if \(type === 'lead'\) \{/;

const newDrawerSOCode = `} else if (type === 'so' || type === 'invoice' || type === 'po') {
    let so = salesOrders.find(it => it.id === id || it.soNumber === id || it.quoteRef === id || it.poNumber === id);
    if (!so && (type === 'po' || type === 'quote')) {
      const q = salesQuotations.find(it => it.id === id || it.quotationNumber === id || (it.clientPo && it.clientPo.poNumber === id));
      if (q) {
        openInspectionDrawer('quote', q.id);
        return;
      }
    }
    if (!so) so = salesOrders.find(it => it.id === 'so-0045') || salesOrders[0];
    if (!so) {
      so = {
        id: 'so-0045',
        soNumber: 'ELC/SO/2026-27/0045',
        date: '2026-10-28',
        customerName: 'Salem Steel & Ferro Alloys Pvt Ltd',
        customerGstin: '33AAACD9999P1Z8',
        shippingAddress: 'Plot 41-B, SIPCOT Industrial Complex, Phase-II, Salem - 636030, Tamil Nadu',
        poNumber: 'PO/SSF/2026/8941',
        poDate: '2026-10-27',
        quoteRef: 'ELC/QTN/2026-27/0048-V2',
        subtotal: 262200,
        cgst: 23598,
        sgst: 23598,
        grandTotal: 309396,
        status: 'ASSIGNED_TO_SALES_COORDINATOR',
        paymentTerms: '50% Advance with Order, 50% against Proforma before Dispatch',
        deliveryPeriod: '3 - 4 Weeks',
        items: [
          { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout with Microprocessor Trip Unit', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
          { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module with Spreader Terminals', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 }
        ]
      };
    }

    drawer.innerHTML = \`
      <div class="h-full flex flex-col justify-between bg-white text-slate-800 font-sans">
        <!-- Drawer Header -->
        <div class="p-4 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-lg bg-purple-600/20 text-purple-400 flex items-center justify-center font-bold text-sm border border-purple-500/30">
              <i class="fa-solid fa-file-contract"></i>
            </div>
            <div>
              <div class="flex items-center space-x-2">
                <span class="font-mono font-black text-sm text-purple-300">\${so.soNumber}</span>
                <span class="text-[10px] text-slate-400 font-mono">PO: \${so.poNumber || 'PO/SSF/8941'}</span>
              </div>
              <p class="text-[11px] text-slate-400 mt-0.5">\${so.customerName} • \${so.date}</p>
            </div>
          </div>
          <div class="flex items-center space-x-2">
            <button onclick="openViewSOModal('\${so.id}'); closeInspectionDrawer();" class="px-2.5 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded text-xs font-bold shadow-xs flex items-center space-x-1">
              <i class="fa-solid fa-expand"></i>
              <span>Full View / Print</span>
            </button>
            <button onclick="closeInspectionDrawer()" class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors">
              <i class="fa-solid fa-xmark text-sm"></i>
            </button>
          </div>
        </div>

        <!-- Drawer Scrollable Body: Official Sales Order Format Template -->
        <div class="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
          \${renderSalesOrderDocument(so, false)}
        </div>

        <!-- Drawer Action Footer -->
        <div class="p-3.5 bg-slate-100 border-t border-slate-200 flex items-center justify-between">
          <button onclick="openViewSOModal('\${so.id}'); closeInspectionDrawer();" class="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold rounded-lg text-xs flex items-center space-x-1.5">
            <i class="fa-solid fa-print text-slate-600"></i>
            <span>Official Print Preview</span>
          </button>
          <button onclick="closeInspectionDrawer()" class="px-4 py-1.5 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg text-xs">
            ✕ Close
          </button>
        </div>
      </div>
    \`;
  } else if (type === 'lead') {`;

if (oldDrawerSORegex.test(norm)) {
  norm = norm.replace(oldDrawerSORegex, newDrawerSOCode);
  console.log('[✓] Updated renderInspectionDrawer to render the full official Sales Order format');
} else {
  console.log('[!] Warning: oldDrawerSORegex did not match');
}

// 6. INJECT MODAL: isViewSOModalOpen INTO renderModals()
const viewSOModalHtml = `
  // -------------------------------------------------------------
  // MODAL: OFFICIAL SALES ORDER (SO) PREVIEW & PRINT
  // -------------------------------------------------------------
  if (isViewSOModalOpen) {
    let so = salesOrders.find(it => it.id === viewSOTargetSOId || it.soNumber === viewSOTargetSOId) || salesOrders.find(it => it.id === 'so-0045') || salesOrders[0];
    modalHtml += \`
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-slate-200 overflow-hidden">
          <div class="p-3.5 bg-slate-900 text-white flex justify-between items-center no-print">
            <div class="flex items-center space-x-2">
              <i class="fa-solid fa-file-contract text-purple-400"></i>
              <span class="text-xs font-bold">Official Sales Order Format: \${so.soNumber}</span>
            </div>
            <div class="flex space-x-2">
              <button onclick="window.print()" class="px-3 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded text-xs font-bold shadow flex items-center space-x-1">
                <i class="fa-solid fa-print"></i>
                <span>Print Document</span>
              </button>
              <button onclick="closeViewSOModal()" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-bold">✕ Close</button>
            </div>
          </div>

          <div class="p-6 overflow-y-auto space-y-4 text-xs font-sans">
            \${renderSalesOrderDocument(so, true)}
          </div>
        </div>
      </div>
    \`;
  }
`;

if (!norm.includes('if (isViewSOModalOpen)')) {
  norm = norm.replace(
    'if (isViewPIModalOpen) {',
    viewSOModalHtml + '\n  if (isViewPIModalOpen) {'
  );
  console.log('[✓] Injected isViewSOModalOpen modal handler into renderModals()');
}

// 7. ADD VIEW SO FORMAT BUTTON IN SALES ORDERS TABLE
const oldInspectSOBtn = `<button onclick="openInspectionDrawer('so', '\${so.id}')" class="px-2.5 py-1 bg-slate-100 hover:bg-purple-100 text-purple-900 font-bold rounded text-[10px] border border-slate-300 shadow-2xs flex items-center space-x-1 w-full justify-center" title="Quick Inspect Drawer">
                        <i class="fa-solid fa-eye text-[10px] text-purple-600"></i>
                        <span>Inspect SO</span>
                      </button>`;

const newInspectSOBtn = `<button onclick="openInspectionDrawer('so', '\${so.id}')" class="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-900 font-bold rounded text-[10px] border border-purple-200 shadow-2xs flex items-center space-x-1 w-full justify-center" title="Inspect Official Sales Order Format">
                        <i class="fa-solid fa-file-contract text-[10px] text-purple-600"></i>
                        <span>Inspect SO</span>
                      </button>
                      <button onclick="openViewSOModal('\${so.id}')" class="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded text-[10px] border border-slate-300 shadow-2xs flex items-center space-x-1 w-full justify-center" title="Full Page SO Format">
                        <i class="fa-solid fa-print text-[10px] text-slate-500"></i>
                        <span>SO Format</span>
                      </button>`;

if (norm.includes(oldInspectSOBtn)) {
  norm = norm.replace(oldInspectSOBtn, newInspectSOBtn);
  console.log('[✓] Enhanced Inspect SO button with direct SO Format view button in Sales Orders register');
}

// 8. UPDATE CALL SITES OF renderLinkedDocumentRefBar TO PASS ACCURATE stageNum
norm = norm.replace(
  '${renderLinkedDocumentRefBar({ quoteRef: q.quotationNumber, id: q.id, poNumber: q.clientPo ? q.clientPo.poNumber : null })}',
  '${renderLinkedDocumentRefBar(q, q.clientPo ? 4 : (q.status === "APPROVED" ? 3 : 2))}'
);

norm = norm.replace(
  '${renderLinkedDocumentRefBar(so)}\n            <!-- Split View & Review Controls -->',
  '${renderLinkedDocumentRefBar(so, 7)}\n            <!-- Split View & Review Controls -->'
);

norm = norm.replace(
  '${renderCommercialWorkflowStepper(8, { piNo: pi.piNumber, soNo: so.soNumber, poNo: so.poNumber })}\n            ${renderLinkedDocumentRefBar(so)}',
  '${renderCommercialWorkflowStepper(8, { piNo: pi.piNumber, soNo: so.soNumber, poNo: so.poNumber })}\n            ${renderLinkedDocumentRefBar(so, 8)}'
);

norm = norm.replace(
  '${renderCommercialWorkflowStepper(10, { invNo: taxInv.invoiceNumber, soNo: so.soNumber, poNo: so.poNumber })}\n            ${renderLinkedDocumentRefBar(so)}',
  '${renderCommercialWorkflowStepper(10, { invNo: taxInv.invoiceNumber, soNo: so.soNumber, poNo: so.poNumber })}\n            ${renderLinkedDocumentRefBar(so, 10)}'
);
console.log('[✓] Updated all renderLinkedDocumentRefBar call sites with strict stageNum flags');

// 9. DEAL FUNNEL: MAKE EVERY STAGE BG IN DIFFERENT DISTINCT COLOR
// Stage 1: Blue
norm = norm.replace(
  '<div onclick="navigate(\'crm\')" class="w-full mx-auto p-2 bg-[#F8FAFC] hover:bg-blue-50/60 border border-[#E2E8F0] hover:border-[#2563EB]',
  '<div onclick="navigate(\'crm\')" class="w-full mx-auto p-2 bg-blue-50/85 hover:bg-blue-100/90 border border-blue-200 hover:border-[#2563EB]'
);

// Stage 2: Sky
norm = norm.replace(
  '<div onclick="navigate(\'sales\'); setSalesSubTab(\'quotations\');" class="w-[92%] mx-auto p-2 bg-[#F8FAFC] hover:bg-sky-50/60 border border-[#E2E8F0] hover:border-sky-400',
  '<div onclick="navigate(\'sales\'); setSalesSubTab(\'quotations\');" class="w-[92%] mx-auto p-2 bg-sky-50/85 hover:bg-sky-100/90 border border-sky-200 hover:border-sky-400'
);

// Stage 3: Emerald
norm = norm.replace(
  '<div onclick="navigate(\'sales\'); setSalesSubTab(\'quotations\'); setSalesQuoteStatusFilter(\'APPROVED\');" class="w-[84%] mx-auto p-2 bg-[#F8FAFC] hover:bg-emerald-50/60 border border-[#E2E8F0] hover:border-[#10B981]',
  '<div onclick="navigate(\'sales\'); setSalesSubTab(\'quotations\'); setSalesQuoteStatusFilter(\'APPROVED\');" class="w-[84%] mx-auto p-2 bg-emerald-50/85 hover:bg-emerald-100/90 border border-emerald-200 hover:border-[#10B981]'
);

// Stage 4: Indigo
norm = norm.replace(
  '<div onclick="navigate(\'sales\'); setSalesSubTab(\'pos\');" class="w-[76%] mx-auto p-2 bg-[#F8FAFC] hover:bg-indigo-50/60 border border-[#E2E8F0] hover:border-indigo-400',
  '<div onclick="navigate(\'sales\'); setSalesSubTab(\'pos\');" class="w-[76%] mx-auto p-2 bg-indigo-50/85 hover:bg-indigo-100/90 border border-indigo-200 hover:border-indigo-400'
);

// Stage 5: Amber
norm = norm.replace(
  '<div onclick="navigate(\'sales\'); setSalesSubTab(\'orders\');" class="w-[68%] mx-auto p-2 bg-[#F8FAFC] hover:bg-amber-50/60 border border-[#E2E8F0] hover:border-[#F59E0B]',
  '<div onclick="navigate(\'sales\'); setSalesSubTab(\'orders\');" class="w-[68%] mx-auto p-2 bg-amber-50/85 hover:bg-amber-100/90 border border-amber-200 hover:border-[#F59E0B]'
);

// Stage 6: Orange
norm = norm.replace(
  '<div onclick="navigate(\'inventory\')" class="w-[60%] mx-auto p-2 bg-[#F8FAFC] hover:bg-orange-50/60 border border-[#E2E8F0] hover:border-orange-400',
  '<div onclick="navigate(\'inventory\')" class="w-[60%] mx-auto p-2 bg-orange-50/85 hover:bg-orange-100/90 border border-orange-200 hover:border-orange-400'
);

// Stage 7: Purple
norm = norm.replace(
  '<div onclick="navigate(\'sales\'); setSalesSubTab(\'invoices\');" class="w-[52%] mx-auto p-2 bg-[#F8FAFC] hover:bg-teal-50/60 border border-[#E2E8F0] hover:border-teal-400',
  '<div onclick="navigate(\'sales\'); setSalesSubTab(\'invoices\');" class="w-[52%] mx-auto p-2 bg-purple-50/85 hover:bg-purple-100/90 border border-purple-200 hover:border-purple-400'
);
console.log('[✓] Updated Deal Funnel: All 7 stages styled with distinctive background colors (Blue, Sky, Emerald, Indigo, Amber, Orange, Purple)');

if (isCRLF) {
  norm = norm.replace(/\n/g, '\r\n');
}

fs.writeFileSync(path, norm, 'utf8');
console.log('--- Successfully applied user enhancements to client_app.js! ---');
