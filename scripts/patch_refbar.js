const fs = require('fs');
const path = 'C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.js';

let content = fs.readFileSync(path, 'utf8');
const isCRLF = content.includes('\r\n');
let norm = content.replace(/\r\n/g, '\n');

const refBarStart = 'function renderLinkedDocumentRefBar(doc)';
const refBarEndMarker = '// =============================================================\n// CATEGORY 3: GST SUPPLY TYPE & STATE RESOLUTION';

const startIndex = norm.indexOf(refBarStart);
const endIndex = norm.indexOf(refBarEndMarker);

if (startIndex !== -1 && endIndex !== -1) {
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

`;

  norm = norm.slice(0, startIndex) + newRefBarCode + norm.slice(endIndex);
  console.log('[✓] Successfully updated renderLinkedDocumentRefBar using slice indices!');
} else {
  console.log('[!] Error: could not find indices for refBar replacement');
}

if (isCRLF) {
  norm = norm.replace(/\n/g, '\r\n');
}

fs.writeFileSync(path, norm, 'utf8');
console.log('Done.');
