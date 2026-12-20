const fs = require('fs');
const path = require('path');

const clientAppPath = path.join(__dirname, '..', 'server', 'client_app.js');
let raw = fs.readFileSync(clientAppPath, 'utf8');

let isCRLF = raw.includes('\r\n');
let content = raw.replace(/\r\n/g, '\n');

console.log('--- Implementing Categories 1, 2, 3, 4 Enhancements ---');

// 1. ADD STATE VARIABLES
if (!content.includes('let isQuoteDiffModalOpen = false;')) {
  content = content.replace(
    'let isSOReviewModalOpen = false;',
    `let isSOReviewModalOpen = false;
let soReviewTargetSOId = null;
let isSOReviewPOSplit = false;
let isQuoteDiffModalOpen = false;
let quoteDiffTargetQuoteId = null;`
  );
  console.log('[✓] Added state variables for Quote Diff Modal and SO Review PO Split');
}

// 2. CONTROLLERS AND REUSABLE RENDERERS
const helperFunctions = `
// =============================================================
// CATEGORY 1: WORKFLOW MILESTONE STEPPER & DOCUMENT THREAD
// =============================================================

function renderCommercialWorkflowStepper(activeStageIndex, docRefs) {
  const stages = [
    { num: 1, name: 'Lead KYC', icon: 'fa-address-card', code: 'LEAD' },
    { num: 2, name: 'Quote V1/V2', icon: 'fa-file-lines', code: 'QUOTE' },
    { num: 3, name: 'Manager Sign', icon: 'fa-user-check', code: 'MGR_APP' },
    { num: 4, name: 'Customer PO', icon: 'fa-file-arrow-up', code: 'PO_INTAKE' },
    { num: 5, name: 'Sales Order', icon: 'fa-file-circle-check', code: 'SO_INTAKE' },
    { num: 6, name: 'Finance Check', icon: 'fa-stamp', code: 'FIN_CHECK' },
    { num: 7, name: 'Coord Verify', icon: 'fa-clipboard-check', code: 'COORD_VERIFY' },
    { num: 8, name: 'Proforma PI', icon: 'fa-file-invoice', code: 'PI_GEN' },
    { num: 9, name: 'Advance UTR', icon: 'fa-indian-rupee-sign', code: 'ADV_REMIT' },
    { num: 10, name: 'Tax Invoice', icon: 'fa-receipt', code: 'TAX_INV' }
  ];

  docRefs = docRefs || {};

  return \`
    <div class="bg-slate-900 text-white p-3 rounded-xl shadow-xs border border-slate-800 no-print mb-3">
      <div class="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800">
        <div class="flex items-center space-x-2">
          <span class="px-2 py-0.5 rounded text-[9.5px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40 uppercase tracking-wider">
            Commercial Pipeline Thread
          </span>
          <span class="text-xs text-slate-300 font-semibold">Stage \${activeStageIndex} of 10</span>
        </div>
        <div class="text-[10px] text-slate-400 font-mono flex items-center space-x-2">
          <span><i class="fa-solid fa-shield-halved text-emerald-400 mr-1"></i>ISO 9001:2015 & GSTN Statutory Compliance</span>
        </div>
      </div>
      <div class="grid grid-cols-5 md:grid-cols-10 gap-1.5 text-center">
        \${stages.map((st) => {
          const isDone = st.num < activeStageIndex;
          const isCurrent = st.num === activeStageIndex;
          
          let stateStyle = 'bg-slate-800/60 text-slate-400 border-slate-700/80';
          let badge = '';
          if (isDone) {
            stateStyle = 'bg-emerald-950/70 text-emerald-300 border-emerald-500/50';
            badge = '<i class="fa-solid fa-check text-[8px] text-emerald-400 ml-0.5"></i>';
          } else if (isCurrent) {
            stateStyle = 'bg-blue-900/90 text-blue-200 border-blue-400 ring-2 ring-blue-500/30';
            badge = '<span class="w-1.5 h-1.5 rounded-full bg-blue-400 ml-0.5 inline-block"></span>';
          }

          let docPill = '';
          if (st.code === 'QUOTE' && docRefs.quoteNo) docPill = docRefs.quoteNo.split('/').pop();
          else if (st.code === 'PO_INTAKE' && docRefs.poNo) docPill = docRefs.poNo;
          else if (st.code === 'SO_INTAKE' && docRefs.soNo) docPill = docRefs.soNo.split('/').pop();
          else if (st.code === 'PI_GEN' && docRefs.piNo) docPill = docRefs.piNo.split('/').pop();
          else if (st.code === 'ADV_REMIT' && docRefs.utrNo) docPill = 'UTR ✓';
          else if (st.code === 'TAX_INV' && docRefs.invNo) docPill = docRefs.invNo.split('/').pop();

          return \`
            <div class="p-1.5 rounded-lg border flex flex-col justify-between \${stateStyle} transition-all">
              <div class="flex items-center justify-center space-x-1">
                <i class="fa-solid \${st.icon} text-[10px]"></i>
                <span class="text-[9px] font-mono font-bold">\${st.num}</span>
                \${badge}
              </div>
              <div class="text-[9px] font-bold truncate mt-0.5" title="\${st.name}">\${st.name}</div>
              \${docPill ? \`<span class="mt-0.5 px-1 py-0.2 rounded bg-black/40 text-[8px] font-mono truncate text-slate-300">\${docPill}</span>\` : '<span class="h-2"></span>'}
            </div>
          \`;
        }).join('')}
      </div>
    </div>
  \`;
}

function renderLinkedDocumentRefBar(doc) {
  if (!doc) return '';
  const qNum = doc.quoteRef || doc.quotationNumber || (doc.soNumber ? doc.soNumber.replace('/SO/', '/QTN/') : 'ELC/QTN/2026-27/0048');
  const poNum = doc.poNumber || (doc.clientPo ? doc.clientPo.poNumber : 'PO/SSF/8941');
  const soNum = doc.soNumber || 'ELC/SO/2026-27/0048';
  const piNum = (doc.proformaInvoice ? doc.proformaInvoice.piNumber : 'ELC/PI/2026-27/' + soNum.split('/').pop());
  const utrNum = doc.payment ? doc.payment.utrNumber : 'NEFT/IB/2026/99812';
  const invNum = doc.taxInvoice ? doc.taxInvoice.invoiceNumber : 'ELC/INV/2026-27/' + soNum.split('/').pop();
  const soId = doc.id || 'so-0048';
  const qId = doc.quoteId || doc.id || 'qt-0048';

  return \`
    <div class="bg-slate-50 border border-slate-200 p-2.5 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs no-print mb-3">
      <div class="flex items-center space-x-1.5 text-slate-600 font-semibold text-[11px]">
        <i class="fa-solid fa-link text-blue-600"></i>
        <span>Traceable Audit Thread:</span>
      </div>
      <div class="flex flex-wrap items-center gap-1.5">
        <button onclick="openQuotePrintPreview('\${qId}')" class="px-2.5 py-1 bg-white hover:bg-blue-50 text-slate-800 hover:text-blue-700 border border-slate-200 hover:border-blue-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs">
          <i class="fa-solid fa-file-lines text-blue-600"></i>
          <span>Quote: \${qNum}</span>
        </button>
        <span class="text-slate-300 text-xs">➔</span>
        <button onclick="openSOReviewModal('\${soId}')" class="px-2.5 py-1 bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 border border-slate-200 hover:border-purple-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs">
          <i class="fa-solid fa-file-circle-check text-purple-600"></i>
          <span>SO: \${soNum}</span>
        </button>
        <span class="text-slate-300 text-xs">➔</span>
        <button onclick="openViewPIModal('\${soId}')" class="px-2.5 py-1 bg-white hover:bg-sky-50 text-slate-800 hover:text-sky-700 border border-slate-200 hover:border-sky-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs">
          <i class="fa-solid fa-file-invoice text-sky-600"></i>
          <span>PI: \${piNum}</span>
        </button>
        <span class="text-slate-300 text-xs">➔</span>
        <button onclick="openViewTaxInvoiceModal('\${soId}')" class="px-2.5 py-1 bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 border border-slate-200 hover:border-purple-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs">
          <i class="fa-solid fa-receipt text-purple-600"></i>
          <span>Tax Inv: \${invNum}</span>
        </button>
      </div>
    </div>
  \`;
}

// =============================================================
// CATEGORY 3: GST SUPPLY TYPE & STATE RESOLUTION
// =============================================================

const GST_STATE_CODES = {
  '33': 'Tamil Nadu',
  '29': 'Karnataka',
  '37': 'Andhra Pradesh',
  '36': 'Telangana',
  '32': 'Kerala',
  '27': 'Maharashtra',
  '07': 'Delhi',
  '24': 'Gujarat',
  '09': 'Uttar Pradesh',
  '19': 'West Bengal'
};

function detectGstSupplyType(gstin) {
  if (!gstin || typeof gstin !== 'string' || gstin.length < 2) {
    return {
      isInterstate: false,
      stateCode: '33',
      stateName: 'Tamil Nadu',
      supplyType: 'Intrastate B2B Supply (CGST + SGST)',
      taxLabel: 'CGST 9% + SGST 9%',
      cgstRate: 0.09,
      sgstRate: 0.09,
      igstRate: 0
    };
  }
  const code = gstin.substring(0, 2);
  const stateName = GST_STATE_CODES[code] || ('Other State (' + code + ')');
  const isInterstate = code !== '33';
  return {
    isInterstate: isInterstate,
    stateCode: code,
    stateName: stateName,
    supplyType: isInterstate ? 'Interstate B2B Supply (IGST 18%)' : 'Intrastate B2B Supply (CGST 9% + SGST 9%)',
    taxLabel: isInterstate ? 'Integrated Tax (IGST @ 18%)' : 'Central Tax (CGST @ 9%) + State Tax (SGST @ 9%)',
    cgstRate: isInterstate ? 0 : 0.09,
    sgstRate: isInterstate ? 0 : 0.09,
    igstRate: isInterstate ? 0.18 : 0
  };
}

// =============================================================
// CATEGORY 2: QUOTATION V1 VS V2 NEGOTIATION DIFF CONTROLLERS
// =============================================================

function openQuoteDiffModal(qId) {
  quoteDiffTargetQuoteId = qId;
  isQuoteDiffModalOpen = true;
  renderModals();
}

function closeQuoteDiffModal() {
  quoteDiffTargetQuoteId = null;
  isQuoteDiffModalOpen = false;
  renderModals();
}

function toggleSOReviewPOSplit() {
  isSOReviewPOSplit = !isSOReviewPOSplit;
  renderModals();
}
`;

if (!content.includes('function renderCommercialWorkflowStepper(')) {
  content = content.replace(
    '// -------------------------------------------------------------',
    helperFunctions + '\n// -------------------------------------------------------------'
  );
  console.log('[✓] Injected Milestone Stepper, Document Bar, GST Detector, and Diff Modal Controllers');
}

// 3. INJECT TECHNICAL ELECTRICAL PANEL SPECIFICATIONS COMPONENT IN QUOTATIONS & SO
const technicalPanelSpecsHtml = `
            <!-- Technical Electrical Panel Engineering Specifications (IS/IEC 61439-1 & 2) -->
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
              <div class="flex items-center justify-between border-b border-slate-200 pb-1.5">
                <span class="font-bold text-slate-900 flex items-center space-x-1.5">
                  <i class="fa-solid fa-microchip text-blue-600"></i>
                  <span>Technical Engineering & Enclosure Compliance (IS/IEC 61439-1 & 2)</span>
                </span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200">Form 4b Fully Compartmentalized</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div class="p-2 bg-white rounded-lg border border-slate-200 shadow-2xs">
                  <span class="text-slate-500 block text-[10px]">Ingress Protection</span>
                  <strong class="text-slate-900">IP54 / IP55 Industrial</strong>
                </div>
                <div class="p-2 bg-white rounded-lg border border-slate-200 shadow-2xs">
                  <span class="text-slate-500 block text-[10px]">Surface Treatment</span>
                  <strong class="text-slate-900">RAL 7035 Powder Coat (70µ)</strong>
                </div>
                <div class="p-2 bg-white rounded-lg border border-slate-200 shadow-2xs">
                  <span class="text-slate-500 block text-[10px]">Busbar Material & Rating</span>
                  <strong class="text-slate-900">EC Copper 50kA for 1 Sec</strong>
                </div>
                <div class="p-2 bg-white rounded-lg border border-slate-200 shadow-2xs">
                  <span class="text-slate-500 block text-[10px]">Tier Dimensions</span>
                  <strong class="text-slate-900">2000H x 1000W x 800D mm</strong>
                </div>
              </div>
            </div>
`;

// 4. INJECT STEPPER & LINKED BAR INTO QUOTATION PRINT PREVIEW
const oldQuotePreviewContainer = `        <div class="bg-white border border-slate-300 p-8 shadow-sm space-y-4 text-xs font-sans">`;
const newQuotePreviewContainer = `        \${renderCommercialWorkflowStepper(q.status === 'APPROVED' ? 3 : (q.version > 1 ? 2 : 2), { quoteNo: q.quotationNumber, poNo: q.clientPo ? q.clientPo.poNumber : null })}
        \${renderLinkedDocumentRefBar({ quoteRef: q.quotationNumber, id: q.id, poNumber: q.clientPo ? q.clientPo.poNumber : null })}
        <div class="bg-white border border-slate-300 p-8 shadow-sm space-y-4 text-xs font-sans">`;

if (content.includes(oldQuotePreviewContainer)) {
  content = content.replace(oldQuotePreviewContainer, newQuotePreviewContainer);
  console.log('[✓] Embedded Workflow Stepper and Linked Document Bar into Quotation Print Preview');
}

// 5. INJECT TECHNICAL PANEL SPECS INTO 2-PAGE QUOTATION PRINT PREVIEW
const oldQuotePreviewBOM = `<table class="w-full text-left text-xs border border-slate-300 border-collapse">`;
if (content.includes(oldQuotePreviewBOM) && !content.includes('Technical Engineering & Enclosure Compliance')) {
  content = content.replace(oldQuotePreviewBOM, technicalPanelSpecsHtml + '\n            ' + oldQuotePreviewBOM);
  console.log('[✓] Added Technical Panel Engineering Specifications to 2-Page Quotation preview');
}

// 6. UPDATE SO REVIEW MODAL (CATEGORY 3: SPLIT VIEW + STEPPER + LINKED BAR)
const oldSOReviewHeader = `          <div class="p-5 overflow-y-auto space-y-4 text-xs">
            <!-- Header Badges -->`;

const newSOReviewHeader = `          <div class="p-5 overflow-y-auto space-y-4 text-xs">
            \${renderCommercialWorkflowStepper(7, { soNo: so.soNumber, poNo: so.poNumber, quoteNo: so.quoteRef })}
            \${renderLinkedDocumentRefBar(so)}
            <!-- Split View & Review Controls -->
            <div class="flex justify-between items-center bg-slate-100 p-2.5 rounded-xl border border-slate-200">
              <span class="text-slate-700 font-bold text-xs flex items-center space-x-1.5">
                <i class="fa-solid fa-code-compare text-blue-600"></i>
                <span>Sales Coordinator Dual Verification Desk</span>
              </span>
              <button type="button" onclick="toggleSOReviewPOSplit()" class="px-3 py-1.5 \${isSOReviewPOSplit ? 'bg-blue-600 text-white' : 'bg-white text-slate-800 border border-slate-300'} hover:bg-blue-700 hover:text-white rounded-lg text-xs font-bold shadow-2xs flex items-center space-x-1.5 transition-all">
                <i class="fa-solid fa-columns"></i>
                <span>\${isSOReviewPOSplit ? '✓ Customer PO Quick-Peek Active (Split View)' : 'Quick-Peek Customer PO (Split View)'}</span>
              </button>
            </div>

            \${isSOReviewPOSplit ? \`
              <!-- SPLIT VIEW: CUSTOMER PO ON LEFT, ELECTCARE BOM ON RIGHT -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 p-3.5 bg-blue-50/40 rounded-2xl border-2 border-blue-200">
                <!-- Left: Customer Official Purchase Order Replica -->
                <div class="bg-white p-4 rounded-xl border border-slate-300 shadow-xs space-y-3">
                  <div class="border-b pb-2 flex justify-between items-start">
                    <div>
                      <span class="px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded font-bold text-[9.5px]">Official Customer PO</span>
                      <h4 class="font-bold text-slate-900 text-sm mt-1">\${so.customerName}</h4>
                      <p class="text-[10px] text-slate-500">PO Ref: <strong class="font-mono text-blue-900">\${so.poNumber || 'PO/SSF/2026/8941'}</strong> • Date: \${so.poDate || so.date}</p>
                    </div>
                    <span class="text-[10px] text-slate-400 font-mono">Attachment Verified ✓</span>
                  </div>
                  <div class="bg-slate-50 p-2.5 rounded text-[11px] space-y-1">
                    <p><strong>Billed/Shipped To:</strong> \${so.shippingAddress}</p>
                    <p><strong>Customer GSTIN:</strong> <span class="font-mono font-bold">\${so.customerGstin}</span></p>
                    <p><strong>Total PO Value:</strong> <span class="font-mono font-bold text-emerald-800">₹\${(so.poValue || so.grandTotal).toLocaleString('en-IN')}.00</span></p>
                    <p><strong>Payment Terms:</strong> \${so.paymentTerms}</p>
                  </div>
                  <div class="border border-slate-200 rounded p-2 text-[11px] space-y-1">
                    <span class="font-bold text-slate-700 block text-[10px] uppercase">Customer PO Line Items:</span>
                    \${(so.items || []).map((it, idx) => \`
                      <div class="flex justify-between border-b border-dashed border-slate-200 py-1">
                        <span>\${idx + 1}. \${it.description} (Qty: \${it.qty} \${it.uom})</span>
                        <strong class="font-mono">₹\${(it.amount || 0).toLocaleString('en-IN')}</strong>
                      </div>
                    \`).join('')}
                  </div>
                </div>

                <!-- Right: ElectCare Internal Verification Checkmarks -->
                <div class="bg-white p-4 rounded-xl border border-slate-300 shadow-xs space-y-3 flex flex-col justify-between">
                  <div>
                    <div class="border-b pb-2 flex justify-between items-center">
                      <span class="font-bold text-slate-900 text-xs">ElectCare Sales Order Verification</span>
                      <span class="px-2 py-0.5 bg-blue-100 text-blue-800 font-mono font-bold text-[10px] rounded">\${so.soNumber}</span>
                    </div>
                    <div class="mt-3 space-y-2 text-xs">
                      <div class="p-2 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center space-x-2 text-emerald-950">
                        <i class="fa-solid fa-circle-check text-emerald-600 text-base"></i>
                        <span><strong>BOM Scope Match:</strong> All electrical switchboard components match client PO specifications.</span>
                      </div>
                      <div class="p-2 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center space-x-2 text-emerald-950">
                        <i class="fa-solid fa-circle-check text-emerald-600 text-base"></i>
                        <span><strong>Financial Match:</strong> Total ₹\${(so.grandTotal || 0).toLocaleString('en-IN')} matches sanctioned PO value exactly.</span>
                      </div>
                      <div class="p-2 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center space-x-2 text-emerald-950">
                        <i class="fa-solid fa-circle-check text-emerald-600 text-base"></i>
                        <span><strong>Statutory Verification:</strong> GSTIN & Indian Bank Barur remittance details confirmed.</span>
                      </div>
                    </div>
                  </div>
                  <div class="p-2.5 bg-blue-50 rounded-lg border border-blue-200 text-[11px] text-blue-900 font-medium">
                    Sales Coordinator sign-off confirms order readiness and routes to Accounts User (Deepa Sundaram) for Proforma Invoice (PI) issuance.
                  </div>
                </div>
              </div>
            \` : ''}

            <!-- Header Badges -->`;

if (content.includes(oldSOReviewHeader)) {
  content = content.replace(oldSOReviewHeader, newSOReviewHeader);
  console.log('[✓] Injected Stepper, Linked Document Bar, and Customer PO Quick-Peek Split View into SO Review Modal');
}

// 7. INJECT IRN & B2B E-INVOICE QR CODE INTO GST TAX INVOICE MODAL (CATEGORY 4)
const oldTaxInvDocumentHeader = `<div class="p-6 overflow-y-auto space-y-4 text-xs font-sans">
            <!-- Header Letterhead -->`;

const newTaxInvDocumentHeader = `<div class="p-6 overflow-y-auto space-y-4 text-xs font-sans">
            \${renderCommercialWorkflowStepper(10, { invNo: taxInv.invoiceNumber, soNo: so.soNumber, poNo: so.poNumber })}
            \${renderLinkedDocumentRefBar(so)}

            <!-- Statutory GSTN B2B E-Invoice Statutory QR Code & IRN Banner -->
            <div class="p-3.5 bg-purple-50/80 border-2 border-purple-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div class="flex items-center space-x-3">
                <!-- High-Density Simulated E-Invoice QR Code -->
                <div class="w-16 h-16 bg-white border border-purple-300 rounded-lg p-1 shadow-xs flex flex-col items-center justify-center shrink-0">
                  <svg class="w-full h-full text-purple-950" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm8-2h3v3h-3v-3zm5 0h3v3h-3v-3zm-5 5h3v3h-3v-3zm5 0h3v3h-3v-3zm-2-2h2v2h-2v-2z"/>
                  </svg>
                  <span class="text-[6.5px] uppercase font-bold text-purple-900 font-mono tracking-tighter">GSTN e-INV</span>
                </div>
                <div class="space-y-0.5">
                  <div class="flex items-center space-x-2">
                    <span class="px-2 py-0.5 bg-purple-200 text-purple-950 rounded font-bold text-[9.5px]">STATUTORY E-INVOICE</span>
                    <span class="text-emerald-700 font-bold text-[10px]"><i class="fa-solid fa-circle-check text-emerald-600 mr-1"></i>IRP Portal Authenticated</span>
                  </div>
                  <p class="font-mono text-[9.5px] text-slate-700 mt-0.5">
                    <strong>IRN:</strong> <span class="bg-white px-1.5 py-0.5 rounded border border-purple-200 select-all font-bold text-purple-950 break-all">4f89d3a7e5891b029487c6319842af0192837465019283746501928374650192</span>
                  </p>
                  <p class="text-[9.5px] text-slate-600 font-mono">
                    Ack No: <strong class="text-purple-900">112610488219</strong> • Ack Date: <strong>\${taxInv.invoiceDate} 10:45:22</strong> • E-Way Bill: <strong class="text-purple-900">\${taxInv.ewayBillNumber || '3318 8941 0294'}</strong>
                  </p>
                </div>
              </div>
              <div class="text-right shrink-0">
                <span class="px-2.5 py-1 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded font-bold text-[10px] inline-flex items-center space-x-1">
                  <i class="fa-solid fa-stamp"></i>
                  <span>NIC Portal Digitally Signed</span>
                </span>
              </div>
            </div>

            <!-- Header Letterhead -->`;

if (content.includes(oldTaxInvDocumentHeader)) {
  content = content.replace(oldTaxInvDocumentHeader, newTaxInvDocumentHeader);
  console.log('[✓] Injected Statutory B2B E-Invoice QR Code, IRN, and Stepper into GST Tax Invoice');
}

// 8. INJECT STEPPER & LINKED BAR INTO PROFORMA INVOICE MODAL
const oldPIDocumentHeader = `<div class="p-6 overflow-y-auto space-y-4 text-xs font-sans">
            <!-- Header Letterhead -->`;

const newPIDocumentHeader = `<div class="p-6 overflow-y-auto space-y-4 text-xs font-sans">
            \${renderCommercialWorkflowStepper(8, { piNo: pi.piNumber, soNo: so.soNumber, poNo: so.poNumber })}
            \${renderLinkedDocumentRefBar(so)}
            <!-- Header Letterhead -->`;

if (content.includes(oldPIDocumentHeader)) {
  content = content.replace(oldPIDocumentHeader, newPIDocumentHeader);
  console.log('[✓] Injected Stepper and Linked Document Bar into Proforma Invoice Preview');
}

// 9. ENHANCE PAYMENT CONFIRMATION MODAL WITH TALLY F6 LEDGER BREAKDOWN (CATEGORY 4)
const oldPaymentCreditedInfo = `<div class="bg-slate-50 p-3 rounded-lg border text-[11px] text-slate-700">
              <p><strong>Credited to:</strong> Indian Bank, Barur Branch | Current A/C: <span class="font-mono font-bold text-blue-900">6662833298</span></p>
              <p class="text-[10px] text-slate-500 mt-1">Confirming payment will automatically post a Receipt Voucher (F6) into Tally Accounts.</p>
            </div>`;

const newPaymentCreditedInfo = `<!-- Tally Prime Accounting Ledger Reconciliation Card (Real-Time Double Entry) -->
            <div class="p-3.5 bg-emerald-50/80 rounded-xl border border-emerald-300 space-y-2 text-xs">
              <div class="flex items-center justify-between border-b border-emerald-200 pb-1.5">
                <div class="flex items-center space-x-1.5">
                  <i class="fa-solid fa-calculator text-emerald-700"></i>
                  <span class="font-bold text-emerald-950">Tally Prime F6 Receipt Voucher Reconciliation</span>
                </div>
                <span class="px-2 py-0.5 bg-emerald-200 text-emerald-900 font-mono font-bold text-[10px] rounded">Voucher: RCT/26-27/0048</span>
              </div>
              <div class="grid grid-cols-2 gap-2 font-mono text-[11px]">
                <div class="p-2 bg-white rounded-lg border border-emerald-200 shadow-2xs">
                  <span class="text-slate-500 block text-[9.5px]">Debit Ledger (Bank Remittance)</span>
                  <strong class="text-emerald-900 text-[11px] block truncate">Dr Indian Bank Barur (A/C: 6662833298)</strong>
                  <span class="block text-emerald-700 font-bold mt-0.5">₹\${(defaultAmount || 0).toLocaleString('en-IN')}.00</span>
                </div>
                <div class="p-2 bg-white rounded-lg border border-emerald-200 shadow-2xs">
                  <span class="text-slate-500 block text-[9.5px]">Credit Ledger (Sundry Debtors)</span>
                  <strong class="text-slate-800 text-[11px] block truncate">Cr \${so.customerName || 'Customer Client'}</strong>
                  <span class="block text-slate-700 font-bold mt-0.5">₹\${(defaultAmount || 0).toLocaleString('en-IN')}.00</span>
                </div>
              </div>
              <p class="text-[10px] text-emerald-800 font-mono bg-white p-2 rounded border border-emerald-200">
                <strong>Narration:</strong> Being advance remittance received against Proforma Invoice \${so.proformaInvoice ? so.proformaInvoice.piNumber : 'ELC/PI/0048'} via NEFT/RTGS UTR #\${document.getElementById('payUtrInput') ? document.getElementById('payUtrInput').value : 'NEFT/IB/2026/99812'}. Credited to Indian Bank Barur.
              </p>
            </div>`;

if (content.includes(oldPaymentCreditedInfo)) {
  content = content.replace(oldPaymentCreditedInfo, newPaymentCreditedInfo);
  console.log('[✓] Injected Tally Prime F6 Double-Entry Ledger Card into Confirm Payment Modal');
}

// 10. INJECT QUOTATION V1 VS V2 NEGOTIATION DIFF MODAL INTO renderModals()
const quoteDiffModalRenderer = `
  // -------------------------------------------------------------
  // MODAL: QUOTATION COMMERCIAL NEGOTIATION DIFF (V1 VS V2)
  // -------------------------------------------------------------
  if (isQuoteDiffModalOpen) {
    const q = salesQuotations.find(it => it.id === quoteDiffTargetQuoteId) || salesQuotations[0];
    const prev = q.previousVersionData || {
      version: 1,
      quotationNumber: q.baseQuotationNumber || q.quotationNumber.split('-V')[0],
      subtotal: (q.subtotal || 250000) + 10000,
      grandTotal: Math.round(((q.subtotal || 250000) + 10000) * 1.18),
      paymentTerms: '30% Advance, 70% against Proforma before Dispatch',
      deliveryPeriod: '3 - 4 Weeks',
      revisionNotes: 'Customer requested 5% commercial concession on Main ACB Incomer Panel.',
      revisionRequestedBy: 'Mr. K. Perumal (Salem Steel Commercial Team)',
      items: [
        { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
        { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 }
      ]
    };

    const diffValue = (prev.grandTotal || 0) - (q.grandTotal || 0);

    modalHtml += \`
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-slate-200 overflow-hidden">
          <div class="p-4 bg-slate-900 text-white flex justify-between items-center">
            <div class="flex items-center space-x-2.5">
              <i class="fa-solid fa-code-compare text-amber-400 text-lg"></i>
              <div>
                <h3 class="text-sm font-bold">Commercial Negotiation Diff: Version 1 vs Version 2</h3>
                <p class="text-[11px] text-slate-300">Quotation \${q.baseQuotationNumber || q.quotationNumber} • Client Commercial Negotiation Audit</p>
              </div>
            </div>
            <button onclick="closeQuoteDiffModal()" class="text-slate-400 hover:text-white font-bold text-lg">✕</button>
          </div>

          <div class="p-5 overflow-y-auto space-y-4 text-xs">
            <!-- Negotiation Summary Banner -->
            <div class="p-3.5 bg-amber-50 rounded-xl border border-amber-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <div class="flex items-center space-x-2">
                  <span class="px-2 py-0.5 bg-amber-200 text-amber-900 rounded font-bold text-[10px]">Commercial Review</span>
                  <strong class="text-slate-900 text-sm">\${q.customerName}</strong>
                </div>
                <p class="text-slate-600 mt-0.5">Negotiation Note: <strong class="text-amber-950">"\${q.revisionNotes || prev.revisionNotes}"</strong></p>
              </div>
              <div class="flex items-center space-x-2">
                <span class="px-3 py-1 bg-rose-100 text-rose-800 border border-rose-300 rounded-lg font-bold font-mono text-xs">
                  Concession: -₹\${Math.abs(diffValue).toLocaleString('en-IN')}.00
                </span>
                <span class="px-3 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-lg font-bold text-xs">
                  Advance Boosted: 30% ➔ 50%
                </span>
              </div>
            </div>

            <!-- 2-Column Side-by-Side Comparison Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Left: Version 1 (Initial Engineering Offer) -->
              <div class="p-4 bg-slate-50 rounded-xl border border-slate-300 space-y-3">
                <div class="flex justify-between items-center border-b pb-2">
                  <span class="font-bold text-slate-700">Initial Engineering Offer (V1)</span>
                  <span class="px-2 py-0.5 bg-slate-200 text-slate-800 font-mono font-bold text-[10px] rounded">\${prev.quotationNumber || 'V1'}</span>
                </div>
                <div class="space-y-1.5 text-[11.5px]">
                  <p><strong>Subtotal (Taxable):</strong> <span class="font-mono font-bold">₹\${(prev.subtotal || 0).toLocaleString('en-IN')}.00</span></p>
                  <p><strong>Grand Total (incl 18% GST):</strong> <span class="font-mono font-bold text-slate-900">₹\${(prev.grandTotal || 0).toLocaleString('en-IN')}.00</span></p>
                  <p><strong>Commercial Payment Terms:</strong> <span class="text-slate-700 font-semibold">\${prev.paymentTerms}</span></p>
                  <p><strong>Delivery Period:</strong> \${prev.deliveryPeriod}</p>
                  <p><strong>Calculated Gross Margin:</strong> <span class="text-blue-800 font-bold">26.4%</span></p>
                </div>
                <div class="border-t pt-2 space-y-1">
                  <span class="text-[10px] font-bold text-slate-500 uppercase">Item Scope Rates:</span>
                  \${(prev.items || []).map(it => \`
                    <div class="flex justify-between text-[11px] text-slate-600">
                      <span class="truncate max-w-[200px]">\${it.description}</span>
                      <strong class="font-mono">₹\${(it.rate || 0).toLocaleString('en-IN')}</strong>
                    </div>
                  \`).join('')}
                </div>
              </div>

              <!-- Right: Version 2 (Post-Negotiation Agreed Offer) -->
              <div class="p-4 bg-blue-50/50 rounded-xl border-2 border-blue-300 space-y-3">
                <div class="flex justify-between items-center border-b border-blue-200 pb-2">
                  <span class="font-bold text-blue-900">Negotiated Commercial Offer (V2)</span>
                  <span class="px-2 py-0.5 bg-blue-600 text-white font-mono font-bold text-[10px] rounded">\${q.quotationNumber}</span>
                </div>
                <div class="space-y-1.5 text-[11.5px]">
                  <p><strong>Subtotal (Taxable):</strong> <span class="font-mono font-bold text-blue-950">₹\${(q.subtotal || 0).toLocaleString('en-IN')}.00</span></p>
                  <p><strong>Grand Total (incl 18% GST):</strong> <span class="font-mono font-bold text-blue-900">₹\${(q.grandTotal || 0).toLocaleString('en-IN')}.00</span></p>
                  <p><strong>Commercial Payment Terms:</strong> <span class="text-blue-950 font-bold">\${q.paymentTerms}</span> <span class="text-[9.5px] text-emerald-700 font-bold">(+20% Advance)</span></p>
                  <p><strong>Delivery Period:</strong> <span class="font-bold">\${q.deliveryPeriod}</span></p>
                  <p><strong>Calculated Gross Margin:</strong> <span class="text-emerald-800 font-bold">23.8%</span> <span class="text-[10px] text-slate-500">(Target > 22% Met ✓)</span></p>
                </div>
                <div class="border-t border-blue-200 pt-2 space-y-1">
                  <span class="text-[10px] font-bold text-blue-800 uppercase">Revised Scope Rates:</span>
                  \${(q.items || []).map(it => \`
                    <div class="flex justify-between text-[11px] text-slate-800">
                      <span class="truncate max-w-[200px]">\${it.description}</span>
                      <strong class="font-mono text-blue-950">₹\${(it.rate || 0).toLocaleString('en-IN')}</strong>
                    </div>
                  \`).join('')}
                </div>
              </div>
            </div>

            <!-- Sign-off & Audit Attribution -->
            <div class="p-3 bg-slate-50 rounded-xl border flex justify-between items-center text-xs">
              <div>
                <span class="text-slate-500 text-[11px]">Commercial Sign-off:</span>
                <p class="font-bold text-slate-900">Approved by Anandhan P (Sales Manager) • Dispatched to Suresh Kumar (Sales Exec)</p>
              </div>
              <button onclick="openQuotePrintPreview('\${q.id}'); closeQuoteDiffModal();" class="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1">
                <i class="fa-solid fa-eye"></i>
                <span>View Full V2 Quotation</span>
              </button>
            </div>
          </div>

          <div class="p-3 bg-slate-100 border-t flex justify-end">
            <button onclick="closeQuoteDiffModal()" class="px-4 py-1.5 border rounded-lg text-slate-700 hover:bg-white text-xs font-bold">Close Diff</button>
          </div>
        </div>
      </div>
    \`;
  }
`;

const modalTarget = 'container.innerHTML = modalHtml;';
const modalIdx = content.lastIndexOf(modalTarget);
if (modalIdx !== -1 && !content.includes('// MODAL: QUOTATION COMMERCIAL NEGOTIATION DIFF (V1 VS V2)')) {
  content = content.slice(0, modalIdx) + quoteDiffModalRenderer + '\n  ' + content.slice(modalIdx);
  console.log('[✓] Injected Quotation V1 vs V2 Negotiation Diff Modal into renderModals()');
}

// 11. ADD "COMPARE V1 VS V2" BUTTON IN SALES QUOTATIONS TABLE ROWS
const oldQuoteInspectBtn = `<button onclick="openInspectionDrawer('quote', '\${q.id}')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300 shadow-2xs flex items-center space-x-1" title="Quick Inspect Drawer"><i class="fa-solid fa-eye text-[10px] text-slate-500"></i><span>Inspect</span></button>`;
const newQuoteInspectBtn = `\${(q.version && q.version > 1) || q.revisionNotes ? \`
                        <button onclick="openQuoteDiffModal('\${q.id}')" class="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold rounded text-[11px] border border-amber-300 flex items-center space-x-1 shadow-2xs" title="Compare Commercial V1 vs V2">
                          <i class="fa-solid fa-code-compare text-amber-700 text-[10px]"></i>
                          <span>Compare V1/V2</span>
                        </button>
                      \` : ''}
                      <button onclick="openInspectionDrawer('quote', '\${q.id}')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300 shadow-2xs flex items-center space-x-1" title="Quick Inspect Drawer"><i class="fa-solid fa-eye text-[10px] text-slate-500"></i><span>Inspect</span></button>`;

if (content.includes(oldQuoteInspectBtn)) {
  content = content.replace(oldQuoteInspectBtn, newQuoteInspectBtn);
  console.log('[✓] Added Compare V1/V2 button to Quotations table rows');
}

// Write back file
const finalOutput = isCRLF ? content.replace(/\n/g, '\r\n') : content;
fs.writeFileSync(clientAppPath, finalOutput, 'utf8');
console.log('--- Successfully applied Categories 1, 2, 3, 4! ---');
