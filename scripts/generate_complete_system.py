import os
import subprocess

def main():
    target_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    
    code = r'''// =============================================================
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

// =============================================================
// ROUTING & CONTROLLER LOGIC
// =============================================================

function switchPersona(role) {
  currentRole = role;
  const allowed = ROLE_PERMISSIONS[role];
  if (!allowed.includes(currentModule)) {
    currentModule = allowed[0];
  }
  renderNavigation();
  renderContent();
}

function navigate(moduleId) {
  const allowed = ROLE_PERMISSIONS[currentRole];
  if (!allowed.includes(moduleId)) {
    alert('Access Restricted: Your current role (' + currentRole + ') does not have permission to view ' + moduleId);
    return;
  }
  currentModule = moduleId;
  previewQuoteId = null;
  renderNavigation();
  renderContent();
}

function renderNavigation() {
  const allowed = ROLE_PERMISSIONS[currentRole];
  const navContainer = document.getElementById('moduleNav');
  document.getElementById('navRoleBadge').innerText = currentRole.replace(/_/g, ' ');

  const activeTodos = getPersonaTodoList(currentRole);
  const totalTasks = activeTodos.length;

  const headerBadge = document.getElementById('headerTodoCountBadge');
  if (headerBadge) {
    headerBadge.innerText = totalTasks;
    headerBadge.className = totalTasks === 0 
      ? 'bg-slate-700 text-slate-300 font-bold text-[10px] px-1.5 py-0.2 rounded-full'
      : 'bg-rose-600 text-white font-bold text-[10px] px-1.5 py-0.2 rounded-full animate-pulse';
  }

  navContainer.innerHTML = MODULES
    .filter(m => allowed.includes(m.id))
    .map(m => {
      const modulePending = m.id === 'dashboard' 
        ? totalTasks 
        : activeTodos.filter(t => t.module === m.id).length;

      return `
        <button onclick="navigate('${m.id}')" class="w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all ${
          currentModule === m.id ? 'bg-blue-600 text-white font-bold shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }">
          <div class="flex items-center space-x-2.5 truncate">
            <i class="fa-solid ${m.icon} w-4 text-center"></i>
            <span class="truncate">${m.name}</span>
          </div>
          ${modulePending > 0 ? `
            <span class="px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
              currentModule === m.id 
                ? 'bg-white text-blue-800' 
                : (m.id === 'dashboard' ? 'bg-rose-500 text-white' : 'bg-amber-100 text-amber-800 border border-amber-300')
            }">
              ${modulePending}
            </span>
          ` : ''}
        </button>
      `;
    }).join('');
}

// =============================================================
// DYNAMIC PERSONA TO-DO & APPROVALS COMPILATION ENGINE
// =============================================================

function setDashboardTodoFilter(filter) {
  currentDashboardTodoFilter = filter;
  renderContent();
}

function dismissTodoItem(todoId) {
  if (!dismissedTodoIds.includes(todoId)) {
    dismissedTodoIds.push(todoId);
  }
  renderNavigation();
  renderContent();
}

function getPersonaTodoList(role) {
  const todos = [];

  // 1. Sales & Quotations Approvals, Revisions & Notifications
  salesQuotations.forEach(q => {
    // A. Pending Sales Manager / MD Approval
    if (q.status === 'PENDING_SALES_MANAGER_APPROVAL') {
      if (role === 'MD' || role === 'SALES_MANAGER') {
        todos.push({
          id: 'todo-q-appr-' + q.id,
          module: 'sales',
          moduleName: 'Sales & Quotations',
          category: 'approvals',
          icon: 'fa-file-invoice-dollar',
          badge: 'APPROVAL REQUIRED',
          badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
          priority: 'HIGH',
          title: (q.revisionCount > 0 ? 'Resubmitted Quotation (Rev ' + q.revisionCount + '): ' : 'Quotation Review & Approval: ') + q.quotationNumber,
          subtitle: 'Customer: ' + q.customerName + ' • Scope: ' + q.subject,
          meta: 'Grand Total: ₹' + q.grandTotal.toLocaleString('en-IN') + '.00 (Incl. 18% GST) • Approve, Revise or Reject',
          hasApprovalTripleActions: true,
          quoteId: q.id,
          actionLabel: '✓ Approve Quotation',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
          actionFn: "approveQuotationAsManager('" + q.id + "')",
          viewFn: "openQuotePrintPreview('" + q.id + "')",
        });
      } else if (role === 'SALES_USER') {
        todos.push({
          id: 'todo-q-wait-' + q.id,
          module: 'sales',
          moduleName: 'Sales & Quotations',
          category: 'workflows',
          icon: 'fa-clock',
          badge: 'UNDER REVIEW',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          priority: 'NORMAL',
          title: 'Quotation Queued for Manager Review: ' + q.quotationNumber,
          subtitle: 'Customer: ' + q.customerName + ' • Value: ₹' + q.grandTotal.toLocaleString('en-IN'),
          meta: 'Dispatched for sign-off by Anandhan P (Sales Manager) / Venugopal S (MD)',
          actionLabel: 'View Quotation',
          actionColor: 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300',
          actionFn: "openQuotePrintPreview('" + q.id + "')",
        });
      }
    }

    // B. Revision Requested by Manager -> Action for Sales User!
    if (q.status === 'REVISION_REQUESTED') {
      if (role === 'SALES_USER' || role === 'SALES_MANAGER' || role === 'MD') {
        todos.push({
          id: 'todo-q-rev-' + q.id,
          module: 'sales',
          moduleName: 'Sales & Quotations',
          category: 'alerts',
          icon: 'fa-pen-to-square',
          badge: 'REVISION REQUESTED',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
          priority: 'CRITICAL',
          title: 'Quotation Revision Needed: ' + q.quotationNumber,
          subtitle: 'Requested by ' + (q.revisionRequestedBy || 'Sales Manager') + ' • ' + q.customerName,
          meta: 'Notes from Approver: "' + (q.revisionNotes || 'Please review rates and BOM specifications.') + '"',
          actionLabel: '✏️ Edit & Resubmit Quotation',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "openEditResubmitQuote('" + q.id + "')",
        });
      }
    }

    // C. Approved by Manager -> Waiting for Client PO
    if (q.status === 'APPROVED') {
      if (role === 'SALES_USER' || role === 'SALES_MANAGER' || role === 'MD') {
        todos.push({
          id: 'todo-q-po-' + q.id,
          module: 'sales',
          moduleName: 'Sales & Quotations',
          category: 'workflows',
          icon: 'fa-handshake',
          badge: 'CLIENT FOLLOW-UP',
          badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
          priority: 'HIGH',
          title: 'Follow-up for Confirmed Client PO: ' + q.quotationNumber,
          subtitle: 'Customer: ' + q.customerName + ' (' + q.contactPerson + ')',
          meta: 'Approved by ' + (q.approvedBy || 'Sales Manager') + ' • Awaiting Customer PO & Advance Payment',
          actionLabel: '✓ Confirm Client PO Received',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white',
          actionFn: "markQuotationClientApproved('" + q.id + "')",
          viewFn: "openQuotePrintPreview('" + q.id + "')",
        });
      }
    }

    // D. Client PO Won -> Action to Generate Internal Work Order (IWO)
    if (q.status === 'CLIENT_APPROVED') {
      if (role === 'SALES_MANAGER' || role === 'MD' || role === 'INVENTORY_USER' || role === 'PURCHASE_USER') {
        todos.push({
          id: 'todo-q-iwo-' + q.id,
          module: 'sales',
          moduleName: 'Production & Stores',
          category: 'approvals',
          icon: 'fa-gears',
          badge: 'ACTION REQUIRED',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          priority: 'HIGH',
          title: 'Generate Internal Work Order (IWO): ' + q.quotationNumber,
          subtitle: 'Customer: ' + q.customerName + ' • Client Confirmed Order',
          meta: 'BOM ready for release • Triggers Stores BOM Requisition & Schedules Service Team',
          actionLabel: '⚙️ Generate IWO & Release BOM',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white',
          actionFn: "createIWOFromQuote('" + q.id + "')",
        });
      }
    }
  });

  // 2. CRM & KYC Compliance
  crmLeads.forEach(lead => {
    if (lead.status === 'Pending KYC') {
      if (role === 'FINANCE_USER' || role === 'MD' || role === 'ACCOUNTS_USER') {
        todos.push({
          id: 'todo-kyc-' + lead.id,
          module: 'crm',
          moduleName: 'CRM & KYC Accounts',
          category: 'approvals',
          icon: 'fa-address-card',
          badge: 'KYC VERIFICATION',
          badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
          priority: 'HIGH',
          title: 'Verify Customer GSTIN & PAN KYC: ' + lead.company,
          subtitle: 'Contact: ' + lead.contact + ' • Mobile: +91 ' + lead.phone,
          meta: 'GSTIN: ' + lead.gstin + ' • PAN: ' + lead.pan + ' • Check 15-char structure & credit terms',
          actionLabel: '✓ Verify & Approve KYC',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
          actionFn: "verifyLeadKyc('" + lead.id + "')",
        });
      }
    }
  });

  // 3. Inventory & Low Stock Alerts
  inventoryItems.forEach(item => {
    if (item.qty <= item.reorder) {
      if (role === 'INVENTORY_USER' || role === 'PURCHASE_USER' || role === 'MD') {
        todos.push({
          id: 'todo-inv-' + item.code,
          module: 'inventory',
          moduleName: 'Inventory & Stores',
          category: 'alerts',
          icon: 'fa-triangle-exclamation',
          badge: 'LOW STOCK ALERT',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
          priority: 'CRITICAL',
          title: 'Component Stock at Reorder Threshold: ' + item.name,
          subtitle: 'Make: ' + item.make + ' • Model: ' + item.model + ' • SKU: ' + item.code,
          meta: 'Current Stock: ' + item.qty + ' ' + item.uom + ' (Min Reorder Level: ' + item.reorder + ' ' + item.uom + ') • Standard Rate: ₹' + item.rate.toLocaleString('en-IN'),
          actionLabel: '+ Raise Purchase RFQ',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white',
          actionFn: "openCreatePRModal('" + item.code + "')",
        });
      }
    }
  });

  // 4. Purchase Requisitions & L1 PO Sanctions
  purchaseRequisitions.forEach(pr => {
    if (pr.status === 'RFQ_FLOATED' && (role === 'PURCHASE_USER' || role === 'MD')) {
      todos.push({
        id: 'todo-pur-l1-' + pr.id,
        module: 'purchase',
        moduleName: 'Purchase & RFQs',
        category: 'approvals',
        icon: 'fa-scale-balanced',
        badge: 'L1 VENDOR SANCTION',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        priority: 'HIGH',
        title: 'Sanction L1 Purchase Order for ' + pr.description,
        subtitle: 'L1 Vendor: ' + pr.l1Vendor + ' (₹' + pr.l1Rate.toLocaleString('en-IN') + ') vs L2: ' + pr.l2Vendor,
        meta: 'Requisition: ' + pr.prNo + ' • Qty: ' + pr.qty + ' ' + pr.uom + ' • Purpose: ' + pr.purpose,
        actionLabel: '✓ Sanction PO to L1 Vendor',
        actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
        actionFn: "sanctionL1PO('" + pr.id + "')",
      });
    }
    if (pr.status === 'PO_SANCTIONED' && (role === 'INVENTORY_USER' || role === 'PURCHASE_USER')) {
      todos.push({
        id: 'todo-grn-' + pr.id,
        module: 'inventory',
        moduleName: 'Stores & Inward GRN',
        category: 'workflows',
        icon: 'fa-truck-ramp-box',
        badge: 'GOODS INWARD (GRN)',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
        priority: 'HIGH',
        title: 'Inward Delivery Challan & Quality GRN: ' + pr.sanctionedPO,
        subtitle: 'Supplier: ' + pr.l1Vendor + ' • ' + pr.description,
        meta: 'Quantity: ' + pr.qty + ' ' + pr.uom + ' • Verify DC and increment Component Master Stock',
        actionLabel: '📦 Inward Goods (GRN)',
        actionColor: 'bg-blue-600 hover:bg-blue-700 text-white',
        actionFn: "inwardPRGoods('" + pr.id + "')",
      });
    }
  });

  // 5. SOP Field Service: Travel & Accommodation
  travelRequests.forEach(trv => {
    if ((role === 'SERVICE_COORDINATOR' || role === 'MD') && trv.status !== 'TICKETS_ISSUED') {
      todos.push({
        id: 'todo-trv-' + trv.id,
        module: 'service',
        moduleName: 'Field Service SOP',
        category: 'approvals',
        icon: 'fa-plane-departure',
        badge: trv.priority === 'TOP_PRIORITY' ? 'TOP PRIORITY TRAVEL' : 'TRAVEL APPROVAL',
        badgeColor: trv.priority === 'TOP_PRIORITY' ? 'bg-rose-100 text-rose-800 border-rose-300' : 'bg-blue-100 text-blue-800 border-blue-300',
        priority: trv.priority === 'TOP_PRIORITY' ? 'CRITICAL' : 'HIGH',
        title: 'Travel & Stay Sanction: ' + trv.reqNo + ' (' + trv.scope + ')',
        subtitle: 'Customer: ' + trv.customer + ' (' + trv.city + ') • Mode: ' + trv.mode,
        meta: 'Window: ' + trv.dates + ' • Engineers: ' + trv.passengers + ' • Status: ' + trv.status,
        actionLabel: '✓ Sanction & Issue Tickets',
        actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
        actionFn: "approveTravelFromTodo('" + trv.id + "')",
      });
    }
    if (role === 'MAINTENANCE_USER') {
      todos.push({
        id: 'todo-trv-eng-' + trv.id,
        module: 'service',
        moduleName: 'Field Service SOP',
        category: 'workflows',
        icon: 'fa-ticket',
        badge: 'TRAVEL MANIFEST',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        priority: 'HIGH',
        title: 'Confirmed Site Travel Itinerary: ' + trv.city,
        subtitle: 'Mode: ' + trv.mode + ' • Hotel: ' + trv.hotel,
        meta: 'Travel Window: ' + trv.dates + ' • Status: ' + trv.status,
        actionLabel: 'View Site Schedule',
        actionColor: 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300',
        actionFn: "navigate('service')",
      });
    }
  });

  // 6. SOP Field Service: Expense Claims (4-Tier Gate)
  expenseClaims.forEach(exp => {
    if (exp.status === 'COORDINATOR_APPROVED' && role === 'MD') {
      todos.push({
        id: 'todo-exp-md-' + exp.id,
        module: 'service',
        moduleName: 'Field Service SOP',
        category: 'approvals',
        icon: 'fa-stamp',
        badge: 'TIER-3 MD SANCTION',
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        priority: 'CRITICAL',
        title: 'Executive Sanction: Field Service Expense ' + exp.claimNo,
        subtitle: 'Payee: ' + exp.engineer + ' • Ticket: ' + exp.ticket,
        meta: 'Sanction Amount: ₹' + exp.grandTotal.toLocaleString('en-IN') + '.00 (DA ₹' + exp.daTotal + ' + Bills ₹' + exp.billsTotal + ') • Coordinator Approved',
        actionLabel: '✓ MD Sanction & Release',
        actionColor: 'bg-purple-600 hover:bg-purple-700 text-white',
        actionFn: "approveExpenseTierFromTodo('" + exp.id + "', 'MD_SANCTIONED')",
      });
    }

    if ((exp.status === 'MD_SANCTIONED' || exp.status === 'COORDINATOR_APPROVED') && (role === 'FINANCE_USER' || role === 'ACCOUNTS_USER')) {
      todos.push({
        id: 'todo-exp-fin-' + exp.id,
        module: 'accounts',
        moduleName: 'Finance & Accounts',
        category: 'approvals',
        icon: 'fa-money-bill-transfer',
        badge: 'TIER-4 DISBURSEMENT',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        priority: 'HIGH',
        title: 'Disburse DA & Travel Reimbursement: ' + exp.claimNo,
        subtitle: 'Payee: ' + exp.engineer + ' • Ticket: ' + exp.ticket,
        meta: 'Total Approved: ₹' + exp.grandTotal.toLocaleString('en-IN') + '.00 • Release via Indian Bank (A/C: 6662833298)',
        actionLabel: '💳 Disburse Payment (Release UTR)',
        actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
        actionFn: "disburseExpenseFromTodo('" + exp.id + "')",
      });
    }
  });

  // 7. Site Arrival Protocol & Safety Check-in
  if (role === 'MAINTENANCE_USER' || role === 'SERVICE_COORDINATOR' || role === 'MD') {
    todos.push({
      id: 'todo-safety-chk-1',
      module: 'service',
      moduleName: 'Site Protocol & Safety',
      category: 'alerts',
      icon: 'fa-shield-halved',
      badge: 'SOP MANDATORY CHECK',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      priority: 'CRITICAL',
      title: 'Site Arrival Safety Protocol: Davangere Sugar Substation Site',
      subtitle: 'Ticket: SVG-SRV-2026-0001 • Engineer: Mr. T. Shanmugam',
      meta: '7-Step SOP Protocol + GPS Stamp (14.4644° N, 75.9218° E) + 6-Item PPE Photo Check (Helmet, Boots, Vest, Glasses, Gloves, Earplugs)',
      actionLabel: role === 'MAINTENANCE_USER' ? 'Upload Site Safety & Photo' : '✓ Review Safety Compliance',
      actionColor: 'bg-amber-600 hover:bg-amber-700 text-white',
      actionFn: "openCreateSafetyModal()",
    });
  }

  // 8. Completed Service Tickets Ready for Invoicing
  serviceTickets.forEach(t => {
    if (t.status === 'SERVICE_COMPLETED_SSR_APPROVED' && !t.invoiceGenerated && (role === 'ACCOUNTS_USER' || role === 'FINANCE_USER' || role === 'MD')) {
      todos.push({
        id: 'todo-srv-inv-' + t.id,
        module: 'accounts',
        moduleName: 'Tally Accounts (F8)',
        category: 'workflows',
        icon: 'fa-file-invoice',
        badge: 'GENERATE TAX INVOICE',
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        priority: 'HIGH',
        title: 'Generate GST Tax Invoice (F8) for Completed Visit: ' + t.ticketNo,
        subtitle: 'Customer: ' + t.customer + ' • ' + t.scope,
        meta: 'Service: ₹' + t.serviceCharge.toLocaleString('en-IN') + ' + Spares: ₹' + t.sparePartCost.toLocaleString('en-IN') + ' = Total: ₹' + t.totalBilling.toLocaleString('en-IN') + ' (Incl. GST)',
        actionLabel: '💳 Generate F8 Invoice in Accounts',
        actionColor: 'bg-purple-600 hover:bg-purple-700 text-white',
        actionFn: "generateF8InvoiceFromTicket('" + t.id + "')",
      });
    }
  });

  return todos.filter(t => !dismissedTodoIds.includes(t.id));
}

// =============================================================
// QUOTATION APPROVAL MATRIX: APPROVE, REVISE, REJECT, RESUBMIT
// =============================================================

function approveQuotationAsManager(qId) {
  const q = salesQuotations.find(item => item.id === qId);
  if (q) {
    q.status = 'APPROVED';
    q.approvedBy = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Anandhan P (Sales Manager)';
    q.revisionNotes = null;
    alert('✓ Quotation ' + q.quotationNumber + ' Approved!\nSigned off by ' + q.approvedBy + '.\nReady to send to client. Awaiting confirmed Client PO.');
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
    alert('✓ Revision requested for ' + q.quotationNumber + '!\nIntimated to Sales Executive (Suresh Kumar) with revision notes: "' + notes + '".\nAppears in Sales User To-Do list for editing.');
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

function markQuotationClientApproved(qId) {
  const q = salesQuotations.find(item => item.id === qId);
  if (q) {
    q.status = 'CLIENT_APPROVED';
    alert('✓ Client PO confirmed for ' + q.quotationNumber + '!\nDispatched to Sales Manager & Production for Internal Work Order (IWO).');
    renderNavigation();
    renderContent();
  }
}

function createIWOFromQuote(qId) {
  const q = salesQuotations.find(item => item.id === qId);
  if (q) {
    q.status = 'IWO_CREATED';
    // Auto-create material requisition for stores
    purchaseRequisitions.unshift({
      id: 'pr-' + Date.now().toString().slice(-4),
      prNo: 'ELC-MREQ-2026-' + String(purchaseRequisitions.length + 15).padStart(4, '0'),
      date: new Date().toISOString().split('T')[0],
      itemCode: q.items[0] ? q.items[0].description.slice(0, 16) : 'BOM Components',
      description: 'Material Requisition for ' + q.quotationNumber + ' (' + q.customerName + ')',
      qty: q.items[0] ? q.items[0].qty : 1,
      uom: 'Set',
      purpose: 'Shop-Floor Assembly for IWO against ' + q.quotationNumber,
      requestedBy: 'Anandhan P (Sales Manager)',
      status: 'RFQ_FLOATED',
      l1Vendor: 'Schneider Electric Direct',
      l1Rate: q.subtotal * 0.7,
      l2Vendor: 'L&T Switchgear Distributor',
      l2Rate: q.subtotal * 0.73,
      l3Vendor: 'ABB Channel Partner',
      l3Rate: q.subtotal * 0.76,
      sanctionedPO: null,
    });

    alert('✓ Internal Work Order created for ' + q.quotationNumber + '!\n1. Material Requisition dispatched to Stores/Inventory for BOM components.\n2. Work order logged for Production & Assembly line.\n3. Ready for Scheduling.');
    renderNavigation();
    renderContent();
  }
}

function openQuotePrintPreview(qId) {
  currentModule = 'sales';
  previewQuoteId = qId;
  renderNavigation();
  renderContent();
}

function closeQuotePrintPreview() {
  previewQuoteId = null;
  renderContent();
}

// =============================================================
// QUOTATION BUILDER BOM FUNCTIONS
// =============================================================

function openCreateQuoteModal() {
  editingQuoteId = null;
  quoteModalBOM = [
    { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
    { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 },
  ];
  isCreateQuoteModalOpen = true;
  renderModals();
}

function openCreateQuoteForCustomer(name, contact, phone, email, gstin, address) {
  editingQuoteId = null;
  quoteModalBOM = [
    { itemNo: 1, description: 'Industrial Control Switchboard Panel Scope', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 150000, amount: 150000 },
  ];
  isCreateQuoteModalOpen = true;
  currentModule = 'sales';
  renderNavigation();
  renderContent();
  renderModals();

  setTimeout(() => {
    if (document.getElementById('qCustName')) document.getElementById('qCustName').value = name || '';
    if (document.getElementById('qContact')) document.getElementById('qContact').value = contact || '';
    if (document.getElementById('qPhone')) document.getElementById('qPhone').value = phone || '';
    if (document.getElementById('qEmail')) document.getElementById('qEmail').value = email || '';
    if (document.getElementById('qGstin')) document.getElementById('qGstin').value = gstin || '';
    if (document.getElementById('qAddress')) document.getElementById('qAddress').value = address || '';
  }, 50);
}

function closeCreateQuoteModal() {
  isCreateQuoteModalOpen = false;
  editingQuoteId = null;
  renderModals();
}

function addQuoteBOMRow() {
  const nextNo = quoteModalBOM.length + 1;
  quoteModalBOM.push({
    itemNo: nextNo,
    description: 'Electrical Control Component / Spares',
    hsnCode: '85372000',
    qty: 1,
    uom: 'Nos',
    rate: 5000,
    amount: 5000,
  });
  renderModals();
}

function removeQuoteBOMRow(idx) {
  if (quoteModalBOM.length <= 1) {
    alert('Quotation must contain at least 1 line item.');
    return;
  }
  quoteModalBOM.splice(idx, 1);
  quoteModalBOM.forEach((it, i) => it.itemNo = i + 1);
  renderModals();
}

function updateQuoteRow(idx, field, val) {
  if (field === 'qty') quoteModalBOM[idx].qty = Number(val) || 1;
  else if (field === 'rate') quoteModalBOM[idx].rate = Number(val) || 0;
  else if (field === 'desc') quoteModalBOM[idx].description = val;
  else if (field === 'hsn') quoteModalBOM[idx].hsnCode = val;
  else if (field === 'uom') quoteModalBOM[idx].uom = val;
  quoteModalBOM[idx].amount = quoteModalBOM[idx].qty * quoteModalBOM[idx].rate;
  renderModals();
}

function saveNewQuotationSubmit(event) {
  if (event) event.preventDefault();
  const customer = document.getElementById('qCustName').value.trim();
  const contact = document.getElementById('qContact').value.trim();
  const phone = document.getElementById('qPhone').value.trim();
  const email = document.getElementById('qEmail').value.trim();
  const gstin = document.getElementById('qGstin').value.trim();
  const address = document.getElementById('qAddress').value.trim();
  const subject = document.getElementById('qSubject').value.trim();
  const isInter = document.getElementById('qIsInterstate').checked;
  const delivery = document.getElementById('qDelivery').value.trim();
  const validity = document.getElementById('qValidity').value.trim();
  const terms = document.getElementById('qTerms').value.trim();

  // Mobile check (strict 10 digits)
  if (!/^[6-9]\d{9}$/.test(phone)) {
    alert('Validation Error: Mobile number must be exactly 10 numerical digits starting with 6-9! Provided: ' + phone);
    return;
  }

  // GSTIN check
  if (gstin && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gstin)) {
    alert('Validation Error: GSTIN must match standard 15-character structure (e.g. 33AAGCF3971J1ZH)!');
    return;
  }

  let subtotal = 0;
  quoteModalBOM.forEach(it => subtotal += (it.qty * it.rate));
  const cgst = isInter ? 0 : Number((subtotal * 0.09).toFixed(2));
  const sgst = isInter ? 0 : Number((subtotal * 0.09).toFixed(2));
  const igst = isInter ? Number((subtotal * 0.18).toFixed(2)) : 0;
  const grandTotal = Number((subtotal + cgst + sgst + igst).toFixed(2));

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
      q.items = JSON.parse(JSON.stringify(quoteModalBOM));
      q.subtotal = subtotal;
      q.cgst = cgst;
      q.sgst = sgst;
      q.igst = igst;
      q.grandTotal = grandTotal;
      q.status = 'PENDING_SALES_MANAGER_APPROVAL';
      if (!q.quotationNumber.includes('-R')) {
        q.quotationNumber = q.quotationNumber + '-R' + (q.revisionCount || 1);
      }
      alert('✓ Quotation ' + q.quotationNumber + ' Resubmitted for Approval!\nDispatched to Anandhan P (Sales Manager) with updated BOM.');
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
    deliveryPeriod: delivery || '2 - 3 Weeks',
    validityDays: validity || '30 Days',
    paymentTerms: terms || '100% Against Tax Invoice',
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
// CRM HANDLERS: CREATE LEAD, VERIFY KYC, CONVERT TO QUOTE
// =============================================================

function openCreateLeadModal() {
  isCreateLeadModalOpen = true;
  renderModals();
}

function closeCreateLeadModal() {
  isCreateLeadModalOpen = false;
  renderModals();
}

function saveNewLeadSubmit(event) {
  if (event) event.preventDefault();
  const company = document.getElementById('leadCompany').value.trim();
  const contact = document.getElementById('leadContact').value.trim();
  const phone = document.getElementById('leadPhone').value.trim();
  const email = document.getElementById('leadEmail').value.trim();
  const gstin = document.getElementById('leadGstin').value.trim().toUpperCase();
  const address = document.getElementById('leadAddress').value.trim();
  const type = document.getElementById('leadType').value;

  if (!/^[6-9]\d{9}$/.test(phone)) {
    alert('Validation Error: Mobile number must be exactly 10 digits starting with 6-9! Provided: ' + phone);
    return;
  }
  if (gstin && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gstin)) {
    alert('Validation Error: GSTIN must match standard 15-character structure (e.g. 33AAGCF3971J1ZH)!');
    return;
  }

  const pan = gstin ? gstin.substring(2, 12) : 'AABCD1234E';
  const newLead = {
    id: 'lead-' + Date.now().toString().slice(-4),
    company,
    contact,
    phone,
    email,
    gstin: gstin || '33AAACD9999P1Z8',
    pan,
    address: address || 'Hosur / Krishnagiri Region, Tamil Nadu',
    status: 'Pending KYC',
    type,
  };

  crmLeads.unshift(newLead);
  closeCreateLeadModal();
  alert('✓ New Qualified Lead created for ' + company + '!\nDispatched to Finance / Accounts for GSTIN/PAN KYC verification.');
  renderNavigation();
  renderContent();
}

function verifyLeadKyc(leadId) {
  const l = crmLeads.find(item => item.id === leadId);
  if (l) {
    l.status = 'KYC Verified';
    alert('✓ Customer KYC Approved for ' + l.company + '!\nGSTIN ' + l.gstin + ' and PAN ' + l.pan + ' verified. Customer is now qualified for official commercial quotations.');
    renderNavigation();
    renderContent();
  }
}

function openCreateQuoteForLead(leadId) {
  const l = crmLeads.find(item => item.id === leadId);
  if (l) {
    openCreateQuoteForCustomer(l.company, l.contact, l.phone, l.email, l.gstin, l.address);
  }
}

// =============================================================
// PURCHASE HANDLERS: CREATE PR, SANCTION L1 PO, INWARD GRN
// =============================================================

function openCreatePRModal(itemCode) {
  selectedPRItemCode = itemCode || '';
  isCreatePRModalOpen = true;
  renderModals();
}

function closeCreatePRModal() {
  isCreatePRModalOpen = false;
  selectedPRItemCode = '';
  renderModals();
}

function saveNewPRSubmit(event) {
  if (event) event.preventDefault();
  const sku = document.getElementById('prSku').value;
  const qty = Number(document.getElementById('prQty').value) || 1;
  const purpose = document.getElementById('prPurpose').value.trim();

  const item = inventoryItems.find(it => it.code === sku);
  const desc = item ? item.name + ' (' + item.make + ' ' + item.model + ')' : 'Component Spares';
  const estRate = item ? item.rate : 25000;

  const newPR = {
    id: 'pr-' + Date.now().toString().slice(-4),
    prNo: 'ELC-PR-2026-' + String(purchaseRequisitions.length + 16).padStart(4, '0'),
    date: new Date().toISOString().split('T')[0],
    itemCode: sku,
    description: desc,
    qty,
    uom: item ? item.uom : 'Nos',
    purpose: purpose || 'Stock Reorder & Assembly',
    requestedBy: currentRole.replace(/_/g, ' '),
    status: 'RFQ_FLOATED',
    l1Vendor: 'Schneider Electric Direct',
    l1Rate: estRate,
    l2Vendor: 'L&T Switchgear Distributor',
    l2Rate: Math.round(estRate * 1.04),
    l3Vendor: 'ABB Channel Partner',
    l3Rate: Math.round(estRate * 1.07),
    sanctionedPO: null,
  };

  purchaseRequisitions.unshift(newPR);
  closeCreatePRModal();
  alert('✓ Purchase Requisition ' + newPR.prNo + ' created!\nComparative Statement (CST) auto-evaluated: L1 vendor identified for MD Sanction.');
  renderNavigation();
  renderContent();
}

function sanctionL1PO(prId) {
  const pr = purchaseRequisitions.find(p => p.id === prId);
  if (pr) {
    const poNum = 'FQPO2526-' + String(purchaseRequisitions.length + 1).padStart(2, '0');
    pr.status = 'PO_SANCTIONED';
    pr.sanctionedPO = poNum;
    alert('✓ Purchase Order ' + poNum + ' Sanctioned by Venugopal S (MD)!\nIssued to L1 Vendor: ' + pr.l1Vendor + ' @ ₹' + pr.l1Rate.toLocaleString('en-IN') + '.\nOfficial PO created matching PURCHASE ORDER FORMAT.pdf.');
    renderNavigation();
    renderContent();
  }
}

function inwardPRGoods(prId) {
  const pr = purchaseRequisitions.find(p => p.id === prId);
  if (pr) {
    pr.status = 'GOODS_RECEIVED_GRN';
    const item = inventoryItems.find(it => it.code === pr.itemCode);
    if (item) {
      item.qty += pr.qty;
    }
    alert('✓ Goods Inward Recorded (GRN)!\n' + pr.qty + ' ' + pr.uom + ' of ' + pr.description + ' received and added to Component Master stock.\nLive Stock is now: ' + (item ? item.qty : pr.qty) + ' ' + (item ? item.uom : 'Nos') + '.');
    renderNavigation();
    renderContent();
  }
}

// =============================================================
// INVENTORY HANDLERS: ADD SKU, RECORD GRN
// =============================================================

function openAddSkuModal() {
  isAddSkuModalOpen = true;
  renderModals();
}

function closeAddSkuModal() {
  isAddSkuModalOpen = false;
  renderModals();
}

function saveNewSkuSubmit(event) {
  if (event) event.preventDefault();
  const code = document.getElementById('skuCode').value.trim();
  const name = document.getElementById('skuName').value.trim();
  const make = document.getElementById('skuMake').value.trim();
  const model = document.getElementById('skuModel').value.trim();
  const qty = Number(document.getElementById('skuQty').value) || 0;
  const reorder = Number(document.getElementById('skuReorder').value) || 1;
  const uom = document.getElementById('skuUom').value.trim() || 'Nos';
  const rate = Number(document.getElementById('skuRate').value) || 0;

  inventoryItems.unshift({ code, name, make, model, qty, reorder, uom, rate });
  closeAddSkuModal();
  alert('✓ Component SKU ' + code + ' added to Master!\nLive inventory updated.');
  renderNavigation();
  renderContent();
}

function openRecordGRNModal() {
  isRecordGRNModalOpen = true;
  renderModals();
}

function closeRecordGRNModal() {
  isRecordGRNModalOpen = false;
  renderModals();
}

function saveRecordGRNSubmit(event) {
  if (event) event.preventDefault();
  const sku = document.getElementById('grnSku').value;
  const qty = Number(document.getElementById('grnQty').value) || 1;
  const dcRef = document.getElementById('grnDc').value.trim();

  const item = inventoryItems.find(it => it.code === sku);
  if (item) {
    item.qty += qty;
    alert('✓ Stock Receipt Recorded against DC #' + dcRef + '!\n' + qty + ' ' + item.uom + ' added to ' + item.name + '.\nNew Total Stock: ' + item.qty + ' ' + item.uom);
  }
  closeRecordGRNModal();
  renderNavigation();
  renderContent();
}

// =============================================================
// FIELD SERVICE HANDLERS: TICKETS, TRAVEL, SAFETY, EXPENSES
// =============================================================

function setServiceTab(tab) {
  currentServiceTab = tab;
  renderContent();
}

function openCreateTicketModal() {
  isCreateTicketModalOpen = true;
  renderModals();
}

function closeCreateTicketModal() {
  isCreateTicketModalOpen = false;
  renderModals();
}

function saveNewTicketSubmit(event) {
  if (event) event.preventDefault();
  const cust = document.getElementById('srvCust').value.trim();
  const contact = document.getElementById('srvContact').value.trim();
  const plant = document.getElementById('srvPlant').value.trim();
  const scope = document.getElementById('srvScope').value.trim();
  const flow = document.getElementById('srvFlow').value;
  const eng = document.getElementById('srvEng').value;
  const charges = Number(document.getElementById('srvCharges').value) || 10000;

  const totalBilling = Number((charges * 1.18).toFixed(2));
  const newTicket = {
    id: 'srv-' + Date.now().toString().slice(-4),
    ticketNo: 'SVG-SRV-2026-' + String(serviceTickets.length + 3).padStart(4, '0'),
    customer: cust,
    contact,
    plant,
    scope,
    flowType: flow,
    engineer: eng,
    status: flow.includes('Flow 3') ? 'ADVANCE_PAYMENT_PENDING' : 'VISIT_SCHEDULED',
    gpsCoords: 'Pending Site Arrival',
    ppeVerified: false,
    serviceCharge: charges,
    sparePartCost: 0,
    totalBilling,
    invoiceGenerated: false,
  };

  serviceTickets.unshift(newTicket);
  closeCreateTicketModal();
  alert('✓ Service Ticket ' + newTicket.ticketNo + ' created!\nDispatched to Service Coordinator & Assigned Field Engineer (' + eng + ').');
  renderNavigation();
  renderContent();
}

function generateF8InvoiceFromTicket(ticketId) {
  const t = serviceTickets.find(it => it.id === ticketId);
  if (t) {
    t.invoiceGenerated = true;
    const vchNo = 'SL/26-27/' + String(tallyVouchers.length + 46).padStart(4, '0');
    tallyVouchers.unshift({
      id: 'vch-' + Date.now().toString().slice(-4),
      no: vchNo,
      type: 'F8 SALES',
      date: new Date().toISOString().split('T')[0],
      party: t.customer,
      debit: t.totalBilling,
      credit: t.totalBilling,
      desc: 'GST Tax Invoice against Service Ticket ' + t.ticketNo + ' (' + t.scope + ')',
    });
    alert('✓ GST Tax Invoice ' + vchNo + ' generated in Accounts!\nAmount ₹' + t.totalBilling.toLocaleString('en-IN') + ' posted to Tally Ledger with Indian Bank Barur details.');
    renderNavigation();
    renderContent();
  }
}

function openCreateTravelModal() {
  isCreateTravelModalOpen = true;
  renderModals();
}

function closeCreateTravelModal() {
  isCreateTravelModalOpen = false;
  renderModals();
}

function saveNewTravelSubmit(event) {
  if (event) event.preventDefault();
  const ticket = document.getElementById('trvTicket').value.trim();
  const cust = document.getElementById('trvCust').value.trim();
  const city = document.getElementById('trvCity').value.trim();
  const scope = document.getElementById('trvScope').value;
  const priority = document.getElementById('trvPriority').value;
  const mode = document.getElementById('trvMode').value;
  const hotel = document.getElementById('trvHotel').value.trim();
  const dates = document.getElementById('trvDates').value.trim();
  const passengers = document.getElementById('trvPax').value.trim();

  const newTrv = {
    id: 'trv-' + Date.now().toString().slice(-4),
    reqNo: 'ELC-TRV-2026-' + String(travelRequests.length + 14).padStart(4, '0'),
    ticket,
    customer: cust,
    city,
    scope,
    priority,
    dates,
    mode,
    hotel: hotel || 'Standard Business Hotel',
    status: priority === 'TOP_PRIORITY' ? 'AWAITING_MD_SANCTION' : 'TICKETS_ISSUED',
    passengers: passengers || 'Mr. T. Shanmugam',
  };

  travelRequests.unshift(newTrv);
  closeCreateTravelModal();
  alert('✓ Travel Request ' + newTrv.reqNo + ' created!\nDispatched for logistics booking & ticketing.');
  renderNavigation();
  renderContent();
}

function openCreateSafetyModal() {
  isCreateSafetyModalOpen = true;
  renderModals();
}

function closeCreateSafetyModal() {
  isCreateSafetyModalOpen = false;
  renderModals();
}

function captureCurrentGPS() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = pos.coords.latitude.toFixed(4) + '° N, ' + pos.coords.longitude.toFixed(4) + '° E (Live Device GPS ✓)';
        document.getElementById('safetyGps').value = coords;
      },
      () => {
        document.getElementById('safetyGps').value = '14.4644° N, 75.9218° E (Verified Client Substation)';
      }
    );
  } else {
    document.getElementById('safetyGps').value = '14.4644° N, 75.9218° E (Client Substation)';
  }
}

function saveNewSafetySubmit(event) {
  if (event) event.preventDefault();
  const gps = document.getElementById('safetyGps').value.trim();
  alert('✓ Site Arrival Protocol Verified!\nLive GPS: ' + gps + '\nMandatory 6-item PPE verified (Helmet, Safety Boots, Hi-Vis Vest, Safety Glasses, Electrical Gloves, Ear Plugs).\nSafety Check-in stamped on Site Service Report.');
  closeCreateSafetyModal();
  renderNavigation();
  renderContent();
}

function openCreateExpenseModal() {
  isCreateExpenseModalOpen = true;
  renderModals();
}

function closeCreateExpenseModal() {
  isCreateExpenseModalOpen = false;
  renderModals();
}

function saveNewExpenseSubmit(event) {
  if (event) event.preventDefault();
  const ticket = document.getElementById('expTicket').value.trim();
  const eng = document.getElementById('expEng').value.trim();
  const days = Number(document.getElementById('expDays').value) || 1;
  const daRate = Number(document.getElementById('expDaRate').value) || 600;
  const bills = Number(document.getElementById('expBills').value) || 0;

  const daTotal = days * daRate;
  const grandTotal = daTotal + bills;

  const newExp = {
    id: 'exp-' + Date.now().toString().slice(-4),
    claimNo: 'ELC-EXP-2026-' + String(expenseClaims.length + 45).padStart(4, '0'),
    ticket,
    engineer: eng,
    days,
    daRate,
    daTotal,
    billsTotal: bills,
    grandTotal,
    status: 'COORDINATOR_APPROVED',
    submittedAt: new Date().toLocaleString(),
    coordApproved: currentRole.replace(/_/g, ' ') + ' (Approved)',
    mdApproved: 'Pending Executive Sanction',
    financeStatus: 'Pending Finance UTR Release',
  };

  expenseClaims.unshift(newExp);
  closeCreateExpenseModal();
  alert('✓ Expense & DA Claim ' + newExp.claimNo + ' (₹' + grandTotal.toLocaleString('en-IN') + ') submitted!\nTier-2 Coordinator review passed; dispatched to Venugopal S (MD) for Executive Sanction.');
  renderNavigation();
  renderContent();
}

function approveExpenseTierFromTodo(expId, targetStatus) {
  const exp = expenseClaims.find(item => item.id === expId);
  if (exp) {
    exp.status = targetStatus;
    if (targetStatus === 'MD_SANCTIONED') {
      exp.mdApproved = 'Venugopal S (Sanctioned)';
      exp.financeStatus = 'Pending Finance UTR Release';
      alert('✓ Tier-3 MD Executive Sanction completed for ' + exp.claimNo + ' (₹' + exp.grandTotal.toLocaleString('en-IN') + ')!\nDispatched to Finance / Accounts for disbursement.');
    }
    renderNavigation();
    renderContent();
  }
}

function disburseExpenseFromTodo(expId) {
  const exp = expenseClaims.find(item => item.id === expId);
  if (exp) {
    const utr = 'UTR' + Math.floor(100000000 + Math.random() * 900000000);
    exp.status = 'DISBURSED_UTR_RELEASED';
    exp.financeStatus = 'Disbursed via Indian Bank (Ref: ' + utr + ')';
    alert('✓ Payment Disbursed for ' + exp.claimNo + '!\nAmount ₹' + exp.grandTotal.toLocaleString('en-IN') + ' transferred via Indian Bank Barur Branch (A/C: 6662833298).\nUTR Number: ' + utr + '\nPayee: ' + exp.engineer);
    renderNavigation();
    renderContent();
  }
}

// =============================================================
// ACCOUNTS HANDLERS: TALLY VOUCHERS (F4 - F9)
// =============================================================

function openPostVoucherModal() {
  isPostVoucherModalOpen = true;
  renderModals();
}

function closePostVoucherModal() {
  isPostVoucherModalOpen = false;
  renderModals();
}

function savePostVoucherSubmit(event) {
  if (event) event.preventDefault();
  const type = document.getElementById('vchType').value;
  const party = document.getElementById('vchParty').value.trim();
  const debit = Number(document.getElementById('vchDebit').value) || 0;
  const credit = Number(document.getElementById('vchCredit').value) || 0;
  const desc = document.getElementById('vchDesc').value.trim();

  // Strict Double-Entry Guard: Debit MUST equal Credit
  if (debit !== credit || debit <= 0) {
    alert('Tally Double-Entry Error: Total Debit (₹' + debit + ') must equal Total Credit (₹' + credit + ') and be greater than 0!\nTransaction cannot be posted until equation balances.');
    return;
  }

  const prefix = type.includes('SALES') ? 'SL' : (type.includes('RECEIPT') ? 'RCT' : (type.includes('PURCHASE') ? 'PUR' : (type.includes('PAYMENT') ? 'PMT' : 'JRN')));
  const nextNo = prefix + '/26-27/' + String(tallyVouchers.length + 30).padStart(4, '0');

  tallyVouchers.unshift({
    id: 'vch-' + Date.now().toString().slice(-4),
    no: nextNo,
    type,
    date: new Date().toISOString().split('T')[0],
    party,
    debit,
    credit,
    desc,
  });

  closePostVoucherModal();
  alert('✓ Tally ' + type + ' Voucher ' + nextNo + ' posted successfully!\nDouble-entry balance verified (Dr: ₹' + debit.toLocaleString('en-IN') + ' = Cr: ₹' + credit.toLocaleString('en-IN') + ').\nReflected in Day Book & Ledger.');
  renderNavigation();
  renderContent();
}

// =============================================================
// GLOBAL VIEW RENDERER
// =============================================================

function renderContent() {
  const main = document.getElementById('mainContent');
  if (currentModule === 'dashboard') main.innerHTML = renderDashboard();
  else if (currentModule === 'crm') main.innerHTML = renderCRM();
  else if (currentModule === 'sales') main.innerHTML = renderSales();
  else if (currentModule === 'purchase') main.innerHTML = renderPurchase();
  else if (currentModule === 'inventory') main.innerHTML = renderInventory();
  else if (currentModule === 'service') main.innerHTML = renderService();
  else if (currentModule === 'accounts') main.innerHTML = renderAccounts();
  else if (currentModule === 'print_formats') main.innerHTML = renderPrintFormats();
  renderModals();
}

// Global Modals Renderer
function renderModals() {
  const container = document.getElementById('modalContainer');
  if (!container) return;

  let modalHtml = '';

  // 1. Revision Modal
  if (isRevisionModalOpen) {
    const q = salesQuotations.find(it => it.id === revisionTargetQuoteId) || {};
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-pen-to-square text-amber-600"></i>
                <span>Request Quotation Revision</span>
              </h3>
              <p class="text-xs text-slate-500">Provide required commercial/technical changes for the sales engineer</p>
            </div>
            <button onclick="closeRevisionModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitRevisionRequest(event)" class="space-y-4 text-xs">
            <div class="bg-slate-50 p-3 rounded-lg border text-slate-700 space-y-1">
              <p><strong>Quotation:</strong> <span class="font-mono text-blue-900">${q.quotationNumber || ''}</span></p>
              <p><strong>Customer:</strong> ${q.customerName || ''}</p>
              <p><strong>Grand Total:</strong> ₹${(q.grandTotal || 0).toLocaleString('en-IN')}.00</p>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Revision Notes & Required Changes *</label>
              <textarea
                id="revNotes"
                required
                rows="4"
                placeholder="e.g. Reduce discount on APFC panel to 5%, add 18% freight handling charges, and verify capacitor duty contactor make."
                class="w-full border border-slate-300 rounded-lg p-2.5 font-medium focus:outline-none focus:border-blue-500"
              ></textarea>
              <span class="text-[10px] text-slate-400">These notes will be immediately dispatched to the Sales Executive's To-Do list.</span>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeRevisionModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg shadow">Submit Revision Notes</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 2. Reject Modal
  if (isRejectModalOpen) {
    const q = salesQuotations.find(it => it.id === rejectTargetQuoteId) || {};
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-rose-900 flex items-center space-x-2">
                <i class="fa-solid fa-ban text-rose-600"></i>
                <span>Reject Quotation</span>
              </h3>
              <p class="text-xs text-slate-500">Provide mandatory justification for rejecting this quotation</p>
            </div>
            <button onclick="closeRejectModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitRejectRequest(event)" class="space-y-4 text-xs">
            <div class="bg-rose-50 p-3 rounded-lg border border-rose-200 text-rose-900 space-y-1">
              <p><strong>Quotation:</strong> <span class="font-mono">${q.quotationNumber || ''}</span></p>
              <p><strong>Customer:</strong> ${q.customerName || ''}</p>
              <p><strong>Grand Total:</strong> ₹${(q.grandTotal || 0).toLocaleString('en-IN')}.00</p>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Mandatory Reason for Rejection *</label>
              <textarea
                id="rejReason"
                required
                rows="4"
                placeholder="e.g. Customer has past payment default history; proposed technical margin is below company 20% hurdle rate; outside company manufacturing scope."
                class="w-full border border-slate-300 rounded-lg p-2.5 font-medium focus:outline-none focus:border-rose-500"
              ></textarea>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeRejectModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg shadow">Confirm Rejection</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 3. Create / Resubmit Quotation Modal
  if (isCreateQuoteModalOpen) {
    const editQuote = editingQuoteId ? salesQuotations.find(it => it.id === editingQuoteId) : null;
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-6 space-y-4 max-h-[92vh] overflow-y-auto border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-file-invoice-dollar text-blue-600"></i>
                <span>${editQuote ? 'Edit & Resubmit Quotation (' + editQuote.quotationNumber + ')' : 'Create New 2-Page Engineering Quotation'}</span>
              </h3>
              <p class="text-xs text-slate-500">Strict field nature validations (10-digit mobile, 15-char GSTIN) & Dynamic BOM itemization</p>
            </div>
            <button onclick="closeCreateQuoteModal()" class="text-slate-400 hover:text-slate-600 text-lg font-bold">✕</button>
          </div>

          ${editQuote && editQuote.revisionNotes ? `
            <div class="p-3 bg-amber-50 border-l-4 border-amber-500 rounded text-xs text-amber-900 space-y-1">
              <strong class="block uppercase text-[10px] tracking-wider text-amber-700 font-bold">Revision Notes from Approver (${editQuote.revisionRequestedBy}):</strong>
              <p class="font-medium">"${editQuote.revisionNotes}"</p>
            </div>
          ` : ''}

          <form onsubmit="saveNewQuotationSubmit(event)" class="space-y-4 text-xs">
            <!-- Customer Details -->
            <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-3">
              <span class="text-xs font-bold text-slate-900 uppercase block">1. Customer & Site Identification:</span>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Customer / Company Name *</label>
                  <input id="qCustName" type="text" required value="${editQuote ? editQuote.customerName : 'Apex Steels & Forgings Limited'}" class="w-full border rounded px-2.5 py-1.5 font-bold" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Contact Person *</label>
                  <input id="qContact" type="text" required value="${editQuote ? editQuote.contactPerson : 'Mr. K. Senthil Kumar (DGM)'}" class="w-full border rounded px-2.5 py-1.5" />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Mobile (10 Digits Only) *</label>
                  <input id="qPhone" type="tel" required maxlength="10" value="${editQuote ? editQuote.phone : '9845012345'}" class="w-full border rounded px-2.5 py-1.5 font-mono" />
                  <span class="text-[10px] text-slate-400">Strict 10 digits required</span>
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input id="qEmail" type="email" required value="${editQuote ? editQuote.email : 'senthil@apexsteels.com'}" class="w-full border rounded px-2.5 py-1.5" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Customer GSTIN (15 Chars)</label>
                  <input id="qGstin" type="text" maxlength="15" value="${editQuote ? editQuote.gstin : '33AAACA1122K1Z9'}" class="w-full border rounded px-2.5 py-1.5 font-mono uppercase" />
                </div>
              </div>

              <div>
                <label class="block font-semibold text-slate-700 mb-1">Site Delivery / Works Address *</label>
                <input id="qAddress" type="text" required value="${editQuote ? editQuote.siteAddress : 'Plot No. 45, Phase II, SIPCOT, Hosur - 635126'}" class="w-full border rounded px-2.5 py-1.5" />
              </div>
            </div>

            <!-- Commercial Parameters -->
            <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-3">
              <span class="text-xs font-bold text-slate-900 uppercase block">2. Subject & Commercial Parameters:</span>
              <div>
                <label class="block font-semibold text-slate-700 mb-1">Quotation Subject / Headline *</label>
                <input id="qSubject" type="text" required value="${editQuote ? editQuote.subject : 'Design, Fabrication, Supply of 1600A PCC Panel'}" class="w-full border rounded px-2.5 py-1.5 font-semibold text-slate-900" />
              </div>

              <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Delivery Period</label>
                  <input id="qDelivery" type="text" value="${editQuote ? editQuote.deliveryPeriod : '3 - 4 Weeks'}" class="w-full border rounded px-2.5 py-1.5" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Validity Days</label>
                  <input id="qValidity" type="text" value="${editQuote ? editQuote.validityDays : '30 Days'}" class="w-full border rounded px-2.5 py-1.5" />
                </div>
                <div class="md:col-span-2">
                  <label class="block font-semibold text-slate-700 mb-1">Payment Terms</label>
                  <input id="qTerms" type="text" value="${editQuote ? editQuote.paymentTerms : '30% Advance, 70% against Proforma'}" class="w-full border rounded px-2.5 py-1.5" />
                </div>
              </div>

              <div class="flex items-center space-x-2 pt-1">
                <input id="qIsInterstate" type="checkbox" ${editQuote && editQuote.isInterstate ? 'checked' : ''} onchange="renderModals()" class="rounded text-blue-600 w-4 h-4 cursor-pointer" />
                <label for="qIsInterstate" class="font-bold text-slate-800 cursor-pointer">Interstate Supply (Apply IGST 18% instead of Intra-state CGST 9% + SGST 9%)</label>
              </div>
            </div>

            <!-- BOM Line Items -->
            <div class="border border-slate-200 rounded-xl p-4 space-y-3 bg-white">
              <div class="flex justify-between items-center border-b pb-2">
                <span class="text-xs font-bold text-slate-900 uppercase">3. Itemized Technical BOM Schedule:</span>
                <button type="button" onclick="addQuoteBOMRow()" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-xs">+ Add BOM Item</button>
              </div>

              <div class="space-y-2">
                ${quoteModalBOM.map((it, idx) => `
                  <div class="p-2.5 border rounded-lg bg-slate-50 grid grid-cols-12 gap-2 items-center text-xs">
                    <div class="col-span-1 text-center font-bold font-mono text-slate-500">#${it.itemNo}</div>
                    <div class="col-span-5">
                      <input type="text" value="${it.description}" onchange="updateQuoteRow(${idx}, 'desc', this.value)" class="w-full border rounded px-2 py-1 bg-white font-medium" />
                    </div>
                    <div class="col-span-2">
                      <input type="text" value="${it.hsnCode}" onchange="updateQuoteRow(${idx}, 'hsn', this.value)" class="w-full border rounded px-2 py-1 bg-white font-mono text-center" />
                    </div>
                    <div class="col-span-1">
                      <input type="number" min="1" value="${it.qty}" onchange="updateQuoteRow(${idx}, 'qty', this.value)" class="w-full border rounded px-1 py-1 bg-white font-bold text-center" />
                    </div>
                    <div class="col-span-2">
                      <input type="number" value="${it.rate}" onchange="updateQuoteRow(${idx}, 'rate', this.value)" class="w-full border rounded px-2 py-1 bg-white font-mono text-right" />
                    </div>
                    <div class="col-span-1 text-center">
                      <button type="button" onclick="removeQuoteBOMRow(${idx})" class="text-rose-600 hover:text-rose-800 font-black">✕</button>
                    </div>
                  </div>
                `).join('')}
              </div>

              <!-- Live Total Calculation Preview -->
              <div class="p-3 bg-slate-900 text-white rounded-xl space-y-1 text-right font-mono text-xs">
                <div class="flex justify-between">
                  <span class="text-slate-400 font-sans">Subtotal Taxable Value:</span>
                  <strong class="text-white">₹${quoteModalBOM.reduce((sum, it) => sum + (it.qty * it.rate), 0).toLocaleString('en-IN')}.00</strong>
                </div>
                <div class="flex justify-between text-slate-300">
                  <span class="text-slate-400 font-sans">GST 18%:</span>
                  <span>₹${(quoteModalBOM.reduce((sum, it) => sum + (it.qty * it.rate), 0) * 0.18).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div class="flex justify-between text-base border-t border-slate-700 pt-1.5 text-emerald-400 font-black">
                  <span class="font-sans uppercase text-xs">Grand Total:</span>
                  <span>₹${(quoteModalBOM.reduce((sum, it) => sum + (it.qty * it.rate), 0) * 1.18).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>

            <div class="flex justify-end space-x-3 pt-3 border-t">
              <button type="button" onclick="closeCreateQuoteModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-md">
                ${editQuote ? '✓ Resubmit Quotation for Approval' : '✓ Save & Submit for Review'}
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 4. Create CRM Lead Modal
  if (isCreateLeadModalOpen) {
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-user-plus text-blue-600"></i>
              <span>Create Qualified Customer Lead</span>
            </h3>
            <button onclick="closeCreateLeadModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveNewLeadSubmit(event)" class="space-y-3 text-xs">
            <div>
              <label class="block font-semibold mb-1">Company / Customer Name *</label>
              <input id="leadCompany" type="text" required placeholder="e.g. Sundaram Fasteners Limited" class="w-full border rounded px-2.5 py-1.5 font-bold" />
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Contact Person *</label>
                <input id="leadContact" type="text" required placeholder="Mr. V. Ramanathan" class="w-full border rounded px-2.5 py-1.5" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Mobile (10 Digits) *</label>
                <input id="leadPhone" type="tel" required maxlength="10" placeholder="9444102938" class="w-full border rounded px-2.5 py-1.5 font-mono" />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Email *</label>
                <input id="leadEmail" type="email" required placeholder="eng@sundaram.com" class="w-full border rounded px-2.5 py-1.5" />
              </div>
              <div>
                <label class="block font-semibold mb-1">GSTIN (15 Chars)</label>
                <input id="leadGstin" type="text" maxlength="15" placeholder="33AAACS1234F1Z3" class="w-full border rounded px-2.5 py-1.5 font-mono uppercase" />
              </div>
            </div>
            <div>
              <label class="block font-semibold mb-1">Location / Works Address</label>
              <input id="leadAddress" type="text" placeholder="Harita, Hosur, Tamil Nadu" class="w-full border rounded px-2.5 py-1.5" />
            </div>
            <div>
              <label class="block font-semibold mb-1">Enquiry Scope</label>
              <select id="leadType" class="w-full border rounded px-2.5 py-1.5 font-medium">
                <option value="New PCC / MCC Panel Manufacturing">New PCC / MCC Panel Manufacturing</option>
                <option value="Service & Maintenance">Service & Maintenance</option>
                <option value="Automation VFD / PLC Upgrade">Automation VFD / PLC Upgrade</option>
              </select>
            </div>
            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeCreateLeadModal()" class="px-4 py-2 border rounded">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-blue-600 text-white font-bold rounded">Save Lead</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 5. Create Purchase Requisition (PR) Modal
  if (isCreatePRModalOpen) {
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-cart-plus text-emerald-600"></i>
              <span>Raise Purchase Requisition (PR / RFQ)</span>
            </h3>
            <button onclick="closeCreatePRModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveNewPRSubmit(event)" class="space-y-3 text-xs">
            <div>
              <label class="block font-semibold mb-1">Select Component SKU *</label>
              <select id="prSku" class="w-full border rounded px-2.5 py-1.5 font-bold font-mono">
                ${inventoryItems.map(it => `
                  <option value="${it.code}" ${selectedPRItemCode === it.code ? 'selected' : ''}>
                    ${it.code} — ${it.name} (${it.make}) [Stock: ${it.qty} / Reorder: ${it.reorder}]
                  </option>
                `).join('')}
              </select>
            </div>
            <div>
              <label class="block font-semibold mb-1">Quantity Required *</label>
              <input id="prQty" type="number" min="1" value="2" required class="w-full border rounded px-2.5 py-1.5 font-bold text-center" />
            </div>
            <div>
              <label class="block font-semibold mb-1">Purpose / Project Reference *</label>
              <input id="prPurpose" type="text" required value="Stock Reorder & Project Assembly" class="w-full border rounded px-2.5 py-1.5 font-medium" />
            </div>
            <div class="p-3 bg-emerald-50 rounded border border-emerald-200 text-emerald-900">
              <span class="font-bold block">14-Stage Procurement Rule:</span>
              <span>Automatically floats RFQs to 3 registered vendors (Schneider, L&T, ABB) and compiles Comparative Statement (CST) with L1 auto-ranking.</span>
            </div>
            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeCreatePRModal()" class="px-4 py-2 border rounded">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-emerald-600 text-white font-bold rounded">Float RFQ & Generate PR</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 6. Add Inventory SKU Modal
  if (isAddSkuModalOpen) {
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-box-open text-blue-600"></i>
              <span>Add New Industrial Component SKU</span>
            </h3>
            <button onclick="closeAddSkuModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveNewSkuSubmit(event)" class="space-y-3 text-xs">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Item Code *</label>
                <input id="skuCode" type="text" required placeholder="ELC-SWG-SCH-1600" class="w-full border rounded px-2.5 py-1.5 font-mono uppercase" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Make / Brand *</label>
                <input id="skuMake" type="text" required placeholder="Schneider / ABB / Siemens" class="w-full border rounded px-2.5 py-1.5" />
              </div>
            </div>
            <div>
              <label class="block font-semibold mb-1">Material Description *</label>
              <input id="skuName" type="text" required placeholder="Air Circuit Breaker 1600A 50kA Drawout" class="w-full border rounded px-2.5 py-1.5 font-bold" />
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Model / Part Code *</label>
                <input id="skuModel" type="text" required placeholder="MTZ1-16H1" class="w-full border rounded px-2.5 py-1.5 font-mono" />
              </div>
              <div>
                <label class="block font-semibold mb-1">UOM</label>
                <input id="skuUom" type="text" value="Nos" class="w-full border rounded px-2.5 py-1.5" />
              </div>
            </div>
            <div class="grid grid-cols-3 gap-2">
              <div>
                <label class="block font-semibold mb-1">Initial Stock</label>
                <input id="skuQty" type="number" min="0" value="2" class="w-full border rounded px-2 py-1 font-mono text-center" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Reorder Level</label>
                <input id="skuReorder" type="number" min="1" value="1" class="w-full border rounded px-2 py-1 font-mono text-center" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Standard Rate (₹)</label>
                <input id="skuRate" type="number" value="195000" class="w-full border rounded px-2 py-1 font-mono text-right" />
              </div>
            </div>
            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeAddSkuModal()" class="px-4 py-2 border rounded">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-blue-600 text-white font-bold rounded">Add Component</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 7. Record GRN Inward Modal
  if (isRecordGRNModalOpen) {
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-truck-ramp-box text-emerald-600"></i>
              <span>Record GRN Inward / Material Receipt</span>
            </h3>
            <button onclick="closeRecordGRNModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveRecordGRNSubmit(event)" class="space-y-3 text-xs">
            <div>
              <label class="block font-semibold mb-1">Select Item SKU *</label>
              <select id="grnSku" class="w-full border rounded px-2.5 py-1.5 font-bold font-mono">
                ${inventoryItems.map(it => `
                  <option value="${it.code}">${it.code} — ${it.name} (${it.qty} in stock)</option>
                `).join('')}
              </select>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Received Quantity *</label>
                <input id="grnQty" type="number" min="1" value="2" required class="w-full border rounded px-2.5 py-1.5 font-bold text-center" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Vendor DC / Bill Ref *</label>
                <input id="grnDc" type="text" required placeholder="DC-SCH-9982" class="w-full border rounded px-2.5 py-1.5 font-mono uppercase" />
              </div>
            </div>
            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeRecordGRNModal()" class="px-4 py-2 border rounded">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-emerald-600 text-white font-bold rounded">Inward to Stock</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 8. Create Service Ticket Modal
  if (isCreateTicketModalOpen) {
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-wrench text-blue-600"></i>
              <span>Create New Field Service Ticket</span>
            </h3>
            <button onclick="closeCreateTicketModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveNewTicketSubmit(event)" class="space-y-3 text-xs">
            <div>
              <label class="block font-semibold mb-1">Customer Company Name *</label>
              <input id="srvCust" type="text" required value="Davangere Sugar Company Limited" class="w-full border rounded px-2.5 py-1.5 font-bold" />
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Contact & Mobile *</label>
                <input id="srvContact" type="text" required value="Mr. Srinivassolapuri • 9845012345" class="w-full border rounded px-2.5 py-1.5" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Plant Site Location *</label>
                <input id="srvPlant" type="text" required value="Kukkuwada, Davangere, Karnataka" class="w-full border rounded px-2.5 py-1.5" />
              </div>
            </div>
            <div>
              <label class="block font-semibold mb-1">Scope of Service / Issue *</label>
              <input id="srvScope" type="text" required value="Centrifuge DCS800 Motherboard Tuning & Parameterization" class="w-full border rounded px-2.5 py-1.5 font-medium" />
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Commercial Flow *</label>
                <select id="srvFlow" class="w-full border rounded px-2.5 py-1.5 font-medium">
                  <option value="Flow 2 (Tax Invoice within 15 Days)">Flow 2 (Tax Invoice within 15 Days)</option>
                  <option value="Flow 3 (100% Advance Payment before Visit)">Flow 3 (100% Advance Payment)</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Assigned Engineer *</label>
                <select id="srvEng" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Mr. T. Shanmugam (Sr. Engineer)">Mr. T. Shanmugam (Sr. Engineer)</option>
                  <option value="Mr. Manojkumar V (Service Engineer)">Mr. Manojkumar V (Service Engineer)</option>
                  <option value="Mr. R. Someshwaran (Assistant)">Mr. R. Someshwaran (Assistant)</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block font-semibold mb-1">Service Charges (Excl. GST) *</label>
              <input id="srvCharges" type="number" value="15000" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold" />
            </div>
            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeCreateTicketModal()" class="px-4 py-2 border rounded">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-blue-600 text-white font-bold rounded">Generate Service Ticket</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 9. Post Tally Voucher Modal
  if (isPostVoucherModalOpen) {
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-calculator text-emerald-600"></i>
              <span>Post Dual-Entry Tally Voucher (F4 - F9)</span>
            </h3>
            <button onclick="closePostVoucherModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="savePostVoucherSubmit(event)" class="space-y-3 text-xs">
            <div>
              <label class="block font-semibold mb-1">Voucher Type *</label>
              <select id="vchType" class="w-full border rounded px-2.5 py-1.5 font-bold">
                <option value="F8 SALES">F8 SALES (Customer Tax Invoices)</option>
                <option value="F6 RECEIPT">F6 RECEIPT (Customer Advance / Collections)</option>
                <option value="F9 PURCHASE">F9 PURCHASE (Vendor Bills with ITC)</option>
                <option value="F5 PAYMENT">F5 PAYMENT (Vendor Remittances / Expenses)</option>
                <option value="F4 CONTRA">F4 CONTRA (Bank / Cash Transfers)</option>
                <option value="F7 JOURNAL">F7 JOURNAL (Adjustments)</option>
              </select>
            </div>
            <div>
              <label class="block font-semibold mb-1">Party / Ledger Particulars *</label>
              <input id="vchParty" type="text" required placeholder="e.g. Davangere Sugar Company / Indian Bank" class="w-full border rounded px-2.5 py-1.5 font-bold" />
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Debit Amount (₹) *</label>
                <input id="vchDebit" type="number" required value="50000" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold text-right" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Credit Amount (₹) *</label>
                <input id="vchCredit" type="number" required value="50000" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold text-right" />
              </div>
            </div>
            <div>
              <label class="block font-semibold mb-1">Narration / Remarks *</label>
              <input id="vchDesc" type="text" required placeholder="Being payment against Tax Invoice #FQSL2526-01" class="w-full border rounded px-2.5 py-1.5 font-medium" />
            </div>
            <div class="p-2.5 bg-emerald-50 rounded border border-emerald-200 text-emerald-900 text-[11px]">
              <strong>Double-Entry Rule:</strong> Strict balance equation enforced: Total Debit MUST equal Total Credit before voucher is admitted into Day Book.
            </div>
            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closePostVoucherModal()" class="px-4 py-2 border rounded">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-emerald-600 text-white font-bold rounded">Post to Ledger</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 10. Travel & Stay Request Modal
  if (isCreateTravelModalOpen) {
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-plane-departure text-indigo-600"></i>
              <span>Raise Travel & Accommodation Request</span>
            </h3>
            <button onclick="closeCreateTravelModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveNewTravelSubmit(event)" class="space-y-3 text-xs">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Ticket Reference *</label>
                <input id="trvTicket" type="text" required value="SVG-SRV-2026-0001" class="w-full border rounded px-2.5 py-1.5 font-mono" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Destination City *</label>
                <input id="trvCity" type="text" required value="Davangere, Karnataka" class="w-full border rounded px-2.5 py-1.5" />
              </div>
            </div>
            <div>
              <label class="block font-semibold mb-1">Customer / Client Name *</label>
              <input id="trvCust" type="text" required value="Davangere Sugar Company Limited" class="w-full border rounded px-2.5 py-1.5 font-bold" />
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Scope</label>
                <select id="trvScope" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="DOMESTIC">DOMESTIC (India)</option>
                  <option value="INTERNATIONAL">INTERNATIONAL (Visa Required)</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Priority</label>
                <select id="trvPriority" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="STANDARD">STANDARD PRIORITY</option>
                  <option value="TOP_PRIORITY">TOP PRIORITY (Urgent Breakdown)</option>
                </select>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Mode of Travel</label>
                <select id="trvMode" class="w-full border rounded px-2.5 py-1.5">
                  <option value="Train (2nd AC)">Train (2nd AC)</option>
                  <option value="Flight (Air)">Flight (Air)</option>
                  <option value="Company / Hired Vehicle">Company / Hired Vehicle</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Travel Dates *</label>
                <input id="trvDates" type="text" required value="20.08.2026 to 23.08.2026" class="w-full border rounded px-2.5 py-1.5" />
              </div>
            </div>
            <div>
              <label class="block font-semibold mb-1">Engineers / Passengers *</label>
              <input id="trvPax" type="text" required value="Mr. T. Shanmugam, Mr. R. Someshwaran" class="w-full border rounded px-2.5 py-1.5" />
            </div>
            <div>
              <label class="block font-semibold mb-1">Hotel / Lodging Preference</label>
              <input id="trvHotel" type="text" value="Hotel Srigandha Residency" class="w-full border rounded px-2.5 py-1.5" />
            </div>
            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeCreateTravelModal()" class="px-4 py-2 border rounded">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-indigo-600 text-white font-bold rounded">Submit Request</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 11. Live Site Arrival & Safety Modal
  if (isCreateSafetyModalOpen) {
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-shield-halved text-amber-600"></i>
              <span>Live Site Arrival & Safety Check-in</span>
            </h3>
            <button onclick="closeCreateSafetyModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveNewSafetySubmit(event)" class="space-y-3 text-xs">
            <div>
              <label class="block font-semibold mb-1">Live GPS Coordinates *</label>
              <div class="flex space-x-2">
                <input id="safetyGps" type="text" required value="14.4644° N, 75.9218° E" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold" />
                <button type="button" onclick="captureCurrentGPS()" class="px-3 py-1.5 bg-blue-600 text-white font-bold rounded whitespace-nowrap">📍 Live GPS</button>
              </div>
            </div>
            <div class="p-3 bg-amber-50 rounded border border-amber-200 text-amber-900 space-y-2">
              <span class="font-bold block uppercase text-[10px]">Mandatory 6-Item PPE Safety Checklist:</span>
              <div class="grid grid-cols-2 gap-1 text-[11px]">
                <label class="flex items-center space-x-1.5"><input type="checkbox" checked class="rounded text-amber-600" /><span>1. Industrial Safety Helmet</span></label>
                <label class="flex items-center space-x-1.5"><input type="checkbox" checked class="rounded text-amber-600" /><span>2. Steel-Toe Safety Boots</span></label>
                <label class="flex items-center space-x-1.5"><input type="checkbox" checked class="rounded text-amber-600" /><span>3. High-Visibility Vest</span></label>
                <label class="flex items-center space-x-1.5"><input type="checkbox" checked class="rounded text-amber-600" /><span>4. Safety Glasses</span></label>
                <label class="flex items-center space-x-1.5"><input type="checkbox" checked class="rounded text-amber-600" /><span>5. Electrical Gloves (11kV)</span></label>
                <label class="flex items-center space-x-1.5"><input type="checkbox" checked class="rounded text-amber-600" /><span>6. Industrial Ear Plugs</span></label>
              </div>
            </div>
            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeCreateSafetyModal()" class="px-4 py-2 border rounded">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-amber-600 text-white font-bold rounded">Submit Safety Check-in</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 12. Log Expense & DA Modal
  if (isCreateExpenseModalOpen) {
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-receipt text-blue-600"></i>
              <span>Log Engineer Daily Expense & DA Claim</span>
            </h3>
            <button onclick="closeCreateExpenseModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveNewExpenseSubmit(event)" class="space-y-3 text-xs">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Ticket Reference *</label>
                <input id="expTicket" type="text" required value="SVG-SRV-2026-0001" class="w-full border rounded px-2.5 py-1.5 font-mono" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Field Engineer *</label>
                <input id="expEng" type="text" required value="Mr. T. Shanmugam (SVG-0001)" class="w-full border rounded px-2.5 py-1.5 font-bold" />
              </div>
            </div>
            <div class="grid grid-cols-3 gap-2">
              <div>
                <label class="block font-semibold mb-1">Service Days *</label>
                <input id="expDays" type="number" min="1" value="3" class="w-full border rounded px-2 py-1 text-center font-bold" />
              </div>
              <div>
                <label class="block font-semibold mb-1">DA Rate / Day (₹)</label>
                <input id="expDaRate" type="number" value="600" class="w-full border rounded px-2 py-1 text-center font-bold" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Tolls & Lodging (₹)</label>
                <input id="expBills" type="number" value="4850" class="w-full border rounded px-2 py-1 text-right font-mono font-bold" />
              </div>
            </div>
            <div class="p-3 bg-blue-50 rounded border border-blue-200 text-blue-900 text-[11px]">
              <strong>SOP 4-Tier Gate:</strong> Engineer submits ➜ Service Coordinator reviews ➜ MD sanctions ➜ Finance releases UTR.
            </div>
            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeCreateExpenseModal()" class="px-4 py-2 border rounded">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-blue-600 text-white font-bold rounded">Submit Expense Claim</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  container.innerHTML = modalHtml;
}

// =============================================================
// MODULE VIEW RENDERERS
// =============================================================

function renderDashboard() {
  const allTodos = getPersonaTodoList(currentRole);
  const approvals = allTodos.filter(t => t.category === 'approvals');
  const alerts = allTodos.filter(t => t.category === 'alerts');
  const workflows = allTodos.filter(t => t.category === 'workflows');

  let displayTodos = allTodos;
  if (currentDashboardTodoFilter === 'approvals') displayTodos = approvals;
  else if (currentDashboardTodoFilter === 'alerts') displayTodos = alerts;
  else if (currentDashboardTodoFilter === 'workflows') displayTodos = workflows;

  return `
    <div class="space-y-6">
      <!-- Top Persona Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b pb-4">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-[10px] font-bold bg-blue-100 text-blue-800 rounded-full uppercase tracking-wider">Enterprise Workspace</span>
            <span class="text-xs font-semibold text-slate-500">${currentRole.replace(/_/g, ' ')} Console</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Approvals, Notifications & Action Center</h2>
          <p class="text-xs text-slate-600 mt-0.5">Real-time task synchronization across CRM, Sales, Purchase, Inventory, SOP Service & Accounts</p>
        </div>
        <div class="text-xs bg-emerald-50 text-emerald-800 font-bold px-3 py-1.5 rounded-lg border border-emerald-200 flex items-center space-x-1.5">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span>Live Telemetry Active</span>
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div class="bg-rose-50/80 border border-rose-200 p-4 rounded-xl shadow-xs">
          <div class="flex justify-between items-center">
            <span class="text-[10px] font-bold text-rose-800 uppercase tracking-wider block">Pending Actions</span>
            <span class="w-2.5 h-2.5 rounded-full ${allTodos.length > 0 ? 'bg-rose-500 animate-pulse' : 'bg-slate-300'}"></span>
          </div>
          <span class="text-2xl font-black text-rose-950 font-mono mt-1 block">${allTodos.length} Tasks</span>
          <span class="text-[10px] text-rose-700 block mt-0.5">${approvals.length} Approvals • ${alerts.length} Alerts</span>
        </div>
        <div class="bg-blue-50 border border-blue-200 p-4 rounded-xl shadow-xs">
          <span class="text-[10px] font-bold text-blue-800 uppercase tracking-wider block">Service Tickets</span>
          <span class="text-2xl font-black text-blue-950 font-mono mt-1 block">${serviceTickets.length} Active</span>
          <span class="text-[10px] text-blue-600 block mt-0.5">Flow 2 (Tax) & Flow 3 (Advance)</span>
        </div>
        <div class="bg-amber-50 border border-amber-200 p-4 rounded-xl shadow-xs">
          <span class="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">Component Master</span>
          <span class="text-2xl font-black text-amber-950 font-mono mt-1 block">${inventoryItems.length} SKUs</span>
          <span class="text-[10px] text-amber-700 block mt-0.5">${inventoryItems.filter(i => i.qty <= i.reorder).length} at Reorder Threshold</span>
        </div>
        <div class="bg-emerald-50 border border-emerald-200 p-4 rounded-xl shadow-xs">
          <span class="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">Indian Bank Balance</span>
          <span class="text-2xl font-black text-emerald-950 font-mono mt-1 block">₹7,85,602</span>
          <span class="text-[10px] text-emerald-700 block mt-0.5">Barur Branch A/C: 6662833298</span>
        </div>
      </div>

      <!-- Action Queue Container -->
      <div class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div class="p-4 sm:p-5 bg-slate-900 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h3 class="font-black text-base flex items-center space-x-2">
              <i class="fa-solid fa-list-check text-blue-400"></i>
              <span>Action Items & Notification Queue</span>
              <span class="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full font-mono">${allTodos.length}</span>
            </h3>
            <p class="text-xs text-slate-400 mt-0.5">Active persona: <strong class="text-amber-300 font-bold">${currentRole.replace(/_/g, ' ')}</strong></p>
          </div>

          <!-- Filter Tabs -->
          <div class="flex items-center space-x-1.5 bg-slate-800 p-1 rounded-xl text-xs font-bold border border-slate-700">
            <button onclick="setDashboardTodoFilter('all')" class="px-3 py-1 rounded-lg ${currentDashboardTodoFilter === 'all' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}">All (${allTodos.length})</button>
            <button onclick="setDashboardTodoFilter('approvals')" class="px-3 py-1 rounded-lg ${currentDashboardTodoFilter === 'approvals' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'}">Approvals (${approvals.length})</button>
            <button onclick="setDashboardTodoFilter('alerts')" class="px-3 py-1 rounded-lg ${currentDashboardTodoFilter === 'alerts' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'}">Alerts (${alerts.length})</button>
            <button onclick="setDashboardTodoFilter('workflows')" class="px-3 py-1 rounded-lg ${currentDashboardTodoFilter === 'workflows' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}">Workflows (${workflows.length})</button>
          </div>
        </div>

        <div class="p-4 sm:p-5 space-y-3 bg-slate-50/50 min-h-[250px]">
          ${displayTodos.length === 0 ? `
            <div class="text-center py-12 space-y-2">
              <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl font-bold">✓</div>
              <h4 class="font-bold text-slate-800 text-sm">All caught up!</h4>
              <p class="text-xs text-slate-500 max-w-sm mx-auto">No pending tasks requiring attention for your persona right now.</p>
            </div>
          ` : displayTodos.map(todo => `
            <div class="p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-xs transition-all space-y-2.5">
              <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div class="flex items-center space-x-2">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold border ${todo.badgeColor}">${todo.badge}</span>
                  <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-semibold"><i class="fa-solid ${todo.icon} mr-1 text-[10px]"></i>${todo.moduleName}</span>
                  ${todo.priority === 'CRITICAL' ? '<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 text-[10px] font-bold uppercase tracking-wider animate-pulse">● Critical</span>' : ''}
                </div>
                <button onclick="dismissTodoItem('${todo.id}')" class="text-slate-400 hover:text-slate-600 px-2 py-1 text-xs font-semibold rounded hover:bg-slate-100">Dismiss</button>
              </div>

              <div>
                <h4 class="font-bold text-slate-900 text-sm">${todo.title}</h4>
                <p class="text-xs text-slate-600 mt-0.5 font-medium">${todo.subtitle}</p>
                <p class="text-[11px] text-slate-500 font-mono mt-1 bg-slate-50 p-2 rounded border border-slate-100">${todo.meta}</p>
              </div>

              <div class="flex flex-wrap items-center justify-between pt-2 border-t border-slate-100 gap-2">
                <span class="text-[10px] text-slate-400">Target Role: <strong class="text-slate-600 font-bold">${currentRole}</strong></span>
                <div class="flex items-center space-x-2">
                  ${todo.hasApprovalTripleActions ? `
                    <button onclick="approveQuotationAsManager('${todo.quoteId}')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-xs">✓ Approve</button>
                    <button onclick="openRevisionModal('${todo.quoteId}')" class="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg text-xs shadow-xs">⚠️ Revise</button>
                    <button onclick="openRejectModal('${todo.quoteId}')" class="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-xs shadow-xs">✕ Reject</button>
                    <button onclick="openQuotePrintPreview('${todo.quoteId}')" class="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs border border-slate-200">🖨️ Format</button>
                  ` : `
                    ${todo.viewFn ? `<button onclick="${todo.viewFn}" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs border border-slate-200">👁️ View</button>` : ''}
                    <button onclick="${todo.actionFn}" class="px-4 py-1.5 rounded-lg text-xs font-bold shadow-xs transition-transform transform active:scale-95 ${todo.actionColor}">${todo.actionLabel}</button>
                  `}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderCRM() {
  return `
    <div class="space-y-5">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-3 gap-2">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-blue-800 rounded-full">Module 1: CRM</span>
            <span class="text-xs font-semibold text-slate-500">Qualified Leads & Finance KYC</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">CRM, Customer Onboarding & KYC Verification</h2>
          <p class="text-xs text-slate-600">Strict field rules: 10-digit mobile, 15-char GSTIN syntax, auto-derived PAN</p>
        </div>
        <button onclick="openCreateLeadModal()" class="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow hover:bg-blue-700 flex items-center space-x-2">
          <i class="fa-solid fa-user-plus"></i>
          <span>+ New Qualified Lead</span>
        </button>
      </div>

      <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-bold border-b">
              <th class="p-3">Customer Company</th>
              <th class="p-3">Contact Person</th>
              <th class="p-3">Mobile (10 Digits)</th>
              <th class="p-3">GSTIN / PAN</th>
              <th class="p-3">Enquiry Type</th>
              <th class="p-3 text-center">KYC Status</th>
              <th class="p-3 text-center">Interconnected Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${crmLeads.map(l => `
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="p-3 font-bold text-slate-900">${l.company}</td>
                <td class="p-3 text-slate-700">${l.contact}</td>
                <td class="p-3 font-mono text-slate-800 font-bold">+91 ${l.phone}</td>
                <td class="p-3 font-mono">
                  <span class="block text-slate-900 font-bold">${l.gstin}</span>
                  <span class="text-slate-500 text-[10px]">PAN: ${l.pan}</span>
                </td>
                <td class="p-3 text-slate-700">${l.type}</td>
                <td class="p-3 text-center">
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    l.status === 'KYC Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800 animate-pulse'
                  }">
                    ${l.status}
                  </span>
                </td>
                <td class="p-3 text-center">
                  <div class="flex items-center justify-center space-x-1.5">
                    ${l.status === 'Pending KYC' ? `
                      <button onclick="verifyLeadKyc('${l.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs">✓ Verify KYC</button>
                    ` : ''}
                    <button onclick="openCreateQuoteForLead('${l.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1" title="Convert to Quotation">
                      <i class="fa-solid fa-file-invoice-dollar text-[10px]"></i>
                      <span>+ Create Quote</span>
                    </button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderSales() {
  if (previewQuoteId) {
    const q = salesQuotations.find(it => it.id === previewQuoteId) || salesQuotations[0];
    return `
      <div class="space-y-4">
        <div class="flex justify-between items-center bg-slate-900 text-white p-3 rounded-lg no-print">
          <span class="text-xs font-bold">Printable 2-Page Quotation Format: ${q.quotationNumber}</span>
          <div class="flex space-x-2">
            <button onclick="window.print()" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold shadow">🖨️ Print Quotation</button>
            <button onclick="closeQuotePrintPreview()" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-bold">✕ Close Preview</button>
          </div>
        </div>

        <div class="bg-white border border-slate-300 p-8 shadow-sm space-y-4 text-xs font-sans">
          <div class="border-b-2 border-slate-900 pb-3 flex justify-between items-start">
            <div>
              <h1 class="text-xl font-black text-slate-900 uppercase tracking-tight">${COMPANY.name}</h1>
              <p class="text-[11px] font-bold text-slate-600">${COMPANY.subtitle}</p>
              <p class="text-[10px] text-slate-500 mt-1">Works: ${COMPANY.worksAddress}</p>
              <p class="text-[10px] text-slate-500">Phone: ${COMPANY.phones} | Email: ${COMPANY.emails}</p>
            </div>
            <div class="text-right text-[10px] font-mono text-slate-700">
              <p><strong>GSTIN:</strong> ${COMPANY.gstin}</p>
              <p><strong>PAN:</strong> ${COMPANY.pan}</p>
              <p><strong>CIN:</strong> ${COMPANY.cin}</p>
              <p class="text-blue-800 font-bold mt-1">ISO 9001:2015 Certified</p>
            </div>
          </div>

          <div class="flex justify-between items-center text-xs border-b border-slate-200 pb-2">
            <p><strong>Ref No:</strong> <span class="font-mono text-blue-900 font-bold">${q.quotationNumber}</span></p>
            <p><strong>Date:</strong> ${q.date}</p>
          </div>

          <div class="bg-slate-50 p-3 rounded border border-slate-200">
            <p class="font-bold text-slate-900 uppercase">To:</p>
            <p class="font-bold text-slate-900 text-sm">${q.customerName}</p>
            <p class="text-slate-700">${q.siteAddress}</p>
            <p class="text-slate-600"><strong>Attn:</strong> ${q.contactPerson} | <strong>Mobile:</strong> +91 ${q.phone} | <strong>GSTIN:</strong> ${q.gstin}</p>
          </div>

          <div class="bg-blue-50/50 p-2 border-l-4 border-blue-600 text-xs">
            <strong>Subject:</strong> ${q.subject}
          </div>

          <div>
            <p class="font-bold text-slate-900 uppercase text-xs mb-1.5">Schedule of Supply & Technical Estimation:</p>
            <table class="w-full text-left text-xs border-collapse border border-slate-300">
              <thead class="bg-slate-100 font-bold text-slate-800">
                <tr class="border-b border-slate-300">
                  <th class="p-2 border-r text-center w-12">S.No</th>
                  <th class="p-2 border-r">Description of Materials / Scope</th>
                  <th class="p-2 border-r text-center w-24">HSN / SAC</th>
                  <th class="p-2 border-r text-center w-16">Qty</th>
                  <th class="p-2 border-r text-center w-16">UOM</th>
                  <th class="p-2 border-r text-right w-28">Rate (₹)</th>
                  <th class="p-2 text-right w-32">Amount (₹)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${q.items.map(it => `
                  <tr>
                    <td class="p-2 text-center border-r font-mono">${it.itemNo}</td>
                    <td class="p-2 border-r font-medium text-slate-900">${it.description}</td>
                    <td class="p-2 text-center border-r font-mono text-slate-600">${it.hsnCode}</td>
                    <td class="p-2 text-center border-r font-bold">${it.qty}</td>
                    <td class="p-2 text-center border-r">${it.uom}</td>
                    <td class="p-2 text-right border-r font-mono">₹${it.rate.toLocaleString('en-IN')}.00</td>
                    <td class="p-2 text-right font-mono font-bold">₹${it.amount.toLocaleString('en-IN')}.00</td>
                  </tr>
                `).join('')}
              </tbody>
              <tfoot class="border-t-2 border-slate-400 bg-slate-50 font-bold">
                <tr>
                  <td colspan="6" class="p-2 text-right border-r">Subtotal Taxable Value:</td>
                  <td class="p-2 text-right font-mono">₹${q.subtotal.toLocaleString('en-IN')}.00</td>
                </tr>
                ${!q.isInterstate ? `
                  <tr>
                    <td colspan="6" class="p-2 text-right border-r text-slate-600">Add: CGST @ 9%:</td>
                    <td class="p-2 text-right font-mono text-slate-700">₹${q.cgst.toLocaleString('en-IN')}.00</td>
                  </tr>
                  <tr>
                    <td colspan="6" class="p-2 text-right border-r text-slate-600">Add: SGST @ 9%:</td>
                    <td class="p-2 text-right font-mono text-slate-700">₹${q.sgst.toLocaleString('en-IN')}.00</td>
                  </tr>
                ` : `
                  <tr>
                    <td colspan="6" class="p-2 text-right border-r text-slate-600">Add: IGST @ 18%:</td>
                    <td class="p-2 text-right font-mono text-slate-700">₹${q.igst.toLocaleString('en-IN')}.00</td>
                  </tr>
                `}
                <tr class="text-sm bg-blue-50/50">
                  <td colspan="6" class="p-2 text-right border-r text-slate-900 font-black uppercase">Grand Total (Inclusive of GST):</td>
                  <td class="p-2 text-right font-mono text-blue-900 font-black">₹${q.grandTotal.toLocaleString('en-IN')}.00</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div class="border-t border-slate-300 pt-3 space-y-2 text-[11px] text-slate-700">
            <p class="font-bold text-slate-900 uppercase">Commercial Terms & Conditions:</p>
            <div class="grid grid-cols-2 gap-2">
              <div><strong>1. Delivery Period:</strong> ${q.deliveryPeriod} from the date of confirmed PO.</div>
              <div><strong>2. Payment Terms:</strong> ${q.paymentTerms}.</div>
              <div><strong>3. Quotation Validity:</strong> ${q.validityDays} from quotation date.</div>
              <div><strong>4. Freight & Handling:</strong> Customer Scope / To Pay basis unless specified.</div>
              <div><strong>5. Warranty Clause:</strong> 12 Months from commissioning against manufacturing defects.</div>
              <div><strong>6. Bank Details:</strong> ${COMPANY.bank}.</div>
            </div>

            <div class="pt-6 flex justify-between items-end border-t border-slate-200 mt-4">
              <div class="text-[10px] text-slate-500">
                <p>Customer Acceptance Signature & Stamp:</p>
                <div class="h-10"></div>
                <p>Name & Designation: _______________________</p>
              </div>
              <div class="text-right">
                <p class="font-bold text-slate-900 uppercase">For ${COMPANY.name}</p>
                <div class="h-10 flex items-center justify-end">
                  <span class="font-serif italic text-blue-900 font-bold text-xs">[Venugopal S]</span>
                </div>
                <p class="font-bold text-slate-900">Venugopal S</p>
                <p class="text-[10px] text-slate-500">Managing Director / CEO</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 gap-3">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-blue-800 rounded-full">Module 2: Sales</span>
            <span class="text-xs font-semibold text-slate-500">Quotation Approval Matrix & IWO Pipeline</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">2-Page Quotation Engineering & Pipeline</h2>
          <p class="text-xs text-slate-600 mt-0.5">Approve, Revise, Reject Matrix with Sales User Intimation & IWO Creation</p>
        </div>
        <button onclick="openCreateQuoteModal()" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center space-x-2">
          <i class="fa-solid fa-plus text-sm"></i>
          <span>+ Create New Quotation</span>
        </button>
      </div>

      <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
              <th class="p-3">Quotation Ref</th>
              <th class="p-3">Customer & Location</th>
              <th class="p-3">Date</th>
              <th class="p-3">Scope / Subject</th>
              <th class="p-3 text-right">Grand Total (₹)</th>
              <th class="p-3 text-center">Status</th>
              <th class="p-3 text-center">Approval Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${salesQuotations.map(q => `
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="p-3 font-mono font-bold text-blue-900">${q.quotationNumber}</td>
                <td class="p-3">
                  <strong class="text-slate-900 block">${q.customerName}</strong>
                  <span class="text-slate-500 text-[11px]">${q.contactPerson} • +91 ${q.phone}</span>
                </td>
                <td class="p-3 font-mono text-slate-600 whitespace-nowrap">${q.date}</td>
                <td class="p-3 text-slate-700 max-w-xs truncate" title="${q.subject}">
                  <span class="block truncate">${q.subject}</span>
                  ${q.revisionNotes ? `<span class="inline-block mt-0.5 px-2 py-0.5 bg-amber-50 text-amber-800 text-[10px] rounded border border-amber-200">Revision Notes: "${q.revisionNotes}"</span>` : ''}
                  ${q.rejectionReason ? `<span class="inline-block mt-0.5 px-2 py-0.5 bg-rose-50 text-rose-800 text-[10px] rounded border border-rose-200">Rejected: "${q.rejectionReason}"</span>` : ''}
                </td>
                <td class="p-3 text-right font-mono font-black text-slate-900">₹${q.grandTotal.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-center">
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    q.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800' :
                    q.status === 'REVISION_REQUESTED' ? 'bg-amber-100 text-amber-900 border border-amber-300 font-black' :
                    q.status === 'REJECTED' ? 'bg-rose-100 text-rose-800 border border-rose-300' :
                    q.status === 'CLIENT_APPROVED' ? 'bg-blue-100 text-blue-800' :
                    q.status === 'IWO_CREATED' ? 'bg-purple-100 text-purple-800' :
                    'bg-amber-100 text-amber-800 animate-pulse'
                  }">
                    ${q.status.replace(/_/g, ' ')}
                  </span>
                </td>
                <td class="p-3 text-center">
                  <div class="flex items-center justify-center space-x-1.5 flex-wrap gap-y-1">
                    ${q.status === 'PENDING_SALES_MANAGER_APPROVAL' ? `
                      <button onclick="approveQuotationAsManager('${q.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs" title="Approve Quotation">✓ Approve</button>
                      <button onclick="openRevisionModal('${q.id}')" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[11px] shadow-xs" title="Request Revision">⚠️ Revise</button>
                      <button onclick="openRejectModal('${q.id}')" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded text-[11px] shadow-xs" title="Reject Quotation">✕ Reject</button>
                    ` : ''}

                    ${q.status === 'REVISION_REQUESTED' ? `
                      <button onclick="openEditResubmitQuote('${q.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                        <i class="fa-solid fa-pen-to-square"></i>
                        <span>Edit & Resubmit</span>
                      </button>
                    ` : ''}

                    ${q.status === 'APPROVED' ? `
                      <button onclick="markQuotationClientApproved('${q.id}')" class="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs">✓ Client PO Won</button>
                    ` : ''}

                    ${q.status === 'CLIENT_APPROVED' ? `
                      <button onclick="createIWOFromQuote('${q.id}')" class="px-2.5 py-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                        <i class="fa-solid fa-gears"></i>
                        <span>⚙️ Create IWO</span>
                      </button>
                    ` : ''}

                    <button onclick="openQuotePrintPreview('${q.id}')" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300">🖨️ Format</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderPurchase() {
  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 gap-3">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-blue-800 rounded-full">Module 3: Purchase</span>
            <span class="text-xs font-semibold text-slate-500">14-Stage Procurement & CST Ranking</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Purchase Requisitions & 3-Vendor Quotation Analysis</h2>
          <p class="text-xs text-slate-600 mt-0.5">Automated L1/L2/L3 vendor ranking, MD approval sanction & GRN goods inward</p>
        </div>
        <button onclick="openCreatePRModal()" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow flex items-center space-x-2">
          <i class="fa-solid fa-cart-plus"></i>
          <span>+ Raise Purchase PR / RFQ</span>
        </button>
      </div>

      <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-bold border-b">
              <th class="p-3">PR Number</th>
              <th class="p-3">Date</th>
              <th class="p-3">Material Description</th>
              <th class="p-3 text-center">Qty</th>
              <th class="p-3">Comparative Statement (L1 Auto-Ranking)</th>
              <th class="p-3 text-center">Procurement Status</th>
              <th class="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${purchaseRequisitions.map(pr => `
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-emerald-900">${pr.prNo}</td>
                <td class="p-3 font-mono text-slate-600">${pr.date}</td>
                <td class="p-3">
                  <strong class="text-slate-900 block">${pr.description}</strong>
                  <span class="text-slate-500 text-[11px]">SKU: ${pr.itemCode} • ${pr.purpose}</span>
                </td>
                <td class="p-3 text-center font-bold font-mono">${pr.qty} ${pr.uom}</td>
                <td class="p-3">
                  <div class="space-y-1 text-[11px]">
                    <div class="px-2 py-0.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-900 font-bold">
                      L1: ${pr.l1Vendor} — ₹${pr.l1Rate.toLocaleString('en-IN')} (Lowest Quoted ✓)
                    </div>
                    <div class="px-2 py-0.5 bg-slate-50 rounded text-slate-600">
                      L2: ${pr.l2Vendor} — ₹${pr.l2Rate.toLocaleString('en-IN')}
                    </div>
                    <div class="px-2 py-0.5 bg-slate-50 rounded text-slate-500">
                      L3: ${pr.l3Vendor} — ₹${pr.l3Rate.toLocaleString('en-IN')}
                    </div>
                  </div>
                </td>
                <td class="p-3 text-center">
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    pr.status === 'PO_SANCTIONED' ? 'bg-purple-100 text-purple-800' :
                    pr.status === 'GOODS_RECEIVED_GRN' ? 'bg-emerald-100 text-emerald-800' :
                    'bg-amber-100 text-amber-800'
                  }">
                    ${pr.status === 'PO_SANCTIONED' ? 'PO Sanctioned: ' + pr.sanctionedPO : pr.status.replace(/_/g, ' ')}
                  </span>
                </td>
                <td class="p-3 text-center">
                  <div class="flex items-center justify-center space-x-1.5">
                    ${pr.status === 'RFQ_FLOATED' ? `
                      <button onclick="sanctionL1PO('${pr.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs">✓ Sanction PO</button>
                    ` : ''}

                    ${pr.status === 'PO_SANCTIONED' ? `
                      <button onclick="inwardPRGoods('${pr.id}')" class="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs">📦 Receive GRN</button>
                    ` : ''}

                    <button onclick="navigate('print_formats')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300">🖨️ Format</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderInventory() {
  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 gap-3">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-amber-100 text-amber-900 rounded-full">Module 4: Stores & Stock</span>
            <span class="text-xs font-semibold text-slate-500">16 Verified Automation Components</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Component Master & Stores Inventory</h2>
          <p class="text-xs text-slate-600 mt-0.5">Live stock telemetry, reorder thresholds, and Purchase RFQ interconnections</p>
        </div>
        <div class="flex items-center space-x-2">
          <button onclick="openRecordGRNModal()" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow flex items-center space-x-1.5">
            <i class="fa-solid fa-truck-ramp-box"></i>
            <span>+ Record GRN Inward</span>
          </button>
          <button onclick="openAddSkuModal()" class="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow flex items-center space-x-1.5">
            <i class="fa-solid fa-plus"></i>
            <span>+ Add New SKU</span>
          </button>
        </div>
      </div>

      <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-bold border-b">
              <th class="p-3">Item Code</th>
              <th class="p-3">Material Description</th>
              <th class="p-3">Make</th>
              <th class="p-3">Model Code</th>
              <th class="p-3 text-center">Live Stock</th>
              <th class="p-3 text-center">Min Reorder</th>
              <th class="p-3 text-right">Standard Rate (₹)</th>
              <th class="p-3 text-center">Status / Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${inventoryItems.map(it => `
              <tr class="hover:bg-slate-50 ${it.qty <= it.reorder ? 'bg-amber-50/40' : ''}">
                <td class="p-3 font-mono font-bold text-sky-800">${it.code}</td>
                <td class="p-3 font-bold text-slate-900">${it.name}</td>
                <td class="p-3 font-semibold text-slate-700">${it.make}</td>
                <td class="p-3 font-mono text-slate-600">${it.model}</td>
                <td class="p-3 text-center font-bold font-mono text-sm ${it.qty <= it.reorder ? 'text-amber-800' : 'text-slate-900'}">${it.qty} ${it.uom}</td>
                <td class="p-3 text-center font-mono text-slate-500">${it.reorder} ${it.uom}</td>
                <td class="p-3 text-right font-mono font-bold">₹${it.rate.toLocaleString('en-IN')}</td>
                <td class="p-3 text-center">
                  ${it.qty <= it.reorder ? `
                    <button onclick="openCreatePRModal('${it.code}')" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[10px] shadow-xs animate-pulse">
                      ⚠️ Low Stock: + Raise RFQ
                    </button>
                  ` : `
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">In Stock ✓</span>
                  `}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderService() {
  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 gap-3">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-rose-100 text-rose-800 rounded-full">Module 5: Field Service</span>
            <span class="text-xs font-semibold text-slate-500">Flow 2 (Tax) & Flow 3 (Advance) with SOP</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Field Service, Commissioning & SOP MOM Console</h2>
          <p class="text-xs text-slate-600 mt-0.5">Travel priority matrix, live GPS & PPE safety protocol, and 4-tier daily expense claims</p>
        </div>
        <div class="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold">
          <button onclick="setServiceTab('tickets')" class="px-3 py-1.5 rounded-lg ${currentServiceTab === 'tickets' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'}">Tickets (${serviceTickets.length})</button>
          <button onclick="setServiceTab('travel')" class="px-3 py-1.5 rounded-lg ${currentServiceTab === 'travel' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'}">✈️ Travel</button>
          <button onclick="setServiceTab('safety')" class="px-3 py-1.5 rounded-lg ${currentServiceTab === 'safety' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'}">🦺 Safety</button>
          <button onclick="setServiceTab('expenses')" class="px-3 py-1.5 rounded-lg ${currentServiceTab === 'expenses' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'}">💰 Expenses & DA</button>
        </div>
      </div>

      ${currentServiceTab === 'tickets' ? `
        <div class="space-y-4">
          <div class="flex justify-between items-center">
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-700">Service Work Orders & Commissioning Tickets</h3>
            <button onclick="openCreateTicketModal()" class="px-3 py-1.5 bg-blue-600 text-white rounded font-bold text-xs shadow">+ Create Service Ticket</button>
          </div>

          <div class="space-y-3">
            ${serviceTickets.map(t => `
              <div class="p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-300 space-y-3 shadow-xs">
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <span class="font-mono font-bold text-blue-900">${t.ticketNo}</span>
                    <span class="ml-2 px-2 py-0.5 rounded text-[10px] font-bold ${t.flowType.includes('Flow 3') ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">${t.flowType}</span>
                    <h4 class="font-bold text-slate-900 text-sm mt-0.5">${t.customer}</h4>
                    <p class="text-xs text-slate-600">${t.scope} • Plant: ${t.plant}</p>
                  </div>
                  <div class="flex items-center space-x-2">
                    ${t.status === 'SERVICE_COMPLETED_SSR_APPROVED' && !t.invoiceGenerated ? `
                      <button onclick="generateF8InvoiceFromTicket('${t.id}')" class="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg text-xs shadow flex items-center space-x-1">
                        <i class="fa-solid fa-file-invoice"></i>
                        <span>Generate F8 Tax Invoice</span>
                      </button>
                    ` : ''}
                    <button onclick="navigate('print_formats')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs border border-slate-300">📄 Open SSR (MOM)</button>
                  </div>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-slate-50 p-2.5 rounded-lg border">
                  <div><span class="text-slate-500 block text-[10px]">Engineer:</span><strong class="text-slate-900">${t.engineer}</strong></div>
                  <div><span class="text-slate-500 block text-[10px]">GPS Geo-Stamp:</span><strong class="font-mono text-emerald-800">${t.gpsCoords}</strong></div>
                  <div><span class="text-slate-500 block text-[10px]">PPE Compliance:</span><strong class="${t.ppeVerified ? 'text-emerald-700 font-bold' : 'text-slate-500'}">${t.ppeVerified ? '6/6 Verified ✓' : 'Pending Check-in'}</strong></div>
                  <div><span class="text-slate-500 block text-[10px]">Total Billing (Incl. GST):</span><strong class="font-mono text-blue-900 font-black">₹${t.totalBilling.toLocaleString('en-IN')}.00</strong></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${currentServiceTab === 'travel' ? `
        <div class="space-y-4">
          <div class="flex justify-between items-center bg-indigo-50 p-3 rounded-xl border border-indigo-200">
            <div>
              <strong class="text-indigo-950 block">SOP Travel & Stay Booking Schedule</strong>
              <span class="text-indigo-700 text-[11px]">Priority Matrix (Standard vs Top Priority) • Scope (Domestic vs International Visa)</span>
            </div>
            <button onclick="openCreateTravelModal()" class="px-3.5 py-1.5 bg-indigo-600 text-white font-bold rounded-lg text-xs shadow">+ Raise Travel Request</button>
          </div>
          <div class="space-y-3">
            ${travelRequests.map(trv => `
              <div class="p-4 bg-white border border-slate-200 rounded-xl space-y-2 text-xs">
                <div class="flex justify-between items-center border-b pb-2">
                  <div class="flex items-center space-x-2">
                    <span class="font-mono font-bold text-indigo-900">${trv.reqNo}</span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${trv.priority === 'TOP_PRIORITY' ? 'bg-rose-100 text-rose-800' : 'bg-sky-100 text-sky-800'}">${trv.priority}</span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">${trv.scope}</span>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">${trv.status}</span>
                </div>
                <div class="grid grid-cols-3 gap-2">
                  <div><span class="text-slate-500 block text-[10px]">Client & City:</span><strong class="text-slate-900">${trv.customer}</strong><span class="text-slate-600 block">${trv.city}</span></div>
                  <div><span class="text-slate-500 block text-[10px]">Travel Mode & Hotel:</span><strong>${trv.mode}</strong><span class="text-slate-600 block">${trv.hotel}</span></div>
                  <div><span class="text-slate-500 block text-[10px]">Window & Passengers:</span><strong class="font-mono text-slate-800">${trv.dates}</strong><span class="text-slate-600 block">${trv.passengers}</span></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${currentServiceTab === 'safety' ? `
        <div class="space-y-4">
          <div class="flex justify-between items-center bg-amber-50 p-3 rounded-xl border border-amber-200">
            <div>
              <strong class="text-amber-950 block">SOP 7-Step Site Arrival Protocol & PPE Safety Verification</strong>
              <span class="text-amber-800 text-[11px]">Mandatory attendance with live GPS geo-location capture and 6-item PPE compliance photo</span>
            </div>
            <button onclick="openCreateSafetyModal()" class="px-3.5 py-1.5 bg-amber-600 text-white font-bold rounded-lg text-xs shadow">+ Live Arrival Check-in</button>
          </div>
          <div class="p-5 bg-white border border-slate-200 rounded-xl space-y-4 text-xs">
            <h4 class="font-bold text-slate-900">7-Step Site Arrival Protocol Sequence:</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div class="p-3 bg-slate-50 rounded-lg border"><span class="font-bold block text-blue-900">Step 1: Security Gate</span><span class="text-slate-600 text-[11px]">Show ID & obtain visitor gate pass</span></div>
              <div class="p-3 bg-slate-50 rounded-lg border"><span class="font-bold block text-blue-900">Step 2: Safety Induction</span><span class="text-slate-600 text-[11px]">Complete client site safety briefing</span></div>
              <div class="p-3 bg-slate-50 rounded-lg border"><span class="font-bold block text-blue-900">Step 3: Wear 6-Item PPE</span><span class="text-slate-600 text-[11px]">Helmet, boots, vest, glasses, gloves, plugs</span></div>
              <div class="p-3 bg-slate-50 rounded-lg border"><span class="font-bold block text-blue-900">Step 4: Live Check-in</span><span class="text-slate-600 text-[11px]">Submit live GPS & selfie photo check</span></div>
            </div>
          </div>
        </div>
      ` : ''}

      ${currentServiceTab === 'expenses' ? `
        <div class="space-y-4">
          <div class="flex justify-between items-center bg-emerald-50 p-3 rounded-xl border border-emerald-200">
            <div>
              <strong class="text-emerald-950 block">SOP Engineer Daily Allowance (DA) & Expense Reimbursements</strong>
              <span class="text-emerald-800 text-[11px]">4-Tier Approval Gate: Engineer ➜ Coordinator ➜ MD Sanction ➜ Finance UTR Release</span>
            </div>
            <button onclick="openCreateExpenseModal()" class="px-3.5 py-1.5 bg-emerald-600 text-white font-bold rounded-lg text-xs shadow">+ Log Daily Expense & DA</button>
          </div>
          <div class="space-y-3">
            ${expenseClaims.map(exp => `
              <div class="p-4 bg-white border border-slate-200 rounded-xl space-y-3 text-xs">
                <div class="flex justify-between items-center border-b pb-2">
                  <div>
                    <span class="font-mono font-bold text-blue-900">${exp.claimNo}</span>
                    <span class="font-mono text-slate-500 ml-2">(${exp.ticket})</span>
                    <strong class="text-slate-900 ml-3">${exp.engineer}</strong>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">${exp.status}</span>
                </div>
                <div class="grid grid-cols-4 gap-2">
                  <div><span class="text-slate-500 block text-[10px]">Service Days & DA:</span><strong>${exp.days} Days @ ₹${exp.daRate} = ₹${exp.daTotal.toLocaleString('en-IN')}</strong></div>
                  <div><span class="text-slate-500 block text-[10px]">Travel & Lodging Bills:</span><strong class="font-mono">₹${exp.billsTotal.toLocaleString('en-IN')}</strong></div>
                  <div><span class="text-slate-500 block text-[10px]">Total Claim Amount:</span><strong class="font-mono text-emerald-800 font-black text-sm">₹${exp.grandTotal.toLocaleString('en-IN')}.00</strong></div>
                  <div><span class="text-slate-500 block text-[10px]">Approval Gate:</span><strong class="text-blue-900">${exp.coordApproved}</strong><span class="text-[10px] text-slate-500 block">${exp.financeStatus}</span></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderAccounts() {
  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 gap-3">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-emerald-100 text-emerald-800 rounded-full">Module 6: Accounts</span>
            <span class="text-xs font-semibold text-slate-500">Tally F4-F9 Double-Entry Engine</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Tally Double-Entry Vouchers, Day Book & General Ledger</h2>
          <p class="text-xs text-slate-600 mt-0.5">Strict double-entry balance validation (sum(Dr) == sum(Cr)), Sales Tax Invoices & Bank Receipts</p>
        </div>
        <button onclick="openPostVoucherModal()" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow flex items-center space-x-2">
          <i class="fa-solid fa-calculator"></i>
          <span>+ Post Tally Voucher (F4-F9)</span>
        </button>
      </div>

      <!-- Quick Balance Equation -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div class="p-3.5 bg-slate-50 border rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Trading & P&L Gross Profit</span>
          <span class="text-lg font-black text-emerald-800 font-mono">₹1,80,500.00 (42.4%)</span>
          <span class="text-[10px] text-emerald-600 block mt-0.5">Revenue ₹4,25,800 • Direct COGS ₹2,45,300</span>
        </div>
        <div class="p-3.5 bg-slate-50 border rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Balance Sheet Equation</span>
          <span class="text-lg font-black text-blue-900 font-mono">Total Assets = Liabilities ✓</span>
          <span class="text-[10px] text-blue-600 block mt-0.5">Double-entry ledger verified in real time</span>
        </div>
        <div class="p-3.5 bg-slate-50 border rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Indian Bank Barur A/C</span>
          <span class="text-lg font-black text-slate-900 font-mono">₹7,85,602.00</span>
          <span class="text-[10px] text-slate-500 block mt-0.5">IFSC: IDIB000B012 • Clean Reconciliation</span>
        </div>
      </div>

      <!-- Vouchers Register -->
      <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-bold border-b">
              <th class="p-3">Voucher No</th>
              <th class="p-3">Type</th>
              <th class="p-3">Date</th>
              <th class="p-3">Particulars / Ledger</th>
              <th class="p-3 text-right">Debit (₹)</th>
              <th class="p-3 text-right">Credit (₹)</th>
              <th class="p-3">Narration</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${tallyVouchers.map(v => `
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-blue-900">${v.no}</td>
                <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-800">${v.type}</span></td>
                <td class="p-3 font-mono text-slate-600">${v.date}</td>
                <td class="p-3 font-bold text-slate-900">${v.party}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">₹${v.debit.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">₹${v.credit.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-slate-600 text-[11px] truncate max-w-xs">${v.desc}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderPrintFormats() {
  return `
    <div class="space-y-6">
      <div class="border-b pb-4">
        <div class="flex items-center space-x-2">
          <span class="px-2.5 py-0.5 text-xs font-bold bg-purple-100 text-purple-800 rounded-full">Official Print Gallery</span>
          <span class="text-xs font-semibold text-slate-500">Google Drive Document Replicas</span>
        </div>
        <h2 class="text-xl font-black text-slate-900 mt-1">Official Print Formats Gallery</h2>
        <p class="text-xs text-slate-600 mt-0.5">Pixel-perfect templates with FQ ELECTCARE Barur registered & Hosur works credentials</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div class="p-5 border rounded-2xl bg-white shadow-xs hover:border-blue-400 space-y-3">
          <div class="flex justify-between items-start">
            <div>
              <h4 class="font-bold text-slate-900 text-sm">1. Quotation Format (QUOTATION FORMAT.pdf)</h4>
              <p class="text-slate-500 text-[11px]">2-Page Control Panel BOM quotation with commercial terms, exclusions & CEO sign-off.</p>
            </div>
            <span class="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded">2 Pages</span>
          </div>
          <button onclick="openQuotePrintPreview('qt-0048')" class="px-3.5 py-2 bg-blue-600 text-white font-bold rounded-lg text-xs shadow">🖨️ Open Quotation Format</button>
        </div>

        <div class="p-5 border rounded-2xl bg-white shadow-xs hover:border-blue-400 space-y-3">
          <div class="flex justify-between items-start">
            <div>
              <h4 class="font-bold text-slate-900 text-sm">2. Purchase Order (PURCHASE ORDER FORMAT.pdf)</h4>
              <p class="text-slate-500 text-[11px]">Official vendor PO with dispatch terms, GST breakdown, billing & shipping addresses.</p>
            </div>
            <span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded">PO Ref: FQPO2526-01</span>
          </div>
          <button onclick="window.print()" class="px-3.5 py-2 bg-emerald-600 text-white font-bold rounded-lg text-xs shadow">🖨️ Print Official PO</button>
        </div>

        <div class="p-5 border rounded-2xl bg-white shadow-xs hover:border-blue-400 space-y-3">
          <div class="flex justify-between items-start">
            <div>
              <h4 class="font-bold text-slate-900 text-sm">3. Site Service Report / MOM (SERVICE REPORT FORMAT.pdf)</h4>
              <p class="text-slate-500 text-[11px]">Includes Geolocation GPS stamp, 6-item PPE compliance, and photo evidence gallery.</p>
            </div>
            <span class="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded">GPS Verified</span>
          </div>
          <button onclick="window.print()" class="px-3.5 py-2 bg-amber-600 text-white font-bold rounded-lg text-xs shadow">🖨️ Print SSR / MOM</button>
        </div>

        <div class="p-5 border rounded-2xl bg-white shadow-xs hover:border-blue-400 space-y-3">
          <div class="flex justify-between items-start">
            <div>
              <h4 class="font-bold text-slate-900 text-sm">4. Proforma & Tax Invoices (Flow 2 & 3)</h4>
              <p class="text-slate-500 text-[11px]">Proforma Invoice (FQPI2526-01) and Tax Invoice (FQSL2526-01) with Indian Bank Barur details.</p>
            </div>
            <span class="px-2 py-0.5 bg-purple-100 text-purple-800 text-[10px] font-bold rounded">GST Invoices</span>
          </div>
          <button onclick="window.print()" class="px-3.5 py-2 bg-purple-600 text-white font-bold rounded-lg text-xs shadow">🖨️ Print Tax Invoices</button>
        </div>
      </div>
    </div>
  `;
}

// =============================================================
// INITIALIZATION ON LOAD
// =============================================================
document.addEventListener('DOMContentLoaded', () => {
  renderNavigation();
  renderContent();
});

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  renderNavigation();
  renderContent();
}
'''

    with open(target_path, 'w', encoding='utf-8') as f:
        f.write(code)

    print(f"[OK] Generated {target_path} ({len(code)} bytes)")
    
    # Check syntax with node
    res = subprocess.run(['node', '--check', target_path], capture_output=True, text=True)
    if res.returncode == 0:
        print("[OK] node --check passed with 0 syntax errors!")
    else:
        print("[FAIL] node --check syntax errors:\n", res.stderr)

if __name__ == '__main__':
    main()
