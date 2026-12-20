import os
import re
import subprocess
import sys

def main():
    source_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    
    with open(source_path, 'r', encoding='utf-8') as f:
        code = f.read()

    # 1. Add new modal states and sales sub-tab variables
    old_var_block = """let isRejectModalOpen = false;
let rejectTargetQuoteId = null;"""

    new_var_block = """let isRejectModalOpen = false;
let rejectTargetQuoteId = null;

// Industrial Sales Order & Email Workflow States
let isShareEmailModalOpen = false;
let shareEmailTargetQuoteId = null;
let isClientRevisionModalOpen = false;
let clientRevisionTargetQuoteId = null;
let isRecordPOModalOpen = false;
let recordPOTargetQuoteId = null;
let attachedPOFileName = 'PO_SALEM_STEEL_8941.pdf';
let attachedPOFileSize = '245 KB';
let isSOChecklistModalOpen = false;
let soChecklistTargetSOId = null;
let activeSalesSubTab = 'quotations'; // 'quotations' | 'orders' | 'logs'"""

    if old_var_block in code:
        code = code.replace(old_var_block, new_var_block, 1)
    else:
        print("[WARN] old_var_block not found exactly!")

    # 2. Enrich salesQuotations and add salesOrders & systemAuditLogs
    quotations_regex = r'let salesQuotations = \[[\s\S]*?\n\];'
    
    new_data_stores = """let salesQuotations = [
  {
    id: 'qt-0042',
    quotationNumber: 'ELC/QTN/2026-27/0042',
    baseQuotationNumber: 'ELC/QTN/2026-27/0042',
    version: 1,
    date: '2026-05-20',
    customerName: 'Davangere Sugar Company Limited',
    contactPerson: 'Mr. Srinivassolapuri (DGM)',
    phone: '9845012345',
    email: 'srinivas@davangeresugar.com',
    gstin: '29AABCD1234E1Z5',
    siteAddress: 'Kukkuwada - 577525, Davangere Taluk & District, Karnataka.',
    subject: 'Supply of DCS800 Motherboard Card & On-site Centrifuge Parameter Reprogramming',
    status: 'APPROVED',
    approvedBy: 'Rajesh Nathan (Sales Manager)',
    emailDispatchedAt: '2026-05-20 11:30',
    emailRecipient: 'srinivas@davangeresugar.com',
    clientPo: null,
    revisionNotes: null,
    revisionRequestedBy: null,
    revisionCount: 0,
    rejectionReason: null,
    rejectedBy: null,
    deliveryPeriod: '1 - 2 Weeks',
    validityDays: '30 Days',
    paymentTerms: '100% Against Tax Invoice within 15 Days (Flow 2)',
    isInterstate: false,
    subtotal: 53000,
    cgst: 4770,
    sgst: 4770,
    igst: 0,
    grandTotal: 62540,
    items: [
      { itemNo: 1, description: 'DCS800 Drive Controller Motherboard Card (SDCS-CON-H01)', hsnCode: '85049090', qty: 1, uom: 'Nos', rate: 38000, amount: 38000 },
      { itemNo: 2, description: 'On-site Field Service & Engineering Consultation', hsnCode: '9987', qty: 1, uom: 'Lumpsum', rate: 15000, amount: 15000 },
    ],
    logs: [
      { timestamp: '2026-05-20 09:15', stage: 'Quotation Created', actor: 'Suresh Kumar (Sales Exec)', notes: 'Prepared techno-commercial quotation for Davangere Sugar.', attachment: null },
      { timestamp: '2026-05-20 11:00', stage: 'Quotation Approved', actor: 'Rajesh Nathan (Sales Mgr)', notes: 'Reviewed technical margins and approved quotation.', attachment: null },
      { timestamp: '2026-05-20 11:30', stage: 'Shared with Customer in Mail', actor: 'Suresh Kumar (Sales Exec)', notes: 'Quotation PDF dispatched to srinivas@davangeresugar.com.', attachment: 'ELC-QTN-2026-27-0042.pdf' },
    ],
  },
  {
    id: 'qt-0045',
    quotationNumber: 'ELC/QTN/2026-27/0045',
    baseQuotationNumber: 'ELC/QTN/2026-27/0045',
    version: 1,
    date: '2026-06-01',
    customerName: 'Ishaa Solution Industries',
    contactPerson: 'Mr. B. Ravichandran',
    phone: '9443218765',
    email: 'ravi@ishaasolution.com',
    gstin: '33AAIFI5432K1ZP',
    siteAddress: 'S.F. 102/3C, Shoolagiri Village & Post, Hosur (Tk), Krishnagiri Dt, Tamil Nadu - 635117',
    subject: 'Supply of ABB ACS560 12A VFD & Urgent Commissioning Support',
    status: 'SO_CREATED',
    approvedBy: 'Rajesh Nathan (Sales Manager)',
    emailDispatchedAt: '2026-06-01 14:25',
    emailRecipient: 'ravi@ishaasolution.com',
    clientPo: {
      poNumber: 'PO/ISI/2026/1029',
      poDate: '2026-06-03',
      poValue: 4602,
      attachedFileName: 'PO_ISHAA_SOLUTION_1029.pdf',
      attachedFileSize: '180 KB',
      attachedAt: '2026-06-03 16:40',
    },
    revisionNotes: null,
    revisionRequestedBy: null,
    revisionCount: 0,
    rejectionReason: null,
    rejectedBy: null,
    deliveryPeriod: 'Ex-Stock / Immediate',
    validityDays: '15 Days',
    paymentTerms: '100% Advance Payment before Dispatch (Flow 3)',
    isInterstate: false,
    subtotal: 3900,
    cgst: 351,
    sgst: 351,
    igst: 0,
    grandTotal: 4602,
    items: [
      { itemNo: 1, description: 'VFD_ABB_ACS560-01-12A6-4 with Display', hsnCode: '85044010', qty: 1, uom: 'Nos', rate: 3400, amount: 3400 },
      { itemNo: 2, description: 'Freight & Express Handling Charges', hsnCode: '87055010', qty: 1, uom: 'Lumpsum', rate: 500, amount: 500 },
    ],
    logs: [
      { timestamp: '2026-06-01 11:20', stage: 'Quotation Created', actor: 'Suresh Kumar (Sales Exec)', notes: 'Prepared quotation for ACS560 drive.', attachment: null },
      { timestamp: '2026-06-01 14:10', stage: 'Quotation Approved', actor: 'Rajesh Nathan (Sales Mgr)', notes: 'Quotation approved by Sales Manager.', attachment: null },
      { timestamp: '2026-06-01 14:25', stage: 'Shared with Customer in Mail', actor: 'Suresh Kumar (Sales Exec)', notes: 'Quotation emailed to ravi@ishaasolution.com.', attachment: 'ELC-QTN-2026-27-0045.pdf' },
      { timestamp: '2026-06-03 16:40', stage: 'Client Shared PO & Attached File', actor: 'Suresh Kumar (Sales Exec)', notes: 'Customer shared PO/ISI/2026/1029. Attached PO file.', attachment: 'PO_ISHAA_SOLUTION_1029.pdf' },
      { timestamp: '2026-06-05 09:30', stage: 'Sales Order Auto-Generated', actor: 'System Auto-Engine', notes: 'Zero-manual-entry auto creation of ELC/SO/2026-27/0045.', attachment: 'PO_ISHAA_SOLUTION_1029.pdf' },
    ],
  },
  {
    id: 'qt-0048',
    quotationNumber: 'ELC/QTN/2026-27/0048',
    baseQuotationNumber: 'ELC/QTN/2026-27/0048',
    version: 1,
    date: '2026-06-10',
    customerName: 'Salem Steel & Ferro Alloys',
    contactPerson: 'Mr. K. Perumal',
    phone: '9842109876',
    email: 'perumal@salemsteel.in',
    gstin: '33AABCS8891J1ZL',
    siteAddress: 'SIDCO Industrial Estate, Salem, Tamil Nadu - 636030',
    subject: 'Supply & Commissioning of 400kVAR Automatic Power Factor Capacitor (APFC) Panel',
    status: 'PENDING_SALES_MANAGER_APPROVAL',
    approvedBy: null,
    emailDispatchedAt: null,
    emailRecipient: null,
    clientPo: null,
    revisionNotes: null,
    revisionRequestedBy: null,
    revisionCount: 0,
    rejectionReason: null,
    rejectedBy: null,
    deliveryPeriod: '3 - 4 Weeks',
    validityDays: '30 Days',
    paymentTerms: '30% Advance, 70% Against Proforma before Dispatch',
    isInterstate: false,
    subtotal: 285000,
    cgst: 25650,
    sgst: 25650,
    igst: 0,
    grandTotal: 336300,
    items: [
      { itemNo: 1, description: '400kVAR APFC Panel with 12-Stage Microprocessor Controller, Detuned Reactor 7%', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 285000, amount: 285000 },
    ],
    logs: [
      { timestamp: '2026-06-10 10:15', stage: 'Quotation Created', actor: 'Suresh Kumar (Sales Exec)', notes: 'Prepared quotation for 400kVAR APFC Panel.', attachment: null },
    ],
  },
];

// SALES ORDERS DATA STORE (Auto-generated from Approved Quotations & POs with ZERO manual data entry)
let salesOrders = [
  {
    id: 'so-0045',
    soNumber: 'ELC/SO/2026-27/0045',
    date: '2026-06-05',
    quoteRef: 'ELC/QTN/2026-27/0045',
    quoteId: 'qt-0045',
    poNumber: 'PO/ISI/2026/1029',
    poDate: '2026-06-03',
    poValue: 4602,
    attachedFileName: 'PO_ISHAA_SOLUTION_1029.pdf',
    attachedFileSize: '180 KB',
    customerName: 'Ishaa Solution Industries',
    contactPerson: 'Mr. B. Ravichandran',
    phone: '9443218765',
    email: 'ravi@ishaasolution.com',
    billingAddress: 'S.F. 102/3C, Shoolagiri Village & Post, Hosur (Tk), Krishnagiri Dt, Tamil Nadu - 635117',
    shippingAddress: 'S.F. 102/3C, Shoolagiri Village & Post, Hosur (Tk), Krishnagiri Dt, Tamil Nadu - 635117',
    customerGstin: '33AAIFI5432K1ZP',
    customerPan: 'AAIFI5432K',
    companyGstin: '33AAGCF3971J1ZH',
    companyBank: 'Indian Bank, Barur Branch, A/C: 6662833298, IFSC: IDIB000B012',
    items: [
      { itemNo: 1, description: 'VFD_ABB_ACS560-01-12A6-4 with Display', hsnCode: '85044010', qty: 1, uom: 'Nos', rate: 3400, amount: 3400 },
      { itemNo: 2, description: 'Freight & Express Handling Charges', hsnCode: '87055010', qty: 1, uom: 'Lumpsum', rate: 500, amount: 500 },
    ],
    subtotal: 3900,
    cgst: 351,
    sgst: 351,
    igst: 0,
    grandTotal: 4602,
    paymentTerms: '100% Advance Payment before Dispatch (Flow 3)',
    deliveryPeriod: 'Ex-Stock / Immediate',
    checklist: {
      customerDetailsVerified: true,
      bankDetailsVerified: true,
      gstDetailsVerified: true,
      verifiedBy: 'Srinivasan R (Finance User)',
      verifiedAt: '2026-06-05 11:30',
    },
    status: 'ASSIGNED_TO_SALES_COORDINATOR',
    financeApprovedBy: 'Srinivasan R (Finance User)',
    financeApprovedAt: '2026-06-05 11:35',
    assignedCoordinator: 'Karthikeyan M (Sales Coordinator)',
    coordinatorActions: {
      materialRequisitionRaised: true,
      productionScheduled: true,
      serviceScheduled: false,
    },
    logs: [
      { timestamp: '2026-06-03 16:40', stage: 'Client PO Received', actor: 'Suresh Kumar (Sales Exec)', notes: 'Customer shared PO/ISI/2026/1029. Attached document PO_ISHAA_SOLUTION_1029.pdf.', attachment: 'PO_ISHAA_SOLUTION_1029.pdf' },
      { timestamp: '2026-06-05 09:30', stage: 'Sales Order Auto-Generated', actor: 'System Auto-Engine', notes: 'Zero-manual-entry auto creation from Quotation ELC/QTN/2026-27/0045.', attachment: null },
      { timestamp: '2026-06-05 11:30', stage: 'Compliance Verified', actor: 'Srinivasan R (Finance User)', notes: 'Customer, Indian Bank Barur & GST verified.', attachment: null },
      { timestamp: '2026-06-05 11:35', stage: 'Finance User Approved', actor: 'Srinivasan R (Finance User)', notes: 'Finance sign-off complete. Received by Sales Coordinator Karthikeyan M.', attachment: null },
    ],
  }
];

// SYSTEM AUDIT TRAIL & LOG HISTORY (End-of-page log history across quotations and sales orders)
let systemAuditLogs = [
  { timestamp: '2026-05-20 09:15', docRef: 'ELC/QTN/2026-27/0042', stage: 'Quotation Created', actor: 'Suresh Kumar (Sales Exec)', notes: 'Prepared quotation for Davangere Sugar Company Limited.', attachment: null },
  { timestamp: '2026-05-20 11:00', docRef: 'ELC/QTN/2026-27/0042', stage: 'Quotation Approved', actor: 'Rajesh Nathan (Sales Mgr)', notes: 'Quotation signed off by Sales Manager.', attachment: null },
  { timestamp: '2026-05-20 11:30', docRef: 'ELC/QTN/2026-27/0042', stage: 'Shared with Customer in Mail', actor: 'Suresh Kumar (Sales Exec)', notes: 'Quotation PDF dispatched to srinivas@davangeresugar.com.', attachment: 'ELC-QTN-2026-27-0042.pdf' },
  { timestamp: '2026-06-01 11:20', docRef: 'ELC/QTN/2026-27/0045', stage: 'Quotation Created', actor: 'Suresh Kumar (Sales Exec)', notes: 'Prepared quotation for Ishaa Solution Industries.', attachment: null },
  { timestamp: '2026-06-01 14:10', docRef: 'ELC/QTN/2026-27/0045', stage: 'Quotation Approved', actor: 'Rajesh Nathan (Sales Mgr)', notes: 'Quotation approved by Sales Manager.', attachment: null },
  { timestamp: '2026-06-01 14:25', docRef: 'ELC/QTN/2026-27/0045', stage: 'Shared with Customer in Mail', actor: 'Suresh Kumar (Sales Exec)', notes: 'Quotation PDF dispatched to ravi@ishaasolution.com.', attachment: 'ELC-QTN-2026-27-0045.pdf' },
  { timestamp: '2026-06-03 16:40', docRef: 'ELC/QTN/2026-27/0045', stage: 'Client Shared PO & Attached File', actor: 'Suresh Kumar (Sales Exec)', notes: 'Customer shared PO/ISI/2026/1029. Attached PO file.', attachment: 'PO_ISHAA_SOLUTION_1029.pdf' },
  { timestamp: '2026-06-05 09:30', docRef: 'ELC/SO/2026-27/0045', stage: 'Sales Order Auto-Generated', actor: 'System Auto-Engine', notes: 'Zero-manual-entry auto creation from Quotation ELC/QTN/2026-27/0045.', attachment: null },
  { timestamp: '2026-06-05 11:30', docRef: 'ELC/SO/2026-27/0045', stage: 'Compliance Verified', actor: 'Srinivasan R (Finance User)', notes: 'Customer, Indian Bank Barur & GST verified.', attachment: null },
  { timestamp: '2026-06-05 11:35', docRef: 'ELC/SO/2026-27/0045', stage: 'Finance User Approved', actor: 'Srinivasan R (Finance User)', notes: 'Finance sign-off complete. Received by Sales Coordinator Karthikeyan M.', attachment: null },
  { timestamp: '2026-06-10 10:15', docRef: 'ELC/QTN/2026-27/0048', stage: 'Quotation Created', actor: 'Suresh Kumar (Sales Exec)', notes: 'Quotation created for 400kVAR APFC Panel for Salem Steel & Ferro Alloys.', attachment: null },
];"""

    code = re.sub(quotations_regex, new_data_stores, code, count=1)

    print("[OK] Replaced data stores!")
    with open(source_path, 'w', encoding='utf-8') as f:
        f.write(code)

if __name__ == '__main__':
    main()
