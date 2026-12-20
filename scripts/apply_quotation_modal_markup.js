const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, '..', 'server', 'client_app.js');
let code = fs.readFileSync(appPath, 'utf8');

console.log('--- Replacing Quotation Modal Markup with Sections 1, 2, and 3 ---');

const startMarker = '  // 3. Create / Resubmit Quotation Modal\r\n  if (isCreateQuoteModalOpen) {';
const endMarker = '  // 4. Create CRM Lead Modal\r\n  if (isCreateLeadModalOpen) {';

const startIndex = code.indexOf(startMarker);
const endIndex = code.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error('Markers not found! Start:', startIndex, 'End:', endIndex);
  process.exit(1);
}

const newModalMarkup = `  // 3. Create / Resubmit Quotation Modal
  if (isCreateQuoteModalOpen) {
    const editQuote = editingQuoteId ? salesQuotations.find(it => it.id === editingQuoteId) : null;
    const fin = calculateQuotationFinancials();

    modalHtml += \`
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-file-invoice-dollar text-blue-600"></i>
                <span>\${editQuote ? 'Edit & Resubmit Quotation (' + editQuote.quotationNumber + ')' : 'Create New Engineering Quotation'}</span>
              </h3>
              <p class="text-xs text-slate-500">3-Stage Guided Flow: Lead Details Autofill ➔ Finished Goods (FG) Schedule ➔ Commercial Terms & Financials</p>
            </div>
            <button onclick="closeCreateQuoteModal()" class="text-slate-400 hover:text-slate-600 text-lg font-bold">✕</button>
          </div>

          \${editQuote && editQuote.revisionNotes ? \`
            <div class="p-3 bg-amber-50 border-l-4 border-amber-500 rounded text-xs text-amber-900 space-y-1">
              <strong class="block uppercase text-[10px] tracking-wider text-amber-700 font-bold">Revision Notes from Approver (\${editQuote.revisionRequestedBy}):</strong>
              <p class="font-medium">"\${editQuote.revisionNotes}"</p>
            </div>
          \` : ''}

          <form onsubmit="saveNewQuotationSubmit(event)" class="space-y-4 text-xs">
            <!-- ======================================================== -->
            <!-- 1ST SECTION: COMPANY NAME & AUTO-FETCHED LEAD DETAILS    -->
            <!-- ======================================================== -->
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 shadow-2xs">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-1 border-b border-slate-200">
                <span class="text-xs font-bold text-slate-900 uppercase flex items-center space-x-1.5">
                  <i class="fa-solid fa-address-card text-blue-600"></i>
                  <span>1. Customer & Lead Details (Auto-fetched from Selection):</span>
                </span>
                <span class="text-[10.5px] text-blue-700 font-bold flex items-center space-x-1">
                  <i class="fa-solid fa-wand-magic-sparkles text-[10px]"></i>
                  <span>Selecting company auto-populates all lead details</span>
                </span>
              </div>

              <!-- FIRST FIELD: COMPANY NAME DROPDOWN -->
              <div class="p-3 bg-gradient-to-r from-blue-100/90 via-blue-50 to-white border-2 border-blue-400 rounded-xl space-y-2 shadow-2xs">
                <div class="flex items-center justify-between">
                  <label for="qCompanySelect" class="font-black text-blue-950 text-xs flex items-center space-x-1.5">
                    <i class="fa-solid fa-building-circle-check text-blue-600"></i>
                    <span>Company Name / Customer *</span>
                    <span class="px-2 py-0.5 text-[9px] bg-blue-600 text-white rounded font-bold uppercase tracking-wider shadow-2xs">Auto-Fetch Enabled</span>
                  </label>
                  <button type="button" onclick="onQuotationCompanySelected('create_new_company')" class="text-xs text-blue-700 hover:text-blue-900 font-bold underline flex items-center space-x-1">
                    <i class="fa-solid fa-user-plus text-[10.5px]"></i>
                    <span>+ Create New Company</span>
                  </button>
                </div>

                <select id="qCompanySelect" onchange="onQuotationCompanySelected(this.value)" class="w-full border-2 border-blue-400 bg-white hover:border-blue-600 rounded-lg px-3 py-2 font-black text-slate-900 text-xs shadow-2xs focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer">
                  <option value="">-- Choose Company Name to Auto-Fetch Lead Details --</option>
                  <optgroup label="🏭 Registered Companies & Active Leads">
                    \${getQuotationCompanyDirectory().map(comp => \`
                      <option value="\${comp.id}" \${(createQuoteFormData && createQuoteFormData.companySelect === comp.id) || (editQuote && editQuote.customerName === comp.customerName) ? 'selected' : ''}>
                        \${comp.customerName} (\${comp.gstin && comp.gstin.startsWith('33') ? 'Tamil Nadu' : 'Interstate'} • GSTIN: \${comp.gstin})
                      </option>
                    \`).join('')}
                  </optgroup>
                  <option value="create_new_company" class="font-bold text-blue-600 bg-blue-50">➕ Create New Company (Go to Create Lead Page)</option>
                  <option value="custom" \${createQuoteFormData && createQuoteFormData.companySelect === 'custom' ? 'selected' : ''}>✏️ Enter Custom Details Manually</option>
                </select>

                <div id="qAutofillNotice" class="\${(createQuoteFormData && createQuoteFormData.customerName) || (editQuote) ? '' : 'hidden'} text-[11px] text-emerald-900 font-bold bg-emerald-100 border border-emerald-300 px-3 py-1.5 rounded-lg flex items-center justify-between transition-all">
                  <div class="flex items-center space-x-2">
                    <i class="fa-solid fa-circle-check text-emerald-600"></i>
                    <span>Fetched details from Lead/Company: <strong class="text-emerald-950">\${createQuoteFormData && createQuoteFormData.customerName ? createQuoteFormData.customerName : (editQuote ? editQuote.customerName : '')}</strong></span>
                  </div>
                  <span class="text-[10px] text-emerald-800 font-mono font-bold">\${createQuoteFormData && createQuoteFormData.gstin ? 'GSTIN: ' + createQuoteFormData.gstin : (editQuote && editQuote.gstin ? 'GSTIN: ' + editQuote.gstin : '')}</span>
                </div>
              </div>

              <!-- FIELDS FETCHED FROM LEAD DETAILS -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Company / Customer Name *</label>
                  <input id="qCustName" type="text" required oninput="syncQuoteFormField('customerName', this.value)" value="\${createQuoteFormData && createQuoteFormData.customerName ? createQuoteFormData.customerName : (editQuote ? editQuote.customerName : '')}" placeholder="e.g. Salem Steel & Ferro Alloys" class="w-full border rounded px-2.5 py-1.5 font-bold text-slate-900 bg-white" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Contact Person *</label>
                  <input id="qContact" type="text" required oninput="syncQuoteFormField('contactPerson', this.value)" value="\${createQuoteFormData && createQuoteFormData.contactPerson ? createQuoteFormData.contactPerson : (editQuote ? editQuote.contactPerson : '')}" placeholder="e.g. Mr. K. Perumal (Senior Manager)" class="w-full border rounded px-2.5 py-1.5 font-medium text-slate-900 bg-white" />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Mobile (10 Digits Only) *</label>
                  <input id="qPhone" type="tel" required maxlength="10" oninput="syncQuoteFormField('phone', this.value)" value="\${createQuoteFormData && createQuoteFormData.phone ? createQuoteFormData.phone : (editQuote ? editQuote.phone : '')}" placeholder="10-digit mobile" class="w-full border rounded px-2.5 py-1.5 font-mono text-slate-900 bg-white" />
                  <span class="text-[10px] text-slate-400">Strict 10 digits required</span>
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input id="qEmail" type="email" required oninput="syncQuoteFormField('email', this.value)" value="\${createQuoteFormData && createQuoteFormData.email ? createQuoteFormData.email : (editQuote ? editQuote.email : '')}" placeholder="official email" class="w-full border rounded px-2.5 py-1.5 text-slate-900 bg-white" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Customer GSTIN (15 Chars)</label>
                  <input id="qGstin" type="text" maxlength="15" oninput="syncQuoteFormField('gstin', this.value)" value="\${createQuoteFormData && createQuoteFormData.gstin ? createQuoteFormData.gstin : (editQuote ? editQuote.gstin : '')}" placeholder="15-char GSTIN" class="w-full border rounded px-2.5 py-1.5 font-mono uppercase text-slate-900 bg-white" />
                </div>
              </div>

              <div>
                <label class="block font-semibold text-slate-700 mb-1">Site Delivery / Works Address *</label>
                <input id="qAddress" type="text" required oninput="syncQuoteFormField('siteAddress', this.value)" value="\${createQuoteFormData && createQuoteFormData.siteAddress ? createQuoteFormData.siteAddress : (editQuote ? editQuote.siteAddress : '')}" placeholder="Full site / plant delivery address" class="w-full border rounded px-2.5 py-1.5 text-slate-900 bg-white" />
              </div>

              <div>
                <label class="block font-semibold text-slate-700 mb-1">Quotation Subject / Headline *</label>
                <input id="qSubject" type="text" required oninput="syncQuoteFormField('subject', this.value)" value="\${createQuoteFormData && createQuoteFormData.subject ? createQuoteFormData.subject : (editQuote ? editQuote.subject : '')}" placeholder="Quotation headline / engineering scope" class="w-full border rounded px-2.5 py-1.5 font-semibold text-slate-900 bg-white" />
              </div>

              <div class="flex items-center space-x-2 pt-1 border-t border-slate-200">
                <input id="qIsInterstate" type="checkbox" \${(createQuoteFormData && createQuoteFormData.isInterstate) || (editQuote && editQuote.isInterstate) ? 'checked' : ''} onchange="createQuoteFormData.isInterstate = this.checked; renderModals();" class="rounded text-blue-600 w-4 h-4 cursor-pointer" />
                <label for="qIsInterstate" class="font-bold text-slate-800 cursor-pointer">Interstate Supply (Apply IGST 18% instead of Intra-state CGST 9% + SGST 9%)</label>
              </div>
            </div>

            <!-- ======================================================== -->
            <!-- 2ND SECTION: FINISHED GOODS (FG) PRODUCT TABLE           -->
            <!-- ======================================================== -->
            <div class="border border-slate-200 rounded-xl p-4 space-y-3 bg-white shadow-2xs">
              <div class="flex justify-between items-center border-b pb-2">
                <div>
                  <span class="text-xs font-bold text-slate-900 uppercase flex items-center space-x-1.5">
                    <i class="fa-solid fa-boxes-stacked text-blue-600"></i>
                    <span>2. Finished Goods (FG) Product Schedule:</span>
                  </span>
                  <p class="text-[10px] text-slate-500">Columns: S.No, Product, Qty, Price, Discount, Total Amount</p>
                </div>
                <button type="button" onclick="addQuoteFGRow()" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-xs shadow-xs flex items-center space-x-1">
                  <i class="fa-solid fa-plus text-xs mr-1"></i>
                  <span>Add FG Product</span>
                </button>
              </div>

              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse border border-slate-200 text-xs">
                  <thead class="bg-slate-100 text-slate-700 font-bold uppercase text-[10.5px]">
                    <tr>
                      <th class="p-2 border border-slate-200 text-center w-12">S.No</th>
                      <th class="p-2 border border-slate-200">Product (Finished Goods)</th>
                      <th class="p-2 border border-slate-200 text-center w-20">Qty</th>
                      <th class="p-2 border border-slate-200 text-right w-28">Price (₹)</th>
                      <th class="p-2 border border-slate-200 text-center w-24">Discount (%)</th>
                      <th class="p-2 border border-slate-200 text-right w-32">Total Amount (₹)</th>
                      <th class="p-2 border border-slate-200 text-center w-12">Action</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200">
                    \${quoteModalBOM.map((it, idx) => {
                      const q = Number(it.qty) || 1;
                      const p = it.price !== undefined ? Number(it.price) || 0 : (Number(it.rate) || 0);
                      const disc = Math.min(100, Math.max(0, Number(it.discount) || 0));
                      const gross = q * p;
                      const lineNet = Math.round(gross * (1 - (disc / 100)));
                      return \`
                        <tr class="hover:bg-slate-50">
                          <td class="p-2 text-center border border-slate-200 font-bold font-mono text-slate-500">\${idx + 1}</td>
                          <td class="p-2 border border-slate-200">
                            <input
                              type="text"
                              value="\${it.product || it.description || ''}"
                              onchange="updateQuoteFGRow(\${idx}, 'product', this.value)"
                              placeholder="e.g. 1600A ACB Switchboard Panel"
                              class="w-full border rounded px-2 py-1 font-medium text-slate-900 bg-white"
                            />
                          </td>
                          <td class="p-2 border border-slate-200 text-center">
                            <input
                              type="number"
                              min="1"
                              step="1"
                              value="\${q}"
                              onchange="updateQuoteFGRow(\${idx}, 'qty', this.value)"
                              class="w-full border rounded px-1.5 py-1 text-center font-bold text-slate-900 bg-white"
                            />
                          </td>
                          <td class="p-2 border border-slate-200 text-right">
                            <input
                              type="number"
                              min="0"
                              step="1"
                              value="\${p}"
                              onchange="updateQuoteFGRow(\${idx}, 'price', this.value)"
                              class="w-full border rounded px-2 py-1 text-right font-mono font-bold text-slate-900 bg-white"
                            />
                          </td>
                          <td class="p-2 border border-slate-200 text-center">
                            <div class="relative">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                step="0.5"
                                value="\${disc}"
                                onchange="updateQuoteFGRow(\${idx}, 'discount', this.value)"
                                class="w-full border rounded px-2 py-1 text-center font-mono font-bold text-slate-900 bg-white pr-4"
                              />
                              <span class="absolute right-1 top-1 text-[10px] text-slate-400 font-bold">%</span>
                            </div>
                          </td>
                          <td class="p-2 border border-slate-200 text-right font-mono font-bold text-slate-900">
                            <div>₹\${lineNet.toLocaleString('en-IN')}.00</div>
                            \${disc > 0 ? \`<div class="text-[9.5px] text-emerald-600 font-normal">(-\${disc}% from ₹\${gross.toLocaleString('en-IN')})</div>\` : ''}
                          </td>
                          <td class="p-2 border border-slate-200 text-center">
                            <button type="button" onclick="removeQuoteFGRow(\${idx})" class="text-rose-600 hover:text-rose-800 font-black px-1.5 py-0.5 rounded hover:bg-rose-50" title="Remove row">✕</button>
                          </td>
                        </tr>
                      \`;
                    }).join('')}
                  </tbody>
                  <tfoot class="bg-slate-50 font-bold text-slate-800">
                    <tr>
                      <td colspan="5" class="p-2 text-right border border-slate-200">FG Products Subtotal (Base Taxable Value):</td>
                      <td class="p-2 text-right border border-slate-200 font-mono text-blue-900 font-black">₹\${fin.fgSubtotal.toLocaleString('en-IN')}.00</td>
                      <td class="border border-slate-200"></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <!-- ======================================================== -->
            <!-- 3RD SECTION: COMMERCIAL TERMS & CHARGES                  -->
            <!-- ======================================================== -->
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4 shadow-2xs">
              <div class="flex items-center justify-between border-b border-slate-200 pb-1">
                <span class="text-xs font-bold text-slate-900 uppercase flex items-center space-x-1.5">
                  <i class="fa-solid fa-file-contract text-blue-600"></i>
                  <span>3. Commercial Terms & Charges:</span>
                </span>
                <span class="text-[10px] text-slate-500 font-medium">Freight, Packing, Delivery, Payment Terms & Validity</span>
              </div>

              <!-- FREIGHT & PACKING CHARGES (MANUAL AMOUNT OR % OF TOTAL) -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <!-- FREIGHT CHARGES -->
                <div class="p-3 bg-white border border-slate-300 rounded-xl space-y-2">
                  <div class="flex items-center justify-between">
                    <label class="font-bold text-slate-800 text-xs flex items-center space-x-1">
                      <i class="fa-solid fa-truck text-blue-600"></i>
                      <span>Freight Charges</span>
                    </label>
                    <span class="text-[10px] text-blue-700 font-bold">Manual ₹ or % of FG Value</span>
                  </div>

                  <div class="flex items-center space-x-3 text-xs mb-1">
                    <label class="flex items-center space-x-1 cursor-pointer">
                      <input type="radio" name="freightTypeRadio" value="amount" \${createQuoteFormData.freightType === 'amount' ? 'checked' : ''} onchange="onFreightModeChange('amount')" class="text-blue-600" />
                      <span class="font-medium text-slate-700">Manual Amount (₹)</span>
                    </label>
                    <label class="flex items-center space-x-1 cursor-pointer">
                      <input type="radio" name="freightTypeRadio" value="percent" \${createQuoteFormData.freightType === 'percent' ? 'checked' : ''} onchange="onFreightModeChange('percent')" class="text-blue-600" />
                      <span class="font-medium text-slate-700">% of FG Value</span>
                    </label>
                  </div>

                  <div class="grid grid-cols-2 gap-2">
                    <div>
                      <label class="block text-[10px] text-slate-500 mb-0.5">Rupee Amount (₹)</label>
                      <input
                        id="qFreightAmount"
                        type="number"
                        min="0"
                        step="1"
                        placeholder="e.g. 5000"
                        value="\${createQuoteFormData.freightType === 'amount' ? (createQuoteFormData.freightValue || '') : fin.freightAmt}"
                        oninput="onFreightValueChange(this.value, 'amount')"
                        class="w-full border rounded px-2 py-1.5 font-mono font-bold text-slate-900 bg-white"
                      />
                    </div>
                    <div>
                      <label class="block text-[10px] text-slate-500 mb-0.5">% of Total Value</label>
                      <div class="relative">
                        <input
                          id="qFreightPct"
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          placeholder="e.g. 2.5"
                          value="\${createQuoteFormData.freightType === 'percent' ? (createQuoteFormData.freightValue || '') : (fin.fgSubtotal > 0 ? ((fin.freightAmt / fin.fgSubtotal) * 100).toFixed(1) : '0')}"
                          oninput="onFreightValueChange(this.value, 'percent')"
                          class="w-full border rounded px-2 py-1.5 font-mono font-bold text-slate-900 bg-white pr-4"
                        />
                        <span class="absolute right-1.5 top-1.5 text-[10px] text-slate-400 font-bold">%</span>
                      </div>
                    </div>
                  </div>
                  <div class="text-[10px] text-slate-600 bg-slate-50 px-2 py-1 rounded flex justify-between">
                    <span>Applied Freight:</span>
                    <strong class="font-mono text-blue-900">₹\${fin.freightAmt.toLocaleString('en-IN')}.00</strong>
                  </div>
                </div>

                <!-- PACKING & OTHER CHARGES -->
                <div class="p-3 bg-white border border-slate-300 rounded-xl space-y-2">
                  <div class="flex items-center justify-between">
                    <label class="font-bold text-slate-800 text-xs flex items-center space-x-1">
                      <i class="fa-solid fa-box-open text-blue-600"></i>
                      <span>Packing & Other Charges</span>
                    </label>
                    <span class="text-[10px] text-blue-700 font-bold">Manual ₹ or % of FG Value</span>
                  </div>

                  <div class="flex items-center space-x-3 text-xs mb-1">
                    <label class="flex items-center space-x-1 cursor-pointer">
                      <input type="radio" name="packingTypeRadio" value="amount" \${createQuoteFormData.packingType === 'amount' ? 'checked' : ''} onchange="onPackingModeChange('amount')" class="text-blue-600" />
                      <span class="font-medium text-slate-700">Manual Amount (₹)</span>
                    </label>
                    <label class="flex items-center space-x-1 cursor-pointer">
                      <input type="radio" name="packingTypeRadio" value="percent" \${createQuoteFormData.packingType === 'percent' ? 'checked' : ''} onchange="onPackingModeChange('percent')" class="text-blue-600" />
                      <span class="font-medium text-slate-700">% of FG Value</span>
                    </label>
                  </div>

                  <div class="grid grid-cols-2 gap-2">
                    <div>
                      <label class="block text-[10px] text-slate-500 mb-0.5">Rupee Amount (₹)</label>
                      <input
                        id="qPackingAmount"
                        type="number"
                        min="0"
                        step="1"
                        placeholder="e.g. 2500"
                        value="\${createQuoteFormData.packingType === 'amount' ? (createQuoteFormData.packingValue || '') : fin.packingAmt}"
                        oninput="onPackingValueChange(this.value, 'amount')"
                        class="w-full border rounded px-2 py-1.5 font-mono font-bold text-slate-900 bg-white"
                      />
                    </div>
                    <div>
                      <label class="block text-[10px] text-slate-500 mb-0.5">% of Total Value</label>
                      <div class="relative">
                        <input
                          id="qPackingPct"
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          placeholder="e.g. 1.5"
                          value="\${createQuoteFormData.packingType === 'percent' ? (createQuoteFormData.packingValue || '') : (fin.fgSubtotal > 0 ? ((fin.packingAmt / fin.fgSubtotal) * 100).toFixed(1) : '0')}"
                          oninput="onPackingValueChange(this.value, 'percent')"
                          class="w-full border rounded px-2 py-1.5 font-mono font-bold text-slate-900 bg-white pr-4"
                        />
                        <span class="absolute right-1.5 top-1.5 text-[10px] text-slate-400 font-bold">%</span>
                      </div>
                    </div>
                  </div>
                  <div class="text-[10px] text-slate-600 bg-slate-50 px-2 py-1 rounded flex justify-between">
                    <span>Applied Packing:</span>
                    <strong class="font-mono text-blue-900">₹\${fin.packingAmt.toLocaleString('en-IN')}.00</strong>
                  </div>
                </div>
              </div>

              <!-- DELIVERY TIMELINE & QUOTE VALIDITY & PAYMENT TERMS -->
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <!-- DELIVERY TIMELINE -->
                <div class="space-y-1">
                  <label class="block font-semibold text-slate-700 mb-1">Delivery Timeline *</label>
                  <select id="qDeliverySelect" onchange="onDeliveryTimelineChange(this.value)" class="w-full border rounded px-2.5 py-1.5 bg-white font-medium text-slate-900">
                    <option value="7 Days" \${createQuoteFormData.deliveryTimelineSelect === '7 Days' ? 'selected' : ''}>7 Days</option>
                    <option value="15 Days" \${createQuoteFormData.deliveryTimelineSelect === '15 Days' ? 'selected' : ''}>15 Days</option>
                    <option value="21 Days (3 Weeks)" \${createQuoteFormData.deliveryTimelineSelect === '21 Days (3 Weeks)' ? 'selected' : ''}>21 Days (3 Weeks)</option>
                    <option value="30 Days (4 Weeks)" \${createQuoteFormData.deliveryTimelineSelect === '30 Days (4 Weeks)' || createQuoteFormData.deliveryPeriod === '3 - 4 Weeks' ? 'selected' : ''}>30 Days (4 Weeks)</option>
                    <option value="45 Days (6 Weeks)" \${createQuoteFormData.deliveryTimelineSelect === '45 Days (6 Weeks)' ? 'selected' : ''}>45 Days (6 Weeks)</option>
                    <option value="60 Days (8 Weeks)" \${createQuoteFormData.deliveryTimelineSelect === '60 Days (8 Weeks)' ? 'selected' : ''}>60 Days (8 Weeks)</option>
                    <option value="Ex-Stock / Immediate" \${createQuoteFormData.deliveryTimelineSelect === 'Ex-Stock / Immediate' || createQuoteFormData.deliveryPeriod === 'Ex-Stock / Immediate' ? 'selected' : ''}>Ex-Stock / Immediate</option>
                    <option value="__custom__" \${createQuoteFormData.deliveryTimelineSelect === '__custom__' ? 'selected' : ''} class="font-bold text-blue-600">➕ Enter New Delivery Timeline...</option>
                  </select>

                  \${createQuoteFormData.deliveryTimelineSelect === '__custom__' ? \`
                    <div class="pt-1">
                      <input
                        id="qDeliveryCustom"
                        type="text"
                        placeholder="e.g. 10 Working Days from Drawing Approval"
                        value="\${createQuoteFormData.deliveryTimelineCustom || ''}"
                        oninput="onDeliveryCustomChange(this.value)"
                        class="w-full border-2 border-blue-400 rounded px-2 py-1 font-medium text-slate-900 bg-white"
                      />
                    </div>
                  \` : ''}
                  <input type="hidden" id="qDelivery" value="\${createQuoteFormData.deliveryPeriod || '15 Days'}" />
                </div>

                <!-- PAYMENT TERMS: ADVANCE & BALANCE AUTO-BALANCING -->
                <div class="space-y-1">
                  <label class="block font-semibold text-slate-700 mb-1">Payment Terms (Advance & Balance) *</label>
                  <div class="grid grid-cols-2 gap-2">
                    <div>
                      <label class="block text-[10px] text-blue-900 font-bold mb-0.5">Advance (%)</label>
                      <div class="relative">
                        <input
                          id="qPaymentAdvancePct"
                          type="number"
                          min="0"
                          max="100"
                          step="1"
                          value="\${createQuoteFormData.paymentAdvancePct !== undefined ? createQuoteFormData.paymentAdvancePct : 60}"
                          oninput="onPaymentTermsPctChange('advance', this.value)"
                          class="w-full border-2 border-blue-400 rounded px-2 py-1.5 font-black text-center text-blue-900 bg-white"
                        />
                        <span class="absolute right-1.5 top-1.5 text-[10px] text-blue-500 font-bold">%</span>
                      </div>
                    </div>
                    <div>
                      <label class="block text-[10px] text-slate-800 font-bold mb-0.5">Balance (%)</label>
                      <div class="relative">
                        <input
                          id="qPaymentBalancePct"
                          type="number"
                          min="0"
                          max="100"
                          step="1"
                          value="\${createQuoteFormData.paymentBalancePct !== undefined ? createQuoteFormData.paymentBalancePct : 40}"
                          oninput="onPaymentTermsPctChange('balance', this.value)"
                          class="w-full border-2 border-slate-300 rounded px-2 py-1.5 font-black text-center text-slate-900 bg-white"
                        />
                        <span class="absolute right-1.5 top-1.5 text-[10px] text-slate-400 font-bold">%</span>
                      </div>
                    </div>
                  </div>
                  <input type="hidden" id="qTerms" value="\${createQuoteFormData.paymentTerms || '60% Advance, 40% against Proforma'}" />
                </div>

                <!-- QUOTE VALIDITY -->
                <div class="space-y-1">
                  <label class="block font-semibold text-slate-700 mb-1">Quote Validity *</label>
                  <select id="qValiditySelect" onchange="onValidityChange(this.value)" class="w-full border rounded px-2.5 py-1.5 bg-white font-medium text-slate-900">
                    <option value="7 Days" \${createQuoteFormData.validitySelect === '7 Days' ? 'selected' : ''}>7 Days</option>
                    <option value="15 Days" \${createQuoteFormData.validitySelect === '15 Days' ? 'selected' : ''}>15 Days</option>
                    <option value="30 Days" \${createQuoteFormData.validitySelect === '30 Days' || createQuoteFormData.validityDays === '30 Days' ? 'selected' : ''}>30 Days</option>
                    <option value="45 Days" \${createQuoteFormData.validitySelect === '45 Days' || createQuoteFormData.validityDays === '45 Days' ? 'selected' : ''}>45 Days</option>
                    <option value="60 Days" \${createQuoteFormData.validitySelect === '60 Days' ? 'selected' : ''}>60 Days</option>
                    <option value="90 Days" \${createQuoteFormData.validitySelect === '90 Days' ? 'selected' : ''}>90 Days</option>
                    <option value="__custom__" \${createQuoteFormData.validitySelect === '__custom__' ? 'selected' : ''} class="font-bold text-blue-600">➕ Enter New Validity Period...</option>
                  </select>

                  \${createQuoteFormData.validitySelect === '__custom__' ? \`
                    <div class="pt-1">
                      <input
                        id="qValidityCustom"
                        type="text"
                        placeholder="e.g. 25 Days from Proposal Date"
                        value="\${createQuoteFormData.validityCustom || ''}"
                        oninput="onValidityCustomChange(this.value)"
                        class="w-full border-2 border-blue-400 rounded px-2 py-1 font-medium text-slate-900 bg-white"
                      />
                    </div>
                  \` : ''}
                  <input type="hidden" id="qValidity" value="\${createQuoteFormData.validityDays || '30 Days'}" />
                </div>
              </div>

              <!-- LIVE PAYMENT TERMS PREVIEW BADGE -->
              <div id="qPaymentTermsPreview" class="text-[11px] text-blue-900 bg-blue-100/70 border border-blue-300 p-2.5 rounded-lg font-medium flex items-center justify-between">
                <span>
                  <i class="fa-solid fa-calculator text-blue-600 mr-1.5"></i>
                  <strong>Advance:</strong> \${fin.advPct}% (₹\${fin.advanceAmount.toLocaleString('en-IN')}) | <strong>Balance:</strong> \${fin.balPct}% (₹\${fin.balanceAmount.toLocaleString('en-IN')}) against Proforma before Dispatch
                </span>
                <span class="text-[10px] text-blue-800 font-bold uppercase tracking-wider">Auto-Balanced (Total 100%)</span>
              </div>

              <!-- LIVE FINANCIAL CALCULATION BREAKDOWN -->
              <div class="p-4 bg-slate-900 text-white rounded-xl space-y-1.5 text-xs font-mono">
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
              </div>
            </div>

            <div class="flex justify-end space-x-3 pt-3 border-t">
              <button type="button" onclick="closeCreateQuoteModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50 font-bold">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-md flex items-center space-x-1.5">
                <i class="fa-solid fa-check"></i>
                <span>\${editQuote ? 'Resubmit Quotation for Approval' : 'Save & Submit for Review'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    \`;
  }
`;

code = code.substring(0, startIndex) + newModalMarkup + code.substring(endIndex);

fs.writeFileSync(appPath, code, 'utf8');
console.log('Successfully replaced Quotation Modal Markup!');
