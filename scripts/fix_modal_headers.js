const fs = require('fs');
const path = 'C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.js';
let content = fs.readFileSync(path, 'utf8');

const isCRLF = content.includes('\r\n');
let norm = content.replace(/\r\n/g, '\n');

// 1. In isViewPIModalOpen, restore the clean PI header with stepper 8
const piRegex = /(if\s*\(isViewPIModalOpen\)[\s\S]*?<div class="p-6 overflow-y-auto space-y-4 text-xs font-sans">)[\s\S]*?(<!-- Header Letterhead -->)/;

const piCleanHeader = `$1
            \${renderCommercialWorkflowStepper(8, { piNo: pi.piNumber, soNo: so.soNumber, poNo: so.poNumber })}
            \${renderLinkedDocumentRefBar(so)}

            $2`;

norm = norm.replace(piRegex, piCleanHeader);

// 2. In isViewTaxInvoiceModalOpen, place stepper 10 and the e-invoice statutory block
const taxRegex = /(if\s*\(isViewTaxInvoiceModalOpen\)[\s\S]*?<div class="p-6 overflow-y-auto space-y-4 text-xs font-sans">)[\s\S]*?(<!-- Header Letterhead -->)/;

const taxCleanHeader = `$1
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

            $2`;

norm = norm.replace(taxRegex, taxCleanHeader);

if (isCRLF) {
  norm = norm.replace(/\n/g, '\r\n');
}

fs.writeFileSync(path, norm, 'utf8');
console.log('Fixed PI and Tax Invoice modal headers successfully');
