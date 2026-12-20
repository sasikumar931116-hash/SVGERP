import os
import re
import subprocess
import sys

def main():
    source_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    with open(source_path, 'r', encoding='utf-8') as f:
        code = f.read()

    start_marker = "function approveQuotationAsManager(qId) {"
    end_marker = "function openQuotePrintPreview(qId) {"

    if start_marker not in code or end_marker not in code:
        print("[FAIL] Markers not found in source code!")
        return

    idx_start = code.find(start_marker)
    idx_end = code.find(end_marker)

    new_handlers_block = r"""function approveQuotationAsManager(qId) {
  const q = salesQuotations.find(item => item.id === qId);
  if (q) {
    q.status = 'APPROVED';
    q.approvedBy = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Anandhan P (Sales Manager)';
    q.revisionNotes = null;
    const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    const logItem = {
      timestamp: nowStr,
      docRef: q.quotationNumber,
      stage: 'Quotation Approved',
      actor: q.approvedBy,
      notes: 'Quotation signed off by ' + q.approvedBy + '. Ready to share with customer via mail.',
      attachment: null,
    };
    q.logs = q.logs || [];
    q.logs.unshift(logItem);
    systemAuditLogs.unshift(logItem);

    alert('✓ Quotation ' + q.quotationNumber + ' Approved!\nSigned off by ' + q.approvedBy + '.\nNext Step: Click "📧 Share with Customer in Mail" to dispatch official quotation.');
    renderNavigation();
    renderContent();
  }
}

function openRevisionModal(qId) {
  revisionTargetQuoteId = qId;
  isRevisionModalOpen = true;
  renderModals();
}

function closeRevisionModal() {
  revisionTargetQuoteId = null;
  isRevisionModalOpen = false;
  renderModals();
}

function submitRevisionRequest(event) {
  if (event) event.preventDefault();
  const notes = document.getElementById('revNotes').value.trim();
  if (!notes) {
    alert('Please enter revision notes describing the changes required.');
    return;
  }
  const q = salesQuotations.find(item => item.id === revisionTargetQuoteId);
  if (q) {
    q.status = 'REVISION_REQUESTED';
    q.revisionNotes = notes;
    q.revisionRequestedBy = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Anandhan P (Sales Manager)';
    q.revisionCount = (q.revisionCount || 0) + 1;
    const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    const logItem = {
      timestamp: nowStr,
      docRef: q.quotationNumber,
      stage: 'Internal Revision Requested',
      actor: q.revisionRequestedBy,
      notes: 'Manager requested revision: "' + notes + '". Intimated to Sales Executive for resubmission.',
      attachment: null,
    };
    q.logs = q.logs || [];
    q.logs.unshift(logItem);
    systemAuditLogs.unshift(logItem);

    alert('✓ Revision requested for ' + q.quotationNumber + '!\nIntimated to Sales Executive with notes: "' + notes + '".\nAppears in Sales User To-Do list for editing.');
    closeRevisionModal();
    renderNavigation();
    renderContent();
  }
}

function openRejectModal(qId) {
  rejectTargetQuoteId = qId;
  isRejectModalOpen = true;
  renderModals();
}

function closeRejectModal() {
  rejectTargetQuoteId = null;
  isRejectModalOpen = false;
  renderModals();
}

function submitRejectRequest(event) {
  if (event) event.preventDefault();
  const reason = document.getElementById('rejReason').value.trim();
  if (!reason) {
    alert('Mandatory Rejection Reason required! Please state why this quotation is rejected.');
    return;
  }
  const q = salesQuotations.find(item => item.id === rejectTargetQuoteId);
  if (q) {
    q.status = 'REJECTED';
    q.rejectionReason = reason;
    q.rejectedBy = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Anandhan P (Sales Manager)';
    const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    const logItem = {
      timestamp: nowStr,
      docRef: q.quotationNumber,
      stage: 'Quotation Rejected',
      actor: q.rejectedBy,
      notes: 'Quotation rejected. Reason: "' + reason + '".',
      attachment: null,
    };
    q.logs = q.logs || [];
    q.logs.unshift(logItem);
    systemAuditLogs.unshift(logItem);

    alert('✕ Quotation ' + q.quotationNumber + ' Rejected!\nReason logged: "' + reason + '".\nNotified to Sales Team.');
    closeRejectModal();
    renderNavigation();
    renderContent();
  }
}

function openEditResubmitQuote(qId) {
  const q = salesQuotations.find(item => item.id === qId);
  if (!q) return;
  editingQuoteId = qId;
  quoteModalBOM = JSON.parse(JSON.stringify(q.items));
  isCreateQuoteModalOpen = true;
  renderModals();
}

// -------------------------------------------------------------
// INDUSTRIAL WORKFLOW 1: SHARE QUOTATION WITH CUSTOMER IN MAIL
// -------------------------------------------------------------
function openShareEmailModal(qId) {
  shareEmailTargetQuoteId = qId;
  isShareEmailModalOpen = true;
  renderModals();
}

function closeShareEmailModal() {
  shareEmailTargetQuoteId = null;
  isShareEmailModalOpen = false;
  renderModals();
}

function submitShareEmail(event) {
  if (event) event.preventDefault();
  const q = salesQuotations.find(item => item.id === shareEmailTargetQuoteId);
  if (!q) return;

  const toEmail = document.getElementById('mailTo').value.trim();
  const subject = document.getElementById('mailSubject').value.trim();
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);

  q.status = 'SHARED_WITH_CUSTOMER';
  q.emailDispatchedAt = nowStr;
  q.emailRecipient = toEmail;

  const logItem = {
    timestamp: nowStr,
    docRef: q.quotationNumber,
    stage: 'Shared with Customer in Mail',
    actor: currentRole === 'MD' ? 'Venugopal S (MD)' : 'Suresh Kumar (Sales Executive)',
    notes: 'Quotation official PDF shared with customer (' + toEmail + '). Subject: ' + subject,
    attachment: q.quotationNumber.replace(/\//g, '-') + '.pdf',
  };
  q.logs = q.logs || [];
  q.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('📧 Quotation Sent to Customer Successfully!\nRecipient: ' + toEmail + '\nAttached: ' + logItem.attachment + '\nLogged in Lifecycle Audit Trail.');
  closeShareEmailModal();
  renderNavigation();
  renderContent();
}

// -------------------------------------------------------------
// INDUSTRIAL WORKFLOW 2: CLIENT REVISION REQUEST (BECOMES VERSION 2)
// -------------------------------------------------------------
function openClientRevisionModal(qId) {
  clientRevisionTargetQuoteId = qId;
  isClientRevisionModalOpen = true;
  renderModals();
}

function closeClientRevisionModal() {
  clientRevisionTargetQuoteId = null;
  isClientRevisionModalOpen = false;
  renderModals();
}

function submitClientRevision(event) {
  if (event) event.preventDefault();
  const notes = document.getElementById('clientRevNotes').value.trim();
  if (!notes) {
    alert('Please enter client revision notes.');
    return;
  }
  const q = salesQuotations.find(item => item.id === clientRevisionTargetQuoteId);
  if (!q) return;

  // Bump version to Version 2 or next version
  q.version = (q.version || 1) + 1;
  q.baseQuotationNumber = q.baseQuotationNumber || q.quotationNumber;
  q.quotationNumber = q.baseQuotationNumber + '-V' + q.version;
  q.status = 'REVISION_REQUESTED';
  q.revisionNotes = notes;
  q.revisionRequestedBy = 'Client (' + q.customerName + ' via Mail)';
  q.revisionCount = (q.revisionCount || 0) + 1;

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const logItem = {
    timestamp: nowStr,
    docRef: q.quotationNumber,
    stage: 'Client Revision Requested (V' + q.version + ')',
    actor: 'Client (' + q.customerName + ')',
    notes: 'Client requested commercial/technical revision: "' + notes + '". Quotation ID automatically advanced to ' + q.quotationNumber + '.',
    attachment: null,
  };
  q.logs = q.logs || [];
  q.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('🔄 Client Revision Recorded!\nQuotation ID is now: ' + q.quotationNumber + ' (Version ' + q.version + ').\nAppears in Sales User To-Do list for editing & resubmission for approval.');
  closeClientRevisionModal();
  renderNavigation();
  renderContent();
}

// -------------------------------------------------------------
// INDUSTRIAL WORKFLOW 3: CLIENT SHARED PO & ATTACH PO FILE
// -------------------------------------------------------------
function openRecordPOModal(qId) {
  recordPOTargetQuoteId = qId;
  attachedPOFileName = 'PO_SALEM_STEEL_8941.pdf';
  attachedPOFileSize = '245 KB';
  isRecordPOModalOpen = true;
  renderModals();
}

function closeRecordPOModal() {
  recordPOTargetQuoteId = null;
  isRecordPOModalOpen = false;
  renderModals();
}

function handlePOFileUpload(event) {
  const file = event.target.files[0];
  if (file) {
    attachedPOFileName = file.name;
    attachedPOFileSize = (file.size / 1024).toFixed(1) + ' KB';
    const tag = document.getElementById('poFileAttachmentTag');
    if (tag) {
      tag.innerHTML = `
        <span class="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-lg font-bold border border-emerald-300 flex items-center space-x-1.5">
          <i class="fa-solid fa-paperclip text-emerald-600"></i>
          <span>${attachedPOFileName} (${attachedPOFileSize})</span>
          <span class="text-emerald-600 ml-1">✓ Attached</span>
        </span>
      `;
    }
  }
}

function attachSamplePOFile(name, size) {
  attachedPOFileName = name;
  attachedPOFileSize = size;
  const tag = document.getElementById('poFileAttachmentTag');
  if (tag) {
    tag.innerHTML = `
      <span class="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-lg font-bold border border-emerald-300 flex items-center space-x-1.5">
        <i class="fa-solid fa-paperclip text-emerald-600"></i>
        <span>${attachedPOFileName} (${attachedPOFileSize})</span>
        <span class="text-emerald-600 ml-1">✓ Attached</span>
      </span>
    `;
  }
}

function submitCustomerPO(event) {
  if (event) event.preventDefault();
  const q = salesQuotations.find(item => item.id === recordPOTargetQuoteId);
  if (!q) return;

  const poNumber = document.getElementById('custPoNumber').value.trim();
  const poDate = document.getElementById('custPoDate').value;
  const poValue = parseFloat(document.getElementById('custPoValue').value) || q.grandTotal;
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);

  if (!poNumber) {
    alert('Please enter Customer PO Number.');
    return;
  }

  q.clientPo = {
    poNumber: poNumber,
    poDate: poDate,
    poValue: poValue,
    attachedFileName: attachedPOFileName || ('PO_' + q.customerName.replace(/[^A-Za-z0-9]/g, '_').slice(0, 12).toUpperCase() + '.pdf'),
    attachedFileSize: attachedPOFileSize || '245 KB',
    attachedAt: nowStr,
  };
  q.status = 'CLIENT_PO_RECEIVED';

  const logItem = {
    timestamp: nowStr,
    docRef: q.quotationNumber,
    stage: 'Client Shared PO & Attached File',
    actor: 'Customer (' + q.customerName + ')',
    notes: 'Customer approved & shared PO #' + poNumber + ' dated ' + poDate + ' for ₹' + poValue.toLocaleString('en-IN') + '. File attached: ' + q.clientPo.attachedFileName,
    attachment: q.clientPo.attachedFileName,
  };
  q.logs = q.logs || [];
  q.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('📥 Client PO Recorded & File Attached!\nPO Number: ' + poNumber + '\nDocument: ' + q.clientPo.attachedFileName + '\nReady to generate Sales Order with ZERO manual data entry.');
  closeRecordPOModal();
  renderNavigation();
  renderContent();
}

// -------------------------------------------------------------
// INDUSTRIAL WORKFLOW 4: ZERO MANUAL ENTRY AUTO SALES ORDER GENERATOR
// -------------------------------------------------------------
function autoGenerateSalesOrder(qId) {
  const q = salesQuotations.find(item => item.id === qId);
  if (!q) return;
  if (!q.clientPo) {
    alert('Cannot generate Sales Order: Client PO details and attachment have not been recorded yet.');
    return;
  }

  const baseNum = (q.baseQuotationNumber || q.quotationNumber).split('/').pop().replace(/-V\d+/, '');
  const soNumber = 'ELC/SO/2026-27/' + baseNum;
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);

  // ZERO DATA ENTRY: EVERYTHING FETCHED FROM QUOTATION AND PO
  const newSO = {
    id: 'so-' + Date.now().toString().slice(-4),
    soNumber: soNumber,
    date: new Date().toISOString().split('T')[0],
    quoteRef: q.quotationNumber,
    quoteId: q.id,
    poNumber: q.clientPo.poNumber,
    poDate: q.clientPo.poDate,
    poValue: q.clientPo.poValue,
    attachedFileName: q.clientPo.attachedFileName,
    attachedFileSize: q.clientPo.attachedFileSize,
    customerName: q.customerName,
    contactPerson: q.contactPerson,
    phone: q.phone,
    email: q.email,
    billingAddress: q.siteAddress,
    shippingAddress: q.siteAddress,
    customerGstin: q.gstin,
    customerPan: q.gstin ? q.gstin.slice(2, 12) : 'AABCS8891J',
    companyGstin: COMPANY.gstin,
    companyBank: 'Indian Bank, Barur Branch, A/C: 6662833298, IFSC: IDIB000B012',
    items: JSON.parse(JSON.stringify(q.items)),
    subtotal: q.subtotal,
    cgst: q.cgst,
    sgst: q.sgst,
    igst: q.igst,
    grandTotal: q.grandTotal,
    paymentTerms: q.paymentTerms,
    deliveryPeriod: q.deliveryPeriod,
    checklist: {
      customerDetailsVerified: false,
      bankDetailsVerified: false,
      gstDetailsVerified: false,
      verifiedBy: null,
      verifiedAt: null,
    },
    status: 'DRAFT_CHECKLIST_PENDING',
    financeApprovedBy: null,
    financeApprovedAt: null,
    assignedCoordinator: 'Karthikeyan M (Sales Coordinator)',
    coordinatorActions: {
      materialRequisitionRaised: false,
      productionScheduled: false,
      serviceScheduled: false,
    },
    logs: [
      {
        timestamp: nowStr,
        stage: 'Sales Order Auto-Generated',
        actor: 'System Auto-Engine',
        notes: 'Sales Order auto-generated with ZERO manual entry from Quotation ' + q.quotationNumber + ' and Client PO ' + q.clientPo.poNumber + '.',
        attachment: q.clientPo.attachedFileName,
      }
    ],
  };

  q.status = 'SO_CREATED';
  salesOrders.unshift(newSO);

  const logItem = {
    timestamp: nowStr,
    docRef: newSO.soNumber,
    stage: 'Sales Order Auto-Generated (Zero Entry)',
    actor: 'System Auto-Engine',
    notes: 'Zero manual data entry: customer details, Indian Bank Barur info, BOM items, and PO #' + newSO.poNumber + ' (' + newSO.attachedFileName + ') automatically populated.',
    attachment: newSO.attachedFileName,
  };
  systemAuditLogs.unshift(logItem);

  activeSalesSubTab = 'orders';
  alert('⚡ Sales Order ' + newSO.soNumber + ' Created Automatically!\nZero manual data entry: Customer, BOM line items, Indian Bank details, and Client PO (' + newSO.poNumber + ') automatically fetched.\nNext Step: Verify Customer, Bank, and GST details before submitting for Finance approval.');
  renderNavigation();
  renderContent();
}

// -------------------------------------------------------------
// INDUSTRIAL WORKFLOW 5: CHECK CUSTOMER, BANK & GST DETAILS
// -------------------------------------------------------------
function openSOChecklistModal(soId) {
  soChecklistTargetSOId = soId;
  isSOChecklistModalOpen = true;
  renderModals();
}

function closeSOChecklistModal() {
  soChecklistTargetSOId = null;
  isSOChecklistModalOpen = false;
  renderModals();
}

function submitSOChecklist(event) {
  if (event) event.preventDefault();
  const so = salesOrders.find(item => item.id === soChecklistTargetSOId);
  if (!so) return;

  const chkCust = document.getElementById('chkCustomerDetails').checked;
  const chkBank = document.getElementById('chkBankDetails').checked;
  const chkGst = document.getElementById('chkGstDetails').checked;

  if (!chkCust || !chkBank || !chkGst) {
    alert('Please verify all 3 mandatory compliance checks (Customer, Bank, and GST details) before proceeding.');
    return;
  }

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const verifier = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Suresh Kumar (Sales Executive)';

  so.checklist.customerDetailsVerified = true;
  so.checklist.bankDetailsVerified = true;
  so.checklist.gstDetailsVerified = true;
  so.checklist.verifiedBy = verifier;
  so.checklist.verifiedAt = nowStr;
  so.status = 'PENDING_FINANCE_APPROVAL';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Compliance Verified & Submitted to Finance',
    actor: verifier,
    notes: 'Customer works address, Indian Bank Barur (A/C: 6662833298), and GSTIN (' + so.customerGstin + ') verified. Submitted to Finance User (Srinivasan R) for sign-off.',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('✓ Compliance Checklist Verified!\nSales Order ' + so.soNumber + ' submitted to Finance User (Srinivasan R) for review and sign-off.');
  closeSOChecklistModal();
  renderNavigation();
  renderContent();
}

// -------------------------------------------------------------
// INDUSTRIAL WORKFLOW 6: FINANCE USER VERIFICATION & APPROVAL
// -------------------------------------------------------------
function approveSalesOrderByFinance(soId) {
  const so = salesOrders.find(item => item.id === soId);
  if (!so) return;

  if (currentRole !== 'FINANCE_USER' && currentRole !== 'MD' && currentRole !== 'ACCOUNTS_USER') {
    alert('Restricted: Only Finance User (Srinivasan R) or Managing Director (Venugopal S) can approve Sales Orders for commercial execution.');
    return;
  }

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const financeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Srinivasan R (Finance User)';

  so.status = 'ASSIGNED_TO_SALES_COORDINATOR';
  so.financeApprovedBy = financeUser;
  so.financeApprovedAt = nowStr;

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Finance User Approved',
    actor: financeUser,
    notes: 'Finance verification signed off. Verified Customer KYC, Indian Bank Barur A/C 6662833298, GST 18%, and PO attachment (' + so.attachedFileName + '). Sales Order received by Sales Coordinator (Karthikeyan M).',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('✓ Sales Order ' + so.soNumber + ' Approved by Finance User!\nSigned off by ' + financeUser + '.\nSales Order is now received by Sales Coordinator (Karthikeyan M) for stores requisition & production scheduling.');
  renderNavigation();
  renderContent();
}

// -------------------------------------------------------------
// INDUSTRIAL WORKFLOW 7: SALES COORDINATOR DOWNSTREAM ACTIONS
// -------------------------------------------------------------
function salesCoordinatorTriggerRequisition(soId) {
  const so = salesOrders.find(item => item.id === soId);
  if (!so) return;

  so.coordinatorActions.materialRequisitionRaised = true;
  const prNo = 'ELC-MREQ-2026-' + String(purchaseRequisitions.length + 15).padStart(4, '0');
  
  // Auto-create material requisition for stores
  purchaseRequisitions.unshift({
    id: 'pr-' + Date.now().toString().slice(-4),
    prNo: prNo,
    date: new Date().toISOString().split('T')[0],
    itemCode: so.items[0] ? so.items[0].description.slice(0, 16) : 'BOM Components',
    description: 'Material Requisition for ' + so.soNumber + ' (' + so.customerName + ')',
    qty: so.items[0] ? so.items[0].qty : 1,
    uom: 'Set',
    purpose: 'Shop-Floor Assembly for ' + so.soNumber + ' against PO #' + so.poNumber,
    requestedBy: 'Karthikeyan M (Sales Coordinator)',
    status: 'RFQ_FLOATED',
    l1Vendor: 'Schneider Electric Direct',
    l1Rate: so.subtotal * 0.7,
    l2Vendor: 'L&T Switchgear Distributor',
    l2Rate: so.subtotal * 0.73,
    l3Vendor: 'ABB Channel Partner',
    l3Rate: so.subtotal * 0.76,
    sanctionedPO: null,
  });

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Sales Coordinator: Stores Requisition Raised',
    actor: 'Karthikeyan M (Sales Coordinator)',
    notes: 'Stores Material Requisition ' + prNo + ' raised for BOM components. Requisition routed to Stores & Inventory.',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('📦 Stores BOM Requisition ' + prNo + ' Raised!\nDispatched to Stores & Inventory for component allocation & purchase RFQs.');
  renderNavigation();
  renderContent();
}

function salesCoordinatorScheduleProduction(soId) {
  const so = salesOrders.find(item => item.id === soId);
  if (!so) return;

  so.coordinatorActions.productionScheduled = true;
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Sales Coordinator: Production Scheduled',
    actor: 'Karthikeyan M (Sales Coordinator)',
    notes: 'Manufacturing Job Card scheduled for panel fabrication, wiring, and busbar assembly at Hosur Works.',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('🏭 Manufacturing Job Card Scheduled!\nAssembly and wiring line scheduled at Hosur Works for ' + so.soNumber + '.');
  renderNavigation();
  renderContent();
}

function salesCoordinatorScheduleService(soId) {
  const so = salesOrders.find(item => item.id === soId);
  if (!so) return;

  so.coordinatorActions.serviceScheduled = true;
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Sales Coordinator: Field Service Scheduled',
    actor: 'Karthikeyan M (Sales Coordinator)',
    notes: 'Site commissioning visit scheduled for customer ' + so.customerName + ' (' + so.shippingAddress + ').',
    attachment: null,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('🛠️ Site Commissioning Visit Scheduled!\nField engineering team notified for site arrival at ' + so.customerName + '.');
  renderNavigation();
  renderContent();
}

function setSalesSubTab(tab) {
  activeSalesSubTab = tab;
  renderContent();
}

"""

    code = code[:idx_start] + new_handlers_block + code[idx_end:]
    print("[OK] Spliced handlers cleanly without regex escape issues!")

    with open(source_path, 'w', encoding='utf-8') as f:
        f.write(code)

if __name__ == '__main__':
    main()
