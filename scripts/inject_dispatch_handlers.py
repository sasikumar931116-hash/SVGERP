import os
import sys

def main():
    path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    with open(path, 'r', encoding='utf-8') as f:
        code = f.read()

    target = "function setSalesSubTab(tab) {"
    if target not in code:
        print("[FAIL] Target setSalesSubTab not found!")
        return

    idx = code.find(target)

    new_handlers = r"""
// =========================================================================
// INDUSTRIAL DISPATCH, INVOICING & LOGISTICS HANDLERS
// =========================================================================

// 1. Coordinator verifies sales order & notifies accounts
function coordinatorVerifySalesOrder(soId) {
  const so = salesOrders.find(item => item.id === soId);
  if (!so) return;

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  so.coordinatorVerified = true;
  so.coordinatorVerifiedAt = nowStr;
  so.coordinatorVerifiedBy = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Karthikeyan M (Sales Coordinator)';
  so.status = 'SO_VERIFIED_BY_COORDINATOR';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'SO Verified by Coordinator',
    actor: so.coordinatorVerifiedBy,
    notes: 'Sales Order verified by Sales Coordinator. BOM, delivery schedule and customer PO validated. Notification dispatched to Accounts User (Deepa Sundaram) to prepare Proforma Invoice (PI).',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('✓ Sales Order ' + so.soNumber + ' Verified by Sales Coordinator!\nNotification sent to Accounts User (Deepa Sundaram) to prepare Proforma Invoice (PI).');
  renderNavigation();
  renderContent();
}

// 2. Accounts user prepares Proforma Invoice (PI)
function openCreatePIModal(soId) {
  piTargetSOId = soId;
  isPIModalOpen = true;
  renderModals();
}

function closeCreatePIModal() {
  piTargetSOId = null;
  isPIModalOpen = false;
  renderModals();
}

function submitCreatePI(event) {
  if (event) event.preventDefault();
  const so = salesOrders.find(item => item.id === piTargetSOId);
  if (!so) return;

  const piNumber = document.getElementById('piNumberInput').value.trim();
  const piDate = document.getElementById('piDateInput').value;
  const advanceRequired = parseFloat(document.getElementById('piAdvanceInput').value) || (so.grandTotal * 0.3);
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const accountsUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Deepa Sundaram (Accounts User)';

  const attachPdf = 'ELC-PI-2026-27-' + so.soNumber.split('/').pop() + '.pdf';
  so.proformaInvoice = {
    piNumber: piNumber,
    piDate: piDate,
    amount: so.grandTotal,
    advanceRequired: advanceRequired,
    generatedBy: accountsUser,
    generatedAt: nowStr,
    attachedPdf: attachPdf,
  };
  so.status = 'PROFORMA_INVOICE_GENERATED';

  const logItem = {
    timestamp: nowStr,
    docRef: piNumber,
    stage: 'Proforma Invoice Generated',
    actor: accountsUser,
    notes: 'Proforma Invoice ' + piNumber + ' prepared by Accounts for ₹' + so.grandTotal.toLocaleString('en-IN') + ' (Advance Required: ₹' + advanceRequired.toLocaleString('en-IN') + '). Forwarded to Sales Coordinator to share with customer.',
    attachment: attachPdf,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('📄 Proforma Invoice ' + piNumber + ' Generated Successfully!\nAssigned to Sales Coordinator (Karthikeyan M) to share with customer via mail.');
  closeCreatePIModal();
  renderNavigation();
  renderContent();
}

// 3. Sales Coordinator shares Proforma Invoice with Customer
function openSharePIModal(soId) {
  sharePITargetSOId = soId;
  isSharePIModalOpen = true;
  renderModals();
}

function closeSharePIModal() {
  sharePITargetSOId = null;
  isSharePIModalOpen = false;
  renderModals();
}

function submitSharePI(event) {
  if (event) event.preventDefault();
  const so = salesOrders.find(item => item.id === sharePITargetSOId);
  if (!so || !so.proformaInvoice) return;

  const toEmail = document.getElementById('piMailTo').value.trim();
  const subject = document.getElementById('piMailSubject').value.trim();
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const coordinator = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Karthikeyan M (Sales Coordinator)';

  so.piSharedWithCustomer = true;
  so.piSharedAt = nowStr;
  so.status = 'PI_SHARED_WITH_CUSTOMER';

  const logItem = {
    timestamp: nowStr,
    docRef: so.proformaInvoice.piNumber,
    stage: 'PI Shared with Customer in Mail',
    actor: coordinator,
    notes: 'Proforma Invoice PDF emailed to customer (' + toEmail + '). Bank details provided: Indian Bank Barur (A/C: 6662833298). Awaiting remittance confirmation.',
    attachment: so.proformaInvoice.attachedPdf,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('📧 Proforma Invoice ' + so.proformaInvoice.piNumber + ' Emailed to Customer!\nRecipient: ' + toEmail + '\nNext Step: Confirm payment receipt with Accounts once customer remits.');
  closeSharePIModal();
  renderNavigation();
  renderContent();
}

// 4. Confirm Payment Received with Accounts User
function openConfirmPaymentModal(soId) {
  paymentTargetSOId = soId;
  isPaymentModalOpen = true;
  renderModals();
}

function closeConfirmPaymentModal() {
  paymentTargetSOId = null;
  isPaymentModalOpen = false;
  renderModals();
}

function submitConfirmPayment(event) {
  if (event) event.preventDefault();
  const so = salesOrders.find(item => item.id === paymentTargetSOId);
  if (!so) return;

  const utrNumber = document.getElementById('payUtrInput').value.trim();
  const amount = parseFloat(document.getElementById('payAmountInput').value) || so.grandTotal;
  const payDate = document.getElementById('payDateInput').value;
  const mode = document.getElementById('payModeInput').value;
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const confirmedBy = currentRole === 'MD' ? 'Venugopal S (MD)' : (currentRole === 'ACCOUNTS_USER' ? 'Deepa Sundaram (Accounts)' : 'Karthikeyan M (Sales Coordinator)');

  so.payment = {
    utrNumber: utrNumber,
    mode: mode,
    amount: amount,
    date: payDate,
    bank: 'Indian Bank, Barur Branch (A/C: 6662833298)',
    confirmedBy: confirmedBy,
    confirmedAt: nowStr,
  };
  so.status = 'PAYMENT_CONFIRMED';

  // Automatically record Receipt Voucher (F6) in Tally Accounts
  const rctNo = 'RCT/26-27/' + so.soNumber.split('/').pop();
  tallyVouchers.unshift({
    id: 'vch-' + Date.now().toString().slice(-4),
    no: rctNo,
    type: 'F6 RECEIPT',
    date: payDate,
    party: 'Indian Bank / ' + so.customerName,
    debit: amount,
    credit: amount,
    desc: 'Customer payment received against ' + so.soNumber + ' via ' + mode + ' UTR #' + utrNumber,
  });

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Payment Received & Confirmed',
    actor: confirmedBy,
    notes: 'Payment of ₹' + amount.toLocaleString('en-IN') + '.00 confirmed received in Indian Bank Barur (A/C: 6662833298) via UTR #' + utrNumber + '. Receipt Voucher ' + rctNo + ' posted. Forwarded to Accounts for GST Tax Invoice.',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('💳 Payment of ₹' + amount.toLocaleString('en-IN') + ' Confirmed!\nReceipt Voucher ' + rctNo + ' posted in Tally Accounts.\nNotification sent to Accounts User to generate GST Tax Invoice.');
  closeConfirmPaymentModal();
  renderNavigation();
  renderContent();
}

// 5. Accounts User Creates Official GST Tax Invoice
function openCreateTaxInvoiceModal(soId) {
  taxInvoiceTargetSOId = soId;
  isTaxInvoiceModalOpen = true;
  renderModals();
}

function closeCreateTaxInvoiceModal() {
  taxInvoiceTargetSOId = null;
  isTaxInvoiceModalOpen = false;
  renderModals();
}

function submitCreateTaxInvoice(event) {
  if (event) event.preventDefault();
  const so = salesOrders.find(item => item.id === taxInvoiceTargetSOId);
  if (!so) return;

  const invNumber = document.getElementById('taxInvNumberInput').value.trim();
  const invDate = document.getElementById('taxInvDateInput').value;
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const accountsUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Deepa Sundaram (Accounts User)';
  const attachPdf = 'ELC-INV-2026-27-' + so.soNumber.split('/').pop() + '.pdf';

  so.taxInvoice = {
    invoiceNumber: invNumber,
    invoiceDate: invDate,
    taxable: so.subtotal,
    cgst: so.cgst,
    sgst: so.sgst,
    total: so.grandTotal,
    generatedBy: accountsUser,
    generatedAt: nowStr,
    attachedPdf: attachPdf,
  };
  so.status = 'TAX_INVOICE_GENERATED';

  // Automatically record Sales Voucher (F8) in Tally Accounts
  const slNo = 'SL/26-27/' + so.soNumber.split('/').pop();
  tallyVouchers.unshift({
    id: 'vch-' + Date.now().toString().slice(-4),
    no: slNo,
    type: 'F8 SALES',
    date: invDate,
    party: so.customerName,
    debit: so.grandTotal,
    credit: so.grandTotal,
    desc: 'GST Tax Invoice ' + invNumber + ' against Sales Order ' + so.soNumber + ' (PO #' + so.poNumber + ')',
  });

  const logItem = {
    timestamp: nowStr,
    docRef: invNumber,
    stage: 'GST Tax Invoice Issued (F8)',
    actor: accountsUser,
    notes: 'Official GST Tax Invoice ' + invNumber + ' generated for ₹' + so.grandTotal.toLocaleString('en-IN') + ' (Taxable: ₹' + so.subtotal.toLocaleString('en-IN') + ' + 18% GST). Posted to Tally F8 Sales Register. Notified Sales Coordinator to coordinate material availability with Stores.',
    attachment: attachPdf,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('🧾 GST Tax Invoice ' + invNumber + ' Generated Successfully!\nSales Voucher ' + slNo + ' posted in Tally Accounts.\nNotification sent to Sales Coordinator to coordinate material availability with Stores.');
  closeCreateTaxInvoiceModal();
  renderNavigation();
  renderContent();
}

// 6. Coordinator Coordinates with Inventory User for Material Availability
function coordinatorRequestMaterialCheck(soId) {
  const so = salesOrders.find(item => item.id === soId);
  if (!so) return;

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const coordinator = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Karthikeyan M (Sales Coordinator)';
  so.status = 'MATERIAL_CHECK_PENDING';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Stores Material Check Requested',
    actor: coordinator,
    notes: 'Sales Coordinator requested component staging, assembly completion & packaging inspection from Stores & Inventory.',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('📦 Material Check Requested!\nNotification dispatched to Store In-charge (Inventory User) to verify component availability & staging in warehouse.');
  renderNavigation();
  renderContent();
}

function inventoryConfirmMaterialAvailability(soId) {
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

  alert('✓ Materials Confirmed Available for Dispatch!\nStaged at Finished Goods Bay 2, Hosur Works.\nNotification sent to Sales Coordinator to create Dispatch Request.');
  renderNavigation();
  renderContent();
}

// 7. Sales Coordinator Creates Dispatch Request -> Shared to Logistics User
function openCreateDRModal(soId) {
  drTargetSOId = soId;
  isDRModalOpen = true;
  renderModals();
}

function closeCreateDRModal() {
  drTargetSOId = null;
  isDRModalOpen = false;
  renderModals();
}

function submitCreateDR(event) {
  if (event) event.preventDefault();
  const so = salesOrders.find(item => item.id === drTargetSOId);
  if (!so) return;

  const drNumber = document.getElementById('drNumberInput').value.trim();
  const packages = document.getElementById('drPackagesInput').value.trim();
  const weight = document.getElementById('drWeightInput').value.trim();
  const instructions = document.getElementById('drInstructionsInput').value.trim();
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const coordinator = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Karthikeyan M (Sales Coordinator)';

  so.dispatchRequest = {
    drNumber: drNumber,
    packages: packages,
    weight: weight,
    instructions: instructions,
    requestedBy: coordinator,
    requestedAt: nowStr,
  };
  so.status = 'DISPATCH_REQUESTED';

  const logItem = {
    timestamp: nowStr,
    docRef: drNumber,
    stage: 'Dispatch Request Created',
    actor: coordinator,
    notes: 'Dispatch Request ' + drNumber + ' created (' + packages + ', ' + weight + '). Routed to Logistics Desk (Murugan V) to book transport & arrange Lorry Receipt (LR).',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('🚚 Dispatch Request ' + drNumber + ' Created!\nRouted to Logistics Desk (Murugan V) to arrange transporter & submit LR document.');
  closeCreateDRModal();
  renderNavigation();
  renderContent();
}

// 8. Logistics User Submits Dispatch Details & Uploads LR Document -> Shared to Sales Coordinator
function openLogisticsDispatchModal(soId) {
  logisticsTargetSOId = soId;
  attachedLRFileName = 'LR_VRL_LOGISTICS_88410.pdf';
  attachedLRFileSize = '185 KB';
  isLogisticsModalOpen = true;
  renderModals();
}

function closeLogisticsDispatchModal() {
  logisticsTargetSOId = null;
  isLogisticsModalOpen = false;
  renderModals();
}

function handleLRFileUpload(event) {
  const file = event.target.files[0];
  if (file) {
    attachedLRFileName = file.name;
    attachedLRFileSize = (file.size / 1024).toFixed(1) + ' KB';
    const tag = document.getElementById('lrFileAttachmentTag');
    if (tag) {
      tag.innerHTML = `
        <span class="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-lg font-bold border border-emerald-300 flex items-center space-x-1.5">
          <i class="fa-solid fa-paperclip text-emerald-600"></i>
          <span>${attachedLRFileName} (${attachedLRFileSize})</span>
          <span class="text-emerald-600 ml-1">✓ Attached</span>
        </span>
      `;
    }
  }
}

function attachSampleLRFile(name, size) {
  attachedLRFileName = name;
  attachedLRFileSize = size;
  const tag = document.getElementById('lrFileAttachmentTag');
  if (tag) {
    tag.innerHTML = `
      <span class="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-lg font-bold border border-emerald-300 flex items-center space-x-1.5">
        <i class="fa-solid fa-paperclip text-emerald-600"></i>
        <span>${attachedLRFileName} (${attachedLRFileSize})</span>
        <span class="text-emerald-600 ml-1">✓ Attached</span>
      </span>
    `;
  }
}

function submitLogisticsDispatch(event) {
  if (event) event.preventDefault();
  const so = salesOrders.find(item => item.id === logisticsTargetSOId);
  if (!so) return;

  const transporter = document.getElementById('logTransporterInput').value.trim();
  const vehicleNo = document.getElementById('logVehicleInput').value.trim();
  const lrNumber = document.getElementById('logLrNumberInput').value.trim();
  const lrDate = document.getElementById('logLrDateInput').value;
  const driverName = document.getElementById('logDriverNameInput').value.trim();
  const driverPhone = document.getElementById('logDriverPhoneInput').value.trim();
  const ewayBill = document.getElementById('logEwayBillInput').value.trim();
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const logisticsUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Murugan V (Logistics Desk)';

  so.logisticsDispatch = {
    transporter: transporter,
    vehicleNo: vehicleNo,
    lrNumber: lrNumber,
    lrDate: lrDate,
    driverName: driverName,
    driverPhone: driverPhone,
    ewayBill: ewayBill,
    attachedDoc: attachedLRFileName || 'LR_DOCUMENT.pdf',
    submittedBy: logisticsUser,
    submittedAt: nowStr,
  };
  so.status = 'DISPATCHED_PENDING_CLIENT_INTIMATION';

  const logItem = {
    timestamp: nowStr,
    docRef: lrNumber,
    stage: 'Consignment Dispatched (LR Generated)',
    actor: logisticsUser,
    notes: 'Transport arranged via ' + transporter + ' (Vehicle: ' + vehicleNo + ', Driver: ' + driverName + ' ' + driverPhone + '). LR #' + lrNumber + ' and E-way bill #' + ewayBill + ' generated. LR document attached. Handed over to Sales Coordinator.',
    attachment: so.logisticsDispatch.attachedDoc,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('🚛 Dispatch Details & LR Document Submitted!\nConsignment handed over to Sales Coordinator (Karthikeyan M) to share with customer via mail.');
  closeLogisticsDispatchModal();
  renderNavigation();
  renderContent();
}

// 9. Sales Coordinator Shares Dispatch Details & LR with Customer in Mail
function openShareDispatchModal(soId) {
  shareDispatchTargetSOId = soId;
  isShareDispatchModalOpen = true;
  renderModals();
}

function closeShareDispatchModal() {
  shareDispatchTargetSOId = null;
  isShareDispatchModalOpen = false;
  renderModals();
}

function submitShareDispatch(event) {
  if (event) event.preventDefault();
  const so = salesOrders.find(item => item.id === shareDispatchTargetSOId);
  if (!so || !so.logisticsDispatch) return;

  const toEmail = document.getElementById('dispMailTo').value.trim();
  const subject = document.getElementById('dispMailSubject').value.trim();
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const coordinator = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Karthikeyan M (Sales Coordinator)';

  so.dispatchSharedWithCustomer = true;
  so.dispatchNotifiedAt = nowStr;
  so.status = 'COMPLETED_DISPATCHED';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Dispatch & LR Shared with Customer',
    actor: coordinator,
    notes: 'Dispatch intimation, Lorry Receipt (LR #' + so.logisticsDispatch.lrNumber + '), driver contact (+91 ' + so.logisticsDispatch.driverPhone + '), and Tax Invoice emailed to customer (' + toEmail + '). Consignment in transit.',
    attachment: so.logisticsDispatch.attachedDoc,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('📧 Dispatch Details & LR Document Emailed to Customer (' + toEmail + ') Successfully!\nEntire order & logistics lifecycle complete!');
  closeShareDispatchModal();
  renderNavigation();
  renderContent();
}

"""

    code = code[:idx] + new_handlers + code[idx:]
    print("[OK] Injected all 9 industrial dispatch, invoicing and logistics handlers!")

    with open(path, 'w', encoding='utf-8') as f:
        f.write(code)

if __name__ == '__main__':
    main()
