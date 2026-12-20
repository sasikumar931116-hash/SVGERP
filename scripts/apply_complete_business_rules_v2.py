# scripts/apply_complete_business_rules_v2.py
import sys

client_js_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
with open(client_js_path, 'r', encoding='utf-8') as f:
    code = f.read()

print("Initial client_app.js length:", len(code))

# =========================================================================
# 1. Update Modal 7: Replace static text with full editable fields
# =========================================================================
old_modal7_start = '''<!-- CHECK 1: CUSTOMER DETAILS -->
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
              <div class="flex items-center justify-between">
                <h4 class="font-bold text-slate-900 flex items-center space-x-2">
                  <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black">1</span>
                  <span>Customer Details & Delivery Location Verification</span>
                </h4>
                <label class="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" id="chkCustomerDetails" required class="w-4 h-4 text-emerald-600 rounded" checked />
                  <span class="font-bold text-emerald-800 text-[11px]">✓ Verified</span>
                </label>
              </div>
              <div class="bg-white p-3 rounded-lg border text-slate-700 grid grid-cols-2 gap-2 text-[11px]">
                <div><strong>Customer Name:</strong> ${so.customerName || ''}</div>
                <div><strong>Contact Person:</strong> ${so.contactPerson || ''} (+91 ${so.phone || ''})</div>
                <div class="col-span-2"><strong>Works / Shipping Address:</strong> ${so.shippingAddress || ''}</div>
                <div><strong>Email:</strong> ${so.email || ''}</div>
                <div><strong>Client PO Ref:</strong> ${so.poNumber || ''} dated ${so.poDate || ''}</div>
              </div>
            </div>

            <!-- CHECK 2: BANK DETAILS -->
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
              <div class="flex items-center justify-between">
                <h4 class="font-bold text-slate-900 flex items-center space-x-2">
                  <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black">2</span>
                  <span>Company Bank Details Verification (Indian Bank Barur)</span>
                </h4>
                <label class="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" id="chkBankDetails" required class="w-4 h-4 text-emerald-600 rounded" checked />
                  <span class="font-bold text-emerald-800 text-[11px]">✓ Verified</span>
                </label>
              </div>
              <div class="bg-white p-3 rounded-lg border text-slate-700 grid grid-cols-2 gap-2 text-[11px]">
                <div><strong>Bank Name:</strong> Indian Bank</div>
                <div><strong>Branch:</strong> Barur Branch, Krishnagiri Dt</div>
                <div><strong>Current A/C Number:</strong> <span class="font-mono font-bold text-blue-900">6662833298</span></div>
                <div><strong>IFSC Code:</strong> <span class="font-mono font-bold text-blue-900">IDIB000B012</span></div>
                <div class="col-span-2"><strong>Beneficiary:</strong> FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED</div>
              </div>
            </div>

            <!-- CHECK 3: GST DETAILS -->
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
              <div class="flex items-center justify-between">
                <h4 class="font-bold text-slate-900 flex items-center space-x-2">
                  <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black">3</span>
                  <span>GSTIN & Statutory Tax Compliance Verification</span>
                </h4>
                <label class="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" id="chkGstDetails" required class="w-4 h-4 text-emerald-600 rounded" checked />
                  <span class="font-bold text-emerald-800 text-[11px]">✓ Verified</span>
                </label>
              </div>
              <div class="bg-white p-3 rounded-lg border text-slate-700 grid grid-cols-2 gap-2 text-[11px]">
                <div><strong>Customer GSTIN:</strong> <span class="font-mono font-bold text-slate-900">${so.customerGstin || ''}</span> (Valid 15-char structure)</div>
                <div><strong>Company GSTIN:</strong> <span class="font-mono font-bold text-blue-900">${so.companyGstin || ''}</span></div>
                <div><strong>HSN Code:</strong> 85372000 (Electrical Control Panels)</div>
                <div><strong>Tax Breakdown:</strong> 18% GST (CGST: ₹${(so.cgst || 0).toLocaleString('en-IN')} + SGST: ₹${(so.sgst || 0).toLocaleString('en-IN')})</div>
                <div class="col-span-2 flex items-center space-x-2 text-slate-600">
                  <i class="fa-solid fa-paperclip text-emerald-600"></i>
                  <span>Attached PO Document:</span>
                  <span class="font-mono font-bold text-slate-900">${so.attachedFileName || 'PO_DOCUMENT.pdf'}</span>
                </div>
              </div>
            </div>'''

new_modal7_start = '''<!-- CHECK 1: CUSTOMER DETAILS (FINANCE EDITABLE) -->
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <div class="flex items-center justify-between border-b pb-2">
                <h4 class="font-bold text-slate-900 flex items-center space-x-2">
                  <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black">1</span>
                  <span>Customer Details & Delivery Location (Finance Editable)</span>
                </h4>
                <label class="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" id="chkCustomerDetails" required class="w-4 h-4 text-emerald-600 rounded" checked />
                  <span class="font-bold text-emerald-800 text-[11px]">✓ Verified</span>
                </label>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Customer Name:</label>
                  <input type="text" id="soEditCustomerName" value="${so.customerName || ''}" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-medium text-slate-900 focus:ring-1 focus:ring-blue-500" required />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Contact Person:</label>
                  <input type="text" id="soEditContactPerson" value="${so.contactPerson || ''}" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-medium text-slate-900 focus:ring-1 focus:ring-blue-500" required />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Phone / Mobile (+91):</label>
                  <input type="text" id="soEditPhone" value="${so.phone || ''}" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-mono font-medium text-slate-900 focus:ring-1 focus:ring-blue-500" required />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Email Address:</label>
                  <input type="email" id="soEditEmail" value="${so.email || ''}" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-medium text-slate-900 focus:ring-1 focus:ring-blue-500" required />
                </div>
                <div class="col-span-1 sm:col-span-2">
                  <label class="block font-bold text-slate-700 mb-0.5">Works / Delivery Address (Site Location):</label>
                  <textarea id="soEditShippingAddress" rows="2" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-medium text-slate-900 focus:ring-1 focus:ring-blue-500" required>${so.shippingAddress || ''}</textarea>
                </div>
                <div class="col-span-1 sm:col-span-2">
                  <label class="block font-bold text-slate-700 mb-0.5">Billing Address:</label>
                  <textarea id="soEditBillingAddress" rows="2" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-medium text-slate-900 focus:ring-1 focus:ring-blue-500">${so.billingAddress || so.shippingAddress || ''}</textarea>
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Customer PO Ref Number:</label>
                  <input type="text" id="soEditPoNumber" value="${so.poNumber || ''}" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-mono font-bold text-blue-900 focus:ring-1 focus:ring-blue-500" required />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Client PO Date:</label>
                  <input type="date" id="soEditPoDate" value="${so.poDate || ''}" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-mono text-slate-900 focus:ring-1 focus:ring-blue-500" required />
                </div>
              </div>
            </div>

            <!-- CHECK 2: BANK DETAILS (FINANCE EDITABLE) -->
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <div class="flex items-center justify-between border-b pb-2">
                <h4 class="font-bold text-slate-900 flex items-center space-x-2">
                  <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black">2</span>
                  <span>Company Remittance Bank Details (Finance Editable)</span>
                </h4>
                <label class="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" id="chkBankDetails" required class="w-4 h-4 text-emerald-600 rounded" checked />
                  <span class="font-bold text-emerald-800 text-[11px]">✓ Verified</span>
                </label>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Bank Name:</label>
                  <input type="text" id="soEditBankName" value="Indian Bank" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-medium text-slate-900 focus:ring-1 focus:ring-blue-500" required />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Branch Name:</label>
                  <input type="text" id="soEditBankBranch" value="Barur Branch, Krishnagiri Dt" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-medium text-slate-900 focus:ring-1 focus:ring-blue-500" required />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Current Account Number:</label>
                  <input type="text" id="soEditBankAccount" value="6662833298" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-mono font-bold text-blue-900 focus:ring-1 focus:ring-blue-500" required />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">IFSC Code:</label>
                  <input type="text" id="soEditBankIfsc" value="IDIB000B012" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-mono font-bold text-blue-900 focus:ring-1 focus:ring-blue-500" required />
                </div>
                <div class="col-span-1 sm:col-span-2">
                  <label class="block font-bold text-slate-700 mb-0.5">Beneficiary Entity:</label>
                  <input type="text" id="soEditBankBeneficiary" value="FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-bold text-slate-900 focus:ring-1 focus:ring-blue-500" required />
                </div>
              </div>
            </div>

            <!-- CHECK 3: GST & TAX DETAILS (FINANCE EDITABLE) -->
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <div class="flex items-center justify-between border-b pb-2">
                <h4 class="font-bold text-slate-900 flex items-center space-x-2">
                  <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black">3</span>
                  <span>GSTIN & Statutory Tax Compliance (Finance Editable)</span>
                </h4>
                <label class="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" id="chkGstDetails" required class="w-4 h-4 text-emerald-600 rounded" checked />
                  <span class="font-bold text-emerald-800 text-[11px]">✓ Verified</span>
                </label>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Customer GSTIN (15 Digits):</label>
                  <input type="text" id="soEditCustomerGstin" value="${so.customerGstin || ''}" maxlength="15" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-mono font-bold text-slate-900 uppercase focus:ring-1 focus:ring-blue-500" required />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Company GSTIN:</label>
                  <input type="text" id="soEditCompanyGstin" value="${so.companyGstin || '33AAGCF3971J1ZH'}" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-mono font-bold text-blue-900 uppercase focus:ring-1 focus:ring-blue-500" required />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Primary HSN Code:</label>
                  <input type="text" id="soEditHsnCode" value="85372000" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-mono text-slate-900 focus:ring-1 focus:ring-blue-500" required />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-0.5">Attached Client PO File Name:</label>
                  <input type="text" id="soEditAttachedDoc" value="${so.attachedFileName || 'PO_DOCUMENT.pdf'}" class="w-full px-2.5 py-1.5 border rounded-lg bg-white font-mono font-bold text-emerald-800 focus:ring-1 focus:ring-blue-500" required />
                </div>
              </div>
            </div>'''

if old_modal7_start in code:
    code = code.replace(old_modal7_start, new_modal7_start, 1)
    print("[OK] Replaced Modal 7 with full editable fields!")
else:
    print("[FAIL] old_modal7_start not found")
    sys.exit(1)

# =========================================================================
# 2. Add Material Check 3-option Modal and Handlers
# =========================================================================
# Replace old inventoryConfirmMaterialAvailability with complete 3-option handlers
old_mat_avail_fn = '''function inventoryConfirmMaterialAvailability(soId) {
  const so = salesOrders.find(item => item.id === soId);
  if (!so) return;

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const storeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Store In-charge (Inventory User)';

  so.materialAvailability = {
    available: true,
    location: 'Finished Goods Bay 2, Hosur Works',
    packaging: 'Wooden Crate Packing (Heavy Seaworthy)',
    confirmedBy: storeUser,
    confirmedAt: nowStr,
  };
  so.status = 'MATERIAL_AVAILABLE_FOR_DISPATCH';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Materials Available & Ready in Stores',
    actor: storeUser,
    notes: 'Component assembly, wiring and packaging verified. Staged at Finished Goods Bay 2, Hosur Works. Ready for Sales Coordinator to create Dispatch Request.',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('✓ Materials Confirmed Available for Dispatch!\\nStaged at Finished Goods Bay 2, Hosur Works.\\nNotification sent to Sales Coordinator to create Dispatch Request.');
  renderNavigation();
  renderContent();
}'''

new_mat_avail_fns = '''// 6B. Inventory User Material Check Modal (3 Options: Material Available, In Transit, Need to Purchase)
function openMaterialCheckModal(soId) {
  materialCheckTargetSOId = soId;
  isMaterialCheckModalOpen = true;
  renderModals();
}

function closeMaterialCheckModal() {
  materialCheckTargetSOId = null;
  isMaterialCheckModalOpen = false;
  renderModals();
}

// Option A: Material Available -> Move to next dispatch process
function inventoryConfirmMaterialAvailable(soId) {
  const so = salesOrders.find(item => item.id === (soId || materialCheckTargetSOId));
  if (!so) return;

  const locElem = document.getElementById('matAvailLocation');
  const stagingLoc = locElem ? locElem.value.trim() : 'Finished Goods Bay 2, Hosur Works';
  const packElem = document.getElementById('matAvailPackaging');
  const packType = packElem ? packElem.value.trim() : 'Heavy Seaworthy Wooden Crate';

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const storeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Store In-charge (Inventory User)';

  so.materialAvailability = {
    status: 'AVAILABLE',
    available: true,
    location: stagingLoc,
    packaging: packType,
    confirmedBy: storeUser,
    confirmedAt: nowStr,
  };
  so.status = 'MATERIAL_AVAILABLE_FOR_DISPATCH';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Materials Confirmed Available (Option A)',
    actor: storeUser,
    notes: 'Components verified in stores and staged at ' + stagingLoc + ' (' + packType + '). Sales Coordinator notified to create Dispatch Request.',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('✓ Material Available & Staged!\\nLocation: ' + stagingLoc + '\\nSales Coordinator (Karthikeyan M) notified in To-Do list to create Dispatch Request.');
  closeMaterialCheckModal();
  renderNavigation();
  renderContent();
}

// Option B: Material In-Transit -> Already purchased, notify coordinator once received in stock
function submitMaterialInTransit(soId) {
  const so = salesOrders.find(item => item.id === (soId || materialCheckTargetSOId));
  if (!so) return;

  const carrier = document.getElementById('matTransitCarrier') ? document.getElementById('matTransitCarrier').value.trim() : 'VRL Logistics Limited';
  const lrRef = document.getElementById('matTransitLr') ? document.getElementById('matTransitLr').value.trim() : 'TRK-IN-88910';
  const expDate = document.getElementById('matTransitDate') ? document.getElementById('matTransitDate').value : new Date().toISOString().slice(0, 10);

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const storeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Store In-charge (Inventory User)';

  so.materialAvailability = {
    status: 'IN_TRANSIT',
    carrier: carrier,
    trackingRef: lrRef,
    expectedDate: expDate,
    markedBy: storeUser,
    markedAt: nowStr,
  };
  so.status = 'MATERIAL_IN_TRANSIT';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Material In-Transit (Option B)',
    actor: storeUser,
    notes: 'Material already purchased, currently in transit via ' + carrier + ' (Ref/LR: ' + lrRef + '). Expected delivery: ' + expDate + '. Awaiting arrival at Hosur Works stores.',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('🚚 Material Marked In-Transit!\\nCarrier: ' + carrier + ' (Ref: ' + lrRef + ')\\nInventory User To-Do list will prompt to inward into stock and notify Sales Coordinator once delivery arrives.');
  closeMaterialCheckModal();
  renderNavigation();
  renderContent();
}

// Inward in-transit stock when received
function inventoryReceiveTransitStock(soId) {
  const so = salesOrders.find(item => item.id === soId);
  if (!so) return;

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const storeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Store In-charge (Inventory User)';

  so.materialAvailability = so.materialAvailability || {};
  so.materialAvailability.status = 'AVAILABLE';
  so.materialAvailability.available = true;
  so.materialAvailability.receivedAt = nowStr;
  so.materialAvailability.location = 'Finished Goods Bay 2, Hosur Works';
  so.status = 'MATERIAL_AVAILABLE_FOR_DISPATCH';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'In-Transit Material Inwarded & Stock Added',
    actor: storeUser,
    notes: 'In-transit shipment received at Hosur Works stores, inspection passed, and stock staged in Bay 2. Sales Coordinator notified to create Dispatch Request.',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('✓ In-Transit Material Received & Inwarded!\\nAdded to Hosur Works finished stock in Bay 2.\\nSales Coordinator (Karthikeyan M) notified in To-Do list to proceed with Dispatch Request.');
  renderNavigation();
  renderContent();
}

// Option C: Need to Purchase -> Create Purchase Indent and notify Purchase User
function submitMaterialPurchaseIndent(soId) {
  const so = salesOrders.find(item => item.id === (soId || materialCheckTargetSOId));
  if (!so) return;

  const indentNo = document.getElementById('matIndentNo') ? document.getElementById('matIndentNo').value.trim() : ('IND-2026-' + so.soNumber.split('/').pop());
  const reqItem = document.getElementById('matIndentItem') ? document.getElementById('matIndentItem').value.trim() : (so.items[0] ? so.items[0].description : 'BOM Switchgear');
  const reqQty = document.getElementById('matIndentQty') ? (parseInt(document.getElementById('matIndentQty').value) || 1) : 1;
  const priority = document.getElementById('matIndentPriority') ? document.getElementById('matIndentPriority').value : 'CRITICAL';

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const storeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Store In-charge (Inventory User)';

  // Auto-inject indent into purchaseRequisitions
  purchaseRequisitions.unshift({
    id: 'pr-' + Date.now().toString().slice(-4),
    prNo: indentNo,
    date: nowStr.slice(0, 10),
    itemCode: (so.items[0] ? so.items[0].description.slice(0, 16) : 'BOM'),
    description: 'Procurement Indent for ' + so.soNumber + ' (' + so.customerName + '): ' + reqItem,
    qty: reqQty,
    uom: (so.items[0] ? so.items[0].uom : 'Set'),
    purpose: 'Urgent Stores Indent for SO ' + so.soNumber + ' against PO #' + so.poNumber,
    requestedBy: storeUser,
    status: 'RFQ_FLOATED',
    priority: priority,
    l1Vendor: 'Schneider Electric Direct',
    l1Rate: (so.subtotal * 0.7),
    l2Vendor: 'L&T Switchgear Distributor',
    l2Rate: (so.subtotal * 0.73),
    l3Vendor: 'ABB Channel Partner',
    l3Rate: (so.subtotal * 0.76),
    linkedSoId: so.id,
    linkedSoNumber: so.soNumber,
  });

  so.materialAvailability = {
    status: 'INDENT_RAISED',
    indentNo: indentNo,
    item: reqItem,
    qty: reqQty,
    priority: priority,
    notifiedTo: 'Prakash S (Purchase Executive)',
    raisedAt: nowStr,
  };
  so.status = 'MATERIAL_PURCHASE_INDENT_RAISED';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Purchase Indent Raised (Option C)',
    actor: storeUser,
    notes: 'Stores created Purchase Indent ' + indentNo + ' for ' + reqQty + 'x ' + reqItem + '. Notification dispatched to Purchase Executive (Prakash S) in his To-Do list.',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('🛒 Purchase Indent ' + indentNo + ' Created!\\nNotification dispatched to Purchase Executive (Prakash S) in his To-Do list to procure required products.');
  closeMaterialCheckModal();
  renderNavigation();
  renderContent();
}

// Purchase User fulfills the indent and marks items in-transit
function purchaseUserFulfillIndent(soId) {
  const so = salesOrders.find(item => item.id === soId);
  if (!so) return;

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const purchUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Prakash S (Purchase Executive)';
  const poNum = 'FQPO2526-' + String(purchaseRequisitions.length + 1).padStart(2, '0');

  // Mark linked PR sanctioned
  const pr = purchaseRequisitions.find(p => p.linkedSoId === soId || p.prNo === (so.materialAvailability && so.materialAvailability.indentNo));
  if (pr) {
    pr.status = 'PO_SANCTIONED';
    pr.sanctionedPO = poNum;
  }

  so.status = 'MATERIAL_IN_TRANSIT';
  so.materialAvailability = {
    status: 'IN_TRANSIT',
    carrier: 'Supplier Express Transport',
    trackingRef: poNum + '-TRK',
    expectedDate: new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10),
    sanctionedBy: purchUser,
    sanctionedAt: nowStr,
  };

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'PO Sanctioned against Indent',
    actor: purchUser,
    notes: 'Purchase Executive sanctioned PO ' + poNum + ' against Indent. Components ordered from L1 supplier and dispatched in transit to Hosur Works stores.',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('✓ Purchase Order ' + poNum + ' Sanctioned!\\nMaterials ordered and now in transit to Hosur Works stores.\\nStore In-charge notified in To-Do list to inward upon arrival.');
  renderNavigation();
  renderContent();
}

// Compatibility wrapper
function inventoryConfirmMaterialAvailability(soId) {
  openMaterialCheckModal(soId);
}'''

if old_mat_avail_fn in code:
    code = code.replace(old_mat_avail_fn, new_mat_avail_fns, 1)
    print("[OK] Replaced material confirmation logic with full 3-option handlers!")
else:
    print("[FAIL] old_mat_avail_fn not found")
    sys.exit(1)

# =========================================================================
# 3. Add Material Check Modal HTML to renderModals()
# =========================================================================
mat_modal_html = '''  // -------------------------------------------------------------
  // MODAL 11.5: STORES MATERIAL CONFIRMATION (3 OPTIONS)
  // -------------------------------------------------------------
  if (isMaterialCheckModalOpen) {
    const so = salesOrders.find(it => it.id === materialCheckTargetSOId) || {};
    const defaultIndentNo = 'IND-2026-' + (so.soNumber ? so.soNumber.split('/').pop() : '0048');
    const firstItemDesc = so.items && so.items[0] ? so.items[0].description : '1600A Drawout ACB Panel 50kA';
    const firstItemQty = so.items && so.items[0] ? so.items[0].qty : 1;
    const todayStr = new Date().toISOString().slice(0, 10);

    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-6 space-y-4 border border-slate-200 max-h-[90vh] overflow-y-auto">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-boxes-stacked text-orange-600"></i>
                <span>Stores Material Availability & Staging Confirmation</span>
              </h3>
              <p class="text-xs text-slate-500">Inventory User inspection: Select one of the 3 workflow options below</p>
            </div>
            <button onclick="closeMaterialCheckModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <!-- Order Summary Card -->
          <div class="bg-slate-50 p-3 rounded-xl border flex flex-wrap justify-between items-center text-xs gap-2">
            <div>
              <span class="text-slate-500">Sales Order:</span>
              <strong class="font-mono text-blue-900 text-sm ml-1">${so.soNumber || ''}</strong>
              <span class="text-slate-400 mx-2">|</span>
              <span class="text-slate-500">Customer:</span>
              <strong class="text-slate-900 ml-1">${so.customerName || ''}</strong>
            </div>
            <div class="text-right">
              <span class="text-slate-500">PO Ref:</span>
              <strong class="font-mono text-purple-900 ml-1">${so.poNumber || ''}</strong>
            </div>
          </div>

          <!-- BOM Components Needed -->
          <div class="p-3 bg-white border border-slate-200 rounded-xl space-y-1.5 text-xs">
            <span class="font-bold text-slate-800 text-[11px] uppercase tracking-wider block">Required BOM Line Items for Order:</span>
            <div class="divide-y divide-slate-100">
              ${(so.items || []).map(it => `
                <div class="py-1 flex justify-between items-center text-[11px]">
                  <span class="font-medium text-slate-800">${it.description}</span>
                  <span class="font-mono font-bold text-slate-900">${it.qty} ${it.uom || 'Nos'}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- 3 INTERACTIVE WORKFLOW OPTIONS -->
          <div class="space-y-3 pt-2">
            <!-- OPTION 1: MATERIAL AVAILABLE -->
            <div class="p-4 bg-emerald-50/70 border-2 border-emerald-300 rounded-xl space-y-2 hover:border-emerald-500 transition-colors">
              <div class="flex items-start justify-between">
                <div class="flex items-center space-x-2">
                  <div class="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">1</div>
                  <div>
                    <h4 class="font-black text-emerald-950 text-xs flex items-center space-x-1.5">
                      <span>Option A: Material Available (In Stock & Staged)</span>
                      <span class="px-2 py-0.5 bg-emerald-200 text-emerald-900 rounded text-[9px] font-bold">Fast-Track Dispatch</span>
                    </h4>
                    <p class="text-[11px] text-emerald-800 mt-0.5">All required components are in stock. Assembly, wiring & heavy-duty crating completed and staged in warehouse.</p>
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                <div>
                  <label class="block text-emerald-900 font-bold mb-0.5">Staging Location:</label>
                  <input type="text" id="matAvailLocation" value="Finished Goods Bay 2, Hosur Works" class="w-full px-2 py-1 text-xs border rounded bg-white text-slate-900 font-medium" />
                </div>
                <div>
                  <label class="block text-emerald-900 font-bold mb-0.5">Packaging Type:</label>
                  <input type="text" id="matAvailPackaging" value="Heavy-Duty Wooden Crate Packing" class="w-full px-2 py-1 text-xs border rounded bg-white text-slate-900 font-medium" />
                </div>
              </div>

              <div class="pt-2 flex justify-end">
                <button type="button" onclick="inventoryConfirmMaterialAvailable('${so.id}')" class="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs flex items-center space-x-1.5 shadow-xs">
                  <i class="fa-solid fa-circle-check"></i>
                  <span>✓ Confirm Available ➜ Move to Dispatch Request</span>
                </button>
              </div>
            </div>

            <!-- OPTION 2: MATERIAL IN TRANSIT -->
            <div class="p-4 bg-sky-50/70 border-2 border-sky-300 rounded-xl space-y-2 hover:border-sky-500 transition-colors">
              <div class="flex items-start justify-between">
                <div class="flex items-center space-x-2">
                  <div class="w-7 h-7 rounded-lg bg-sky-600 text-white flex items-center justify-center font-bold text-xs">2</div>
                  <div>
                    <h4 class="font-black text-sky-950 text-xs flex items-center space-x-1.5">
                      <span>Option B: In Transit (Material Already Purchased)</span>
                      <span class="px-2 py-0.5 bg-sky-200 text-sky-900 rounded text-[9px] font-bold">Awaiting Delivery</span>
                    </h4>
                    <p class="text-[11px] text-sky-800 mt-0.5">Material is already purchased and currently in transit to Hosur Works. Inventory User will inward into stock upon arrival and notify coordinator.</p>
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] pt-1">
                <div>
                  <label class="block text-sky-900 font-bold mb-0.5">Carrier / Transporter:</label>
                  <input type="text" id="matTransitCarrier" value="VRL Logistics Limited" class="w-full px-2 py-1 text-xs border rounded bg-white text-slate-900 font-medium" />
                </div>
                <div>
                  <label class="block text-sky-900 font-bold mb-0.5">Tracking / LR Ref #:</label>
                  <input type="text" id="matTransitLr" value="TRK-IN-${(so.soNumber || '').split('/').pop()}" class="w-full px-2 py-1 text-xs border rounded bg-white text-slate-900 font-mono font-bold" />
                </div>
                <div>
                  <label class="block text-sky-900 font-bold mb-0.5">Expected Delivery Date:</label>
                  <input type="date" id="matTransitDate" value="${todayStr}" class="w-full px-2 py-1 text-xs border rounded bg-white text-slate-900 font-mono" />
                </div>
              </div>

              <div class="pt-2 flex justify-end">
                <button type="button" onclick="submitMaterialInTransit('${so.id}')" class="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg text-xs flex items-center space-x-1.5 shadow-xs">
                  <i class="fa-solid fa-truck-fast"></i>
                  <span>🚚 Mark In-Transit ➜ Track & Inward Later</span>
                </button>
              </div>
            </div>

            <!-- OPTION 3: NEED TO PURCHASE -->
            <div class="p-4 bg-purple-50/70 border-2 border-purple-300 rounded-xl space-y-2 hover:border-purple-500 transition-colors">
              <div class="flex items-start justify-between">
                <div class="flex items-center space-x-2">
                  <div class="w-7 h-7 rounded-lg bg-purple-600 text-white flex items-center justify-center font-bold text-xs">3</div>
                  <div>
                    <h4 class="font-black text-purple-950 text-xs flex items-center space-x-1.5">
                      <span>Option C: Need to Purchase (Create Indent)</span>
                      <span class="px-2 py-0.5 bg-purple-200 text-purple-900 rounded text-[9px] font-bold">Procurement Required</span>
                    </h4>
                    <p class="text-[11px] text-purple-800 mt-0.5">Stock is deficient. Create a Purchase Indent to immediately notify Purchase User (Prakash S) in his To-Do list to procure.</p>
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-4 gap-2 text-[11px] pt-1">
                <div>
                  <label class="block text-purple-900 font-bold mb-0.5">Indent Ref #:</label>
                  <input type="text" id="matIndentNo" value="${defaultIndentNo}" readonly class="w-full px-2 py-1 text-xs border rounded bg-slate-100 text-slate-800 font-mono font-bold" />
                </div>
                <div class="sm:col-span-2">
                  <label class="block text-purple-900 font-bold mb-0.5">Required Component / Item:</label>
                  <input type="text" id="matIndentItem" value="${firstItemDesc}" class="w-full px-2 py-1 text-xs border rounded bg-white text-slate-900 font-medium" />
                </div>
                <div>
                  <label class="block text-purple-900 font-bold mb-0.5">Quantity:</label>
                  <input type="number" id="matIndentQty" value="${firstItemQty}" min="1" class="w-full px-2 py-1 text-xs border rounded bg-white text-slate-900 font-mono font-bold" />
                </div>
              </div>

              <div class="pt-2 flex justify-end">
                <button type="button" onclick="submitMaterialPurchaseIndent('${so.id}')" class="px-4 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg text-xs flex items-center space-x-1.5 shadow-xs">
                  <i class="fa-solid fa-cart-shopping"></i>
                  <span>🛒 Create Indent & Notify Purchase User</span>
                </button>
              </div>
            </div>
          </div>

          <div class="flex justify-end pt-3 border-t">
            <button type="button" onclick="closeMaterialCheckModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-100 text-xs font-bold">Close</button>
          </div>
        </div>
      </div>
    `;
  }

'''

target_before_modal12 = '// MODAL 12: CREATE DISPATCH REQUEST (DR)'
if target_before_modal12 in code:
    code = code.replace(target_before_modal12, mat_modal_html + '  ' + target_before_modal12, 1)
    print("[OK] Injected Modal 11.5 Material Check Modal!")
else:
    print("[FAIL] target_before_modal12 not found")
    sys.exit(1)

with open(client_js_path, 'w', encoding='utf-8') as f:
    f.write(code)

print("[STAGE 3 COMPLETE]")
