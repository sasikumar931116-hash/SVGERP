# scripts/apply_business_rules_complete.py
import sys
import re

client_js_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
with open(client_js_path, 'r', encoding='utf-8') as f:
    code = f.read()

print("File loaded. Length:", len(code))

# =========================================================================
# 1. Quotation Revision: submitRevisionRequest & submitClientRevision
# =========================================================================
old_submitRevisionRequest = '''function submitRevisionRequest(event) {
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

    alert('✓ Revision requested for ' + q.quotationNumber + '!\\nIntimated to Sales Executive with notes: "' + notes + '".\\nAppears in Sales User To-Do list for editing.');
    closeRevisionModal();
    renderNavigation();
    renderContent();
  }
}'''

new_submitRevisionRequest = '''function submitRevisionRequest(event) {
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
    // RULE: Manager internal revision does NOT increment version (stays Version 1 or current version)
    q.internalRevisionCount = (q.internalRevisionCount || 0) + 1;
    const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    const logItem = {
      timestamp: nowStr,
      docRef: q.quotationNumber,
      stage: 'Internal Manager Revision Requested',
      actor: q.revisionRequestedBy,
      notes: 'Sales Manager requested internal revisions: "' + notes + '". Intimated to Sales Executive for editing without changing customer version (V' + (q.version || 1) + ').',
      attachment: null,
    };
    q.logs = q.logs || [];
    q.logs.unshift(logItem);
    systemAuditLogs.unshift(logItem);

    alert('✓ Internal revision requested for ' + q.quotationNumber + '!\\nNotes: "' + notes + '".\\nSales Executive can now edit and resubmit to manager without changing Version 1.');
    closeRevisionModal();
    renderNavigation();
    renderContent();
  }
}'''

if old_submitRevisionRequest in code:
    code = code.replace(old_submitRevisionRequest, new_submitRevisionRequest, 1)
    print("[OK] Replaced submitRevisionRequest!")
else:
    print("[FAIL] old_submitRevisionRequest not found")
    sys.exit(1)

# Update submitClientRevision:
old_submitClientRevision = '''function submitClientRevision(event) {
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

  alert('🔄 Client Revision Recorded!\\nQuotation ID is now: ' + q.quotationNumber + ' (Version ' + q.version + ').\\nAppears in Sales User To-Do list for editing & resubmission for approval.');
  closeClientRevisionModal();
  renderNavigation();
  renderContent();
}'''

new_submitClientRevision = '''function submitClientRevision(event) {
  if (event) event.preventDefault();
  const notes = document.getElementById('clientRevNotes').value.trim();
  if (!notes) {
    alert('Please enter client revision notes.');
    return;
  }
  const q = salesQuotations.find(item => item.id === clientRevisionTargetQuoteId);
  if (!q) return;

  // RULE: Customer revision after sharing advances quotation to Version 2, Version 3, Version 4, etc.
  q.baseQuotationNumber = q.baseQuotationNumber || q.quotationNumber.split('-V')[0].split('-R')[0];
  q.version = (q.version || 1) + 1;
  q.quotationNumber = q.baseQuotationNumber + '-V' + q.version;
  q.status = 'REVISION_REQUESTED';
  q.revisionNotes = notes;
  q.revisionRequestedBy = 'Client (' + q.customerName + ' via Mail)';

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const logItem = {
    timestamp: nowStr,
    docRef: q.quotationNumber,
    stage: 'Client Revision Requested (V' + q.version + ')',
    actor: 'Client (' + q.customerName + ')',
    notes: 'Client requested commercial/technical revision after review: "' + notes + '". Quotation ID advanced to Version ' + q.version + ' (' + q.quotationNumber + ').',
    attachment: null,
  };
  q.logs = q.logs || [];
  q.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('🔄 Client Revision Recorded!\\nQuotation ID is now: ' + q.quotationNumber + ' (Version ' + q.version + ').\\nAppears in Sales User To-Do list for editing & resubmission for approval.');
  closeClientRevisionModal();
  renderNavigation();
  renderContent();
}'''

if old_submitClientRevision in code:
    code = code.replace(old_submitClientRevision, new_submitClientRevision, 1)
    print("[OK] Replaced submitClientRevision!")
else:
    print("[FAIL] old_submitClientRevision not found")
    sys.exit(1)

# Update submitCreateQuote when editingQuoteId:
old_quote_resubmit = '''      q.status = 'PENDING_SALES_MANAGER_APPROVAL';
      if (!q.quotationNumber.includes('-R')) {
        q.quotationNumber = q.quotationNumber + '-R' + (q.revisionCount || 1);
      }
      alert('✓ Quotation ' + q.quotationNumber + ' Resubmitted for Approval!\\nDispatched to Anandhan P (Sales Manager) with updated BOM.');'''

new_quote_resubmit = '''      q.status = 'PENDING_SALES_MANAGER_APPROVAL';
      // Keep official version numbering clean (V1 stays V1; V2 stays V2; never append -R)
      if (!q.baseQuotationNumber) {
        q.baseQuotationNumber = q.quotationNumber.split('-V')[0].split('-R')[0];
      }
      if (q.version && q.version > 1) {
        q.quotationNumber = q.baseQuotationNumber + '-V' + q.version;
      } else {
        q.quotationNumber = q.baseQuotationNumber;
        q.version = 1;
      }
      alert('✓ Quotation ' + q.quotationNumber + ' (V' + q.version + ') Resubmitted for Approval!\\nDispatched to Anandhan P (Sales Manager) with updated BOM.');'''

if old_quote_resubmit in code:
    code = code.replace(old_quote_resubmit, new_quote_resubmit, 1)
    print("[OK] Replaced quote resubmit version naming!")
else:
    print("[FAIL] old_quote_resubmit not found")
    sys.exit(1)

# =========================================================================
# 2. Finance User Verification Modal with Editable Fields
# =========================================================================
old_submitSOChecklist = '''function submitSOChecklist(event) {
  if (event) event.preventDefault();
  const so = salesOrders.find(item => item.id === soChecklistTargetSOId);
  if (!so) return;

  if (currentRole !== 'FINANCE_USER' && currentRole !== 'MD') {
    alert('Access Denied: Only Finance User (Srinivasan R) can verify and sign off Sales Orders.');
    return;
  }

  const chkCust = document.getElementById('chkCustomerDetails').checked;
  const chkBank = document.getElementById('chkBankDetails').checked;
  const chkGst = document.getElementById('chkGstDetails').checked;

  if (!chkCust || !chkBank || !chkGst) {
    alert('Please verify all 3 mandatory compliance checks (Customer KYC, Indian Bank Barur A/C 6662833298, and 15-character GSTIN) before sign-off.');
    return;
  }

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const financeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Srinivasan R (Finance User)';

  so.checklist.customerDetailsVerified = true;
  so.checklist.bankDetailsVerified = true;
  so.checklist.gstDetailsVerified = true;
  so.checklist.verifiedBy = financeUser;
  so.checklist.verifiedAt = nowStr;
  so.financeApprovedBy = financeUser;
  so.financeApprovedAt = nowStr;
  so.status = 'ASSIGNED_TO_SALES_COORDINATOR';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Finance Verified & Approved',
    actor: financeUser,
    notes: 'Finance User verified Customer KYC works site, Indian Bank Barur (A/C: 6662833298), and GSTIN (' + (so.customerGstin || '') + '). Sales Order approved and assigned to Sales Coordinator (Karthikeyan M).',
    attachment: so.attachedFileName,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('✓ Sales Order ' + so.soNumber + ' Verified & Approved by Finance User!\\nSigned off by ' + financeUser + '.\\nSales Order is now received by Sales Coordinator (Karthikeyan M) for stores coordination & PI preparation.');
  closeSOChecklistModal();
  renderNavigation();
  renderContent();
}'''

new_submitSOChecklist = '''function submitSOChecklist(event) {
  if (event) event.preventDefault();
  const so = salesOrders.find(item => item.id === soChecklistTargetSOId);
  if (!so) return;

  if (currentRole !== 'FINANCE_USER' && currentRole !== 'MD') {
    alert('Access Denied: Only Finance User (Srinivasan R) can verify and sign off Sales Orders.');
    return;
  }

  const chkCust = document.getElementById('chkCustomerDetails').checked;
  const chkBank = document.getElementById('chkBankDetails').checked;
  const chkGst = document.getElementById('chkGstDetails').checked;

  if (!chkCust || !chkBank || !chkGst) {
    alert('Please verify all 3 mandatory compliance checks (Customer KYC, Indian Bank Barur A/C 6662833298, and 15-character GSTIN) before sign-off.');
    return;
  }

  // Save all Finance-edited fields back to Sales Order data model
  const editCust = document.getElementById('soEditCustomerName');
  if (editCust) so.customerName = editCust.value.trim();
  const editContact = document.getElementById('soEditContactPerson');
  if (editContact) so.contactPerson = editContact.value.trim();
  const editPhone = document.getElementById('soEditPhone');
  if (editPhone) so.phone = editPhone.value.trim();
  const editEmail = document.getElementById('soEditEmail');
  if (editEmail) so.email = editEmail.value.trim();
  const editShipping = document.getElementById('soEditShippingAddress');
  if (editShipping) so.shippingAddress = editShipping.value.trim();
  const editBilling = document.getElementById('soEditBillingAddress');
  if (editBilling) so.billingAddress = editBilling.value.trim();
  const editPoNum = document.getElementById('soEditPoNumber');
  if (editPoNum) so.poNumber = editPoNum.value.trim();
  const editPoDate = document.getElementById('soEditPoDate');
  if (editPoDate) so.poDate = editPoDate.value;
  const editCustGstin = document.getElementById('soEditCustomerGstin');
  if (editCustGstin) so.customerGstin = editCustGstin.value.trim().toUpperCase();
  const editCompGstin = document.getElementById('soEditCompanyGstin');
  if (editCompGstin) so.companyGstin = editCompGstin.value.trim().toUpperCase();
  const editBankName = document.getElementById('soEditBankName');
  const editBankBranch = document.getElementById('soEditBankBranch');
  const editBankAcct = document.getElementById('soEditBankAccount');
  const editBankIfsc = document.getElementById('soEditBankIfsc');
  if (editBankName && editBankAcct && editBankIfsc) {
    so.companyBank = editBankName.value.trim() + ', ' + (editBankBranch ? editBankBranch.value.trim() : '') + ' (A/C: ' + editBankAcct.value.trim() + ', IFSC: ' + editBankIfsc.value.trim() + ')';
  }
  const editDoc = document.getElementById('soEditAttachedDoc');
  if (editDoc) so.attachedFileName = editDoc.value.trim();

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const financeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Srinivasan R (Finance User)';

  so.checklist.customerDetailsVerified = true;
  so.checklist.bankDetailsVerified = true;
  so.checklist.gstDetailsVerified = true;
  so.checklist.verifiedBy = financeUser;
  so.checklist.verifiedAt = nowStr;
  so.financeApprovedBy = financeUser;
  so.financeApprovedAt = nowStr;
  so.status = 'ASSIGNED_TO_SALES_COORDINATOR';

  const logItem = {
    timestamp: nowStr,
    docRef: so.soNumber,
    stage: 'Finance Verified, Edited & Approved',
    actor: financeUser,
    notes: 'Finance User verified & confirmed Customer KYC (' + so.customerName + '), Indian Bank Barur (A/C: 6662833298), and GSTIN (' + (so.customerGstin || '') + '). Details updated & Sales Order assigned to Sales Coordinator (Karthikeyan M).',
    attachment: so.attachedFileName,
  };
  so.logs = so.logs || [];
  so.logs.unshift(logItem);
  systemAuditLogs.unshift(logItem);

  alert('✓ Sales Order ' + so.soNumber + ' Details Verified, Updated & Approved by Finance User!\\nSigned off by ' + financeUser + '.\\nSales Order is now received by Sales Coordinator (Karthikeyan M) for stores coordination & PI preparation.');
  closeSOChecklistModal();
  renderNavigation();
  renderContent();
}'''

if old_submitSOChecklist in code:
    code = code.replace(old_submitSOChecklist, new_submitSOChecklist, 1)
    print("[OK] Replaced submitSOChecklist with full field updating!")
else:
    print("[FAIL] old_submitSOChecklist not found")
    sys.exit(1)

with open(client_js_path, 'w', encoding='utf-8') as f:
    f.write(code)

print("[STAGE 2 COMPLETE]")
