import os
import subprocess

def main():
    target_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    
    parts = []

    # -------------------------------------------------------------
    # PART 1: MASTER CREDENTIALS, RBAC & DATA STORES
    # -------------------------------------------------------------
    parts.append("""// =============================================================
// ELECTCARE ENTERPRISE ERP v2.0 — REACTIVE CLIENT CORE
// =============================================================

const COMPANY = {
  name: 'FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED',
  subtitle: 'Formerly SVG Electric & Control Products',
  regAddress: '# 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri - 635201, Tamil Nadu, India.',
  worksAddress: 'Door No.: 5/191/23A, Plot No.136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur - 635126.',
  phones: '+91 88707 19804 / +91 63827 92780',
  emails: 'venugopal@svgelectric.com / svgelectric@gmail.com',
  gstin: '33AAGCF3971J1ZH',
  pan: 'AAGCF3971J',
  cin: 'U31909TZ2024PTC033481',
  bank: 'Indian Bank, Barur Branch | A/C: 6662833298 | IFSC: IDIB000B012',
  md: 'Venugopal S (Managing Director)',
};

const ROLE_PERMISSIONS = {
  MD: ['dashboard', 'crm', 'sales', 'purchase', 'inventory', 'service', 'accounts', 'print_formats'],
  SALES_USER: ['dashboard', 'crm', 'sales', 'print_formats'],
  SALES_MANAGER: ['dashboard', 'crm', 'sales', 'print_formats'],
  MAINTENANCE_USER: ['dashboard', 'service', 'print_formats'],
  SERVICE_COORDINATOR: ['dashboard', 'service', 'print_formats'],
  PURCHASE_USER: ['dashboard', 'purchase', 'inventory', 'print_formats'],
  INVENTORY_USER: ['dashboard', 'inventory', 'print_formats'],
  ACCOUNTS_USER: ['dashboard', 'accounts', 'service', 'print_formats'],
  FINANCE_USER: ['dashboard', 'accounts', 'crm', 'print_formats'],
};

const MODULES = [
  { id: 'dashboard', name: 'Dashboard & To-Do', icon: 'fa-gauge' },
  { id: 'crm', name: 'CRM & Qualified Leads', icon: 'fa-address-book' },
  { id: 'sales', name: 'Sales & Quotations', icon: 'fa-file-invoice-dollar' },
  { id: 'purchase', name: 'Purchase & RFQs (14-Stage)', icon: 'fa-cart-shopping' },
  { id: 'inventory', name: 'Inventory & Component Master', icon: 'fa-boxes-stacked' },
  { id: 'service', name: 'Field Service & SOP MOM', icon: 'fa-screwdriver-wrench' },
  { id: 'accounts', name: 'Accounts (Tally F4-F9)', icon: 'fa-calculator' },
  { id: 'print_formats', name: 'Print Formats Gallery', icon: 'fa-print' },
];

let currentRole = 'MD';
let currentModule = 'dashboard';
let currentServiceTab = 'tickets';
let currentDashboardTodoFilter = 'all';
let dismissedTodoIds = [];

// =============================================================
// MODAL & INTERACTION STATES
// =============================================================
let previewQuoteId = null;
let isCreateQuoteModalOpen = false;
let editingQuoteId = null;
let isRevisionModalOpen = false;
let revisionTargetQuoteId = null;
let isRejectModalOpen = false;
let rejectTargetQuoteId = null;

let isCreateLeadModalOpen = false;
let isCreatePRModalOpen = false;
let selectedPRItemCode = '';
let isAddSkuModalOpen = false;
let isRecordGRNModalOpen = false;
let isCreateTicketModalOpen = false;
let isCreateTravelModalOpen = false;
let isCreateSafetyModalOpen = false;
let isCreateExpenseModalOpen = false;
let isPostVoucherModalOpen = false;

// Quotation BOM draft buffer
let quoteModalBOM = [
  { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
  { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 },
];

// =============================================================
// LIVE DATA STORES
// =============================================================

let salesQuotations = [
  {
    id: 'qt-0042',
    quotationNumber: 'ELC/QTN/2026-27/0042',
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
  },
  {
    id: 'qt-0045',
    quotationNumber: 'ELC/QTN/2026-27/0045',
    date: '2026-06-01',
    customerName: 'Ishaa Solution Industries',
    contactPerson: 'Mr. B. Ravichandran',
    phone: '9443218765',
    email: 'ravi@ishaasolution.com',
    gstin: '33AAIFI5432K1ZP',
    siteAddress: 'S.F. 102/3C, Shoolagiri Village & Post, Hosur (Tk), Krishnagiri Dt, Tamil Nadu - 635117',
    subject: 'Supply of ABB ACS560 12A VFD & Urgent Commissioning Support',
    status: 'CLIENT_APPROVED',
    approvedBy: 'Rajesh Nathan (Sales Manager)',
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
  },
  {
    id: 'qt-0048',
    quotationNumber: 'ELC/QTN/2026-27/0048',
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
  },
];

let crmLeads = [
  { id: 'lead-01', company: 'Davangere Sugar Company Limited', contact: 'Mr. Srinivassolapuri (DGM)', phone: '9845012345', email: 'srinivas@davangeresugar.com', gstin: '29AABCD1234E1Z5', pan: 'AABCD1234E', address: 'Kukkuwada, Davangere, Karnataka', status: 'KYC Verified', type: 'Service & Maintenance' },
  { id: 'lead-02', company: 'Ishaa Solution Industries', contact: 'Mr. B. Ravichandran', phone: '9443218765', email: 'ravi@ishaasolution.com', gstin: '33AAIFI5432K1ZP', pan: 'AAIFI5432K', address: 'Shoolagiri, Hosur, Tamil Nadu', status: 'KYC Verified', type: 'New VFD Panel Supply' },
  { id: 'lead-03', company: 'Salem Steel & Ferro Alloys', contact: 'Mr. K. Perumal', phone: '9842109876', email: 'perumal@salemsteel.in', gstin: '33AABCS8891J1ZL', pan: 'AABCS8891J', address: 'SIDCO Industrial Estate, Salem, Tamil Nadu', status: 'Pending KYC', type: 'APFC 400kVAR Panel' },
  { id: 'lead-04', company: 'Sundaram Fasteners Limited', contact: 'Mr. V. Ramanathan', phone: '9444102938', email: 'ramanathan@sundaramfasteners.com', gstin: '33AAACS1234F1Z3', pan: 'AAACS1234F', address: 'Harita, Hosur, Tamil Nadu - 635109', status: 'KYC Verified', type: 'New PCC / MCC Panel Manufacturing' },
];

let inventoryItems = [
  { code: 'ELC-HMI-INO-10', name: 'HMI 10" LED Display, 24VDC, 300mA', make: 'Inovance', model: 'IT7100E-INT', qty: 4, reorder: 2, uom: 'Nos', rate: 24225 },
  { code: 'ELC-HMI-WEI-7', name: 'HMI 7" Display TFT', make: 'Weintek', model: 'MT2078X', qty: 3, reorder: 1, uom: 'Nos', rate: 17160 },
  { code: 'ELC-HMI-DEL-7', name: 'HMI 7" Display Ethernet & Serial', make: 'Delta', model: 'DOP-107WV', qty: 5, reorder: 2, uom: 'Nos', rate: 15470 },
  { code: 'ELC-HMI-SIE-KP700', name: 'SIMATIC HMI KP700 Comfort', make: 'Siemens', model: '6AV2124-1GC01-0AX0', qty: 2, reorder: 2, uom: 'Nos', rate: 76500 },
  { code: 'ELC-PLC-MIT-64MR', name: 'PLC 32-In / 32-Out Relay, Eth, RS-485', make: 'Mitsubishi', model: 'FX5U-64MR/ES', qty: 3, reorder: 2, uom: 'Nos', rate: 34440 },
  { code: 'ELC-PLC-MIT-64MT', name: 'PLC 32-In / 32-Out Transistor, Eth', make: 'Mitsubishi', model: 'FX5U-64MT/ES', qty: 2, reorder: 1, uom: 'Nos', rate: 36490 },
  { code: 'ELC-PLC-ABB-1SAP', name: 'PLC 6DI/6DO, 24VDC, Ethernet, RS485', make: 'ABB', model: '1SAP120900R0071', qty: 4, reorder: 2, uom: 'Nos', rate: 18700 },
  { code: 'ELC-PLC-SIE-LOGO', name: 'LOGO! 12/24RCE Logic Module with Display', make: 'Siemens', model: '6ED105211MD080BA2', qty: 6, reorder: 3, uom: 'Nos', rate: 12760 },
  { code: 'ELC-DCD-ABB-520A', name: 'DC Drive 520A 500V 4-Quadrant', make: 'ABB', model: 'DCS 880-S02-0520-05', qty: 1, reorder: 1, uom: 'Nos', rate: 308000 },
  { code: 'ELC-DCD-ABB-680A', name: 'DC Drive 680A 500V 4-Quadrant', make: 'ABB', model: 'DCS 880-S02-0680-05', qty: 1, reorder: 1, uom: 'Nos', rate: 380000 },
  { code: 'ELC-DCD-ABB-075A', name: 'DC Drive 75A 500V 4-Quadrant', make: 'ABB', model: 'DCS800-S02-0075-05', qty: 2, reorder: 1, uom: 'Nos', rate: 118900 },
  { code: 'ELC-VFD-ABB-088A', name: 'VFD Drive 88A 45kW 3-Phase', make: 'ABB', model: 'ACS560-01-088A-4', qty: 2, reorder: 1, uom: 'Nos', rate: 144300 },
  { code: 'ELC-VFD-ABB-106A', name: 'VFD Drive 106A 55kW 3-Phase', make: 'ABB', model: 'ACS560-01-106A-4', qty: 2, reorder: 1, uom: 'Nos', rate: 171600 },
  { code: 'ELC-VFD-ABB-145A', name: 'VFD Drive 145A 75kW 3-Phase', make: 'ABB', model: 'ACS580-01-145A-4', qty: 1, reorder: 1, uom: 'Nos', rate: 236000 },
  { code: 'ELC-CRD-ABB-PIN-H01', name: 'Power Card For DCS880 (PIN Board)', make: 'ABB', model: 'SDCS-PIN-H01', qty: 3, reorder: 1, uom: 'Nos', rate: 52700 },
  { code: 'ELC-CRD-ABB-CON-H01', name: 'Control Card For DCS880 (CON Board)', make: 'ABB', model: 'SDCS-CON-H01', qty: 2, reorder: 1, uom: 'Nos', rate: 66300 },
];

let purchaseRequisitions = [
  {
    id: 'pr-01',
    prNo: 'ELC-PR-2026-0014',
    date: '2026-06-01',
    itemCode: 'ELC-HMI-SIE-KP700',
    description: 'SIMATIC HMI KP700 Comfort Display (Siemens)',
    qty: 2,
    uom: 'Nos',
    purpose: 'Stock Reorder & Project IWO-0045 APFC Panel',
    requestedBy: 'Store In-charge (Stores & Inventory)',
    status: 'RFQ_FLOATED',
    l1Vendor: 'Schneider Electric Direct',
    l1Rate: 33600,
    l2Vendor: 'L&T Switchgear Distributor',
    l2Rate: 34500,
    l3Vendor: 'ABB Channel Partner',
    l3Rate: 35200,
    sanctionedPO: null,
  },
  {
    id: 'pr-02',
    prNo: 'ELC-PR-2026-0018',
    date: '2026-06-15',
    itemCode: 'ELC-CRD-ABB-PIN-H01',
    description: 'Power Card For DCS880 (PIN Board SDCS-PIN-H01)',
    qty: 2,
    uom: 'Nos',
    purpose: 'Urgent Spares for Centrifuge Breakdown Service',
    requestedBy: 'Karthikeyan M (Service Coordinator)',
    status: 'PO_SANCTIONED',
    l1Vendor: 'ABB India Authorized',
    l1Rate: 52700,
    l2Vendor: 'Siemens Industrial Sales',
    l2Rate: 55000,
    l3Vendor: 'Schneider Direct',
    l3Rate: 56200,
    sanctionedPO: 'FQPO2526-01',
  }
];

let serviceTickets = [
  {
    id: 'srv-01',
    ticketNo: 'SVG-SRV-2026-0001',
    customer: 'Davangere Sugar Company Limited',
    contact: 'Mr. Srinivassolapuri (DGM) • 9845012345',
    plant: 'Kukkuwada Plant, Davangere, Karnataka',
    scope: 'Centrifuge DCS800 Motherboard CON-H01 Tuning',
    flowType: 'Flow 2 (Tax Invoice within 15 Days)',
    engineer: 'Mr. T. Shanmugam (Sr. Engineer)',
    status: 'SERVICE_COMPLETED_SSR_APPROVED',
    gpsCoords: '14.4644° N, 75.9218° E (Verified ✓)',
    ppeVerified: true,
    serviceCharge: 15000,
    sparePartCost: 38000,
    totalBilling: 62540,
    invoiceGenerated: false,
  },
  {
    id: 'srv-02',
    ticketNo: 'SVG-SRV-2026-0002',
    customer: 'Ishaa Solution Industries',
    contact: 'Mr. B. Ravichandran • 9443218765',
    plant: 'S.F. 102/3C, Shoolagiri, Hosur, Tamil Nadu',
    scope: 'ABB ACS560 12A VFD Commissioning & Parameter Setup',
    flowType: 'Flow 3 (100% Advance Payment before Visit)',
    engineer: 'Mr. Manojkumar V (Service Engineer)',
    status: 'ADVANCE_PAYMENT_PENDING',
    gpsCoords: 'Pending Site Arrival',
    ppeVerified: false,
    serviceCharge: 3900,
    sparePartCost: 0,
    totalBilling: 4602,
    invoiceGenerated: false,
  }
];

let travelRequests = [
  { id: 'trv-01', reqNo: 'ELC-TRV-2026-0012', ticket: 'SVG-SRV-2026-0001', customer: 'Davangere Sugar Company Limited', city: 'Davangere, Karnataka', scope: 'DOMESTIC', priority: 'STANDARD', dates: '19.08.2024 to 22.08.2024', mode: 'Train (2nd AC)', hotel: 'Hotel Srigandha Residency', status: 'TICKETS_ISSUED', passengers: 'Mr. T. Shanmugam, Mr. R. Someshwaran' },
  { id: 'trv-02', reqNo: 'ELC-TRV-2026-0015', ticket: 'SVG-SRV-2026-0004', customer: 'Al-Marai Dairy & Beverages Co.', city: 'Riyadh, Saudi Arabia', scope: 'INTERNATIONAL', priority: 'TOP_PRIORITY', dates: '05.09.2026 to 15.09.2026', mode: 'Flight (Air)', hotel: 'Client Site Quarters', status: 'BOOKED (Visa Approved)', passengers: 'Mr. T. Shanmugam (Sr. Engineer)' },
];

let expenseClaims = [
  {
    id: 'exp-01',
    claimNo: 'ELC-EXP-2026-0042',
    ticket: 'SVG-SRV-2026-0001',
    engineer: 'Mr. T. Shanmugam (SVG-0001)',
    days: 3,
    daRate: 600,
    daTotal: 1800,
    billsTotal: 4850,
    grandTotal: 6650,
    status: 'COORDINATOR_APPROVED',
    submittedAt: '22.08.2024 10:00 AM',
    coordApproved: 'Karthikeyan M (Approved)',
    mdApproved: 'Pending Executive Sanction',
    financeStatus: 'Pending Finance UTR Release',
  }
];

let tallyVouchers = [
  { id: 'vch-1', no: 'SL/26-27/0042', type: 'F8 SALES', date: '2026-05-30', party: 'Davangere Sugar Company Limited', debit: 85000, credit: 85000, desc: 'Being service & tuning charges against SSR/2026/001' },
  { id: 'vch-2', no: 'SL/26-27/0045', type: 'F8 SALES', date: '2026-06-21', party: 'Ishaa Solution Industries', debit: 4602, credit: 4602, desc: 'Supply of ABB ACS560 VFD Drive' },
  { id: 'vch-3', no: 'RCT/26-27/0018', type: 'F6 RECEIPT', date: '2026-06-25', party: 'Indian Bank / Ishaa Solution', debit: 4602, credit: 4602, desc: 'Advance payment received via NEFT UTR #88921' },
  { id: 'vch-4', no: 'PUR/26-27/0014', type: 'F9 PURCHASE', date: '2026-06-02', party: 'Schneider Electric / Raw Stores', debit: 39648, credit: 39648, desc: 'Purchase of Switchgear & Breakers with Input ITC' },
  { id: 'vch-5', no: 'PMT/26-27/0025', type: 'F5 PAYMENT', date: '2026-06-05', party: 'Schneider Electric / Indian Bank', debit: 39648, credit: 39648, desc: 'Vendor remittance via RTGS UTR #11428' },
];
""")

    # We will write out parts and check syntax
    full_js = "\n".join(parts)
    with open(target_path, 'w', encoding='utf-8') as f:
        f.write(full_js)
    print("Part 1 written, checking...")

if __name__ == '__main__':
    main()
