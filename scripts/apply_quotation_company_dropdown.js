const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, '..', 'server', 'client_app.js');
let content = fs.readFileSync(appPath, 'utf8');
let norm = content.replace(/\r\n/g, '\n');

console.log('--- Implementing Company Dropdown & Autofill for Quotation Creation ---');

// =========================================================================
// 1. ADD createQuoteFormData & getQuotationCompanyDirectory & onQuotationCompanySelected
// =========================================================================

const quotationHelperCode = `// =============================================================
// QUOTATION BUILDER BOM FUNCTIONS & COMPANY DIRECTORY AUTOFILL
// =============================================================

let createQuoteFormData = {
  companySelect: '',
  customerName: 'Apex Steels & Forgings Limited',
  contactPerson: 'Mr. K. Senthil Kumar (DGM)',
  phone: '9845012345',
  email: 'senthil@apexsteels.com',
  gstin: '33AAACA1122K1Z9',
  siteAddress: 'Plot No. 45, Phase II, SIPCOT, Hosur - 635126',
  subject: 'Design, Fabrication, Supply of 1600A PCC Panel',
  deliveryPeriod: '3 - 4 Weeks',
  validityDays: '30 Days',
  paymentTerms: '30% Advance, 70% against Proforma',
  isInterstate: false,
};

function getQuotationCompanyDirectory() {
  const directory = [
    {
      id: 'apex',
      customerName: 'Apex Steels & Forgings Limited',
      contactPerson: 'Mr. K. Senthil Kumar (DGM - Electrical)',
      phone: '9845012345',
      email: 'senthil@apexsteels.com',
      gstin: '33AAACA1122K1Z9',
      siteAddress: 'Plot No. 45, Phase II, SIPCOT Industrial Complex, Hosur - 635126, Tamil Nadu',
      subject: 'Design, Fabrication, Supply of 1600A PCC / Distribution Panel',
      deliveryPeriod: '3 - 4 Weeks',
      validityDays: '30 Days',
      paymentTerms: '30% Advance, 70% against Proforma before Dispatch',
      isInterstate: false,
      items: [
        { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
        { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 },
      ]
    },
    {
      id: 'davangere',
      customerName: 'Davangere Sugar Company Limited',
      contactPerson: 'Mr. Srinivassolapuri (DGM)',
      phone: '9845012345',
      email: 'srinivas@davangeresugar.com',
      gstin: '29AABCD1234E1Z5',
      siteAddress: 'Kukkuwada - 577525, Davangere Taluk & District, Karnataka.',
      subject: 'Supply of DCS800 Motherboard Card & On-site Centrifuge Parameter Reprogramming',
      deliveryPeriod: '1 - 2 Weeks',
      validityDays: '30 Days',
      paymentTerms: '100% Against Tax Invoice within 15 Days (Flow 2)',
      isInterstate: true,
      items: [
        { itemNo: 1, description: 'DCS800 Drive Controller Motherboard Card (SDCS-CON-H01)', hsnCode: '85049090', qty: 1, uom: 'Nos', rate: 38000, amount: 38000 },
        { itemNo: 2, description: 'On-site Field Service & Engineering Consultation', hsnCode: '9987', qty: 1, uom: 'Lumpsum', rate: 15000, amount: 15000 },
      ]
    },
    {
      id: 'ishaa',
      customerName: 'Ishaa Solution Industries',
      contactPerson: 'Mr. B. Ravichandran',
      phone: '9443218765',
      email: 'ravi@ishaasolution.com',
      gstin: '33AAIFI5432K1ZP',
      siteAddress: 'S.F. 102/3C, Shoolagiri Village & Post, Hosur (Tk), Krishnagiri Dt, Tamil Nadu - 635117',
      subject: 'Supply of ABB ACS560 12A VFD & Urgent Commissioning Support',
      deliveryPeriod: 'Ex-Stock / Immediate',
      validityDays: '30 Days',
      paymentTerms: '100% Advance Payment before Dispatch (Flow 3)',
      isInterstate: false,
      items: [
        { itemNo: 1, description: 'VFD_ABB_ACS560-01-12A6-4 with Display', hsnCode: '85044010', qty: 1, uom: 'Nos', rate: 3400, amount: 3400 },
        { itemNo: 2, description: 'Freight & Express Handling Charges', hsnCode: '87055010', qty: 1, uom: 'Lumpsum', rate: 500, amount: 500 },
      ]
    },
    {
      id: 'jsw',
      customerName: 'JSW Steel Ltd',
      contactPerson: 'Mr. M. Siddique (Project Manager)',
      phone: '9886014523',
      email: 'siddique@jswsteel.in',
      gstin: '29AAACJ1234K1ZU',
      siteAddress: 'Toranagallu, Sandur Taluk, Bellary District, Karnataka - 583123',
      subject: '1600A ACB Distribution Panel & Heavy Duty Motor Feeder Units',
      deliveryPeriod: '2 - 3 Weeks',
      validityDays: '30 Days',
      paymentTerms: '30% Advance, 70% Against Proforma before Dispatch',
      isInterstate: true,
      items: [
        { itemNo: 1, description: '1600A ACB Distribution Panel with Microprocessor Trip Unit', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
        { itemNo: 2, description: 'Outgoing Feeder MCCB 250A 4P 36kA Modules', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 17550, amount: 35100 },
      ]
    },
    {
      id: 'salem',
      customerName: 'Salem Steel & Ferro Alloys',
      contactPerson: 'Mr. K. Perumal',
      phone: '9842109876',
      email: 'perumal@salemsteel.in',
      gstin: '33AABCS8891J1ZL',
      siteAddress: 'SIDCO Industrial Estate, Salem, Tamil Nadu - 636030',
      subject: 'Supply & Commissioning of 400kVAR Automatic Power Factor Capacitor (APFC) Panel',
      deliveryPeriod: '3 - 4 Weeks',
      validityDays: '30 Days',
      paymentTerms: '30% Advance, 70% Against Proforma before Dispatch',
      isInterstate: false,
      items: [
        { itemNo: 1, description: '400kVAR APFC Panel with 12-Stage Microprocessor Controller, Detuned Reactor 7%', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 285000, amount: 285000 },
      ]
    },
    {
      id: 'sundaram',
      customerName: 'Sundaram Fasteners Limited',
      contactPerson: 'Mr. V. Ramanathan',
      phone: '9444102938',
      email: 'ramanathan@sundaramfasteners.com',
      gstin: '33AAACS1234F1Z3',
      siteAddress: 'Harita, Hosur, Tamil Nadu - 635109',
      subject: 'Design, Fabrication & Testing of 2000A Main LT PCC Panel',
      deliveryPeriod: '4 - 6 Weeks',
      validityDays: '45 Days',
      paymentTerms: '30% Advance, 70% against Proforma before Dispatch',
      isInterstate: false,
      items: [
        { itemNo: 1, description: 'Main Incomer 2000A 65kA ACB Switchboard Panel', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 265000, amount: 265000 },
        { itemNo: 2, description: 'Sub-feeder Busbar Trunking & Digital Metering', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 55000, amount: 55000 },
      ]
    }
  ];

  // Merge any dynamic CRM Leads
  if (typeof crmLeads !== 'undefined' && Array.isArray(crmLeads)) {
    crmLeads.forEach(l => {
      if (!directory.some(d => (d.customerName || '').toLowerCase() === (l.company || '').toLowerCase())) {
        directory.push({
          id: l.id,
          customerName: l.company,
          contactPerson: l.contact,
          phone: l.phone,
          email: l.email,
          gstin: l.gstin,
          siteAddress: l.address,
          subject: 'Scope of Supply & Services for ' + (l.type || 'Electrical Control Panels'),
          deliveryPeriod: '3 - 4 Weeks',
          validityDays: '30 Days',
          paymentTerms: '30% Advance, 70% Against Proforma before Dispatch',
          isInterstate: (l.gstin ? !l.gstin.startsWith('33') : false),
          items: [
            { itemNo: 1, description: 'Industrial Control Switchboard Panel Scope - ' + (l.type || 'Custom'), hsnCode: '85372000', qty: 1, uom: 'Set', rate: 150000, amount: 150000 }
          ]
        });
      }
    });
  }

  return directory;
}

function onQuotationCompanySelected(selectedKey) {
  if (!selectedKey) return;

  if (selectedKey === 'custom') {
    createQuoteFormData.companySelect = 'custom';
    createQuoteFormData.customerName = '';
    createQuoteFormData.contactPerson = '';
    createQuoteFormData.phone = '';
    createQuoteFormData.email = '';
    createQuoteFormData.gstin = '';
    createQuoteFormData.siteAddress = '';
    createQuoteFormData.subject = '';
    renderModals();
    setTimeout(() => {
      const qCust = document.getElementById('qCustName');
      if (qCust) qCust.focus();
    }, 50);
    return;
  }

  const dir = getQuotationCompanyDirectory();
  const comp = dir.find(c => c.id === selectedKey || c.customerName === selectedKey);
  if (!comp) return;

  createQuoteFormData.companySelect = comp.id;
  createQuoteFormData.customerName = comp.customerName;
  createQuoteFormData.contactPerson = comp.contactPerson;
  createQuoteFormData.phone = comp.phone;
  createQuoteFormData.email = comp.email;
  createQuoteFormData.gstin = comp.gstin;
  createQuoteFormData.siteAddress = comp.siteAddress;
  createQuoteFormData.subject = comp.subject;
  createQuoteFormData.deliveryPeriod = comp.deliveryPeriod || '3 - 4 Weeks';
  createQuoteFormData.validityDays = comp.validityDays || '30 Days';
  createQuoteFormData.paymentTerms = comp.paymentTerms || '30% Advance, 70% against Proforma before Dispatch';
  createQuoteFormData.isInterstate = comp.gstin ? !comp.gstin.startsWith('33') : (comp.isInterstate || false);

  if (comp.items && comp.items.length > 0) {
    quoteModalBOM = JSON.parse(JSON.stringify(comp.items));
  }

  // Populate active DOM input elements immediately for real-time responsiveness
  const fields = {
    qCustName: createQuoteFormData.customerName,
    qContact: createQuoteFormData.contactPerson,
    qPhone: createQuoteFormData.phone,
    qEmail: createQuoteFormData.email,
    qGstin: createQuoteFormData.gstin,
    qAddress: createQuoteFormData.siteAddress,
    qSubject: createQuoteFormData.subject,
    qDelivery: createQuoteFormData.deliveryPeriod,
    qValidity: createQuoteFormData.validityDays,
    qTerms: createQuoteFormData.paymentTerms,
  };

  Object.entries(fields).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
  });

  const interstateEl = document.getElementById('qIsInterstate');
  if (interstateEl) interstateEl.checked = createQuoteFormData.isInterstate;

  // Re-render modal to refresh technical BOM calculations and show green confirmation
  renderModals();

  setTimeout(() => {
    const notice = document.getElementById('qAutofillNotice');
    if (notice) notice.classList.remove('hidden');
  }, 40);
}

function syncQuoteFormField(field, val) {
  if (!createQuoteFormData) return;
  createQuoteFormData[field] = val;
  if (field === 'gstin' && val && val.length >= 2) {
    createQuoteFormData.isInterstate = !val.startsWith('33');
    const isInterEl = document.getElementById('qIsInterstate');
    if (isInterEl) isInterEl.checked = createQuoteFormData.isInterstate;
  }
}
`;

// Replace the old header of BOM functions
norm = norm.replace(
  `// =============================================================\n// QUOTATION BUILDER BOM FUNCTIONS\n// =============================================================`,
  quotationHelperCode
);
console.log('[✓] Injected getQuotationCompanyDirectory, onQuotationCompanySelected, and syncQuoteFormField');

// Update openCreateQuoteModal to initialize createQuoteFormData
norm = norm.replace(
  `function openCreateQuoteModal() {\n  editingQuoteId = null;\n  quoteModalBOM = [\n    { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },\n    { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 },\n  ];\n  isCreateQuoteModalOpen = true;\n  renderModals();\n}`,
  `function openCreateQuoteModal() {
  editingQuoteId = null;
  createQuoteFormData = {
    companySelect: '',
    customerName: '',
    contactPerson: '',
    phone: '',
    email: '',
    gstin: '',
    siteAddress: '',
    subject: '',
    deliveryPeriod: '3 - 4 Weeks',
    validityDays: '30 Days',
    paymentTerms: '30% Advance, 70% against Proforma before Dispatch',
    isInterstate: false,
  };
  quoteModalBOM = [
    { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
    { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 },
  ];
  isCreateQuoteModalOpen = true;
  renderModals();
}`
);
console.log('[✓] Updated openCreateQuoteModal() to reset and initialize form data');

// Update openCreateQuoteForCustomer
norm = norm.replace(
  `function openCreateQuoteForCustomer(name, contact, phone, email, gstin, address) {\n  editingQuoteId = null;\n  quoteModalBOM = [\n    { itemNo: 1, description: 'Industrial Control Switchboard Panel Scope', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 150000, amount: 150000 },\n  ];\n  isCreateQuoteModalOpen = true;\n  currentModule = 'sales';\n  renderNavigation();\n  renderContent();\n  renderModals();\n\n  setTimeout(() => {\n    if (document.getElementById('qCustName')) document.getElementById('qCustName').value = name || '';\n    if (document.getElementById('qContact')) document.getElementById('qContact').value = contact || '';\n    if (document.getElementById('qPhone')) document.getElementById('qPhone').value = phone || '';\n    if (document.getElementById('qEmail')) document.getElementById('qEmail').value = email || '';\n    if (document.getElementById('qGstin')) document.getElementById('qGstin').value = gstin || '';\n    if (document.getElementById('qAddress')) document.getElementById('qAddress').value = address || '';\n  }, 50);\n}`,
  `function openCreateQuoteForCustomer(name, contact, phone, email, gstin, address) {
  editingQuoteId = null;
  const dir = getQuotationCompanyDirectory();
  const matched = dir.find(c => (c.customerName || '').toLowerCase() === (name || '').toLowerCase());

  createQuoteFormData = {
    companySelect: matched ? matched.id : 'custom',
    customerName: name || (matched ? matched.customerName : ''),
    contactPerson: contact || (matched ? matched.contactPerson : ''),
    phone: phone || (matched ? matched.phone : ''),
    email: email || (matched ? matched.email : ''),
    gstin: gstin || (matched ? matched.gstin : ''),
    siteAddress: address || (matched ? matched.siteAddress : ''),
    subject: matched ? matched.subject : 'Design, Fabrication, Supply of Electrical Control Panel',
    deliveryPeriod: matched ? matched.deliveryPeriod : '3 - 4 Weeks',
    validityDays: matched ? matched.validityDays : '30 Days',
    paymentTerms: matched ? matched.paymentTerms : '30% Advance, 70% against Proforma',
    isInterstate: (gstin ? !gstin.startsWith('33') : (matched ? matched.isInterstate : false)),
  };

  quoteModalBOM = matched && matched.items ? JSON.parse(JSON.stringify(matched.items)) : [
    { itemNo: 1, description: 'Industrial Control Switchboard Panel Scope', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 150000, amount: 150000 },
  ];

  isCreateQuoteModalOpen = true;
  currentModule = 'sales';
  renderNavigation();
  renderContent();
  renderModals();
}`
);
console.log('[✓] Updated openCreateQuoteForCustomer() with automatic directory matching');

// Update openEditResubmitQuote
norm = norm.replace(
  `function openEditResubmitQuote(qId) {\n  const q = salesQuotations.find(item => item.id === qId);\n  if (!q) return;\n  editingQuoteId = qId;\n  quoteModalBOM = JSON.parse(JSON.stringify(q.items));\n  isCreateQuoteModalOpen = true;\n  renderModals();\n}`,
  `function openEditResubmitQuote(qId) {
  const q = salesQuotations.find(item => item.id === qId);
  if (!q) return;
  editingQuoteId = qId;
  const dir = getQuotationCompanyDirectory();
  const matched = dir.find(c => (c.customerName || '').toLowerCase() === (q.customerName || '').toLowerCase());

  createQuoteFormData = {
    companySelect: matched ? matched.id : 'custom',
    customerName: q.customerName,
    contactPerson: q.contactPerson,
    phone: q.phone,
    email: q.email,
    gstin: q.gstin,
    siteAddress: q.siteAddress,
    subject: q.subject,
    deliveryPeriod: q.deliveryPeriod,
    validityDays: q.validityDays,
    paymentTerms: q.paymentTerms,
    isInterstate: q.isInterstate,
  };
  quoteModalBOM = JSON.parse(JSON.stringify(q.items));
  isCreateQuoteModalOpen = true;
  renderModals();
}`
);
console.log('[✓] Updated openEditResubmitQuote() to preserve existing customer specs');

// =========================================================================
// 2. UPGRADE MODAL HTML WITH THE COMPANY DROPDOWN & REAL-TIME AUTOFILL
// =========================================================================

const oldCustomerSection = `            <!-- Customer Details -->
            <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-3">
              <span class="text-xs font-bold text-slate-900 uppercase block">1. Customer & Site Identification:</span>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Customer / Company Name *</label>
                  <input id="qCustName" type="text" required value="\${editQuote ? editQuote.customerName : 'Apex Steels & Forgings Limited'}" class="w-full border rounded px-2.5 py-1.5 font-bold" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Contact Person *</label>
                  <input id="qContact" type="text" required value="\${editQuote ? editQuote.contactPerson : 'Mr. K. Senthil Kumar (DGM)'}" class="w-full border rounded px-2.5 py-1.5" />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Mobile (10 Digits Only) *</label>
                  <input id="qPhone" type="tel" required maxlength="10" value="\${editQuote ? editQuote.phone : '9845012345'}" class="w-full border rounded px-2.5 py-1.5 font-mono" />
                  <span class="text-[10px] text-slate-400">Strict 10 digits required</span>
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input id="qEmail" type="email" required value="\${editQuote ? editQuote.email : 'senthil@apexsteels.com'}" class="w-full border rounded px-2.5 py-1.5" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Customer GSTIN (15 Chars)</label>
                  <input id="qGstin" type="text" maxlength="15" value="\${editQuote ? editQuote.gstin : '33AAACA1122K1Z9'}" class="w-full border rounded px-2.5 py-1.5 font-mono uppercase" />
                </div>
              </div>

              <div>
                <label class="block font-semibold text-slate-700 mb-1">Site Delivery / Works Address *</label>
                <input id="qAddress" type="text" required value="\${editQuote ? editQuote.siteAddress : 'Plot No. 45, Phase II, SIPCOT, Hosur - 635126'}" class="w-full border rounded px-2.5 py-1.5" />
              </div>
            </div>

            <!-- Commercial Parameters -->
            <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-3">
              <span class="text-xs font-bold text-slate-900 uppercase block">2. Subject & Commercial Parameters:</span>
              <div>
                <label class="block font-semibold text-slate-700 mb-1">Quotation Subject / Headline *</label>
                <input id="qSubject" type="text" required value="\${editQuote ? editQuote.subject : 'Design, Fabrication, Supply of 1600A PCC Panel'}" class="w-full border rounded px-2.5 py-1.5 font-semibold text-slate-900" />
              </div>

              <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Delivery Period</label>
                  <input id="qDelivery" type="text" value="\${editQuote ? editQuote.deliveryPeriod : '3 - 4 Weeks'}" class="w-full border rounded px-2.5 py-1.5" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Validity Days</label>
                  <input id="qValidity" type="text" value="\${editQuote ? editQuote.validityDays : '30 Days'}" class="w-full border rounded px-2.5 py-1.5" />
                </div>
                <div class="md:col-span-2">
                  <label class="block font-semibold text-slate-700 mb-1">Payment Terms</label>
                  <input id="qTerms" type="text" value="\${editQuote ? editQuote.paymentTerms : '30% Advance, 70% against Proforma'}" class="w-full border rounded px-2.5 py-1.5" />
                </div>
              </div>

              <div class="flex items-center space-x-2 pt-1">
                <input id="qIsInterstate" type="checkbox" \${editQuote && editQuote.isInterstate ? 'checked' : ''} onchange="renderModals()" class="rounded text-blue-600 w-4 h-4 cursor-pointer" />
                <label for="qIsInterstate" class="font-bold text-slate-800 cursor-pointer">Interstate Supply (Apply IGST 18% instead of Intra-state CGST 9% + SGST 9%)</label>
              </div>
            </div>`;

const newCustomerSection = `            <!-- Customer Details & Company Dropdown -->
            <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-3">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-1 border-b border-slate-200">
                <span class="text-xs font-bold text-slate-900 uppercase flex items-center space-x-1.5">
                  <i class="fa-solid fa-address-card text-blue-600"></i>
                  <span>1. Customer & Site Identification:</span>
                </span>
                <span class="text-[10.5px] text-blue-700 font-bold flex items-center space-x-1">
                  <i class="fa-solid fa-wand-magic-sparkles text-[10px]"></i>
                  <span>Select company below to autofill contact, GSTIN, address & terms</span>
                </span>
              </div>

              <!-- COMPANY DROPDOWN WITH 1-CLICK AUTOFILL -->
              <div class="p-3 bg-gradient-to-r from-blue-100/90 via-blue-50 to-white border-2 border-blue-400 rounded-xl space-y-1.5 shadow-2xs">
                <div class="flex items-center justify-between">
                  <label for="qCompanySelect" class="font-black text-blue-950 text-xs flex items-center space-x-1.5">
                    <i class="fa-solid fa-building-circle-check text-blue-600"></i>
                    <span>Select Company / Customer *</span>
                    <span class="px-2 py-0.5 text-[9px] bg-blue-600 text-white rounded font-bold uppercase tracking-wider shadow-2xs">Autofill Enabled</span>
                  </label>
                  <span class="text-[10px] text-blue-800 font-bold hidden sm:inline">Pulls contact, phone, GSTIN, address & BOM specs</span>
                </div>

                <select id="qCompanySelect" onchange="onQuotationCompanySelected(this.value)" class="w-full border-2 border-blue-400 bg-white hover:border-blue-600 rounded-lg px-3 py-2 font-black text-slate-900 text-xs shadow-2xs focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer">
                  <option value="">-- Select Company from Directory to Autofill All Fields --</option>
                  <optgroup label="🏭 Registered Industrial Customers">
                    \${getQuotationCompanyDirectory().map(comp => \`
                      <option value="\${comp.id}" \${(createQuoteFormData && createQuoteFormData.companySelect === comp.id) || (editQuote && editQuote.customerName === comp.customerName) ? 'selected' : ''}>
                        \${comp.customerName} (\${comp.gstin && comp.gstin.startsWith('33') ? 'Tamil Nadu' : 'Interstate'} • GSTIN: \${comp.gstin})
                      </option>
                    \`).join('')}
                  </optgroup>
                  <option value="custom" \${createQuoteFormData && createQuoteFormData.companySelect === 'custom' ? 'selected' : ''}>+ Enter New / Custom Company Manually</option>
                </select>

                <div id="qAutofillNotice" class="\${(createQuoteFormData && createQuoteFormData.customerName) || (editQuote) ? '' : 'hidden'} text-[11px] text-emerald-900 font-bold bg-emerald-100 border border-emerald-300 px-3 py-1.5 rounded-lg flex items-center justify-between transition-all">
                  <div class="flex items-center space-x-2">
                    <i class="fa-solid fa-circle-check text-emerald-600"></i>
                    <span>Autofilled details for: <strong class="text-emerald-950">\${createQuoteFormData && createQuoteFormData.customerName ? createQuoteFormData.customerName : (editQuote ? editQuote.customerName : '')}</strong></span>
                  </div>
                  <span class="text-[10px] text-emerald-800 font-mono font-bold">\${createQuoteFormData && createQuoteFormData.gstin ? 'GSTIN: ' + createQuoteFormData.gstin : (editQuote && editQuote.gstin ? 'GSTIN: ' + editQuote.gstin : '')}</span>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Company / Customer Name *</label>
                  <input id="qCustName" type="text" required oninput="syncQuoteFormField('customerName', this.value)" value="\${createQuoteFormData && createQuoteFormData.customerName ? createQuoteFormData.customerName : (editQuote ? editQuote.customerName : '')}" placeholder="Company Name" class="w-full border rounded px-2.5 py-1.5 font-bold text-slate-900 bg-white" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Contact Person *</label>
                  <input id="qContact" type="text" required oninput="syncQuoteFormField('contactPerson', this.value)" value="\${createQuoteFormData && createQuoteFormData.contactPerson ? createQuoteFormData.contactPerson : (editQuote ? editQuote.contactPerson : '')}" placeholder="e.g. Mr. K. Senthil Kumar (DGM)" class="w-full border rounded px-2.5 py-1.5 font-medium text-slate-900 bg-white" />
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
            </div>

            <!-- Commercial Parameters -->
            <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-3">
              <span class="text-xs font-bold text-slate-900 uppercase block">2. Subject & Commercial Parameters:</span>
              <div>
                <label class="block font-semibold text-slate-700 mb-1">Quotation Subject / Headline *</label>
                <input id="qSubject" type="text" required oninput="syncQuoteFormField('subject', this.value)" value="\${createQuoteFormData && createQuoteFormData.subject ? createQuoteFormData.subject : (editQuote ? editQuote.subject : '')}" placeholder="Quotation headline" class="w-full border rounded px-2.5 py-1.5 font-semibold text-slate-900 bg-white" />
              </div>

              <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Delivery Period</label>
                  <input id="qDelivery" type="text" oninput="syncQuoteFormField('deliveryPeriod', this.value)" value="\${createQuoteFormData && createQuoteFormData.deliveryPeriod ? createQuoteFormData.deliveryPeriod : (editQuote ? editQuote.deliveryPeriod : '3 - 4 Weeks')}" class="w-full border rounded px-2.5 py-1.5 bg-white text-slate-900" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Validity Days</label>
                  <input id="qValidity" type="text" oninput="syncQuoteFormField('validityDays', this.value)" value="\${createQuoteFormData && createQuoteFormData.validityDays ? createQuoteFormData.validityDays : (editQuote ? editQuote.validityDays : '30 Days')}" class="w-full border rounded px-2.5 py-1.5 bg-white text-slate-900" />
                </div>
                <div class="md:col-span-2">
                  <label class="block font-semibold text-slate-700 mb-1">Payment Terms</label>
                  <input id="qTerms" type="text" oninput="syncQuoteFormField('paymentTerms', this.value)" value="\${createQuoteFormData && createQuoteFormData.paymentTerms ? createQuoteFormData.paymentTerms : (editQuote ? editQuote.paymentTerms : '30% Advance, 70% against Proforma')}" class="w-full border rounded px-2.5 py-1.5 bg-white text-slate-900" />
                </div>
              </div>

              <div class="flex items-center space-x-2 pt-1">
                <input id="qIsInterstate" type="checkbox" \${(createQuoteFormData && createQuoteFormData.isInterstate) || (editQuote && editQuote.isInterstate) ? 'checked' : ''} onchange="createQuoteFormData.isInterstate = this.checked; renderModals();" class="rounded text-blue-600 w-4 h-4 cursor-pointer" />
                <label for="qIsInterstate" class="font-bold text-slate-800 cursor-pointer">Interstate Supply (Apply IGST 18% instead of Intra-state CGST 9% + SGST 9%)</label>
              </div>
            </div>`;

if (norm.includes(oldCustomerSection)) {
  norm = norm.replace(oldCustomerSection, newCustomerSection);
  console.log('[✓] Successfully upgraded Quotation modal with Company Dropdown & Autofill Section');
} else {
  console.log('[!] Warning: oldCustomerSection did not match directly, checking fallback slicing');
  const startMarker = '<form onsubmit="saveNewQuotationSubmit(event)" class="space-y-4 text-xs">';
  const endMarker = '<!-- BOM Line Items -->';
  const startIdx = norm.indexOf(startMarker);
  const endIdx = norm.indexOf(endMarker);
  if (startIdx !== -1 && endIdx !== -1) {
    const before = norm.substring(0, startIdx + startMarker.length);
    const after = norm.substring(endIdx);
    norm = before + '\n' + newCustomerSection + '\n\n            ' + after;
    console.log('[✓] Replaced customer identification section via index slicing');
  } else {
    throw new Error('Could not find quotation customer section to replace');
  }
}

// Save back to client_app.js
const finalContent = norm.replace(/\n/g, '\r\n');
fs.writeFileSync(appPath, finalContent, 'utf8');
console.log('--- Successfully saved client_app.js with Company Dropdown & Autofill! ---');
