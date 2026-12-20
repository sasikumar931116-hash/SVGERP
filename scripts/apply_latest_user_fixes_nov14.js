const fs = require('fs');
const path = require('path');

const clientAppPath = path.join(__dirname, '..', 'server', 'client_app.js');
let code = fs.readFileSync(clientAppPath, 'utf8');

console.log('--- Applying User Fixes (Nov 14, 2026) ---');

// =========================================================================
// FIX 1: GIVE PERSON NAME FOR STORE INCHARGE: Rajendran M (Initials: RM)
// =========================================================================
console.log('1. Updating Store In-charge persona to Rajendran M...');
code = code.replace(
  `  {
    id: 'store_incharge',
    name: 'Store In-charge',
    role: 'INVENTORY_USER',
    deptCategory: 'stores',
    designation: 'Stores & Inventory Manager',
    dept: 'Warehouse & Stores',
    email: 'stores.incharge@svgelectric.com',
    initials: 'SI',`,
  `  {
    id: 'store_incharge',
    name: 'Rajendran M',
    role: 'INVENTORY_USER',
    deptCategory: 'stores',
    designation: 'Store In-charge (Stores & Inventory)',
    dept: 'Warehouse & Stores',
    email: 'rajendran.m@svgelectric.com',
    initials: 'RM',`
);

code = code.replace(
  "requestedBy: 'Store In-charge (Stores & Inventory)',",
  "requestedBy: 'Rajendran M (Store In-charge)',"
);

code = code.replace(
  "meta: 'Tax Invoice generated. Coordinate with Store In-charge to verify panel assembly completion, wiring and staging.',",
  "meta: 'Tax Invoice generated. Coordinate with Rajendran M (Store In-charge) to verify panel assembly completion, wiring and staging.',"
);

code = code.replace(
  "alert('Material Check Requested!\\nNotification dispatched to Store In-charge (Inventory User) to verify component availability & staging in warehouse.');",
  "alert('Material Check Requested!\\nNotification dispatched to Rajendran M (Store In-charge) to verify component availability & staging in warehouse.');"
);

code = code.replaceAll(
  "const storeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Store In-charge (Inventory User)';",
  "const storeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Rajendran M (Store In-charge)';"
);

code = code.replace(
  "Store In-charge notified in To-Do list to inward upon arrival.",
  "Rajendran M (Store In-charge) notified in To-Do list to inward upon arrival."
);

// =========================================================================
// FIX 2: REMOVE "CREATE NEW COMPANY" OPTION FROM DROPDOWN
// (Right top in Section 1 "Create New Company" button is enough)
// =========================================================================
console.log('2. Removing create_new_company option from dropdown...');
code = code.replace(
  `<option value="create_new_company" class="font-bold text-blue-600 bg-blue-50">➕ Create New Company (Go to Create Lead Page)</option>\r\n`,
  ''
);
code = code.replace(
  `<option value="create_new_company" class="font-bold text-blue-600 bg-blue-50">➕ Create New Company (Go to Create Lead Page)</option>\n`,
  ''
);

// =========================================================================
// FIX 3: PREVENT FORM SCROLLING TO TOP WHEN ENTERING FREIGHT CHARGES
// (In-place updateQuotationFinancialDisplay + Scroll preservation)
// =========================================================================
console.log('3. Implementing in-place financial updates to eliminate scroll jump on typing...');

const updateFinancialDisplayFn = `
function updateQuotationFinancialDisplay() {
  if (!createQuoteFormData) return;
  const fin = calculateQuotationFinancials();

  // 1. Update Applied Freight badge text
  const freightAppliedEl = document.getElementById('qAppliedFreightText');
  if (freightAppliedEl) {
    freightAppliedEl.innerText = '₹' + fin.freightAmt.toLocaleString('en-IN') + '.00';
  }

  // 2. Update Freight inputs without disturbing the currently focused input
  const fAmtEl = document.getElementById('qFreightAmount');
  const fPctEl = document.getElementById('qFreightPct');
  if (createQuoteFormData.freightType === 'amount') {
    if (fPctEl && document.activeElement !== fPctEl) {
      fPctEl.value = fin.fgSubtotal > 0 ? ((fin.freightAmt / fin.fgSubtotal) * 100).toFixed(1) : '0';
    }
  } else if (createQuoteFormData.freightType === 'percent') {
    if (fAmtEl && document.activeElement !== fAmtEl) {
      fAmtEl.value = fin.freightAmt || '';
    }
  }

  // 3. Update Applied Packing badge text
  const packingAppliedEl = document.getElementById('qAppliedPackingText');
  if (packingAppliedEl) {
    packingAppliedEl.innerText = '₹' + fin.packingAmt.toLocaleString('en-IN') + '.00';
  }

  // 4. Update Packing inputs without disturbing the currently focused input
  const pAmtEl = document.getElementById('qPackingAmount');
  const pPctEl = document.getElementById('qPackingPct');
  if (createQuoteFormData.packingType === 'amount') {
    if (pPctEl && document.activeElement !== pPctEl) {
      pPctEl.value = fin.fgSubtotal > 0 ? ((fin.packingAmt / fin.fgSubtotal) * 100).toFixed(1) : '0';
    }
  } else if (createQuoteFormData.packingType === 'percent') {
    if (pAmtEl && document.activeElement !== pAmtEl) {
      pAmtEl.value = fin.packingAmt || '';
    }
  }

  // 5. Update Payment Terms Preview Badge
  const termsPreviewEl = document.getElementById('qPaymentTermsPreview');
  if (termsPreviewEl) {
    termsPreviewEl.innerHTML = \`
      <span>
        <i class="fa-solid fa-calculator text-blue-600 mr-1.5"></i>
        <strong>Advance:</strong> \${fin.advPct}% (₹\${fin.advanceAmount.toLocaleString('en-IN')}) | <strong>Balance:</strong> \${fin.balPct}% (₹\${fin.balanceAmount.toLocaleString('en-IN')}) against Proforma before Dispatch
      </span>
      <span class="text-[10px] text-blue-800 font-bold uppercase tracking-wider">Auto-Balanced (Total 100%)</span>
    \`;
  }

  // 6. Update Financial Breakdown Card in-place (no scroll reset!)
  const finCard = document.getElementById('qFinancialSummaryCard');
  if (finCard) {
    finCard.innerHTML = \`
      <div class="flex justify-between text-slate-300">
        <span class="text-slate-400 font-sans">FG Products Net Subtotal:</span>
        <strong class="text-white">₹\${fin.fgSubtotal.toLocaleString('en-IN')}.00</strong>
      </div>
      <div class="flex justify-between text-slate-300">
        <span class="text-slate-400 font-sans">Freight Charges:</span>
        <span>+ ₹\${fin.freightAmt.toLocaleString('en-IN')}.00</span>
      </div>
      <div class="flex justify-between text-slate-300">
        <span class="text-slate-400 font-sans">Packing & Other Charges:</span>
        <span>+ ₹\${fin.packingAmt.toLocaleString('en-IN')}.00</span>
      </div>
      <div class="flex justify-between border-t border-slate-700 pt-1 text-slate-200 font-bold">
        <span class="text-slate-300 font-sans">Total Taxable Value:</span>
        <span>₹\${fin.taxableBase.toLocaleString('en-IN')}.00</span>
      </div>
      \${!fin.isInterstate ? \`
        <div class="flex justify-between text-slate-400">
          <span class="font-sans">CGST @ 9%:</span>
          <span>₹\${fin.cgst.toLocaleString('en-IN')}.00</span>
        </div>
        <div class="flex justify-between text-slate-400">
          <span class="font-sans">SGST @ 9%:</span>
          <span>₹\${fin.sgst.toLocaleString('en-IN')}.00</span>
        </div>
      \` : \`
        <div class="flex justify-between text-slate-400">
          <span class="font-sans">IGST @ 18%:</span>
          <span>₹\${fin.igst.toLocaleString('en-IN')}.00</span>
        </div>
      \`}
      <div class="flex justify-between text-sm border-t-2 border-slate-700 pt-2 text-emerald-400 font-black">
        <span class="font-sans uppercase text-xs text-white">Grand Total (Inclusive of GST):</span>
        <span>₹\${fin.grandTotal.toLocaleString('en-IN')}.00</span>
      </div>
      <div class="flex justify-between text-[11px] pt-1 text-blue-300 border-t border-slate-800">
        <span>Advance Due (\${fin.advPct}%): ₹\${fin.advanceAmount.toLocaleString('en-IN')}</span>
        <span>Balance Due (\${fin.balPct}%): ₹\${fin.balanceAmount.toLocaleString('en-IN')}</span>
      </div>
    \`;
  }
}
`;

// Replace onFreightModeChange, onFreightValueChange, onPackingModeChange, onPackingValueChange
const oldFreightPackingHandlersRegex = /function onFreightModeChange\(mode\) \{[\s\S]*?function onPackingValueChange\(val, mode\) \{[\s\S]*?\n\}/m;
const newFreightPackingHandlers = `${updateFinancialDisplayFn}
function onFreightModeChange(mode) {
  if (!createQuoteFormData) return;
  createQuoteFormData.freightType = mode;
  updateQuotationFinancialDisplay();
}

function onFreightValueChange(val, mode) {
  if (!createQuoteFormData) return;
  createQuoteFormData.freightType = mode;
  createQuoteFormData.freightValue = Math.max(0, Number(val) || 0);
  updateQuotationFinancialDisplay();
}

function onPackingModeChange(mode) {
  if (!createQuoteFormData) return;
  createQuoteFormData.packingType = mode;
  updateQuotationFinancialDisplay();
}

function onPackingValueChange(val, mode) {
  if (!createQuoteFormData) return;
  createQuoteFormData.packingType = mode;
  createQuoteFormData.packingValue = Math.max(0, Number(val) || 0);
  updateQuotationFinancialDisplay();
}`;

code = code.replace(oldFreightPackingHandlersRegex, newFreightPackingHandlers);

// Ensure modal container has id="quoteModalScrollContainer"
code = code.replace(
  '<div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto border border-slate-200">',
  '<div id="quoteModalScrollContainer" class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto border border-slate-200">'
);

// Ensure Freight & Packing applied texts and Financial Card have their IDs
code = code.replace(
  '<strong class="font-mono text-blue-900">₹${fin.freightAmt.toLocaleString(\'en-IN\')}.00</strong>',
  '<strong id="qAppliedFreightText" class="font-mono text-blue-900">₹${fin.freightAmt.toLocaleString(\'en-IN\')}.00</strong>'
);

code = code.replace(
  '<strong class="font-mono text-blue-900">₹${fin.packingAmt.toLocaleString(\'en-IN\')}.00</strong>',
  '<strong id="qAppliedPackingText" class="font-mono text-blue-900">₹${fin.packingAmt.toLocaleString(\'en-IN\')}.00</strong>'
);

code = code.replace(
  '<div class="p-4 bg-slate-900 text-white rounded-xl space-y-1.5 text-xs font-mono">',
  '<div id="qFinancialSummaryCard" class="p-4 bg-slate-900 text-white rounded-xl space-y-1.5 text-xs font-mono">'
);

// Update renderModals() to preserve scroll position of quoteModalScrollContainer
const oldRenderModalsStart = `function renderModals() {
  const container = document.getElementById('modalContainer');
  if (!container) return;

  let modalHtml = '';`;

const newRenderModalsStart = `function renderModals() {
  const container = document.getElementById('modalContainer');
  if (!container) return;

  const prevModalScroll = document.getElementById('quoteModalScrollContainer');
  const savedScrollTop = prevModalScroll ? prevModalScroll.scrollTop : 0;
  const activeInputId = document.activeElement ? document.activeElement.id : null;

  let modalHtml = '';`;

const oldRenderModalsEnd = `  container.innerHTML = modalHtml;
}`;

const newRenderModalsEnd = `  container.innerHTML = modalHtml;

  // Restore scroll position so modal never jumps to top
  if (savedScrollTop > 0) {
    const newModalScroll = document.getElementById('quoteModalScrollContainer');
    if (newModalScroll) newModalScroll.scrollTop = savedScrollTop;
  }
  if (activeInputId) {
    const elToFocus = document.getElementById(activeInputId);
    if (elToFocus && typeof elToFocus.focus === 'function' && document.activeElement !== elToFocus) {
      elToFocus.focus();
    }
  }
}`;

code = code.replace(oldRenderModalsStart, newRenderModalsStart);
code = code.replace(oldRenderModalsEnd, newRenderModalsEnd);

fs.writeFileSync(clientAppPath, code, 'utf8');
console.log('Successfully applied all 3 fixes to client_app.js!');
