const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, '..', 'server', 'client_app.js');
let code = fs.readFileSync(appPath, 'utf8');

console.log('--- Applying Quotation Form Enhancements (Sections 1, 2, 3) ---');

// 1. Ensure createQuoteFormData has all required attributes
const oldFormDataRegex = /var createQuoteFormData = \{[\s\S]*?\n\};/m;
const newFormDataCode = `var createQuoteFormData = {
  companySelect: '',
  customerName: 'Apex Steels & Forgings Limited',
  contactPerson: 'Mr. K. Senthil Kumar (DGM)',
  phone: '9845012345',
  email: 'senthil@apexsteels.com',
  gstin: '33AAACA1122K1Z9',
  siteAddress: 'Plot No. 45, Phase II, SIPCOT, Hosur - 635126',
  subject: 'Design, Fabrication, Supply of 1600A PCC Panel',
  deliveryPeriod: '30 Days',
  deliveryTimelineSelect: '30 Days',
  deliveryTimelineCustom: '',
  validityDays: '30 Days',
  validitySelect: '30 Days',
  validityCustom: '',
  paymentTerms: '60% Advance, 40% against Proforma before Dispatch',
  paymentAdvancePct: 60,
  paymentBalancePct: 40,
  freightType: 'amount', // 'amount' or 'percent'
  freightValue: 0,
  packingType: 'amount', // 'amount' or 'percent'
  packingValue: 0,
  isInterstate: false,
};`;

code = code.replace(oldFormDataRegex, newFormDataCode);

// 2. Helper functions for calculations and state management
const helperFunctionsCode = `
// -------------------------------------------------------------
// QUOTATION FINANCIAL CALCULATION & COMMERCIAL TERMS HELPERS
// -------------------------------------------------------------

function calculateQuotationFinancials() {
  const isInter = createQuoteFormData ? !!createQuoteFormData.isInterstate : false;
  let fgSubtotal = 0;
  let fgGross = 0;
  let fgTotalDiscount = 0;

  if (Array.isArray(quoteModalBOM)) {
    quoteModalBOM.forEach(it => {
      const q = Number(it.qty) || 1;
      const p = it.price !== undefined ? Number(it.price) || 0 : (Number(it.rate) || 0);
      const disc = Math.min(100, Math.max(0, Number(it.discount) || 0));
      const lineGross = q * p;
      const lineDisc = lineGross * (disc / 100);
      const lineNet = Math.round(lineGross - lineDisc);
      it.amount = lineNet;
      it.rate = p;
      it.price = p;
      fgGross += lineGross;
      fgTotalDiscount += lineDisc;
      fgSubtotal += lineNet;
    });
  }

  const fType = createQuoteFormData ? createQuoteFormData.freightType : 'amount';
  const fVal = createQuoteFormData ? Number(createQuoteFormData.freightValue) || 0 : 0;
  const freightAmt = fType === 'percent' ? Math.round(fgSubtotal * (fVal / 100)) : fVal;

  const pType = createQuoteFormData ? createQuoteFormData.packingType : 'amount';
  const pVal = createQuoteFormData ? Number(createQuoteFormData.packingValue) || 0 : 0;
  const packingAmt = pType === 'percent' ? Math.round(fgSubtotal * (pVal / 100)) : pVal;

  const taxableBase = fgSubtotal + freightAmt + packingAmt;
  const cgst = isInter ? 0 : Number((taxableBase * 0.09).toFixed(2));
  const sgst = isInter ? 0 : Number((taxableBase * 0.09).toFixed(2));
  const igst = isInter ? Number((taxableBase * 0.18).toFixed(2)) : 0;
  const grandTotal = Math.round(taxableBase + cgst + sgst + igst);

  const advPct = createQuoteFormData ? (createQuoteFormData.paymentAdvancePct !== undefined ? createQuoteFormData.paymentAdvancePct : 60) : 60;
  const balPct = Math.max(0, 100 - advPct);
  const advanceAmount = Math.round(grandTotal * (advPct / 100));
  const balanceAmount = grandTotal - advanceAmount;

  return {
    fgGross,
    fgTotalDiscount,
    fgSubtotal,
    freightAmt,
    fType,
    fVal,
    packingAmt,
    pType,
    pVal,
    taxableBase,
    cgst,
    sgst,
    igst,
    grandTotal,
    advPct,
    balPct,
    advanceAmount,
    balanceAmount,
    isInterstate: isInter
  };
}

function updateQuoteFGRow(idx, field, val) {
  if (!quoteModalBOM || !quoteModalBOM[idx]) return;
  const it = quoteModalBOM[idx];
  if (field === 'product' || field === 'desc') {
    it.product = val;
    it.description = val;
  } else if (field === 'qty') {
    it.qty = Math.max(1, Number(val) || 1);
  } else if (field === 'price' || field === 'rate') {
    it.price = Math.max(0, Number(val) || 0);
    it.rate = it.price;
  } else if (field === 'discount') {
    it.discount = Math.min(100, Math.max(0, Number(val) || 0));
  }
  const gross = (it.qty || 1) * (it.price !== undefined ? it.price : (it.rate || 0));
  const discPct = it.discount || 0;
  it.amount = Math.round(gross * (1 - (discPct / 100)));

  if (typeof window !== 'undefined') window.quoteModalBOM = quoteModalBOM;
  renderModals();
}

function addQuoteFGRow() {
  const nextNo = (quoteModalBOM ? quoteModalBOM.length : 0) + 1;
  if (!quoteModalBOM) quoteModalBOM = [];
  quoteModalBOM.push({
    itemNo: nextNo,
    product: 'Finished Goods Industrial Control Panel',
    description: 'Finished Goods Industrial Control Panel',
    hsnCode: '85372000',
    qty: 1,
    uom: 'Nos',
    price: 15000,
    rate: 15000,
    discount: 0,
    amount: 15000,
  });
  if (typeof window !== 'undefined') window.quoteModalBOM = quoteModalBOM;
  renderModals();
}

function removeQuoteFGRow(idx) {
  if (!quoteModalBOM || quoteModalBOM.length <= 1) {
    alert('Quotation must contain at least 1 Finished Goods product row.');
    return;
  }
  quoteModalBOM.splice(idx, 1);
  quoteModalBOM.forEach((it, i) => it.itemNo = i + 1);
  if (typeof window !== 'undefined') window.quoteModalBOM = quoteModalBOM;
  renderModals();
}

// Aliases for backward compatibility
function addQuoteBOMRow() { addQuoteFGRow(); }
function removeQuoteBOMRow(idx) { removeQuoteFGRow(idx); }
function updateQuoteRow(idx, field, val) { updateQuoteFGRow(idx, field, val); }

function onFreightModeChange(mode) {
  if (!createQuoteFormData) return;
  createQuoteFormData.freightType = mode;
  renderModals();
}

function onFreightValueChange(val, mode) {
  if (!createQuoteFormData) return;
  createQuoteFormData.freightType = mode;
  createQuoteFormData.freightValue = Math.max(0, Number(val) || 0);
  renderModals();
}

function onPackingModeChange(mode) {
  if (!createQuoteFormData) return;
  createQuoteFormData.packingType = mode;
  renderModals();
}

function onPackingValueChange(val, mode) {
  if (!createQuoteFormData) return;
  createQuoteFormData.packingType = mode;
  createQuoteFormData.packingValue = Math.max(0, Number(val) || 0);
  renderModals();
}

function onDeliveryTimelineChange(val) {
  if (!createQuoteFormData) return;
  createQuoteFormData.deliveryTimelineSelect = val;
  if (val !== '__custom__') {
    createQuoteFormData.deliveryPeriod = val;
    createQuoteFormData.deliveryTimelineCustom = '';
  }
  renderModals();
}

function onDeliveryCustomChange(val) {
  if (!createQuoteFormData) return;
  createQuoteFormData.deliveryTimelineCustom = val;
  createQuoteFormData.deliveryPeriod = val;
  const delEl = document.getElementById('qDelivery');
  if (delEl) delEl.value = val;
}

function onValidityChange(val) {
  if (!createQuoteFormData) return;
  createQuoteFormData.validitySelect = val;
  if (val !== '__custom__') {
    createQuoteFormData.validityDays = val;
    createQuoteFormData.validityCustom = '';
  }
  renderModals();
}

function onValidityCustomChange(val) {
  if (!createQuoteFormData) return;
  createQuoteFormData.validityCustom = val;
  createQuoteFormData.validityDays = val;
  const valEl = document.getElementById('qValidity');
  if (valEl) valEl.value = val;
}

function onPaymentTermsPctChange(field, val) {
  if (!createQuoteFormData) return;
  let num = Math.min(100, Math.max(0, Number(val) || 0));
  if (field === 'advance') {
    createQuoteFormData.paymentAdvancePct = num;
    createQuoteFormData.paymentBalancePct = Math.max(0, 100 - num);
  } else if (field === 'balance') {
    createQuoteFormData.paymentBalancePct = num;
    createQuoteFormData.paymentAdvancePct = Math.max(0, 100 - num);
  }
  createQuoteFormData.paymentTerms = createQuoteFormData.paymentAdvancePct + '% Advance, ' + createQuoteFormData.paymentBalancePct + '% against Proforma before Dispatch';
  
  // Real-time update DOM elements
  const advEl = document.getElementById('qPaymentAdvancePct');
  const balEl = document.getElementById('qPaymentBalancePct');
  const termsEl = document.getElementById('qTerms');
  if (advEl && document.activeElement !== advEl) advEl.value = createQuoteFormData.paymentAdvancePct;
  if (balEl && document.activeElement !== balEl) balEl.value = createQuoteFormData.paymentBalancePct;
  if (termsEl) termsEl.value = createQuoteFormData.paymentTerms;

  const fin = calculateQuotationFinancials();
  const previewEl = document.getElementById('qPaymentTermsPreview');
  if (previewEl) {
    previewEl.innerHTML = '<i class="fa-solid fa-calculator text-blue-600 mr-1.5"></i><strong>Advance:</strong> ' + fin.advPct + '% (₹' + fin.advanceAmount.toLocaleString('en-IN') + ') | <strong>Balance:</strong> ' + fin.balPct + '% (₹' + fin.balanceAmount.toLocaleString('en-IN') + ') against Proforma before Dispatch';
  }
}
`;

// Insert helper functions before getQuotationCompanyDirectory
code = code.replace('function getQuotationCompanyDirectory() {', helperFunctionsCode + '\nfunction getQuotationCompanyDirectory() {');

// 3. Update onQuotationCompanySelected to handle 'create_new_company', 'custom', and prefill Sections 1, 2, 3
const oldOnQuotationCompanySelected = /function onQuotationCompanySelected\(selectedKey\) \{[\s\S]*?\n\}\r?\n\r?\nfunction syncQuoteFormField/m;
const newOnQuotationCompanySelected = `function onQuotationCompanySelected(selectedKey) {
  if (!selectedKey) return;

  // If user clicks "Create new company" at the end of dropdown, navigate to Create Lead page
  if (selectedKey === 'create_new_company') {
    closeCreateQuoteModal();
    currentModule = 'crm';
    renderNavigation();
    renderContent();
    openCreateLeadModal();
    return;
  }

  if (selectedKey === 'custom') {
    createQuoteFormData.companySelect = 'custom';
    createQuoteFormData.customerName = '';
    createQuoteFormData.contactPerson = '';
    createQuoteFormData.phone = '';
    createQuoteFormData.email = '';
    createQuoteFormData.gstin = '';
    createQuoteFormData.siteAddress = '';
    createQuoteFormData.subject = '';
    createQuoteFormData.freightValue = 0;
    createQuoteFormData.packingValue = 0;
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
  createQuoteFormData.subject = comp.subject || ('Techno-commercial Offer for ' + comp.customerName);
  createQuoteFormData.deliveryPeriod = comp.deliveryPeriod || '30 Days';
  createQuoteFormData.deliveryTimelineSelect = ['7 Days', '15 Days', '21 Days', '30 Days', '45 Days', '60 Days', 'Ex-Stock / Immediate'].includes(comp.deliveryPeriod) ? comp.deliveryPeriod : '__custom__';
  createQuoteFormData.deliveryTimelineCustom = createQuoteFormData.deliveryTimelineSelect === '__custom__' ? (comp.deliveryPeriod || '') : '';
  createQuoteFormData.validityDays = comp.validityDays || '30 Days';
  createQuoteFormData.validitySelect = ['7 Days', '15 Days', '30 Days', '45 Days', '60 Days', '90 Days'].includes(comp.validityDays) ? comp.validityDays : '__custom__';
  createQuoteFormData.validityCustom = createQuoteFormData.validitySelect === '__custom__' ? (comp.validityDays || '') : '';
  createQuoteFormData.isInterstate = comp.gstin ? !comp.gstin.startsWith('33') : (comp.isInterstate || false);

  // Parse advance % from payment terms (e.g. "30% Advance" or "100% Advance")
  const adv = parseAdvancePercentage(comp.paymentTerms || '') || 60;
  createQuoteFormData.paymentAdvancePct = adv;
  createQuoteFormData.paymentBalancePct = Math.max(0, 100 - adv);
  createQuoteFormData.paymentTerms = comp.paymentTerms || (adv + '% Advance, ' + (100 - adv) + '% against Proforma before Dispatch');

  createQuoteFormData.freightType = 'amount';
  createQuoteFormData.freightValue = comp.freight || 0;
  createQuoteFormData.packingType = 'amount';
  createQuoteFormData.packingValue = comp.packing || 0;

  if (comp.items && comp.items.length > 0) {
    quoteModalBOM = JSON.parse(JSON.stringify(comp.items)).map((it, idx) => ({
      itemNo: it.itemNo || (idx + 1),
      product: it.description || it.product || 'Finished Goods Industrial Equipment',
      description: it.description || it.product || 'Finished Goods Industrial Equipment',
      hsnCode: it.hsnCode || '85372000',
      qty: it.qty || 1,
      uom: it.uom || 'Nos',
      price: it.rate || it.price || 0,
      rate: it.rate || it.price || 0,
      discount: it.discount || 0,
      amount: it.amount || ((it.qty || 1) * (it.rate || it.price || 0))
    }));
  }

  if (typeof window !== 'undefined') {
    window.createQuoteFormData = createQuoteFormData;
    window.quoteModalBOM = quoteModalBOM;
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
    qPaymentAdvancePct: createQuoteFormData.paymentAdvancePct,
    qPaymentBalancePct: createQuoteFormData.paymentBalancePct,
  };

  Object.entries(fields).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
  });

  const interstateEl = document.getElementById('qIsInterstate');
  if (interstateEl) interstateEl.checked = createQuoteFormData.isInterstate;

  renderModals();

  setTimeout(() => {
    const notice = document.getElementById('qAutofillNotice');
    if (notice) notice.classList.remove('hidden');
  }, 40);
}

function syncQuoteFormField`;

code = code.replace(oldOnQuotationCompanySelected, newOnQuotationCompanySelected);

// 4. Update openCreateQuoteModal to initialize clean state
const oldOpenCreateQuoteModal = /function openCreateQuoteModal\(\) \{[\s\S]*?\n\}\r?\n\r?\nfunction openCreateQuoteForCustomer/m;
const newOpenCreateQuoteModal = `function openCreateQuoteModal() {
  editingQuoteId = null;
  createQuoteFormData = {
    companySelect: '',
    customerName: '',
    contactPerson: '',
    phone: '',
    email: '',
    gstin: '',
    siteAddress: '',
    subject: 'Design, Engineering & Supply of Industrial Electrical Finished Goods',
    deliveryPeriod: '15 Days',
    deliveryTimelineSelect: '15 Days',
    deliveryTimelineCustom: '',
    validityDays: '30 Days',
    validitySelect: '30 Days',
    validityCustom: '',
    paymentTerms: '60% Advance, 40% against Proforma before Dispatch',
    paymentAdvancePct: 60,
    paymentBalancePct: 40,
    freightType: 'amount',
    freightValue: 0,
    packingType: 'amount',
    packingValue: 0,
    isInterstate: false,
  };
  quoteModalBOM = [
    { itemNo: 1, product: '1600A PCC / ACB Power Control Centre Panel', description: '1600A PCC / ACB Power Control Centre Panel', hsnCode: '85372000', qty: 1, uom: 'Set', price: 195000, rate: 195000, discount: 0, amount: 195000 },
    { itemNo: 2, product: 'Outgoing Feeder MCCB 400A 4P 50kA Module', description: 'Outgoing Feeder MCCB 400A 4P 50kA Module', hsnCode: '85372000', qty: 2, uom: 'Nos', price: 33600, rate: 33600, discount: 5, amount: 63840 },
  ];
  if (typeof window !== 'undefined') {
    window.createQuoteFormData = createQuoteFormData;
    window.quoteModalBOM = quoteModalBOM;
  }
  isCreateQuoteModalOpen = true;
  renderModals();
}

function openCreateQuoteForCustomer`;

code = code.replace(oldOpenCreateQuoteModal, newOpenCreateQuoteModal);

// 5. Update saveNewQuotationSubmit to validate and save all Sections 1, 2, 3 fields
const oldSaveNewQuotationSubmit = /function saveNewQuotationSubmit\(event\) \{[\s\S]*?\n\}\r?\n\r?\n\/\/ =============================================================\r?\n\/\/ CRM HANDLERS/m;
const newSaveNewQuotationSubmit = `function saveNewQuotationSubmit(event) {
  if (event) event.preventDefault();
  const customer = (document.getElementById('qCustName') ? document.getElementById('qCustName').value.trim() : (createQuoteFormData.customerName || ''));
  const contact = (document.getElementById('qContact') ? document.getElementById('qContact').value.trim() : (createQuoteFormData.contactPerson || ''));
  const phone = (document.getElementById('qPhone') ? document.getElementById('qPhone').value.trim() : (createQuoteFormData.phone || ''));
  const email = (document.getElementById('qEmail') ? document.getElementById('qEmail').value.trim() : (createQuoteFormData.email || ''));
  const gstin = (document.getElementById('qGstin') ? document.getElementById('qGstin').value.trim().toUpperCase() : (createQuoteFormData.gstin || ''));
  const address = (document.getElementById('qAddress') ? document.getElementById('qAddress').value.trim() : (createQuoteFormData.siteAddress || ''));
  const subject = (document.getElementById('qSubject') ? document.getElementById('qSubject').value.trim() : (createQuoteFormData.subject || ''));
  const isInter = document.getElementById('qIsInterstate') ? document.getElementById('qIsInterstate').checked : (createQuoteFormData.isInterstate || false);
  const delivery = (document.getElementById('qDelivery') ? document.getElementById('qDelivery').value.trim() : (createQuoteFormData.deliveryPeriod || '15 Days'));
  const validity = (document.getElementById('qValidity') ? document.getElementById('qValidity').value.trim() : (createQuoteFormData.validityDays || '30 Days'));
  const terms = (document.getElementById('qTerms') ? document.getElementById('qTerms').value.trim() : (createQuoteFormData.paymentTerms || '60% Advance, 40% against Proforma'));

  if (!customer) {
    alert('Validation Error: Please select or enter a Company / Customer Name.');
    return;
  }

  // Mobile check (strict 10 digits)
  if (!/^[6-9]\\d{9}$/.test(phone)) {
    alert('Validation Error: Mobile number must be exactly 10 numerical digits starting with 6-9! Provided: ' + phone);
    return;
  }

  // GSTIN check
  if (gstin && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gstin)) {
    alert('Validation Error: GSTIN must match standard 15-character structure (e.g. 33AAGCF3971J1ZH)!');
    return;
  }

  const fin = calculateQuotationFinancials();
  const subtotal = fin.taxableBase;
  const cgst = fin.cgst;
  const sgst = fin.sgst;
  const igst = fin.igst;
  const grandTotal = fin.grandTotal;

  // If editing/resubmitting an existing quote
  if (editingQuoteId) {
    const q = salesQuotations.find(it => it.id === editingQuoteId);
    if (q) {
      q.customerName = customer;
      q.contactPerson = contact;
      q.phone = phone;
      q.email = email;
      q.gstin = gstin;
      q.siteAddress = address;
      q.subject = subject;
      q.isInterstate = isInter;
      q.deliveryPeriod = delivery;
      q.validityDays = validity;
      q.paymentTerms = terms;
      q.paymentAdvancePct = createQuoteFormData.paymentAdvancePct;
      q.paymentBalancePct = createQuoteFormData.paymentBalancePct;
      q.freight = fin.freightAmt;
      q.freightType = createQuoteFormData.freightType;
      q.freightValue = createQuoteFormData.freightValue;
      q.packing = fin.packingAmt;
      q.packingType = createQuoteFormData.packingType;
      q.packingValue = createQuoteFormData.packingValue;
      q.fgSubtotal = fin.fgSubtotal;
      q.items = JSON.parse(JSON.stringify(quoteModalBOM));
      q.subtotal = subtotal;

      // Synchronize updated payment terms and totals to any linked Sales Order and Proforma Invoice
      const linkedSO = salesOrders.find(it => it.quoteId === q.id || it.quoteRef === q.quotationNumber || (q.baseQuotationNumber && it.quoteRef && it.quoteRef.startsWith(q.baseQuotationNumber)));
      if (linkedSO) {
        linkedSO.paymentTerms = terms;
        linkedSO.subtotal = subtotal;
        linkedSO.cgst = cgst;
        linkedSO.sgst = sgst;
        linkedSO.igst = igst;
        linkedSO.grandTotal = grandTotal;
        linkedSO.items = JSON.parse(JSON.stringify(quoteModalBOM));
        if (linkedSO.proformaInvoice) {
          linkedSO.proformaInvoice.paymentTerms = terms;
          linkedSO.proformaInvoice.amount = grandTotal;
          const pct = parseAdvancePercentage(terms);
          linkedSO.proformaInvoice.advanceRequired = Math.round(grandTotal * (pct / 100));
        }
      }
      q.cgst = cgst;
      q.sgst = sgst;
      q.igst = igst;
      q.grandTotal = grandTotal;
      q.status = 'PENDING_SALES_MANAGER_APPROVAL';
      if (!q.baseQuotationNumber) {
        q.baseQuotationNumber = q.quotationNumber.split('-V')[0].split('-R')[0];
      }
      if (q.version && q.version > 1) {
        q.quotationNumber = q.baseQuotationNumber + '-V' + q.version;
      } else {
        q.quotationNumber = q.baseQuotationNumber;
        q.version = 1;
      }
      alert('✓ Quotation ' + q.quotationNumber + ' (V' + q.version + ') Resubmitted for Approval!\\nDispatched to Anandhan P (Sales Manager) with updated FG BOM.');
      editingQuoteId = null;
      closeCreateQuoteModal();
      renderNavigation();
      renderContent();
      return;
    }
  }

  // New quotation
  const nextNum = 'ELC/QTN/2026-27/' + String(salesQuotations.length + 48).padStart(4, '0');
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
    revisionNotes: null,
    revisionRequestedBy: null,
    revisionCount: 0,
    rejectionReason: null,
    rejectedBy: null,
    deliveryPeriod: delivery || '15 Days',
    validityDays: validity || '30 Days',
    paymentTerms: terms || (createQuoteFormData.paymentAdvancePct + '% Advance, ' + createQuoteFormData.paymentBalancePct + '% against Proforma'),
    paymentAdvancePct: createQuoteFormData.paymentAdvancePct,
    paymentBalancePct: createQuoteFormData.paymentBalancePct,
    freight: fin.freightAmt,
    freightType: createQuoteFormData.freightType,
    freightValue: createQuoteFormData.freightValue,
    packing: fin.packingAmt,
    packingType: createQuoteFormData.packingType,
    packingValue: createQuoteFormData.packingValue,
    fgSubtotal: fin.fgSubtotal,
    isInterstate: isInter,
    subtotal,
    cgst,
    sgst,
    igst,
    grandTotal,
    items: JSON.parse(JSON.stringify(quoteModalBOM)),
  };

  salesQuotations.unshift(newQuote);
  closeCreateQuoteModal();
  alert('✓ Quotation ' + nextNum + ' created successfully! Dispatched to Sales Manager (Anandhan P) for Review & Approval.');
  renderNavigation();
  renderContent();
}

// =============================================================
// CRM HANDLERS`;

code = code.replace(oldSaveNewQuotationSubmit, newSaveNewQuotationSubmit);

fs.writeFileSync(appPath, code, 'utf8');
console.log('Successfully updated Quotation form helpers and handlers!');
