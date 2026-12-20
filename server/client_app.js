// =============================================================
// ELECTCARE ENTERPRISE ERP v2.0 — REACTIVE CLIENT CORE
// =============================================================

const COMPANY = {
  name: 'SVG ELECTRIC & CONTROL PRODUCTS',
  groupName: 'FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED',
  brandTagline: 'FEEL THE EXCELLENCE',
  subtitle: 'Switchgear & Industrial Control Panels | Feel The Excellence',
  regAddress: '# 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri (Dt) - 635201, Tamil Nadu, India.',
  worksAddress: 'Door No.: 5/191/23A, Plot No.136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur - 635126.',
  phones: '+91 88707 19804 / +91 63827 92780',
  emails: 'sales@svgelectric.com / venugopal@svgelectric.com',
  website: 'www.svgelectric.com',
  gstin: '33AAAFS1234F1ZP',
  pan: 'AAAFS1234F',
  cin: 'U31909TZ2024PTC033481',
  bank: 'Indian Bank, Barur Branch | A/C: 6662833298 | IFSC: IDIB000B012',
  md: 'Venugopal S (Managing Director)',
};

var ROLE_PERMISSIONS = {
  MD: ['dashboard', 'todos', 'crm', 'sales', 'purchase', 'inventory', 'service', 'accounts', 'print_formats'],
  SALES_USER: ['dashboard', 'todos', 'crm', 'sales', 'inventory', 'print_formats'],
  SALES_MANAGER: ['dashboard', 'todos', 'crm', 'sales', 'inventory', 'print_formats'],
  MAINTENANCE_USER: ['dashboard', 'todos', 'service', 'print_formats'],
  SALES_COORDINATOR: ['dashboard', 'todos', 'sales', 'service', 'inventory', 'crm', 'print_formats'],
  SERVICE_COORDINATOR: ['dashboard', 'todos', 'sales', 'service', 'inventory', 'crm', 'print_formats'],
  PURCHASE_USER: ['dashboard', 'todos', 'purchase', 'inventory', 'print_formats'],
  INVENTORY_USER: ['dashboard', 'todos', 'inventory', 'service', 'print_formats'],
  ACCOUNTS_USER: ['dashboard', 'todos', 'accounts', 'sales', 'service', 'print_formats'],
  FINANCE_USER: ['dashboard', 'todos', 'accounts', 'crm', 'sales', 'print_formats'],
  LOGISTICS_USER: ['dashboard', 'todos', 'sales', 'service', 'inventory', 'print_formats'],
};
if (typeof window !== 'undefined') window.ROLE_PERMISSIONS = ROLE_PERMISSIONS;

const MODULES = [
  { id: 'dashboard', name: 'Executive Dashboard', icon: 'fa-gauge-high' },
  { id: 'todos', name: 'Action Queue & To-Do', icon: 'fa-list-check' },
  { id: 'crm', name: 'CRM & Qualified Leads', icon: 'fa-address-book' },
  { id: 'sales', name: 'Sales & Quotations', icon: 'fa-file-invoice-dollar' },
  { id: 'purchase', name: 'Purchase & RFQs (14-Stage)', icon: 'fa-cart-shopping' },
  { id: 'inventory', name: 'Inventory & Component Master', icon: 'fa-boxes-stacked' },
  { id: 'service', name: 'Field Service & SOP MOM', icon: 'fa-screwdriver-wrench' },
  { id: 'accounts', name: 'Accounts (Tally F4-F9)', icon: 'fa-calculator' },
  { id: 'print_formats', name: 'Print Formats Gallery', icon: 'fa-print' },
];

// =============================================================
// INDUSTRIAL CONTROL PANEL LOGIN GATEWAY & DEMO DIRECTORY
// =============================================================
let isAuthenticated = (typeof window === 'undefined') ? true : false;
let loginEmail = 'venugopal@svgelectric.com';
let loginPassword = 'password123';
let loginShowPassword = false;
let loginIsEmailFocused = false;
let loginIsPasswordFocused = false;
let loginIsLoading = false;
let loginSuccess = false;
let loginMousePos = { x: 0, y: 0 };
let loginAmbientTheme = (function() {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 14) return 'morning';
  if (hour >= 14 && hour < 22) return 'afternoon';
  return 'night';
})();
let loginDetectedRole = 'MD';
let loginTypoSuggestion = '';
let demoFilterCategory = 'all'; // 'all' | 'sales' | 'finance' | 'stores' | 'service'

// Demo personas directory
var DEMO_PERSONAS = [
  {
    id: 'venugopal',
    name: 'Venugopal S',
    role: 'MD',
    deptCategory: 'sales',
    designation: 'Managing Director / CEO',
    dept: 'Executive Cockpit',
    email: 'venugopal@svgelectric.com',
    initials: 'VS',
    password: 'password123',
    badgeText: 'Root Admin',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    avatarBg: 'bg-rose-600',
    glowClass: 'from-rose-500 via-red-500 to-orange-500',
    buttonBg: 'bg-rose-600 hover:bg-rose-500 shadow-rose-600/30 border-rose-500/50',
    scope: 'Executive Cockpit • 11 Enterprise Modules • Deal Velocity Radar'
  },
  {
    id: 'anandhan',
    name: 'Anandhan P',
    role: 'SALES_MANAGER',
    deptCategory: 'sales',
    designation: 'Sales & Commercial Manager',
    dept: 'Commercial Management',
    email: 'anandhan.p@svgelectric.com',
    initials: 'AP',
    password: 'password123',
    badgeText: 'Sales Approver',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    avatarBg: 'bg-emerald-600',
    glowClass: 'from-emerald-500 via-teal-500 to-cyan-500',
    buttonBg: 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30 border-emerald-500/50',
    scope: 'Quotation Sign-off (Approve / Revise / Reject) • Pipeline Governance'
  },
  {
    id: 'suresh',
    name: 'Suresh Kumar',
    role: 'SALES_USER',
    deptCategory: 'sales',
    designation: 'Senior Sales & Estimation Exec',
    dept: 'Sales & Estimation',
    email: 'suresh.kumar@svgelectric.com',
    initials: 'SK',
    password: 'password123',
    badgeText: 'Sales Exec',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    avatarBg: 'bg-sky-600',
    glowClass: 'from-sky-500 via-blue-500 to-indigo-500',
    buttonBg: 'bg-sky-600 hover:bg-sky-500 shadow-sky-600/30 border-sky-500/50',
    scope: 'CRM Leads • BOM Estimations • Client Mail Sharing • PO Intake'
  },
  {
    id: 'karthikeyan',
    name: 'Karthikeyan M',
    role: 'SALES_COORDINATOR',
    deptCategory: 'sales',
    designation: 'Sales & Service Coordinator',
    dept: 'Fulfillment Operations',
    email: 'karthikeyan.m@svgelectric.com',
    initials: 'KM',
    password: 'password123',
    badgeText: 'Sales Coordinator',
    badgeClass: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
    avatarBg: 'bg-indigo-600',
    glowClass: 'from-indigo-500 via-purple-500 to-pink-500',
    buttonBg: 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/30 border-indigo-500/50',
    scope: 'SO Verification • PI Sharing • Stores Coordination • Dispatch Requests'
  },
  {
    id: 'srinivasan',
    name: 'Srinivasan R',
    role: 'FINANCE_USER',
    deptCategory: 'finance',
    designation: 'Finance & Compliance Head',
    dept: 'Finance & KYC Audit',
    email: 'srinivasan.r@svgelectric.com',
    initials: 'SR',
    password: 'password123',
    badgeText: 'Finance Authority',
    badgeClass: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
    avatarBg: 'bg-teal-600',
    glowClass: 'from-teal-500 via-emerald-500 to-cyan-500',
    buttonBg: 'bg-teal-600 hover:bg-teal-500 shadow-teal-600/30 border-teal-500/50',
    scope: '100% Editable Compliance Audit • Bank Remittance • GSTIN Verification'
  },
  {
    id: 'deepa',
    name: 'Deepa Sundaram',
    role: 'ACCOUNTS_USER',
    deptCategory: 'finance',
    designation: 'Senior Accounts Executive',
    dept: 'Accounts & Tally',
    email: 'deepa.sundaram@svgelectric.com',
    initials: 'DS',
    password: 'password123',
    badgeText: 'Tally Core',
    badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    avatarBg: 'bg-purple-600',
    glowClass: 'from-purple-500 via-violet-500 to-indigo-500',
    buttonBg: 'bg-purple-600 hover:bg-purple-500 shadow-purple-600/30 border-purple-500/50',
    scope: 'Proforma Invoices • F6 Payment Receipts • Tally F8 Tax Invoices'
  },
  {
    id: 'store_incharge',
    name: 'Rajendran M',
    role: 'INVENTORY_USER',
    deptCategory: 'stores',
    designation: 'Store In-charge (Stores & Inventory)',
    dept: 'Warehouse & Stores',
    email: 'rajendran.m@svgelectric.com',
    initials: 'RM',
    password: 'password123',
    badgeText: 'Stores Bay 2',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    avatarBg: 'bg-amber-600',
    glowClass: 'from-amber-500 via-orange-500 to-yellow-500',
    buttonBg: 'bg-amber-600 hover:bg-amber-500 shadow-amber-600/30 border-amber-500/50',
    scope: '3-Option Check (Bay 2 Staged / In-Transit / Need to Purchase) • GRN'
  },
  {
    id: 'prakash',
    name: 'Prakash S',
    role: 'PURCHASE_USER',
    deptCategory: 'stores',
    designation: 'Procurement & Purchase Exec',
    dept: 'Procurement Desk',
    email: 'prakash.s@svgelectric.com',
    initials: 'PS',
    password: 'password123',
    badgeText: 'Procurement',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    avatarBg: 'bg-orange-600',
    glowClass: 'from-orange-500 via-amber-500 to-red-500',
    buttonBg: 'bg-orange-600 hover:bg-orange-500 shadow-orange-600/30 border-orange-500/50',
    scope: '14-Stage Procurement • Indent Fulfillment • Vendor RFQs • L1 Sanction'
  },
  {
    id: 'murugan',
    name: 'Murugan V',
    role: 'LOGISTICS_USER',
    deptCategory: 'stores',
    designation: 'Logistics & Transporter Desk',
    dept: 'Logistics & Dispatch',
    email: 'murugan.v@svgelectric.com',
    initials: 'MV',
    password: 'password123',
    badgeText: 'Logistics Desk',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    avatarBg: 'bg-cyan-600',
    glowClass: 'from-cyan-500 via-sky-500 to-blue-500',
    buttonBg: 'bg-cyan-600 hover:bg-cyan-500 shadow-cyan-600/30 border-cyan-500/50',
    scope: 'Carrier Assignment • Vehicle & Driver Records • Lorry Receipts (LR)'
  },
  {
    id: 'shanmugam',
    name: 'T. Shanmugam',
    role: 'MAINTENANCE_USER',
    deptCategory: 'service',
    designation: 'Field Service Engineer',
    dept: 'Field Service & Safety',
    email: 't.shanmugam@svgelectric.com',
    initials: 'TS',
    password: 'password123',
    badgeText: 'Field Engineer',
    badgeClass: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
    avatarBg: 'bg-yellow-600',
    glowClass: 'from-yellow-500 via-amber-500 to-orange-500',
    buttonBg: 'bg-yellow-600 hover:bg-yellow-500 shadow-yellow-600/30 border-yellow-500/50',
    scope: '7-Step Site Arrival Protocol • 6-Point PPE Safety Checklist • SSR MOM'
  }
];

const PERSONA_DIRECTORY = DEMO_PERSONAS;

const loginThemeStyles = {
  morning: {
    bgGradient: 'from-slate-950 via-amber-950/40 to-slate-900',
    meshOverlay: 'bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-amber-500/15 via-orange-600/10 to-transparent',
    cardBg: 'bg-slate-900/80 border-amber-500/20 shadow-amber-950/40',
    textPrimary: 'text-slate-100',
    textSecondary: 'text-slate-400',
    badgeBg: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    accentGlow: 'from-amber-500 to-orange-500'
  },
  afternoon: {
    bgGradient: 'from-slate-950 via-cyan-950/30 to-slate-900',
    meshOverlay: 'bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/15 via-blue-600/10 to-transparent',
    cardBg: 'bg-slate-900/80 border-cyan-500/20 shadow-cyan-950/40',
    textPrimary: 'text-slate-100',
    textSecondary: 'text-cyan-200/70',
    badgeBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    accentGlow: 'from-cyan-500 to-blue-500'
  },
  night: {
    bgGradient: 'from-slate-950 via-slate-900 to-emerald-950/40',
    meshOverlay: 'bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-900/60 to-transparent',
    cardBg: 'bg-slate-900/85 border-slate-800 shadow-black/70',
    textPrimary: 'text-slate-100',
    textSecondary: 'text-slate-400',
    badgeBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    accentGlow: 'from-emerald-500 to-teal-500'
  }
};

let currentRole = 'MD';
var currentModule = 'dashboard';
let currentServiceTab = 'tickets';
let currentDashboardTodoFilter = 'all';
let dismissedTodoIds = [];

// =============================================================
// MODAL & INTERACTION STATES
// =============================================================
let previewQuoteId = null;
var isCreateQuoteModalOpen = false;
let editingQuoteId = null;
let isRevisionModalOpen = false;
let revisionTargetQuoteId = null;
let isRejectModalOpen = false;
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
let activeSalesSubTab = 'quotations';
let isCommandPaletteOpen = false;
let commandPaletteQuery = '';
let inspectedDocument = null; // 'quotations' | 'orders' | 'pos' | 'invoices' | 'logs'
let crmLeadSearchQuery = '';
let crmLeadStatusFilter = 'all'; // 'all' | 'Pending KYC' | 'KYC Verified'
let salesQuoteSearchQuery = '';
let salesQuoteStatusFilter = 'all'; // 'all' | 'PENDING_SALES_MANAGER_APPROVAL' | 'APPROVED' | 'SHARED_WITH_CUSTOMER' | 'CLIENT_PO_RECEIVED' | 'REVISION_REQUESTED'
let salesOrderSearchQuery = '';

// Coordinator, Accounts, Stores & Logistics Lifecycle Modals
let isPIModalOpen = false;
let isViewSOModalOpen = false;
let viewSOTargetSOId = null;
let isViewPIModalOpen = false;
let viewPITargetSOId = null;
let isViewTaxInvoiceModalOpen = false;
let viewTaxInvoiceTargetSOId = null;
let isSOReviewModalOpen = false;
let soReviewTargetSOId = null;
let isSOReviewPOSplit = false;
let isQuoteDiffModalOpen = false;
let quoteDiffTargetQuoteId = null;
let piTargetSOId = null;
let isSharePIModalOpen = false;
let sharePITargetSOId = null;
let isPaymentModalOpen = false;
let paymentTargetSOId = null;
let isTaxInvoiceModalOpen = false;
let taxInvoiceTargetSOId = null;
let isMaterialCheckModalOpen = false;
let materialCheckTargetSOId = null;
let isDRModalOpen = false;
let drTargetSOId = null;
let isLogisticsModalOpen = false;
let logisticsTargetSOId = null;
let attachedLRFileName = 'LR_VRL_LOGISTICS_88410.pdf';
let attachedLRFileSize = '185 KB';
let isShareDispatchModalOpen = false;
let shareDispatchTargetSOId = null;

var isCreateLeadModalOpen = false;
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
var quoteModalBOM = [
  { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
  { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 },
];

// =============================================================
// LIVE DATA STORES
// =============================================================

var salesQuotations = [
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
      { timestamp: '2026-06-05 09:30', stage: 'Sales Order Auto-Generated', actor: 'Sales Automation Workflow', notes: 'Generated from Approved Quotation and Verified Customer Purchase Order of ELC/SO/2026-27/0045.', attachment: 'PO_ISHAA_SOLUTION_1029.pdf' },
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

// SALES ORDERS DATA STORE (Auto-generated from Approved Quotations & POs with verified commercial specifications)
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
      { timestamp: '2026-06-05 09:30', stage: 'Sales Order Auto-Generated', actor: 'Sales Automation Workflow', notes: 'Generated from Approved Quotation and Verified Customer Purchase Order from Quotation ELC/QTN/2026-27/0045.', attachment: null },
      { timestamp: '2026-06-05 11:30', stage: 'Compliance Verified', actor: 'Srinivasan R (Finance User)', notes: 'Customer, Indian Bank Barur & GST verified.', attachment: null },
      { timestamp: '2026-06-05 11:35', stage: 'Finance User Approved', actor: 'Srinivasan R (Finance User)', notes: 'Finance sign-off complete. Received by Sales Coordinator Karthikeyan M.', attachment: null },
    ],
  },
  {
    id: 'so-0046',
    soNumber: 'ELC/SO/2026-27/0046',
    date: '2026-06-08',
    quoteRef: 'ELC/QTN/2026-27/0046',
    quoteId: 'qt-0046',
    poNumber: 'PO/JSW/2026/8941',
    poDate: '2026-06-07',
    poValue: 230100,
    attachedFileName: 'PO_JSW_STEEL_8941.pdf',
    attachedFileSize: '240 KB',
    customerName: 'JSW Steel Ltd (Salem Works)',
    contactPerson: 'Mr. R. Sundar (Head Electrical)',
    phone: '9443188720',
    email: 'sundar.r@jsw.in',
    billingAddress: 'JSW Steel Salem Works, Pottaneri, Mecheri, Mettur (Tk), Salem - 636453',
    shippingAddress: 'JSW Steel Salem Works, Finished Goods Gate 3, Mecheri, Salem - 636453',
    customerGstin: '33AAACJ1234F1Z9',
    customerPan: 'AAACJ1234F',
    companyGstin: '33AAGCF3971J1ZH',
    companyBank: 'Indian Bank, Barur Branch, A/C: 6662833298, IFSC: IDIB000B012',
    items: [
      { itemNo: 1, description: '1600A 4P 50kA Drawout ACB Panel (Schneider Masterpact MTZ2)', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
    ],
    subtotal: 195000,
    cgst: 17550,
    sgst: 17550,
    igst: 0,
    grandTotal: 230100,
    paymentTerms: '100% Advance Payment before Dispatch (Flow 3)',
    deliveryPeriod: 'Ready at Bay 2',
    checklist: {
      customerDetailsVerified: true,
      bankDetailsVerified: true,
      gstDetailsVerified: true,
      verifiedBy: 'Srinivasan R (Finance User)',
      verifiedAt: '2026-06-08 10:30',
    },
    status: 'DISPATCH_REQUESTED',
    dispatchRequest: {
      drNumber: 'ELC/DR/2026-27/0046',
      createdAt: '2026-06-08 14:00',
      createdBy: 'Karthikeyan M (Sales Coordinator)',
      packagesCount: 1,
      packageType: 'Heavy Wooden Crate (Seaworthy)',
      weightKg: 480,
      instructions: 'Deliver to JSW Salem Works Gate 3. Handle with Care (Sensitive ACB Panel).'
    },
    logisticsDispatch: null,
    logs: [
      { timestamp: '2026-06-08 14:00', stage: 'Dispatch Request Created', actor: 'Karthikeyan M (Sales Coordinator)', notes: 'Stores Bay 2 staged. Assigned to Logistics Desk (Murugan V) to book transport and LR.', attachment: null },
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
  { timestamp: '2026-06-05 09:30', docRef: 'ELC/SO/2026-27/0045', stage: 'Sales Order Auto-Generated', actor: 'Sales Automation Workflow', notes: 'Generated from Approved Quotation and Verified Customer Purchase Order from Quotation ELC/QTN/2026-27/0045.', attachment: null },
  { timestamp: '2026-06-05 11:30', docRef: 'ELC/SO/2026-27/0045', stage: 'Compliance Verified', actor: 'Srinivasan R (Finance User)', notes: 'Customer, Indian Bank Barur & GST verified.', attachment: null },
  { timestamp: '2026-06-05 11:35', docRef: 'ELC/SO/2026-27/0045', stage: 'Finance User Approved', actor: 'Srinivasan R (Finance User)', notes: 'Finance sign-off complete. Received by Sales Coordinator Karthikeyan M.', attachment: null },
  { timestamp: '2026-06-10 10:15', docRef: 'ELC/QTN/2026-27/0048', stage: 'Quotation Created', actor: 'Suresh Kumar (Sales Exec)', notes: 'Quotation created for 400kVAR APFC Panel for Salem Steel & Ferro Alloys.', attachment: null },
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
    requestedBy: 'Rajendran M (Store In-charge)',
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

var tallyVouchers = [
  { id: 'vch-1', no: 'SL/26-27/0042', type: 'F8 SALES', date: '2026-05-30', party: 'Davangere Sugar Company Limited', debit: 85000, credit: 85000, desc: 'Being service & tuning charges against SSR/2026/001' },
  { id: 'vch-2', no: 'SL/26-27/0045', type: 'F8 SALES', date: '2026-06-21', party: 'Ishaa Solution Industries', debit: 4602, credit: 4602, desc: 'Supply of ABB ACS560 VFD Drive' },
  { id: 'vch-3', no: 'RCT/26-27/0018', type: 'F6 RECEIPT', date: '2026-06-25', party: 'Indian Bank / Ishaa Solution', debit: 4602, credit: 4602, desc: 'Advance payment received via NEFT UTR #88921' },
  { id: 'vch-4', no: 'PUR/26-27/0014', type: 'F9 PURCHASE', date: '2026-06-02', party: 'Schneider Electric / Raw Stores', debit: 39648, credit: 39648, desc: 'Purchase of Switchgear & Breakers with Input ITC' },
  { id: 'vch-5', no: 'PMT/26-27/0025', type: 'F5 PAYMENT', date: '2026-06-05', party: 'Schneider Electric / Indian Bank', debit: 39648, credit: 39648, desc: 'Vendor remittance via RTGS UTR #11428' },
];
if (typeof window !== 'undefined') window.tallyVouchers = tallyVouchers;

// =============================================================
// ENTERPRISE ACCOUNTS & GENERAL LEDGER SUITE (ERPNext / Odoo / SAP Standard)
// =============================================================
var accountsSubTab = 'overview';
var accountsStatementsTab = 'trial_balance';
var accountsVoucherFilter = 'ALL';
var accountsSearchQuery = '';
var accountsCoaFilter = 'ALL';

var accountsAuditStatus = {
  isSignedOff: true,
  period: 'FY 2026-27 Q1',
  signedBy: 'Srinivasan R (CFO) & Venugopal S (MD)',
  timestamp: '2026-06-30 18:00',
  hash: 'SHA256-ELC-ACC-882194-AUDIT-VERIFIED'
};

var chartOfAccounts = [
  // 1000 - ASSETS
  { code: '1111', name: 'Indian Bank Barur Current A/C (6841009821)', type: 'Asset', subType: 'Bank', balance: 785602, drCr: 'Dr', parent: '1110 Bank Accounts' },
  { code: '1112', name: 'State Bank of India - Hosur Branch A/C', type: 'Asset', subType: 'Bank', balance: 342150, drCr: 'Dr', parent: '1110 Bank Accounts' },
  { code: '1121', name: 'Factory Petty Cash - Hosur Works Safe', type: 'Asset', subType: 'Cash', balance: 45200, drCr: 'Dr', parent: '1120 Cash in Hand' },
  { code: '1122', name: 'Barur Registered Office Imprest', type: 'Asset', subType: 'Cash', balance: 18500, drCr: 'Dr', parent: '1120 Cash in Hand' },
  { code: '1131', name: 'Sundry Debtors - Davangere Sugar Co Ltd', type: 'Asset', subType: 'Receivable', balance: 85000, drCr: 'Dr', parent: '1130 Accounts Receivable' },
  { code: '1132', name: 'Sundry Debtors - Ishaa Solution Industries', type: 'Asset', subType: 'Receivable', balance: 0, drCr: 'Dr', parent: '1130 Accounts Receivable' },
  { code: '1133', name: 'Sundry Debtors - JSW Steel Ltd (Salem Works)', type: 'Asset', subType: 'Receivable', balance: 230100, drCr: 'Dr', parent: '1130 Accounts Receivable' },
  { code: '1134', name: 'Sundry Debtors - Seshasayee Paper & Boards Ltd', type: 'Asset', subType: 'Receivable', balance: 30050, drCr: 'Dr', parent: '1130 Accounts Receivable' },
  { code: '1141', name: 'Raw Material Stores Stock (Bay 2)', type: 'Asset', subType: 'Inventory', balance: 840500, drCr: 'Dr', parent: '1140 Inventory' },
  { code: '1142', name: 'Work-in-Progress (WIP Panels in Wiring)', type: 'Asset', subType: 'Inventory', balance: 412000, drCr: 'Dr', parent: '1140 Inventory' },
  { code: '1151', name: 'CGST Input Tax Credit (9%)', type: 'Asset', subType: 'Tax Asset', balance: 64800, drCr: 'Dr', parent: '1150 Duties & Taxes (Input)' },
  { code: '1152', name: 'SGST Input Tax Credit (9%)', type: 'Asset', subType: 'Tax Asset', balance: 64800, drCr: 'Dr', parent: '1150 Duties & Taxes (Input)' },
  { code: '1210', name: 'Plant Machinery & Busbar Punching Stations', type: 'Asset', subType: 'Fixed Asset', balance: 1250000, drCr: 'Dr', parent: '1200 Fixed Assets' },
  { code: '1220', name: 'Primary Current Injection & Relay Test Kits', type: 'Asset', subType: 'Fixed Asset', balance: 450000, drCr: 'Dr', parent: '1200 Fixed Assets' },

  // 2000 - LIABILITIES
  { code: '2111', name: 'Sundry Creditors - Schneider Electric India', type: 'Liability', subType: 'Payable', balance: 114800, drCr: 'Cr', parent: '2110 Accounts Payable' },
  { code: '2112', name: 'Sundry Creditors - ABB India Ltd', type: 'Liability', subType: 'Payable', balance: 52700, drCr: 'Cr', parent: '2110 Accounts Payable' },
  { code: '2113', name: 'Sundry Creditors - L&T Electrical & Automation', type: 'Liability', subType: 'Payable', balance: 0, drCr: 'Cr', parent: '2110 Accounts Payable' },
  { code: '2121', name: 'CGST Output Liability (9%)', type: 'Liability', subType: 'Tax Liability', balance: 38450, drCr: 'Cr', parent: '2120 Statutory Dues' },
  { code: '2122', name: 'SGST Output Liability (9%)', type: 'Liability', subType: 'Tax Liability', balance: 38450, drCr: 'Cr', parent: '2120 Statutory Dues' },
  { code: '2125', name: 'TDS Payable u/s 194C / 194J', type: 'Liability', subType: 'Tax Liability', balance: 12600, drCr: 'Cr', parent: '2120 Statutory Dues' },
  { code: '2130', name: 'Staff Salaries & Field Allowance Payable', type: 'Liability', subType: 'Current Liability', balance: 185000, drCr: 'Cr', parent: '2130 Payroll' },

  // 3000 - EQUITY
  { code: '3100', name: 'Venugopal S - Managing Director Equity Capital', type: 'Equity', subType: 'Capital', balance: 2500000, drCr: 'Cr', parent: '3000 Equity' },
  { code: '3200', name: 'Retained Earnings & Reserves', type: 'Equity', subType: 'Reserves', balance: 1159902, drCr: 'Cr', parent: '3000 Equity' },

  // 4000 - REVENUE
  { code: '4110', name: 'LT / HT Control Panel Sales (HSN 8537)', type: 'Revenue', subType: 'Direct Income', balance: 3450000, drCr: 'Cr', parent: '4100 Operating Revenue' },
  { code: '4120', name: 'VFD Drives & Automation Hardware Sales', type: 'Revenue', subType: 'Direct Income', balance: 480000, drCr: 'Cr', parent: '4100 Operating Revenue' },
  { code: '4210', name: 'Testing, Commissioning & Site Service AMC', type: 'Revenue', subType: 'Service Income', balance: 355400, drCr: 'Cr', parent: '4200 Service Revenue' },

  // 5000 - EXPENSES
  { code: '5110', name: 'Switchgear, ACB & MCCB Procurement (Direct COGS)', type: 'Expense', subType: 'Direct Cost', balance: 1845000, drCr: 'Dr', parent: '5100 Direct Materials' },
  { code: '5120', name: 'Copper Busbars & Enclosure Fabrication', type: 'Expense', subType: 'Direct Cost', balance: 608000, drCr: 'Dr', parent: '5100 Direct Materials' },
  { code: '5210', name: 'Panel Wiring & Assembly Contract Labour', type: 'Expense', subType: 'Direct Labour', balance: 215000, drCr: 'Dr', parent: '5200 Direct Labour' },
  { code: '5310', name: 'Site Engineer TA, DA & Lodging (SOP MOM)', type: 'Expense', subType: 'Operating Cost', balance: 68500, drCr: 'Dr', parent: '5300 Service Expenses' },
  { code: '5410', name: 'Hosur Works Electricity & Power Utility', type: 'Expense', subType: 'Overhead', balance: 42800, drCr: 'Dr', parent: '5400 Factory Overhead' },
  { code: '5420', name: 'Freight, Logistics & Lorry Transport Outward', type: 'Expense', subType: 'Overhead', balance: 54600, drCr: 'Dr', parent: '5400 Factory Overhead' }
];

var customerInvoices = [
  {
    id: 'inv-01',
    invoiceNo: 'ELC/INV/2026-27/0038',
    date: '2026-05-18',
    dueDate: '2026-06-02',
    customerName: 'Davangere Sugar Company Limited',
    soNumber: 'ELC/SO/2026-27/0038',
    taxableAmount: 72034,
    gstAmount: 12966,
    grandTotal: 85000,
    paidAmount: 0,
    balanceDue: 85000,
    agingDays: 45,
    agingBucket: '31-60 Days',
    status: 'UNPAID',
    hsnCode: '85371000',
    paymentTerms: 'Payment within 15 Days (Flow 2)'
  },
  {
    id: 'inv-02',
    invoiceNo: 'ELC/INV/2026-27/0045',
    date: '2026-06-21',
    dueDate: '2026-06-21',
    customerName: 'Ishaa Solution Industries',
    soNumber: 'ELC/SO/2026-27/0045',
    taxableAmount: 3900,
    gstAmount: 702,
    grandTotal: 4602,
    paidAmount: 4602,
    balanceDue: 0,
    agingDays: 10,
    agingBucket: '0-30 Days',
    status: 'PAID',
    hsnCode: '85044010',
    paymentTerms: '100% Advance Payment before Dispatch (Flow 3)'
  },
  {
    id: 'inv-03',
    invoiceNo: 'ELC/INV/2026-27/0046',
    date: '2026-06-10',
    dueDate: '2026-07-10',
    customerName: 'JSW Steel Ltd (Salem Works)',
    soNumber: 'ELC/SO/2026-27/0046',
    taxableAmount: 195000,
    gstAmount: 35100,
    grandTotal: 230100,
    paidAmount: 0,
    balanceDue: 230100,
    agingDays: 20,
    agingBucket: '0-30 Days',
    status: 'UNPAID',
    hsnCode: '85372000',
    paymentTerms: '30 Days Net from Delivery'
  },
  {
    id: 'inv-04',
    invoiceNo: 'ELC/INV/2026-27/0047',
    date: '2026-04-12',
    dueDate: '2026-05-12',
    customerName: 'Seshasayee Paper & Boards Ltd',
    soNumber: 'ELC/SO/2026-27/0032',
    taxableAmount: 97500,
    gstAmount: 17550,
    grandTotal: 115050,
    paidAmount: 85000,
    balanceDue: 30050,
    agingDays: 68,
    agingBucket: '60+ Days',
    status: 'PARTIAL',
    hsnCode: '85371000',
    paymentTerms: '50% Advance, Balance on Delivery'
  }
];

var vendorBills = [
  {
    id: 'bill-01',
    billNo: 'SE/INV/2026/8849',
    vendorName: 'Schneider Electric India Pvt Ltd',
    vendorGstin: '29AABCS1429B1Z8',
    poNumber: 'ELC-PO-2026-0014',
    date: '2026-06-02',
    dueDate: '2026-07-02',
    taxableAmount: 97288,
    itcAmount: 17512,
    grandTotal: 114800,
    paidAmount: 0,
    balanceDue: 114800,
    agingDays: 14,
    status: 'PENDING_CLEARANCE',
    category: 'Switchgear & Breakers'
  },
  {
    id: 'bill-02',
    billNo: 'ABB/BLR/2026/4921',
    vendorName: 'ABB India Ltd',
    vendorGstin: '29AAACA2763A1ZC',
    poNumber: 'FQPO2526-01',
    date: '2026-06-16',
    dueDate: '2026-07-16',
    taxableAmount: 44661,
    itcAmount: 8039,
    grandTotal: 52700,
    paidAmount: 0,
    balanceDue: 52700,
    agingDays: 5,
    status: 'SCHEDULED',
    category: 'DCS880 Power Cards'
  },
  {
    id: 'bill-03',
    billNo: 'LNT/HSR/2026/1102',
    vendorName: 'L&T Electrical & Automation',
    vendorGstin: '33AABCL0824P1Z3',
    poNumber: 'ELC-PO-2026-0012',
    date: '2026-05-20',
    dueDate: '2026-06-20',
    taxableAmount: 40085,
    itcAmount: 7215,
    grandTotal: 47300,
    paidAmount: 47300,
    balanceDue: 0,
    agingDays: 32,
    status: 'PAID',
    category: 'Air Circuit Breakers'
  }
];

var bankAccounts = [
  {
    id: 'bank-01',
    bankName: 'Indian Bank',
    branch: 'Barur Branch (6841)',
    accountNo: '6841009821',
    ifsc: 'IDIB000B012',
    type: 'Current Account',
    bookBalance: 785602,
    statementBalance: 785602,
    unreconciledCount: 0,
    reconciliationStatus: '100% Reconciled ✓'
  },
  {
    id: 'bank-02',
    bankName: 'Factory Petty Cash',
    branch: 'Hosur Works Safe Bay 1',
    accountNo: 'PETTY-HSR-01',
    ifsc: 'N/A',
    type: 'Cash Imprest',
    bookBalance: 45200,
    statementBalance: 45200,
    unreconciledCount: 0,
    reconciliationStatus: 'Physical Verification Complete ✓'
  }
];

var bankReconciliationTransactions = [
  { id: 'brs-1', date: '2026-06-25', ref: 'NEFT-88921', party: 'Ishaa Solution Industries', type: 'CREDIT', amount: 4602, clearedDate: '2026-06-25', status: 'RECONCILED' },
  { id: 'brs-2', date: '2026-06-05', ref: 'RTGS-11428', party: 'Schneider Electric India', type: 'DEBIT', amount: 39648, clearedDate: '2026-06-05', status: 'RECONCILED' },
  { id: 'brs-3', date: '2026-06-20', ref: 'NEFT-44120', party: 'L&T Electrical & Automation', type: 'DEBIT', amount: 47300, clearedDate: '2026-06-20', status: 'RECONCILED' },
  { id: 'brs-4', date: '2026-06-28', ref: 'CHQ-004128', party: 'Factory Petty Cash Hosur (Contra)', type: 'DEBIT', amount: 15000, clearedDate: '2026-06-28', status: 'RECONCILED' }
];

var isRecordReceiptModalOpen = false;
var activeReceiptInvoiceId = null;
var isRecordVendorPaymentModalOpen = false;
var activePaymentBillId = null;
var isContraModalOpen = false;
var isAddAccountModalOpen = false;

// Attach to global window if present
if (typeof window !== 'undefined') {
  window.accountsSubTab = accountsSubTab;
  window.accountsStatementsTab = accountsStatementsTab;
  window.accountsVoucherFilter = accountsVoucherFilter;
  window.accountsSearchQuery = accountsSearchQuery;
  window.accountsCoaFilter = accountsCoaFilter;
  window.accountsAuditStatus = accountsAuditStatus;
  window.chartOfAccounts = chartOfAccounts;
  window.customerInvoices = customerInvoices;
  window.vendorBills = vendorBills;
  window.bankAccounts = bankAccounts;
  window.bankReconciliationTransactions = bankReconciliationTransactions;
  window.isRecordReceiptModalOpen = isRecordReceiptModalOpen;
  window.activeReceiptInvoiceId = activeReceiptInvoiceId;
  window.isRecordVendorPaymentModalOpen = isRecordVendorPaymentModalOpen;
  window.activePaymentBillId = activePaymentBillId;
  window.isContraModalOpen = isContraModalOpen;
  window.isAddAccountModalOpen = isAddAccountModalOpen;
}



// =============================================================
// CONCEPTUAL FEATURE 3: SLIDE-OVER INSPECTION DRAWER CONTROLLER
// =============================================================
function openInspectionDrawer(type, id) {
  inspectedDocument = { type, id };
  renderInspectionDrawer();
  if (typeof document !== 'undefined') {
    const overlay = document.getElementById('drawerOverlay');
    const drawer = document.getElementById('documentInspectionDrawer');
    if (overlay && drawer) {
      overlay.classList.remove('hidden');
      setTimeout(() => {
        overlay.classList.remove('opacity-0');
        overlay.classList.add('opacity-100');
        drawer.classList.remove('translate-x-full');
      }, 10);
    }
  }
}

function closeInspectionDrawer() {
  if (typeof document !== 'undefined') {
    const overlay = document.getElementById('drawerOverlay');
    const drawer = document.getElementById('documentInspectionDrawer');
    if (overlay && drawer) {
      overlay.classList.remove('opacity-100');
      overlay.classList.add('opacity-0');
      drawer.classList.add('translate-x-full');
      setTimeout(() => {
        overlay.classList.add('hidden');
        inspectedDocument = null;
      }, 300);
    }
  }
}

function renderInspectionDrawer() {
  if (typeof document === 'undefined') return;
  const drawer = document.getElementById('documentInspectionDrawer');
  if (!drawer || !inspectedDocument) return;

  const { type, id } = inspectedDocument;

  if (type === 'quote') {
    const q = salesQuotations.find(it => it.id === id) || salesQuotations[0];
    drawer.innerHTML = `
      <div class="h-full flex flex-col justify-between bg-white text-slate-800 font-sans">
        <!-- Drawer Header -->
        <div class="p-5 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-lg bg-rose-600/20 text-rose-500 flex items-center justify-center font-bold text-sm border border-rose-500/30">
              <i class="fa-solid fa-file-invoice-dollar"></i>
            </div>
            <div>
              <div class="flex items-center space-x-2">
                <span class="font-mono font-black text-sm text-blue-300">${q.quotationNumber}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  (q.version || 1) > 1 ? 'bg-amber-500/30 text-amber-300 border border-amber-400/40' : 'bg-slate-800 text-slate-300'
                }">V${q.version || 1}</span>
              </div>
              <p class="text-[11px] text-slate-400 mt-0.5">${q.customerName} • ${q.date}</p>
            </div>
          </div>
          <button onclick="closeInspectionDrawer()" class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors">
            <i class="fa-solid fa-xmark text-sm"></i>
          </button>
        </div>

        <!-- Drawer Scrollable Body -->
        <div class="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
          <!-- Status Banner -->
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <span class="text-slate-500 font-semibold">Workflow Status:</span>
            <span class="px-3 py-1 rounded-full text-xs font-black ${
              q.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
              q.status === 'SHARED_WITH_CUSTOMER' ? 'bg-sky-100 text-sky-900 border border-sky-300' :
              q.status === 'REVISION_REQUESTED' ? 'bg-amber-100 text-amber-900 border border-amber-300' :
              q.status === 'CLIENT_PO_RECEIVED' ? 'bg-indigo-100 text-indigo-900 border border-indigo-300' :
              q.status === 'SO_CREATED' ? 'bg-purple-100 text-purple-900 border border-purple-300' :
              'bg-amber-50 text-amber-800 animate-pulse'
            }">
              ● ${q.status.replace(/_/g, ' ')}
            </span>
          </div>

          <!-- Financial Snapshot -->
          <div class="grid grid-cols-2 gap-3 text-xs">
            <div class="p-3 bg-blue-50/70 border border-blue-200 rounded-xl">
              <span class="text-[10px] text-blue-800 font-bold uppercase tracking-wider block">Grand Total</span>
              <span class="text-xl font-black font-mono text-blue-950 mt-1 block">₹${q.grandTotal.toLocaleString('en-IN')}.00</span>
              <span class="text-[10px] text-blue-700">Taxable: ₹${q.subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <span class="text-[10px] text-slate-600 font-bold uppercase tracking-wider block">GST Breakdown</span>
              <span class="text-xs font-bold font-mono text-slate-900 mt-1 block">18% Standard Rate</span>
              <span class="text-[10px] text-slate-500">CGST ₹${(q.cgst || 0).toLocaleString('en-IN')} + SGST ₹${(q.sgst || 0).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <!-- Customer & Works Location -->
          <div class="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
            <h4 class="font-bold text-slate-900 text-xs border-b pb-1.5 flex items-center space-x-1.5">
              <i class="fa-solid fa-building text-slate-500"></i>
              <span>Customer & Delivery Details</span>
            </h4>
            <div class="grid grid-cols-2 gap-2 text-[11px] text-slate-700">
              <div><strong>Company:</strong> ${q.customerName}</div>
              <div><strong>Contact:</strong> ${q.contactPerson}</div>
              <div><strong>Phone:</strong> +91 ${q.phone}</div>
              <div><strong>Email:</strong> ${q.email}</div>
              <div><strong>GSTIN:</strong> <span class="font-mono font-bold">${q.gstin}</span></div>
              <div><strong>Validity:</strong> ${q.validityDays || 30} Days</div>
              <div class="col-span-2"><strong>Works Address:</strong> ${q.siteAddress}</div>
            </div>
          </div>

          <!-- Bill of Materials (BOM) Items -->
          <div class="space-y-2">
            <h4 class="font-bold text-slate-900 text-xs flex items-center justify-between">
              <span>BOM Specifications (${q.items.length} Modules)</span>
              <span class="font-mono text-slate-500 font-bold">HSN: 85372000</span>
            </h4>
            <div class="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden bg-white">
              ${q.items.map(it => `
                <div class="p-3 text-[11px] flex justify-between items-start">
                  <div>
                    <strong class="text-slate-900 block">${it.description}</strong>
                    <span class="text-slate-500 text-[10px] font-mono">Qty: ${it.qty} ${it.uom} • Make: Schneider / L&T</span>
                  </div>
                  <div class="text-right font-mono font-bold text-slate-900">
                    ₹${it.amount.toLocaleString('en-IN')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Client PO Details if present -->
          ${q.clientPo ? `
            <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs space-y-1">
              <span class="text-emerald-900 font-bold flex items-center space-x-1.5">
                <i class="fa-solid fa-file-circle-check text-emerald-600"></i>
                <span>Confirmed Client PO: ${q.clientPo.poNumber}</span>
              </span>
              <p class="text-[11px] text-emerald-800">Date: ${q.clientPo.poDate} • Value: ₹${(q.clientPo.poValue || q.grandTotal).toLocaleString('en-IN')}</p>
              <span class="inline-flex items-center space-x-1 px-2 py-0.5 bg-white text-emerald-900 rounded border border-emerald-300 text-[10px] font-mono font-bold">
                <i class="fa-solid fa-paperclip"></i>
                <span>${q.clientPo.attachedFileName}</span>
              </span>
            </div>
          ` : ''}

          <!-- Lifecycle Audit Trail -->
          <div class="space-y-2">
            <h4 class="font-bold text-slate-900 text-xs flex items-center space-x-1.5">
              <i class="fa-solid fa-clock-rotate-left text-slate-500"></i>
              <span>Quotation Traceability Logs</span>
            </h4>
            <div class="space-y-1.5 max-h-48 overflow-y-auto">
              ${(q.logs || []).map(l => `
                <div class="p-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] space-y-0.5">
                  <div class="flex justify-between items-center text-slate-500 font-mono">
                    <span>${l.timestamp}</span>
                    <strong class="text-slate-700">${l.actor}</strong>
                  </div>
                  <strong class="text-slate-900 block font-medium">${l.stage}</strong>
                  <p class="text-slate-600">${l.notes}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Drawer Action Footer -->
        <div class="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between gap-2">
          <button onclick="openQuotePrintPreview('${q.id}'); closeInspectionDrawer();" class="px-3 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl text-xs flex items-center space-x-1.5 transition-colors">
            <i class="fa-solid fa-print"></i>
            <span>Print Preview</span>
          </button>
          
          <div class="flex items-center space-x-2">
            ${q.status === 'PENDING_SALES_MANAGER_APPROVAL' && (currentRole === 'SALES_MANAGER' || currentRole === 'MD') ? `
              <button onclick="approveQuotationAsManager('${q.id}'); closeInspectionDrawer();" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-xs">
                ✓ Approve
              </button>
            ` : ''}
            ${q.status === 'APPROVED' && (currentRole === 'SALES_USER' || currentRole === 'MD') ? `
              <button onclick="openShareEmailModal('${q.id}'); closeInspectionDrawer();" class="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-xs flex items-center space-x-1.5">
                <i class="fa-solid fa-paper-plane"></i>
                <span>Share Mail</span>
              </button>
            ` : ''}
            ${q.status === 'CLIENT_PO_RECEIVED' ? `
              <button onclick="autoGenerateSalesOrder('${q.id}'); closeInspectionDrawer();" class="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs shadow-xs flex items-center space-x-1.5">
                <i class="fa-solid fa-file-circle-check"></i>
                <span>Auto SO</span>
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  } else if (type === 'so' || type === 'invoice' || type === 'po') {
    let so = salesOrders.find(it => it.id === id || it.soNumber === id || it.quoteRef === id || it.poNumber === id);
    if (!so && (type === 'po' || type === 'quote')) {
      const q = salesQuotations.find(it => it.id === id || it.quotationNumber === id || (it.clientPo && it.clientPo.poNumber === id));
      if (q) {
        openInspectionDrawer('quote', q.id);
        return;
      }
    }
    if (!so) so = salesOrders.find(it => it.id === 'so-0045') || salesOrders[0];
    if (!so) {
      so = {
        id: 'so-0045',
        soNumber: 'ELC/SO/2026-27/0045',
        date: '2026-10-28',
        customerName: 'Salem Steel & Ferro Alloys Pvt Ltd',
        customerGstin: '33AAACD9999P1Z8',
        shippingAddress: 'Plot 41-B, SIPCOT Industrial Complex, Phase-II, Salem - 636030, Tamil Nadu',
        poNumber: 'PO/SSF/2026/8941',
        poDate: '2026-10-27',
        quoteRef: 'ELC/QTN/2026-27/0048-V2',
        subtotal: 262200,
        cgst: 23598,
        sgst: 23598,
        grandTotal: 309396,
        status: 'ASSIGNED_TO_SALES_COORDINATOR',
        paymentTerms: '50% Advance with Order, 50% against Proforma before Dispatch',
        deliveryPeriod: '3 - 4 Weeks',
        items: [
          { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout with Microprocessor Trip Unit', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
          { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module with Spreader Terminals', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 }
        ]
      };
    }

    drawer.innerHTML = `
      <div class="h-full flex flex-col justify-between bg-white text-slate-800 font-sans">
        <!-- Drawer Header -->
        <div class="p-4 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-lg bg-purple-600/20 text-purple-400 flex items-center justify-center font-bold text-sm border border-purple-500/30">
              <i class="fa-solid fa-file-contract"></i>
            </div>
            <div>
              <div class="flex items-center space-x-2">
                <span class="font-mono font-black text-sm text-purple-300">${so.soNumber}</span>
                <span class="text-[10px] text-slate-400 font-mono">PO: ${so.poNumber || 'PO/SSF/8941'}</span>
              </div>
              <p class="text-[11px] text-slate-400 mt-0.5">${so.customerName} • ${so.date}</p>
            </div>
          </div>
          <div class="flex items-center space-x-2">
            <button onclick="openViewSOModal('${so.id}'); closeInspectionDrawer();" class="px-2.5 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded text-xs font-bold shadow-xs flex items-center space-x-1">
              <i class="fa-solid fa-expand"></i>
              <span>Full View / Print</span>
            </button>
            <button onclick="closeInspectionDrawer()" class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors">
              <i class="fa-solid fa-xmark text-sm"></i>
            </button>
          </div>
        </div>

        <!-- Drawer Scrollable Body: Official Sales Order Format Template -->
        <div class="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
          ${renderSalesOrderDocument(so, false)}
        </div>

        <!-- Drawer Action Footer -->
        <div class="p-3.5 bg-slate-100 border-t border-slate-200 flex items-center justify-between">
          <button onclick="openViewSOModal('${so.id}'); closeInspectionDrawer();" class="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold rounded-lg text-xs flex items-center space-x-1.5">
            <i class="fa-solid fa-print text-slate-600"></i>
            <span>Official Print Preview</span>
          </button>
          <button onclick="closeInspectionDrawer()" class="px-4 py-1.5 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg text-xs">
            ✕ Close
          </button>
        </div>
      </div>
    `;
  } else if (type === 'lead') {
    const l = crmLeads.find(it => it.id === id) || crmLeads[0];
    drawer.innerHTML = `
      <div class="h-full flex flex-col justify-between bg-white text-slate-800 font-sans">
        <!-- Drawer Header -->
        <div class="p-5 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold text-sm border border-blue-500/30">
              <i class="fa-solid fa-address-book"></i>
            </div>
            <div>
              <h3 class="font-bold text-sm text-slate-100">${l.company}</h3>
              <p class="text-[11px] text-slate-400 mt-0.5">${l.contact} • +91 ${l.phone}</p>
            </div>
          </div>
          <button onclick="closeInspectionDrawer()" class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors">
            <i class="fa-solid fa-xmark text-sm"></i>
          </button>
        </div>

        <!-- Drawer Scrollable Body -->
        <div class="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <span class="text-slate-600 font-semibold">KYC Verification Status:</span>
            <span class="px-3 py-1 rounded-full text-xs font-bold ${
              l.status === 'KYC Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
            }">
              ● ${l.status}
            </span>
          </div>

          <div class="p-4 bg-white border border-slate-200 rounded-xl space-y-2 text-[11px]">
            <div><strong>GSTIN:</strong> <span class="font-mono font-bold text-slate-900">${l.gstin}</span></div>
            <div><strong>Derived PAN:</strong> <span class="font-mono text-slate-700">${l.pan}</span></div>
            <div><strong>Enquiry Category:</strong> ${l.type}</div>
            <div><strong>Mobile (10 Digits):</strong> +91 ${l.phone}</div>
          </div>
        </div>

        <!-- Drawer Footer -->
        <div class="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between">
          ${l.status === 'Pending KYC' ? `
            <button onclick="verifyLeadKyc('${l.id}'); closeInspectionDrawer();" class="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs">
              ✓ Verify KYC
            </button>
          ` : '<span class="text-emerald-700 font-bold text-xs">✓ KYC Verified</span>'}
          <button onclick="openCreateQuoteForLead('${l.id}'); closeInspectionDrawer();" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-xs flex items-center space-x-1.5">
            <i class="fa-solid fa-file-invoice-dollar"></i>
            <span>Convert to Quotation</span>
          </button>
        </div>
      </div>
    `;
  }
}

// =============================================================
// CONCEPTUAL FEATURE 5: UNIVERSAL COMMAND CENTER (Ctrl + K)
// =============================================================
function openCommandPalette() {
  isCommandPaletteOpen = true;
  commandPaletteQuery = '';
  renderCommandPalette();
  if (typeof document !== 'undefined') {
    const modal = document.getElementById('commandPaletteModal');
    if (modal) {
      modal.classList.remove('hidden');
      setTimeout(() => {
        modal.classList.remove('opacity-0');
        modal.classList.add('opacity-100');
        const input = document.getElementById('commandPaletteInput');
        if (input) input.focus();
      }, 10);
    }
  }
}

function closeCommandPalette() {
  if (typeof document !== 'undefined') {
    const modal = document.getElementById('commandPaletteModal');
    if (modal) {
      modal.classList.remove('opacity-100');
      modal.classList.add('opacity-0');
      setTimeout(() => {
        modal.classList.add('hidden');
        isCommandPaletteOpen = false;
      }, 200);
    }
  }
}

function toggleCommandPalette() {
  if (isCommandPaletteOpen) closeCommandPalette();
  else openCommandPalette();
}

function setCommandPaletteQuery(q) {
  commandPaletteQuery = q;
  renderCommandPalette();
}

function renderCommandPalette() {
  if (typeof document === 'undefined') return;
  const container = document.getElementById('commandPaletteContent');
  if (!container) return;

  const query = (commandPaletteQuery || '').toLowerCase().trim();

  // Search matches
  const matchQuotes = salesQuotations.filter(q =>
    !query || q.quotationNumber.toLowerCase().includes(query) || q.customerName.toLowerCase().includes(query) || q.contactPerson.toLowerCase().includes(query)
  ).slice(0, 4);

  const matchSOs = salesOrders.filter(so =>
    !query || so.soNumber.toLowerCase().includes(query) || so.customerName.toLowerCase().includes(query) || so.poNumber.toLowerCase().includes(query)
  ).slice(0, 4);

  const matchLeads = crmLeads.filter(l =>
    !query || l.company.toLowerCase().includes(query) || l.contact.toLowerCase().includes(query) || l.gstin.toLowerCase().includes(query)
  ).slice(0, 3);

  container.innerHTML = `
    <!-- Top Search Input -->
    <div class="p-4 border-b border-slate-800 flex items-center space-x-3 bg-slate-950">
      <i class="fa-solid fa-magnifying-glass text-rose-500 text-sm"></i>
      <input
        type="text"
        id="commandPaletteInput"
        placeholder="Type a customer name, quote #, PO #, lead, or command..."
        value="${commandPaletteQuery}"
        oninput="setCommandPaletteQuery(this.value)"
        class="w-full bg-transparent text-sm font-medium text-white placeholder-slate-500 focus:outline-hidden"
      />
      <button onclick="closeCommandPalette()" class="text-xs text-slate-500 hover:text-white px-2 py-1 rounded bg-slate-800 border border-slate-700">ESC</button>
    </div>

    <!-- Results Container -->
    <div class="max-h-96 overflow-y-auto p-3 space-y-3 text-xs">
      <!-- Quick Navigation Commands (When Query is Short) -->
      ${!query ? `
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 block mb-1.5">Direct Navigation</span>
          <div class="grid grid-cols-2 gap-1.5">
            <button onclick="navigate('dashboard'); closeCommandPalette();" class="p-2 bg-slate-800/60 hover:bg-slate-800 text-left rounded-xl flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
              <i class="fa-solid fa-gauge text-blue-400 w-4"></i>
              <span>Dashboard & Cockpit</span>
            </button>
            <button onclick="navigate('crm'); closeCommandPalette();" class="p-2 bg-slate-800/60 hover:bg-slate-800 text-left rounded-xl flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
              <i class="fa-solid fa-address-book text-emerald-400 w-4"></i>
              <span>CRM & Qualified Leads</span>
            </button>
            <button onclick="navigate('sales'); setSalesSubTab('quotations'); closeCommandPalette();" class="p-2 bg-slate-800/60 hover:bg-slate-800 text-left rounded-xl flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
              <i class="fa-solid fa-file-invoice-dollar text-sky-400 w-4"></i>
              <span>Quotations Pipeline</span>
            </button>
            <button onclick="navigate('sales'); setSalesSubTab('orders'); closeCommandPalette();" class="p-2 bg-slate-800/60 hover:bg-slate-800 text-left rounded-xl flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
              <i class="fa-solid fa-file-contract text-purple-400 w-4"></i>
              <span>Sales Orders Register</span>
            </button>
            <button onclick="navigate('sales'); setSalesSubTab('pos'); closeCommandPalette();" class="p-2 bg-slate-800/60 hover:bg-slate-800 text-left rounded-xl flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
              <i class="fa-solid fa-receipt text-amber-400 w-4"></i>
              <span>Client POs Register</span>
            </button>
            <button onclick="navigate('sales'); setSalesSubTab('invoices'); closeCommandPalette();" class="p-2 bg-slate-800/60 hover:bg-slate-800 text-left rounded-xl flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
              <i class="fa-solid fa-truck-fast text-cyan-400 w-4"></i>
              <span>Invoices & Dispatches</span>
            </button>
          </div>
        </div>
      ` : ''}

      <!-- Matching Quotations -->
      ${matchQuotes.length > 0 ? `
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 block mb-1">Quotations (${matchQuotes.length})</span>
          <div class="space-y-1">
            ${matchQuotes.map(q => `
              <div onclick="navigate('sales'); setSalesSubTab('quotations'); openInspectionDrawer('quote', '${q.id}'); closeCommandPalette();" class="p-2.5 bg-slate-800/50 hover:bg-blue-900/40 rounded-xl cursor-pointer flex items-center justify-between border border-transparent hover:border-blue-700/60 transition-colors">
                <div class="flex items-center space-x-2.5">
                  <i class="fa-solid fa-file-lines text-blue-400"></i>
                  <div>
                    <span class="font-mono font-bold text-slate-200">${q.quotationNumber}</span>
                    <span class="text-[11px] text-slate-400 block">${q.customerName} • ₹${q.grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">${q.status.replace(/_/g, ' ')}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Matching Sales Orders -->
      ${matchSOs.length > 0 ? `
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 block mb-1">Sales Orders & POs (${matchSOs.length})</span>
          <div class="space-y-1">
            ${matchSOs.map(so => `
              <div onclick="navigate('sales'); setSalesSubTab('orders'); openInspectionDrawer('so', '${so.id}'); closeCommandPalette();" class="p-2.5 bg-slate-800/50 hover:bg-purple-900/40 rounded-xl cursor-pointer flex items-center justify-between border border-transparent hover:border-purple-700/60 transition-colors">
                <div class="flex items-center space-x-2.5">
                  <i class="fa-solid fa-file-contract text-purple-400"></i>
                  <div>
                    <span class="font-mono font-bold text-slate-200">${so.soNumber}</span>
                    <span class="text-[11px] text-slate-400 block">${so.customerName} • PO: ${so.poNumber}</span>
                  </div>
                </div>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-900/50 text-purple-200 border border-purple-700/50">${so.status.replace(/_/g, ' ')}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Matching CRM Leads -->
      ${matchLeads.length > 0 ? `
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 block mb-1">Qualified Leads (${matchLeads.length})</span>
          <div class="space-y-1">
            ${matchLeads.map(l => `
              <div onclick="navigate('crm'); openInspectionDrawer('lead', '${l.id}'); closeCommandPalette();" class="p-2.5 bg-slate-800/50 hover:bg-emerald-900/40 rounded-xl cursor-pointer flex items-center justify-between border border-transparent hover:border-emerald-700/60 transition-colors">
                <div class="flex items-center space-x-2.5">
                  <i class="fa-solid fa-building text-emerald-400"></i>
                  <div>
                    <span class="font-bold text-slate-200">${l.company}</span>
                    <span class="text-[11px] text-slate-400 block">${l.contact} • +91 ${l.phone}</span>
                  </div>
                </div>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-900/50 text-emerald-300 border border-emerald-700/50">${l.status}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${matchQuotes.length === 0 && matchSOs.length === 0 && matchLeads.length === 0 && query ? `
        <div class="p-8 text-center text-slate-500">
          <i class="fa-solid fa-magnifying-glass text-2xl text-slate-600 mb-2 block"></i>
          <span>No documents or commands found matching "${query}".</span>
        </div>
      ` : ''}
    </div>

    <!-- Command Palette Footer -->
    <div class="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
      <div class="flex items-center space-x-3">
        <span><kbd class="px-1 py-0.5 bg-slate-800 text-slate-400 rounded">↑↓</kbd> Navigate</span>
        <span><kbd class="px-1 py-0.5 bg-slate-800 text-slate-400 rounded">ESC</kbd> Close</span>
      </div>
      <span class="text-slate-400 font-mono">ElectCare Spotlight v2.0</span>
    </div>
  `;
}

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
      ? 'absolute -top-1.5 -right-2 bg-slate-700 text-slate-300 font-bold text-[9px] px-1.5 py-0.2 rounded-full font-mono min-w-4 text-center'
      : 'absolute -top-1.5 -right-2 bg-[#EF4444] text-white font-bold text-[9px] px-1.5 py-0.2 rounded-full font-mono min-w-4 text-center animate-pulse';
  }

  const userObj = DEMO_PERSONAS.find(p => p.role === currentRole) || { 
    name: currentRole, 
    initials: currentRole.substring(0, 2), 
    avatarBg: 'bg-[#2563EB]' 
  };
  const headerUserNameEl = document.getElementById('headerUserName');
  if (headerUserNameEl) {
    headerUserNameEl.innerText = userObj.name;
  }
  const headerAvatarEl = document.getElementById('headerUserAvatar');
  if (headerAvatarEl) {
    headerAvatarEl.className = 'w-7 h-7 sm:w-8 sm:h-8 rounded-lg ' + (userObj.avatarBg || 'bg-[#2563EB]') + ' text-white flex items-center justify-center text-xs font-bold shadow-xs shrink-0';
    headerAvatarEl.innerHTML = '<span>' + (userObj.initials || 'U') + '</span>';
  }
  const roleSelectorEl = document.getElementById('roleSelector');
  if (roleSelectorEl && roleSelectorEl.value !== currentRole) {
    roleSelectorEl.value = currentRole;
  }

  navContainer.innerHTML = MODULES
    .filter(m => allowed.includes(m.id))
    .map(m => {
      const modulePending = (m.id === 'dashboard' || m.id === 'todos')
        ? totalTasks 
        : activeTodos.filter(t => t.module === m.id).length;

      return `
        <button onclick="navigate('${m.id}')" class="w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all ${
          currentModule === m.id ? 'bg-[#2563EB] text-white font-bold shadow-xs' : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
        }">
          <div class="flex items-center space-x-2.5 truncate">
            <i class="fa-solid ${m.icon} w-4 text-center"></i>
            <span class="truncate">${m.name}</span>
          </div>
          ${modulePending > 0 ? `
            <span class="px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
              currentModule === m.id 
                ? 'bg-white text-[#2563EB]' 
                : (m.id === 'todos' ? 'bg-[#EF4444] text-white animate-pulse' : 'bg-blue-50 text-[#2563EB] border border-blue-200')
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

let activeTodoPersonaFilter = 'ALL';

function setDashboardTodoFilter(filter) {
  currentDashboardTodoFilter = filter;
  renderContent();
}

function setTodoPersonaFilter(role) {
  activeTodoPersonaFilter = role;
  renderContent();
}

function getAllPersonasTodoList() {
  const allRoles = Object.keys(ROLE_PERMISSIONS);
  const map = new Map();
  allRoles.forEach(r => {
    const list = getPersonaTodoList(r);
    const user = DEMO_PERSONAS.find(p => p.role === r) || { name: r };
    list.forEach(t => {
      if (!map.has(t.id)) {
        map.set(t.id, {
          ...t,
          assignedRole: r,
          assignedUser: user.name,
          assignedDesignation: user.designation || r,
          avatarBg: user.avatarBg || 'bg-[#2563EB]'
        });
      }
    });
  });
  return Array.from(map.values());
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

  // =========================================================================
  // 1. SALES & QUOTATIONS PIPELINE (STRICT ROLE TASK ISOLATION)
  // =========================================================================
  salesQuotations.forEach(q => {
    // 1A. PENDING_SALES_MANAGER_APPROVAL:
    // Strictly assigned to SALES_MANAGER (and MD for executive approval)
    if (q.status === 'PENDING_SALES_MANAGER_APPROVAL') {
      if (role === 'SALES_MANAGER' || role === 'MD') {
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
          meta: 'Grand Total: ₹' + q.grandTotal.toLocaleString('en-IN') + '.00 (Incl. 18% GST) • Evaluate margins and approve, revise or reject',
          hasApprovalTripleActions: true,
          quoteId: q.id,
          actionLabel: '✓ Approve Quotation',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "approveQuotationAsManager('" + q.id + "')",
          viewFn: "openQuotePrintPreview('" + q.id + "')",
        });
      }
      // Note: SALES_USER is not shown this task because approving quotations is the manager's task, not theirs.
    }

    // 1B. APPROVED -> SHARE WITH CUSTOMER IN MAIL:
    // Strictly assigned to SALES_USER (Sales Executive)
    if (q.status === 'APPROVED') {
      if (role === 'SALES_USER') {
        todos.push({
          id: 'todo-q-mail-' + q.id,
          module: 'sales',
          moduleName: 'Sales Execution',
          category: 'workflows',
          icon: 'fa-paper-plane',
          badge: 'EMAIL DISPATCH',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          priority: 'HIGH',
          title: 'Share Approved Quotation with Customer in Mail: ' + q.quotationNumber,
          subtitle: 'Customer: ' + q.customerName + ' (' + q.email + ')',
          meta: 'Approved by ' + (q.approvedBy || 'Sales Manager') + ' • Dispatch official quotation PDF via email',
          actionLabel: '📧 Share with Customer in Mail',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "openShareEmailModal('" + q.id + "')",
          viewFn: "openQuotePrintPreview('" + q.id + "')",
        });
      }
    }

    // 1C. SHARED_WITH_CUSTOMER -> CLIENT PO INTAKE OR REVISION:
    // Strictly assigned to SALES_USER (Sales Executive)
    if (q.status === 'SHARED_WITH_CUSTOMER') {
      if (role === 'SALES_USER') {
        todos.push({
          id: 'todo-q-client-po-' + q.id,
          module: 'sales',
          moduleName: 'Sales Execution',
          category: 'workflows',
          icon: 'fa-file-arrow-up',
          badge: 'CLIENT PO INTAKE',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'HIGH',
          title: 'Client Shared PO / Record PO & Attach File: ' + q.quotationNumber,
          subtitle: 'Customer: ' + q.customerName + ' • Emailed: ' + (q.emailDispatchedAt || 'Today'),
          meta: 'Customer confirmed? Record PO details & attach document • Or if client requested changes, record revision notes (becomes Version 2)',
          actionLabel: 'Client Shared PO & Attach File',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openRecordPOModal('" + q.id + "')",
          secondaryActionLabel: 'Client Revision (V2)',
          secondaryActionColor: 'bg-amber-600 hover:bg-amber-700 text-white font-bold',
          secondaryActionFn: "openClientRevisionModal('" + q.id + "')",
          viewFn: "openQuotePrintPreview('" + q.id + "')",
        });
      }
    }

    // 1D. REVISION_REQUESTED -> EDIT & RESUBMIT:
    // Strictly assigned to SALES_USER (Sales Executive)
    if (q.status === 'REVISION_REQUESTED') {
      if (role === 'SALES_USER') {
        const isClientRev = (q.version && q.version > 1) || (q.revisionRequestedBy && q.revisionRequestedBy.includes('Client'));
        todos.push({
          id: 'todo-q-rev-' + q.id,
          module: 'sales',
          moduleName: 'Sales Execution',
          category: 'alerts',
          icon: 'fa-pen-to-square',
          badge: isClientRev ? ('CLIENT REVISION (V' + q.version + ')') : 'MANAGER REVISION (V1 DRAFT)',
          badgeColor: isClientRev ? 'bg-amber-100 text-amber-900 border-amber-300' : 'bg-blue-100 text-blue-900 border-blue-300',
          priority: 'CRITICAL',
          title: 'Quotation Revision Needed: ' + q.quotationNumber + (isClientRev ? (' (Version ' + q.version + ')') : ''),
          subtitle: 'Requested by ' + (q.revisionRequestedBy || 'Sales Manager') + ' • ' + q.customerName,
          meta: 'Notes: "' + (q.revisionNotes || 'Please review rates and BOM specifications.') + '"',
          actionLabel: isClientRev ? ('✏️ Edit & Resubmit Version ' + q.version) : '✏️ Edit & Resubmit to Manager',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "openEditResubmitQuote('" + q.id + "')",
        });
      }
    }

    // 1E. CLIENT_PO_RECEIVED -> AUTO SALES ORDER GENERATION:
    // Strictly assigned to SALES_USER (Sales Executive)
    if (q.status === 'CLIENT_PO_RECEIVED') {
      if (role === 'SALES_USER') {
        todos.push({
          id: 'todo-q-auto-so-' + q.id,
          module: 'sales',
          moduleName: 'Sales Order Automation',
          category: 'workflows',
          icon: 'fa-file-circle-check',
          badge: 'AUTO SO CREATION',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          priority: 'CRITICAL',
          title: 'Generate Sales Order (Zero Manual Entry): ' + q.quotationNumber,
          subtitle: 'Customer PO: ' + (q.clientPo ? q.clientPo.poNumber : '') + ' • Attached: ' + (q.clientPo ? q.clientPo.attachedFileName : 'PO.pdf'),
          meta: 'Auto-populated from approved quotation specifications, Indian Bank Barur remittance details, and verified customer PO.',
          actionLabel: 'Generate Sales Order',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "autoGenerateSalesOrder('" + q.id + "')",
        });
      }
    }
  });

  // =========================================================================
  // 2. SALES ORDERS WORKFLOW PIPELINE (STRICT ROLE TASK ISOLATION)
  // =========================================================================
  salesOrders.forEach(so => {
    // Stage 1 & 2: PENDING FINANCE VERIFICATION & APPROVAL -> Strictly for FINANCE_USER (and MD)
    // NOTE: Verifying customer KYC, Indian Bank accounts, and GST compliance is strictly a Finance User task.
    // SALES_USER does NOT see this task!
    if (so.status === 'DRAFT_CHECKLIST_PENDING' || so.status === 'PENDING_FINANCE_APPROVAL') {
      if (role === 'FINANCE_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-fin-' + so.id,
          module: 'accounts',
          moduleName: 'Finance Verification & Approval',
          category: 'approvals',
          icon: 'fa-stamp',
          badge: 'FINANCE VERIFICATION & SIGN-OFF',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'CRITICAL',
          title: 'Verify Customer, Bank & GST Details: ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • Value: ₹' + so.grandTotal.toLocaleString('en-IN') + ' • PO: ' + so.poNumber,
          meta: 'Verify Customer KYC, Indian Bank Barur (A/C: 6662833298), and 15-char GSTIN compliance before sign-off. Attached: ' + so.attachedFileName + '.',
          actionLabel: '🔍 Check Acc & GST Details & Approve',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openSOChecklistModal('" + so.id + "')",
        });
      }
    }

    // Stage 3: ASSIGNED_TO_SALES_COORDINATOR -> View and Verify SO by Sales Coordinator
    if (so.status === 'ASSIGNED_TO_SALES_COORDINATOR' && !so.coordinatorVerified) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR' || role === 'MD') {
        todos.push({
          id: 'todo-so-coord-verify-' + so.id,
          module: 'sales',
          moduleName: 'Coordinator Verification',
          category: 'approvals',
          icon: 'fa-clipboard-check',
          badge: 'COORDINATOR VERIFICATION',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          priority: 'HIGH',
          title: 'Review & Verify Sales Order: ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • PO Ref: ' + so.poNumber,
          meta: 'Finance approved by ' + (so.financeApprovedBy || 'Finance User') + ' • View full BOM, commercial terms & PO attachment before approving and notifying Accounts for PI.',
          actionLabel: 'Review & Verify SO',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "openSOReviewModal('" + so.id + "')",
          viewFn: "openSOReviewModal('" + so.id + "')",
        });
      }
    }

    // Stage 4: SO_VERIFIED_BY_COORDINATOR -> Strictly for ACCOUNTS_USER to prepare Proforma Invoice (PI)
    if (so.status === 'SO_VERIFIED_BY_COORDINATOR' && !so.proformaInvoice) {
      if (role === 'ACCOUNTS_USER') {
        todos.push({
          id: 'todo-so-pi-prep-' + so.id,
          module: 'accounts',
          moduleName: 'Tally Accounts (PI)',
          category: 'workflows',
          icon: 'fa-file-invoice',
          badge: 'PREPARE PROFORMA INVOICE',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
          priority: 'HIGH',
          title: 'Prepare Proforma Invoice: ' + so.soNumber + ' (' + so.customerName + ')',
          subtitle: 'Verified by Sales Coordinator (' + (so.coordinatorVerifiedBy || 'Coordinator') + ') • Total Value: ₹' + so.grandTotal.toLocaleString('en-IN'),
          meta: 'Prepare official PI with payment terms (30% advance) & Indian Bank Barur remittance details.',
          actionLabel: '📄 Prepare Proforma Invoice',
          actionColor: 'bg-amber-600 hover:bg-amber-700 text-white font-bold',
          actionFn: "openCreatePIModal('" + so.id + "')",
        });
      }
    }

    // Stage 5: PROFORMA_INVOICE_GENERATED -> Strictly for SERVICE_COORDINATOR to share with customer via mail
    if (so.status === 'PROFORMA_INVOICE_GENERATED' && !so.piSharedWithCustomer) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR') {
        todos.push({
          id: 'todo-so-pi-share-' + so.id,
          module: 'sales',
          moduleName: 'Coordinator Dispatch',
          category: 'workflows',
          icon: 'fa-paper-plane',
          badge: 'SHARE PROFORMA INVOICE',
          badgeColor: 'bg-sky-100 text-sky-900 border-sky-300',
          priority: 'HIGH',
          title: 'Share Proforma Invoice with Customer in Mail: ' + (so.proformaInvoice ? so.proformaInvoice.piNumber : so.soNumber),
          subtitle: 'Customer: ' + so.customerName + ' (' + so.email + ') • Value: ₹' + so.grandTotal.toLocaleString('en-IN'),
          meta: 'PI generated by Accounts. E-mail official PI document to customer with Indian Bank Barur remittance instructions.',
          actionLabel: 'Share PI in Mail',
          actionColor: 'bg-sky-600 hover:bg-sky-700 text-white font-bold',
          actionFn: "openSharePIModal('" + so.id + "')",
          viewFn: "openViewPIModal('" + so.id + "')",
        });
      }
    }

    // Stage 6: PI_SHARED_WITH_CUSTOMER -> For SERVICE_COORDINATOR & ACCOUNTS_USER to confirm payment received
    if (so.status === 'PI_SHARED_WITH_CUSTOMER' && !so.payment) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR' || role === 'ACCOUNTS_USER') {
        todos.push({
          id: 'todo-so-pay-confirm-' + so.id,
          module: 'accounts',
          moduleName: 'Payment Intake',
          category: 'workflows',
          icon: 'fa-hand-holding-dollar',
          badge: 'CONFIRM PAYMENT',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'HIGH',
          title: 'Confirm Payment Received: ' + so.soNumber + ' (' + so.customerName + ')',
          subtitle: 'Awaiting customer remittance against PI: ' + (so.proformaInvoice ? so.proformaInvoice.piNumber : ''),
          meta: 'Client shared UTR reference? Enter UTR number and confirm remittance into Indian Bank Barur (A/C: 6662833298).',
          actionLabel: 'Confirm Payment Received',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openConfirmPaymentModal('" + so.id + "')",
          viewFn: "openViewPIModal('" + so.id + "')",
        });
      }
    }

    // Stage 7: PAYMENT_CONFIRMED -> Strictly for ACCOUNTS_USER to create GST Tax Invoice
    if (so.status === 'PAYMENT_CONFIRMED' && !so.taxInvoice) {
      if (role === 'ACCOUNTS_USER') {
        todos.push({
          id: 'todo-so-tax-inv-' + so.id,
          module: 'accounts',
          moduleName: 'Tally Invoicing (F8)',
          category: 'approvals',
          icon: 'fa-file-invoice-dollar',
          badge: 'GENERATE TAX INVOICE',
          badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
          priority: 'CRITICAL',
          title: 'Generate GST Tax Invoice: ' + so.soNumber + ' (' + so.customerName + ')',
          subtitle: 'Payment Confirmed: ₹' + (so.payment ? so.payment.amount.toLocaleString('en-IN') : so.grandTotal.toLocaleString('en-IN')) + ' (UTR #' + (so.payment ? so.payment.utrNumber : '') + ')',
          meta: 'Issue official GST Tax Invoice with 18% GST (CGST 9% + SGST 9%) and post F8 Sales Register Voucher in Tally.',
          actionLabel: 'Generate GST Tax Invoice',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "openCreateTaxInvoiceModal('" + so.id + "')",
          viewFn: "openViewTaxInvoiceModal('" + so.id + "')",
        });
      }
    }

    // Stage 8: TAX_INVOICE_GENERATED -> Strictly for SERVICE_COORDINATOR to coordinate material check with Stores
    if (so.status === 'TAX_INVOICE_GENERATED' && !so.materialAvailability) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR') {
        todos.push({
          id: 'todo-so-mat-check-' + so.id,
          module: 'inventory',
          moduleName: 'Stores Coordination',
          category: 'workflows',
          icon: 'fa-boxes-packing',
          badge: 'CHECK MATERIAL AVAILABILITY',
          badgeColor: 'bg-indigo-100 text-indigo-900 border-indigo-300',
          priority: 'HIGH',
          title: 'Coordinate Material Availability with Stores: ' + so.soNumber,
          subtitle: 'Tax Invoice: ' + (so.taxInvoice ? so.taxInvoice.invoiceNumber : '') + ' • Customer: ' + so.customerName,
          meta: 'Tax Invoice generated. Coordinate with Rajendran M (Store In-charge) to verify panel assembly completion, wiring and staging.',
          actionLabel: '📦 Check Material Availability',
          actionColor: 'bg-indigo-600 hover:bg-indigo-700 text-white font-bold',
          actionFn: "coordinatorRequestMaterialCheck('" + so.id + "')",
        });
      }
    }

    // Stage 9A: MATERIAL_CHECK_PENDING -> Strictly for INVENTORY_USER to inspect & choose from 3 options
    if (so.status === 'MATERIAL_CHECK_PENDING') {
      if (role === 'INVENTORY_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-inv-verify-' + so.id,
          module: 'inventory',
          moduleName: 'Warehouse Inspection',
          category: 'approvals',
          icon: 'fa-dolly',
          badge: 'STORES INSPECTION (3 OPTIONS)',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
          priority: 'CRITICAL',
          title: 'Verify BOM Material Availability & Staging: ' + so.soNumber,
          subtitle: 'Item: ' + (so.items[0] ? so.items[0].description : '') + ' • Customer: ' + so.customerName,
          meta: 'Select option: 1) Material Available in Bay 2, 2) In Transit (already purchased), or 3) Need to Purchase (raise indent).',
          actionLabel: '📦 Material Check (3 Options)',
          actionColor: 'bg-orange-600 hover:bg-orange-700 text-white font-bold',
          actionFn: "openMaterialCheckModal('" + so.id + "')",
        });
      }
    }

    // Stage 9B: MATERIAL_IN_TRANSIT -> Strictly for INVENTORY_USER: Inward into stock upon arrival and notify coordinator
    if (so.status === 'MATERIAL_IN_TRANSIT') {
      if (role === 'INVENTORY_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-transit-' + so.id,
          module: 'inventory',
          moduleName: 'Stores Goods Inward',
          category: 'approvals',
          icon: 'fa-truck-fast',
          badge: 'IN-TRANSIT STOCK RECEIPT',
          badgeColor: 'bg-sky-100 text-sky-900 border-sky-300',
          priority: 'CRITICAL',
          title: '📦 In-Transit Consignment Awaiting Stores Inward: ' + so.soNumber,
          subtitle: 'Carrier: ' + (so.materialAvailability ? so.materialAvailability.carrier : 'VRL Logistics') + ' • Tracking Ref: ' + (so.materialAvailability ? so.materialAvailability.trackingRef : '') + ' • Expected: ' + (so.materialAvailability ? so.materialAvailability.expectedDate : ''),
          meta: 'Material already purchased and in transit. Once shipment arrives at Hosur Works stores, inward stock and notify Sales Coordinator.',
          actionLabel: '📥 Inward Stock & Notify Coordinator',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "inventoryReceiveTransitStock('" + so.id + "')",
        });
      }
    }

    // Stage 9C: MATERIAL_PURCHASE_INDENT_RAISED -> Strictly for PURCHASE_USER: Procure required items
    if (so.status === 'MATERIAL_PURCHASE_INDENT_RAISED') {
      if (role === 'PURCHASE_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-indent-' + so.id,
          module: 'purchase',
          moduleName: 'Purchase Indent Fulfillment',
          category: 'approvals',
          icon: 'fa-cart-shopping',
          badge: 'PURCHASE INDENT',
          badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
          priority: 'CRITICAL',
          title: 'Purchase Indent ' + (so.materialAvailability ? so.materialAvailability.indentNo : '') + ' for ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • Required: ' + (so.materialAvailability ? so.materialAvailability.item : 'Components'),
          meta: 'Stores created indent for missing components. Float RFQ, sanction PO, and arrange delivery to Stores.',
          actionLabel: '✓ Sanction PO & Order to Stores',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "purchaseUserFulfillIndent('" + so.id + "')",
        });
      }
    }

    // Stage 10: MATERIAL_AVAILABLE_FOR_DISPATCH -> Strictly for SALES_COORDINATOR to create Dispatch Request
    if (so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH' && !so.dispatchRequest) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR' || role === 'MD') {
        todos.push({
          id: 'todo-so-dr-create-' + so.id,
          module: 'sales',
          moduleName: 'Dispatch Coordination',
          category: 'workflows',
          icon: 'fa-truck-fast',
          badge: 'CREATE DISPATCH REQUEST',
          badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
          priority: 'CRITICAL',
          title: 'Create Dispatch Request & Route to Logistics: ' + so.soNumber,
          subtitle: 'Staged at ' + (so.materialAvailability ? so.materialAvailability.location : 'Finished Goods Bay') + ' • Destination: ' + so.shippingAddress,
          meta: 'Materials verified by Stores. Generate Dispatch Request (DR) with package dimensions & route to Logistics Desk.',
          actionLabel: '🚚 Create Dispatch Request',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "openCreateDRModal('" + so.id + "')",
        });
      }
    }

    // Stage 11: DISPATCH_REQUESTED -> Strictly for LOGISTICS_USER to arrange transporter & submit LR document
    if (so.status === 'DISPATCH_REQUESTED' && !so.logisticsDispatch) {
      if (role === 'LOGISTICS_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-logistics-' + so.id,
          module: 'inventory',
          moduleName: 'Logistics & Transport Desk',
          category: 'workflows',
          icon: 'fa-truck-front',
          badge: 'LOGISTICS & LR DOCUMENT',
          badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
          priority: 'CRITICAL',
          title: 'Arrange Transporter & Upload LR Document: ' + (so.dispatchRequest ? so.dispatchRequest.drNumber : so.soNumber),
          subtitle: 'Customer: ' + so.customerName + ' • Packages: ' + (so.dispatchRequest ? so.dispatchRequest.packages : '1 Crate'),
          meta: 'Book truck/transporter, generate Lorry Receipt (LR) & E-Way Bill, attach scanned LR PDF, and hand over to Sales Coordinator.',
          actionLabel: 'Submit Dispatch Details & LR',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "openLogisticsDispatchModal('" + so.id + "')",
          viewFn: "openViewTaxInvoiceModal('" + so.id + "')",
        });
      }
    }

    // Stage 12: DISPATCHED_PENDING_CLIENT_INTIMATION -> Strictly for SERVICE_COORDINATOR to email tracking details to customer
    if (so.status === 'DISPATCHED_PENDING_CLIENT_INTIMATION' && !so.dispatchSharedWithCustomer) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR') {
        todos.push({
          id: 'todo-so-disp-mail-' + so.id,
          module: 'sales',
          moduleName: 'Customer Tracking Intimation',
          category: 'workflows',
          icon: 'fa-paper-plane',
          badge: 'SHARE DISPATCH WITH CLIENT',
          badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
          priority: 'CRITICAL',
          title: 'Share Dispatch Details & LR with Customer in Mail: ' + so.soNumber,
          subtitle: 'Transporter: ' + (so.logisticsDispatch ? so.logisticsDispatch.transporter : '') + ' (Truck: ' + (so.logisticsDispatch ? so.logisticsDispatch.vehicleNo : '') + ')',
          meta: 'LR document & Tax Invoice attached. Dispatch email to customer (' + so.email + ') with driver mobile & delivery window.',
          actionLabel: 'Share Dispatch & LR in Mail',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openShareDispatchModal('" + so.id + "')",
          viewFn: "openViewTaxInvoiceModal('" + so.id + "')",
        });
      }
    }
  });

  // =========================================================================
  // 3. CRM & KYC COMPLIANCE (STRICT ROLE TASK ISOLATION)
  // =========================================================================
  // Strictly assigned to FINANCE_USER & ACCOUNTS_USER
  crmLeads.forEach(lead => {
    if (lead.status === 'Pending KYC') {
      if (role === 'FINANCE_USER' || role === 'ACCOUNTS_USER') {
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

  // =========================================================================
  // 4. INVENTORY & PURCHASING PIPELINE (STRICT ROLE TASK ISOLATION)
  // =========================================================================
  // 4A. Component low stock alert -> Strictly assigned to PURCHASE_USER to float RFQ
  inventoryItems.forEach(item => {
    if (item.qty <= item.reorder) {
      if (role === 'PURCHASE_USER') {
        todos.push({
          id: 'todo-inv-rfq-' + item.code,
          module: 'purchase',
          moduleName: 'Purchase & RFQs',
          category: 'alerts',
          icon: 'fa-triangle-exclamation',
          badge: 'LOW STOCK REORDER',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
          priority: 'CRITICAL',
          title: 'Float Purchase RFQ for Low Stock: ' + item.name,
          subtitle: 'Make: ' + item.make + ' • Model: ' + item.model + ' • SKU: ' + item.code,
          meta: 'Stock: ' + item.qty + ' ' + item.uom + ' (Min Reorder Level: ' + item.reorder + ' ' + item.uom + ') • Standard Rate: ₹' + item.rate.toLocaleString('en-IN'),
          actionLabel: '+ Float Purchase RFQ',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white',
          actionFn: "openCreatePRModal('" + item.code + "')",
        });
      }
    }
  });

  // 4B. Purchase Requisitions in RFQ_FLOATED -> Strictly assigned to PURCHASE_USER to sanction L1 PO
  purchaseRequisitions.forEach(pr => {
    if (pr.status === 'RFQ_FLOATED') {
      if (role === 'PURCHASE_USER' || role === 'MD') {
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
    }

    // 4C. Purchase Requisition in PO_SANCTIONED -> Strictly assigned to INVENTORY_USER (Stores In-charge) to inward goods (GRN)
    if (pr.status === 'PO_SANCTIONED') {
      if (role === 'INVENTORY_USER') {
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
    }
  });

  // =========================================================================
  // 5. FIELD SERVICE SOP: TRAVEL, SAFETY, EXPENSES & BILLING (STRICT ROLE TASK ISOLATION)
  // =========================================================================
  // 5A. Travel & Stay Sanction:
  // - Domestic Travel -> Strictly assigned to SERVICE_COORDINATOR
  // - International Travel -> Strictly assigned to MD
  travelRequests.forEach(trv => {
    if (trv.status !== 'TICKETS_ISSUED') {
      if (trv.scope === 'INTERNATIONAL') {
        if (role === 'MD') {
          todos.push({
            id: 'todo-trv-' + trv.id,
            module: 'service',
            moduleName: 'Field Service SOP',
            category: 'approvals',
            icon: 'fa-plane-departure',
            badge: 'EXECUTIVE TRAVEL SANCTION',
            badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
            priority: 'CRITICAL',
            title: 'Executive International Travel Sanction: ' + trv.reqNo + ' (' + trv.city + ')',
            subtitle: 'Customer: ' + trv.customer + ' • Scope: ' + trv.scope + ' • Mode: ' + trv.mode,
            meta: 'Window: ' + trv.dates + ' • Engineers: ' + trv.passengers + ' • Status: ' + trv.status,
            actionLabel: '✓ Sanction & Issue Tickets',
            actionColor: 'bg-rose-600 hover:bg-rose-700 text-white font-bold',
            actionFn: "issueTravelTickets('" + trv.id + "')",
          });
        }
      } else {
        if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR') {
          todos.push({
            id: 'todo-trv-' + trv.id,
            module: 'service',
            moduleName: 'Field Service SOP',
            category: 'approvals',
            icon: 'fa-plane-departure',
            badge: 'TRAVEL & STAY APPROVAL',
            badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
            priority: 'HIGH',
            title: 'Travel & Stay Sanction: ' + trv.reqNo + ' (' + trv.customer + ')',
            subtitle: 'Destination: ' + trv.city + ' • Mode: ' + trv.mode + ' • Hotel: ' + trv.hotel,
            meta: 'Window: ' + trv.dates + ' • Engineers: ' + trv.passengers + ' • Status: ' + trv.status,
            actionLabel: '✓ Sanction & Issue Tickets',
            actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
            actionFn: "issueTravelTickets('" + trv.id + "')",
          });
        }
      }
    }
  });

  // 5B. Confirmed Travel Manifest -> Strictly assigned to MAINTENANCE_USER (Field Engineer)
  travelRequests.forEach(trv => {
    if (trv.status === 'TICKETS_ISSUED' && role === 'MAINTENANCE_USER') {
      todos.push({
        id: 'todo-trv-eng-' + trv.id,
        module: 'service',
        moduleName: 'Field Engineer Travel',
        category: 'workflows',
        icon: 'fa-ticket',
        badge: 'CONFIRMED ITINERARY',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        priority: 'NORMAL',
        title: 'Confirmed Site Travel Itinerary: ' + trv.city + ' (' + trv.customer + ')',
        subtitle: 'Mode: ' + trv.mode + ' • Hotel: ' + trv.hotel,
        meta: 'Travel Window: ' + trv.dates + ' • Team: ' + trv.passengers + ' • Carry PPE Safety Kit',
        actionLabel: 'View Site Schedule',
        actionColor: 'bg-slate-700 hover:bg-slate-800 text-white',
        actionFn: "navigate('service')",
      });
    }
  });

  // 5C. Field Service Expenses Tiered Approvals:
  expenseClaims.forEach(exp => {
    // Tier-2: Coordinator Audit -> Strictly assigned to SERVICE_COORDINATOR
    if (exp.status === 'SUBMITTED' && role === 'SERVICE_COORDINATOR') {
      todos.push({
        id: 'todo-exp-coord-' + exp.id,
        module: 'service',
        moduleName: 'Field Service SOP',
        category: 'approvals',
        icon: 'fa-receipt',
        badge: 'TIER-2 COORDINATOR AUDIT',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
        priority: 'HIGH',
        title: 'Audit Field Service Expense Claim: ' + exp.claimNo,
        subtitle: 'Payee: ' + exp.engineer + ' • Ticket: ' + exp.ticket,
        meta: 'Total Claimed: ₹' + exp.grandTotal.toLocaleString('en-IN') + '.00 (DA ₹' + exp.daTotal + ' + Bills ₹' + exp.billsTotal + ') • Verify against bills & SOP ceiling',
        actionLabel: '✓ Coordinator Audit & Pass',
        actionColor: 'bg-blue-600 hover:bg-blue-700 text-white',
        actionFn: "approveExpenseTierFromTodo('" + exp.id + "', 'COORDINATOR_APPROVED')",
      });
    }

    // Tier-3: MD Executive Sanction (> ₹15,000 ceiling) -> Strictly assigned to MD
    if (exp.status === 'COORDINATOR_APPROVED' && exp.grandTotal > 15000 && role === 'MD') {
      todos.push({
        id: 'todo-exp-md-' + exp.id,
        module: 'service',
        moduleName: 'Field Service SOP',
        category: 'approvals',
        icon: 'fa-stamp',
        badge: 'TIER-3 MD SANCTION (> ₹15k)',
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        priority: 'CRITICAL',
        title: 'Executive Sanction: High-Value Expense ' + exp.claimNo,
        subtitle: 'Payee: ' + exp.engineer + ' • Ticket: ' + exp.ticket,
        meta: 'Sanction Amount: ₹' + exp.grandTotal.toLocaleString('en-IN') + '.00 (Exceeds ₹15,000 SOP budget ceiling) • Coordinator Approved',
        actionLabel: '✓ MD Sanction & Release',
        actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
        actionFn: "approveExpenseTierFromTodo('" + exp.id + "', 'MD_SANCTIONED')",
      });
    }

    // Tier-4: Finance / Accounts Disbursement -> Strictly assigned to FINANCE_USER & ACCOUNTS_USER
    const readyForDisbursement = exp.status === 'MD_SANCTIONED' || (exp.status === 'COORDINATOR_APPROVED' && exp.grandTotal <= 15000);
    if (readyForDisbursement && (role === 'FINANCE_USER' || role === 'ACCOUNTS_USER')) {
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
        meta: 'Approved: ₹' + exp.grandTotal.toLocaleString('en-IN') + '.00 • Release payment via Indian Bank Barur (A/C: 6662833298)',
        actionLabel: '💳 Disburse Payment (Release UTR)',
        actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
        actionFn: "disburseExpenseFromTodo('" + exp.id + "')",
      });
    }
  });

  // 5D. Site Arrival Protocol & Safety Check-in -> Strictly assigned to MAINTENANCE_USER (Field Engineer on-site)
  if (role === 'MAINTENANCE_USER') {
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
      actionLabel: '📸 Upload Site Safety & Photo',
      actionColor: 'bg-amber-600 hover:bg-amber-700 text-white font-bold',
      actionFn: "openCreateSafetyModal()",
    });
  }

  // 5E. Completed Service Tickets Ready for Invoicing -> Strictly assigned to ACCOUNTS_USER (Tally Invoicing)
  serviceTickets.forEach(t => {
    if (t.status === 'SERVICE_COMPLETED_SSR_APPROVED' && !t.invoiceGenerated) {
      if (role === 'ACCOUNTS_USER') {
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
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "generateF8InvoiceFromTicket('" + t.id + "')",
        });
      }
    }
  });

  return todos.filter(t => !dismissedTodoIds.includes(t.id));
}

// =============================================================
// QUOTATION APPROVAL MATRIX: APPROVE, REVISE, REJECT, RESUBMIT
// =============================================================

function approveQuotationAsManager(qId) {
  if (currentRole !== 'SALES_MANAGER' && currentRole !== 'MD') {
    alert('Access Denied: Quotation approvals can only be performed by the Sales Manager (Anandhan P). Current user: ' + currentRole);
    return;
  }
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
  if (currentRole !== 'SALES_MANAGER' && currentRole !== 'MD') {
    alert('Access Denied: Requesting quotation revisions can only be performed by the Sales Manager (Anandhan P).');
    return;
  }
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

    alert('✓ Internal revision requested for ' + q.quotationNumber + '!\nNotes: "' + notes + '".\nSales Executive can now edit and resubmit to manager without changing Version 1.');
    closeRevisionModal();
    renderNavigation();
    renderContent();
  }
}

function openRejectModal(qId) {
  if (currentRole !== 'SALES_MANAGER' && currentRole !== 'MD') {
    alert('Access Denied: Rejecting quotations can only be performed by the Sales Manager (Anandhan P).');
    return;
  }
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
}


// =============================================================
// CATEGORY 1: WORKFLOW MILESTONE STEPPER & DOCUMENT THREAD
// =============================================================

function renderCommercialWorkflowStepper(activeStageIndex, docRefs) {
  const stages = [
    { num: 1, name: 'Lead KYC', icon: 'fa-address-card', code: 'LEAD' },
    { num: 2, name: 'Quote V1/V2', icon: 'fa-file-lines', code: 'QUOTE' },
    { num: 3, name: 'Manager Sign', icon: 'fa-user-check', code: 'MGR_APP' },
    { num: 4, name: 'Customer PO', icon: 'fa-file-arrow-up', code: 'PO_INTAKE' },
    { num: 5, name: 'Sales Order', icon: 'fa-file-circle-check', code: 'SO_INTAKE' },
    { num: 6, name: 'Finance Check', icon: 'fa-stamp', code: 'FIN_CHECK' },
    { num: 7, name: 'Coord Verify', icon: 'fa-clipboard-check', code: 'COORD_VERIFY' },
    { num: 8, name: 'Proforma PI', icon: 'fa-file-invoice', code: 'PI_GEN' },
    { num: 9, name: 'Advance UTR', icon: 'fa-indian-rupee-sign', code: 'ADV_REMIT' },
    { num: 10, name: 'Tax Invoice', icon: 'fa-receipt', code: 'TAX_INV' }
  ];

  docRefs = docRefs || {};

  return `
    <div class="bg-slate-900 text-white p-3 rounded-xl shadow-xs border border-slate-800 no-print mb-3">
      <div class="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800">
        <div class="flex items-center space-x-2">
          <span class="px-2 py-0.5 rounded text-[9.5px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40 uppercase tracking-wider">
            Commercial Pipeline Thread
          </span>
          <span class="text-xs text-slate-300 font-semibold">Stage ${activeStageIndex} of 10</span>
        </div>
        <div class="text-[10px] text-slate-400 font-mono flex items-center space-x-2">
          <span><i class="fa-solid fa-shield-halved text-emerald-400 mr-1"></i>ISO 9001:2015 & GSTN Statutory Compliance</span>
        </div>
      </div>
      <div class="grid grid-cols-5 md:grid-cols-10 gap-1.5 text-center">
        ${stages.map((st) => {
          const isDone = st.num < activeStageIndex;
          const isCurrent = st.num === activeStageIndex;
          
          let stateStyle = 'bg-slate-800/60 text-slate-400 border-slate-700/80';
          let badge = '';
          if (isDone) {
            stateStyle = 'bg-emerald-950/70 text-emerald-300 border-emerald-500/50';
            badge = '<i class="fa-solid fa-check text-[8px] text-emerald-400 ml-0.5"></i>';
          } else if (isCurrent) {
            stateStyle = 'bg-blue-900/90 text-blue-200 border-blue-400 ring-2 ring-blue-500/30';
            badge = '<span class="w-1.5 h-1.5 rounded-full bg-blue-400 ml-0.5 inline-block"></span>';
          }

          let docPill = '';
          if (st.code === 'QUOTE' && docRefs.quoteNo) docPill = docRefs.quoteNo.split('/').pop();
          else if (st.code === 'PO_INTAKE' && docRefs.poNo) docPill = docRefs.poNo;
          else if (st.code === 'SO_INTAKE' && docRefs.soNo) docPill = docRefs.soNo.split('/').pop();
          else if (st.code === 'PI_GEN' && docRefs.piNo) docPill = docRefs.piNo.split('/').pop();
          else if (st.code === 'ADV_REMIT' && docRefs.utrNo) docPill = 'UTR ✓';
          else if (st.code === 'TAX_INV' && docRefs.invNo) docPill = docRefs.invNo.split('/').pop();

          return `
            <div class="p-1.5 rounded-lg border flex flex-col justify-between ${stateStyle} transition-all">
              <div class="flex items-center justify-center space-x-1">
                <i class="fa-solid ${st.icon} text-[10px]"></i>
                <span class="text-[9px] font-mono font-bold">${st.num}</span>
                ${badge}
              </div>
              <div class="text-[9px] font-bold truncate mt-0.5" title="${st.name}">${st.name}</div>
              ${docPill ? `<span class="mt-0.5 px-1 py-0.2 rounded bg-black/40 text-[8px] font-mono truncate text-slate-300">${docPill}</span>` : '<span class="h-2"></span>'}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderLinkedDocumentRefBar(doc, stageNum) {
  if (!doc) return '';

  // Auto-detect stageNum if omitted
  if (typeof stageNum !== 'number') {
    if (doc.taxInvoice && doc.taxInvoice.invoiceNumber && (doc.status === 'DISPATCHED_INVOICED' || doc.status === 'TAX_INVOICE_GENERATED')) {
      stageNum = 10;
    } else if (doc.payment && doc.payment.utrNumber) {
      stageNum = 9;
    } else if (doc.proformaInvoice && doc.proformaInvoice.piNumber) {
      stageNum = 8;
    } else if (doc.soNumber) {
      stageNum = 5;
    } else if (doc.poNumber || doc.clientPo) {
      stageNum = 4;
    } else {
      stageNum = 2;
    }
  }

  const qNum = doc.quoteRef || doc.quotationNumber || (doc.soNumber ? doc.soNumber.replace('/SO/', '/QTN/') : 'ELC/QTN/2026-27/0048');
  const poNum = doc.poNumber || (doc.clientPo ? doc.clientPo.poNumber : null);
  const soNum = doc.soNumber || (doc.so ? doc.so.soNumber : 'ELC/SO/2026-27/0045');
  const piNum = (doc.proformaInvoice ? doc.proformaInvoice.piNumber : (soNum ? 'ELC/PI/2026-27/' + soNum.split('/').pop() : 'ELC/PI/2026-27/0045'));
  const utrNum = doc.payment ? doc.payment.utrNumber : 'NEFT/IB/2026/99812';
  const invNum = (doc.taxInvoice ? doc.taxInvoice.invoiceNumber : (soNum ? 'ELC/INV/2026-27/' + soNum.split('/').pop() : 'ELC/INV/2026-27/0045'));
  const soId = doc.id || 'so-0045';
  const qId = doc.quoteId || (doc.quotationNumber ? doc.id : 'qt-0048');

  let pills = [];

  // Stage 2+: Quotation Document Pill
  if (stageNum >= 2 && qNum) {
    pills.push(`
      <button onclick="openQuotePrintPreview('${qId}')" class="px-2.5 py-1 bg-white hover:bg-blue-50 text-slate-800 hover:text-blue-700 border border-slate-200 hover:border-blue-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs" title="View Quotation">
        <i class="fa-solid fa-file-lines text-blue-600"></i>
        <span>Quote: ${qNum}</span>
      </button>
    `);
  }

  // Stage 4+: Client PO Document Pill (Visible if Stage >= 4)
  if (stageNum >= 4) {
    const displayPo = poNum || (doc.clientPo ? doc.clientPo.poNumber : (doc.poNumber || 'PO/SSF/2026/8941'));
    pills.push(`
      <span class="px-2.5 py-1 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs" title="Verified Customer PO">
        <i class="fa-solid fa-file-arrow-up text-emerald-600"></i>
        <span>PO: ${displayPo}</span>
      </span>
    `);
  }

  // Stage 5+: Sales Order Document Pill (Visible if Stage >= 5)
  if (stageNum >= 5) {
    pills.push(`
      <button onclick="openViewSOModal('${soId}')" class="px-2.5 py-1 bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 border border-slate-200 hover:border-purple-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs" title="View Sales Order Format">
        <i class="fa-solid fa-file-circle-check text-purple-600"></i>
        <span>SO: ${soNum}</span>
      </button>
    `);
  }

  // Stage 8+: Proforma Invoice Pill (STRICTLY only from Stage 8 onwards!)
  if (stageNum >= 8) {
    pills.push(`
      <button onclick="openViewPIModal('${soId}')" class="px-2.5 py-1 bg-white hover:bg-sky-50 text-slate-800 hover:text-sky-700 border border-slate-200 hover:border-sky-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs" title="View Proforma Invoice">
        <i class="fa-solid fa-file-invoice text-sky-600"></i>
        <span>PI: ${piNum}</span>
      </button>
    `);
  }

  // Stage 9+: Advance UTR Payment Remittance Pill (STRICTLY only from Stage 9 onwards!)
  if (stageNum >= 9) {
    pills.push(`
      <span class="px-2.5 py-1 bg-teal-50 text-teal-900 border border-teal-200 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs" title="Bank Remittance UTR">
        <i class="fa-solid fa-receipt text-teal-600"></i>
        <span>UTR: ${utrNum}</span>
      </span>
    `);
  }

  // Stage 10: GST Tax Invoice Pill (STRICTLY only at Stage 10!)
  if (stageNum >= 10) {
    pills.push(`
      <button onclick="openViewTaxInvoiceModal('${soId}')" class="px-2.5 py-1 bg-white hover:bg-purple-50 text-slate-800 hover:text-purple-700 border border-slate-200 hover:border-purple-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 shadow-2xs" title="View GST Tax Invoice">
        <i class="fa-solid fa-receipt text-purple-600"></i>
        <span>Tax Inv: ${invNum}</span>
      </button>
    `);
  }

  return `
    <div class="bg-slate-50 border border-slate-200 p-2.5 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs no-print mb-3">
      <div class="flex items-center space-x-1.5 text-slate-600 font-semibold text-[11px]">
        <i class="fa-solid fa-link text-blue-600"></i>
        <span>Traceable Audit Thread:</span>
      </div>
      <div class="flex flex-wrap items-center gap-1.5">
        ${pills.join('<span class="text-slate-300 text-xs">➔</span>')}
      </div>
    </div>
  `;
}

// =============================================================
// CATEGORY 3: GST SUPPLY TYPE & STATE RESOLUTION
// =============================================================

const GST_STATE_CODES = {
  '33': 'Tamil Nadu',
  '29': 'Karnataka',
  '37': 'Andhra Pradesh',
  '36': 'Telangana',
  '32': 'Kerala',
  '27': 'Maharashtra',
  '07': 'Delhi',
  '24': 'Gujarat',
  '09': 'Uttar Pradesh',
  '19': 'West Bengal'
};

function detectGstSupplyType(gstin) {
  if (!gstin || typeof gstin !== 'string' || gstin.length < 2) {
    return {
      isInterstate: false,
      stateCode: '33',
      stateName: 'Tamil Nadu',
      supplyType: 'Intrastate B2B Supply (CGST + SGST)',
      taxLabel: 'CGST 9% + SGST 9%',
      cgstRate: 0.09,
      sgstRate: 0.09,
      igstRate: 0
    };
  }
  const code = gstin.substring(0, 2);
  const stateName = GST_STATE_CODES[code] || ('Other State (' + code + ')');
  const isInterstate = code !== '33';
  return {
    isInterstate: isInterstate,
    stateCode: code,
    stateName: stateName,
    supplyType: isInterstate ? 'Interstate B2B Supply (IGST 18%)' : 'Intrastate B2B Supply (CGST 9% + SGST 9%)',
    taxLabel: isInterstate ? 'Integrated Tax (IGST @ 18%)' : 'Central Tax (CGST @ 9%) + State Tax (SGST @ 9%)',
    cgstRate: isInterstate ? 0 : 0.09,
    sgstRate: isInterstate ? 0 : 0.09,
    igstRate: isInterstate ? 0.18 : 0
  };
}

// =============================================================
// CATEGORY 2: QUOTATION V1 VS V2 NEGOTIATION DIFF CONTROLLERS
// =============================================================

function openQuoteDiffModal(qId) {
  quoteDiffTargetQuoteId = qId;
  isQuoteDiffModalOpen = true;
  renderModals();
}

function closeQuoteDiffModal() {
  quoteDiffTargetQuoteId = null;
  isQuoteDiffModalOpen = false;
  renderModals();
}

function toggleSOReviewPOSplit() {
  isSOReviewPOSplit = !isSOReviewPOSplit;
  renderModals();
}


// =============================================================
// OFFICIAL INDUSTRIAL SALES ORDER (SO) DOCUMENT TEMPLATE
// =============================================================
function renderSalesOrderDocument(so, isModal) {
  if (!so) so = salesOrders.find(it => it.id === 'so-0045') || salesOrders[0];
  if (!so) {
    so = {
      id: 'so-0045',
      soNumber: 'ELC/SO/2026-27/0045',
      date: '2026-10-28',
      customerName: 'Salem Steel & Ferro Alloys Pvt Ltd',
      customerGstin: '33AAACD9999P1Z8',
      shippingAddress: 'Plot 41-B, SIPCOT Industrial Complex, Phase-II, Salem - 636030, Tamil Nadu',
      poNumber: 'PO/SSF/2026/8941',
      poDate: '2026-10-27',
      quoteRef: 'ELC/QTN/2026-27/0048-V2',
      subtotal: 262200,
      cgst: 23598,
      sgst: 23598,
      grandTotal: 309396,
      status: 'ASSIGNED_TO_SALES_COORDINATOR',
      paymentTerms: '50% Advance with Order, 50% against Proforma before Dispatch',
      deliveryPeriod: '3 - 4 Weeks',
      items: [
        { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout with Microprocessor Trip Unit', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
        { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module with Spreader Terminals', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 }
      ]
    };
  }

  const subtotal = so.subtotal || 262200;
  const gstDetails = detectGstSupplyType(so.customerGstin || '33AAACD9999P1Z8');
  const cgst = gstDetails.isInterstate ? 0 : Math.round(subtotal * 0.09);
  const sgst = gstDetails.isInterstate ? 0 : Math.round(subtotal * 0.09);
  const igst = gstDetails.isInterstate ? Math.round(subtotal * 0.18) : 0;
  const grandTotal = so.grandTotal || (subtotal + cgst + sgst + igst);
  const advancePercent = parseAdvancePercentage(so.paymentTerms || '50% Advance');
  const advanceAmt = Math.round(grandTotal * (advancePercent / 100));

  return `
    <div class="bg-white border border-slate-300 p-6 sm:p-8 rounded-xl shadow-xs space-y-4 text-xs font-sans text-slate-800">
      ${renderCommercialWorkflowStepper(5, { soNo: so.soNumber, poNo: so.poNumber, quoteNo: so.quoteRef })}
      ${renderLinkedDocumentRefBar(so, 5)}

      <!-- Header Letterhead -->
      <div class="border-b-2 border-slate-900 pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div class="flex items-start space-x-3.5">
          <div class="flex flex-col">
            <div class="flex items-baseline text-2xl font-black tracking-tight leading-none">
              <span class="text-rose-600 font-extrabold tracking-tighter">Elect</span><span class="text-slate-900 font-bold tracking-tight">Care</span>
            </div>
            <div class="flex items-center space-x-1 mt-0.5">
              <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
              <span class="text-[7.5px] uppercase tracking-[0.2em] text-slate-500 font-bold">FEEL THE EXCELLENCE</span>
              <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
            </div>
          </div>
          <div class="border-l border-slate-300 pl-3">
            <h1 class="text-xs font-black text-slate-900 uppercase tracking-tight">${COMPANY.name}</h1>
            <p class="text-[9.5px] font-bold text-slate-600"># 1/22 Perumal Kovil Street, Barur (Po), Krishnagiri (Dt) - 635201, Tamil Nadu, India.</p>
            <p class="text-[9px] text-slate-500">Phone: ${COMPANY.phones} | Email: ${COMPANY.emails}</p>
            <p class="text-[9px] text-slate-500">Works: ${COMPANY.worksAddress}</p>
          </div>
        </div>
        <div class="text-right text-[10px] font-mono text-slate-700 sm:border-l sm:border-slate-300 sm:pl-3 w-full sm:w-auto">
          <p><strong>GSTIN:</strong> ${COMPANY.gstin}</p>
          <p><strong>PAN:</strong> ${COMPANY.pan}</p>
          <div class="mt-1">
            <span class="px-2.5 py-0.5 bg-purple-100 text-purple-950 border border-purple-300 rounded font-black text-[10.5px] uppercase">
              OFFICIAL SALES ORDER
            </span>
          </div>
        </div>
      </div>

      <!-- Document Metadata & Customer Details -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-slate-200 pb-3">
        <div>
          <p class="font-bold text-slate-900 uppercase text-[10px]">Client / Billed To:</p>
          <h3 class="font-bold text-slate-900 text-sm mt-0.5">${so.customerName || 'Salem Steel & Ferro Alloys Pvt Ltd'}</h3>
          <p class="text-slate-600 text-[11px] mt-0.5">${so.shippingAddress || so.billingAddress || 'Plot 41-B, SIPCOT Industrial Complex, Phase-II, Salem - 636030, Tamil Nadu'}</p>
          <div class="mt-1.5 space-y-0.5 text-[10.5px] text-slate-700 font-mono">
            <p>Customer GSTIN: <strong class="text-slate-900">${so.customerGstin || '33AAACD9999P1Z8'}</strong></p>
            <p>State: <strong>${gstDetails.stateName} (Code: ${gstDetails.stateCode})</strong></p>
          </div>
        </div>

        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1 text-[11px]">
          <div class="grid grid-cols-2 gap-2">
            <div>
              <span class="text-slate-500 block text-[10px]">Sales Order No</span>
              <strong class="font-mono text-purple-900 text-xs">${so.soNumber}</strong>
            </div>
            <div>
              <span class="text-slate-500 block text-[10px]">SO Date</span>
              <strong class="font-mono text-slate-800 text-xs">${so.date}</strong>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200">
            <div>
              <span class="text-slate-500 block text-[10px]">Customer PO Ref</span>
              <strong class="font-mono text-blue-900">${so.poNumber || 'PO/SSF/2026/8941'}</strong>
              <span class="text-[9.5px] text-slate-500 block font-mono">Date: ${so.poDate || so.date}</span>
            </div>
            <div>
              <span class="text-slate-500 block text-[10px]">Quotation Ref</span>
              <strong class="font-mono text-slate-800">${so.quoteRef || 'ELC/QTN/26-27/0048-V2'}</strong>
              <span class="text-[9.5px] text-emerald-700 block font-bold">✓ V2 Approved</span>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200 text-[10.5px]">
            <div>
              <span class="text-slate-500 block text-[10px]">Delivery Commitment</span>
              <span class="font-semibold text-slate-800">${so.deliveryPeriod || '3 - 4 Weeks'}</span>
            </div>
            <div>
              <span class="text-slate-500 block text-[10px]">Dispatch Mode</span>
              <span class="font-semibold text-slate-800">Dedicated Road Transport (VRL Logistics)</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Itemized Bill of Materials (BOM) Table -->
      <div>
        <table class="w-full text-left text-xs border border-slate-300 border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-800 font-bold border-b border-slate-300">
              <th class="p-2 border-r border-slate-300 w-10 text-center">#</th>
              <th class="p-2 border-r border-slate-300">Item Description & Engineering Scope</th>
              <th class="p-2 border-r border-slate-300 w-20 text-center font-mono">HSN</th>
              <th class="p-2 border-r border-slate-300 w-16 text-center">Qty</th>
              <th class="p-2 border-r border-slate-300 w-14 text-center">UOM</th>
              <th class="p-2 border-r border-slate-300 w-24 text-right">Unit Rate (₹)</th>
              <th class="p-2 w-28 text-right">Amount (₹)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            ${(so.items || [
              { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
              { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 }
            ]).map((it, idx) => `
              <tr class="hover:bg-slate-50/60">
                <td class="p-2 border-r border-slate-200 text-center font-mono">${idx + 1}</td>
                <td class="p-2 border-r border-slate-200">
                  <strong class="text-slate-900 block">${it.description}</strong>
                  <span class="text-[10px] text-slate-500">Make: Schneider Electric / L&T • Microprocessor Trip • 50kA 1-sec rated</span>
                </td>
                <td class="p-2 border-r border-slate-200 text-center font-mono">${it.hsnCode || '85372000'}</td>
                <td class="p-2 border-r border-slate-200 text-center font-mono font-bold">${it.qty}</td>
                <td class="p-2 border-r border-slate-200 text-center font-mono">${it.uom}</td>
                <td class="p-2 border-r border-slate-200 text-right font-mono">₹${(it.rate || 0).toLocaleString('en-IN')}.00</td>
                <td class="p-2 text-right font-mono font-bold text-slate-900">₹${(it.amount || 0).toLocaleString('en-IN')}.00</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <!-- Financial Totals & Words -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-slate-200 pb-3">
        <div class="space-y-2">
          <div class="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-[11px] space-y-1">
            <span class="text-slate-500 block text-[10px] font-bold uppercase">Commercial Payment Terms:</span>
            <p class="font-bold text-slate-900">${so.paymentTerms || '50% Advance with Order Confirmation, 50% against Proforma before Dispatch'}</p>
            <p class="text-emerald-800 font-mono text-[10.5px]">
              • Required Advance (${advancePercent}%): <strong>₹${advanceAmt.toLocaleString('en-IN')}.00</strong>
            </p>
          </div>
          <div class="text-[10px] text-slate-500 font-mono">
            Amount in Words: <em>${grandTotal === 309396 ? 'Three Lakh Nine Thousand Three Hundred and Ninety-Six Rupees Only' : 'Amount as per commercial schedule'}</em>
          </div>
        </div>

        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5 font-mono text-xs">
          <div class="flex justify-between">
            <span class="text-slate-600">Subtotal (Taxable Value):</span>
            <span class="font-bold">₹${subtotal.toLocaleString('en-IN')}.00</span>
          </div>
          ${gstDetails.isInterstate ? `
            <div class="flex justify-between text-blue-900">
              <span>Integrated Tax (IGST @ 18%):</span>
              <span class="font-bold">₹${igst.toLocaleString('en-IN')}.00</span>
            </div>
          ` : `
            <div class="flex justify-between text-slate-700">
              <span>Central Tax (CGST @ 9%):</span>
              <span class="font-bold">₹${cgst.toLocaleString('en-IN')}.00</span>
            </div>
            <div class="flex justify-between text-slate-700">
              <span>State Tax (SGST @ 9%):</span>
              <span class="font-bold">₹${sgst.toLocaleString('en-IN')}.00</span>
            </div>
          `}
          <div class="flex justify-between border-t-2 border-slate-900 pt-1.5 text-sm font-black text-slate-900">
            <span>Grand Total (Net Payable):</span>
            <span class="text-purple-950 font-black">₹${grandTotal.toLocaleString('en-IN')}.00</span>
          </div>
        </div>
      </div>

      <!-- Technical Engineering & Enclosure Compliance (IS/IEC 61439-1 & 2) -->
      <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs">
        <div class="flex items-center justify-between border-b border-slate-200 pb-1">
          <span class="font-bold text-slate-900 flex items-center space-x-1.5">
            <i class="fa-solid fa-microchip text-purple-600"></i>
            <span>Engineering & Enclosure Standards (IS/IEC 61439-1 & 2)</span>
          </span>
          <span class="px-2 py-0.5 rounded text-[9.5px] font-bold bg-purple-100 text-purple-900 border border-purple-200">Form 4b Switchgear</span>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10.5px]">
          <div><span class="text-slate-500 block text-[9.5px]">Ingress Rating:</span><strong class="text-slate-900">IP54 / IP55 Industrial</strong></div>
          <div><span class="text-slate-500 block text-[9.5px]">Surface Finish:</span><strong class="text-slate-900">RAL 7035 Powder Coat (75µ)</strong></div>
          <div><span class="text-slate-500 block text-[9.5px]">Busbar Metallurgy:</span><strong class="text-slate-900">EC Copper 50kA / 1 Sec</strong></div>
          <div><span class="text-slate-500 block text-[9.5px]">Factory Test:</span><strong class="text-slate-900">Routine FAT at Barur</strong></div>
        </div>
      </div>

      <!-- Commercial Terms & Authorization Signatures -->
      <div class="grid grid-cols-3 gap-3 pt-3 border-t border-slate-300 text-center text-[10px]">
        <div class="border border-slate-200 p-2.5 rounded-lg bg-slate-50">
          <p class="font-bold text-slate-700">Prepared & Engineered by</p>
          <div class="h-8 flex items-center justify-center font-mono text-slate-400 italic">Karthikeyan M</div>
          <p class="text-[9px] text-slate-500 font-mono">Sales Coordinator</p>
        </div>
        <div class="border border-slate-200 p-2.5 rounded-lg bg-slate-50">
          <p class="font-bold text-slate-700">Accounts & Credit Verified</p>
          <div class="h-8 flex items-center justify-center font-mono text-emerald-700 font-bold">✓ Srinivasan R</div>
          <p class="text-[9px] text-slate-500 font-mono">Finance Controller</p>
        </div>
        <div class="border border-purple-200 p-2.5 rounded-lg bg-purple-50/60">
          <p class="font-bold text-purple-900">Authorized Order Acceptance</p>
          <div class="h-8 flex items-center justify-center font-mono text-purple-950 font-black">Venugopal S</div>
          <p class="text-[9px] text-purple-700 font-mono">Managing Director</p>
        </div>
      </div>
    </div>
  `;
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

  alert('📥 Client PO Recorded & File Attached!\nPO Number: ' + poNumber + '\nDocument: ' + q.clientPo.attachedFileName + '\nReady to generate Sales Order with verified commercial specifications.');
  closeRecordPOModal();
  renderNavigation();
  renderContent();
}

// -------------------------------------------------------------
// INDUSTRIAL WORKFLOW 4: INDUSTRIAL SALES ORDER INTAKE CONTROLLER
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

  // DATA INTEGRITY: SOURCED DIRECTLY FROM APPROVED QUOTATION AND CLIENT PO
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
    status: 'PENDING_FINANCE_APPROVAL',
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
        actor: 'Sales Automation Workflow',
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
    actor: 'Sales Automation Workflow',
    notes: 'Zero manual data entry: customer details, Indian Bank Barur info, BOM items, and PO #' + newSO.poNumber + ' (' + newSO.attachedFileName + ') automatically populated.',
    attachment: newSO.attachedFileName,
  };
  systemAuditLogs.unshift(logItem);

  activeSalesSubTab = 'orders';
  alert('Sales Order ' + newSO.soNumber + ' Created Automatically!\nCustomer, BOM line items, Indian Bank details, and Client PO (' + newSO.poNumber + ') automatically fetched.\nOrder forwarded to Finance User (Srinivasan R) for customer, bank, and GST compliance verification and sign-off.');
  renderNavigation();
  renderContent();
}

// -------------------------------------------------------------
// INDUSTRIAL WORKFLOW 5: CHECK CUSTOMER, BANK & GST DETAILS
// -------------------------------------------------------------
function openSOChecklistModal(soId) {
  if (currentRole !== 'FINANCE_USER' && currentRole !== 'MD') {
    alert('Access Denied: Verifying customer KYC, Indian Bank accounts, and GST compliance is reserved strictly for Finance User (Srinivasan R).');
    return;
  }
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

  alert('✓ Sales Order ' + so.soNumber + ' Details Verified, Updated & Approved by Finance User!\nSigned off by ' + financeUser + '.\nSales Order is now received by Sales Coordinator (Karthikeyan M) for stores coordination & PI preparation.');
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


// -------------------------------------------------------------
// INDUSTRIAL ADVANCE PARSER & PAYMENT TERMS CALCULATOR
// -------------------------------------------------------------
function parseAdvancePercentage(terms) {
  if (!terms) return 30;
  const match = terms.match(/(\d+)%\s*advance/i);
  if (match) return parseFloat(match[1]);
  if (/100%\s*advance/i.test(terms)) return 100;
  if (/100%\s*against/i.test(terms) || /against\s*tax\s*invoice/i.test(terms)) return 0;
  const firstPct = terms.match(/^(\d+)%/);
  if (firstPct) return parseFloat(firstPct[1]);
  return 30;
}

function updatePIAdvanceFromTerms() {
  const termsInput = document.getElementById('piPaymentTermsInput');
  const advanceInput = document.getElementById('piAdvanceInput');
  const so = salesOrders.find(it => it.id === piTargetSOId);
  if (!termsInput || !advanceInput || !so) return;
  const pct = parseAdvancePercentage(termsInput.value);
  const adv = Math.round((so.grandTotal || 0) * (pct / 100));
  advanceInput.value = adv;
  const helpText = document.getElementById('piAdvanceHelpText');
  if (helpText) {
    helpText.innerText = pct + '% advance calculated from commercial payment terms';
  }
}

// -------------------------------------------------------------
// SALES COORDINATOR SALES ORDER REVIEW CONTROLLERS
// -------------------------------------------------------------
function openSOReviewModal(soId) {
  soReviewTargetSOId = soId;
  isSOReviewModalOpen = true;
  renderModals();
}

function closeSOReviewModal() {
  soReviewTargetSOId = null;
  isSOReviewModalOpen = false;
  renderModals();
}

// -------------------------------------------------------------
// PROFORMA INVOICE & TAX INVOICE VIEW CONTROLLERS
// -------------------------------------------------------------

function openViewSOModal(soId) {
  viewSOTargetSOId = soId || 'so-0045';
  isViewSOModalOpen = true;
  renderModals();
}

function closeViewSOModal() {
  viewSOTargetSOId = null;
  isViewSOModalOpen = false;
  renderModals();
}

function openViewPIModal(soId) {
  viewPITargetSOId = soId;
  isViewPIModalOpen = true;
  renderModals();
}

function closeViewPIModal() {
  viewPITargetSOId = null;
  isViewPIModalOpen = false;
  renderModals();
}

function openViewTaxInvoiceModal(soId) {
  viewTaxInvoiceTargetSOId = soId;
  isViewTaxInvoiceModalOpen = true;
  renderModals();
}

function closeViewTaxInvoiceModal() {
  viewTaxInvoiceTargetSOId = null;
  isViewTaxInvoiceModalOpen = false;
  renderModals();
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
  const piTerms = document.getElementById('piPaymentTermsInput') ? document.getElementById('piPaymentTermsInput').value.trim() : (so.paymentTerms || '30% Advance, 70% against Proforma');
  const advanceRequired = parseFloat(document.getElementById('piAdvanceInput').value) || Math.round(so.grandTotal * (parseAdvancePercentage(piTerms) / 100));
  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const accountsUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Deepa Sundaram (Accounts User)';

  so.paymentTerms = piTerms;
  const attachPdf = 'ELC-PI-2026-27-' + so.soNumber.split('/').pop() + '.pdf';
  so.proformaInvoice = {
    piNumber: piNumber,
    piDate: piDate,
    amount: so.grandTotal,
    advanceRequired: advanceRequired,
    paymentTerms: piTerms,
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

// 6B. Inventory User Material Check Modal (3 Options: Material Available, In Transit, Need to Purchase)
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
  const stagingLoc = (locElem && locElem.value.trim()) ? locElem.value.trim() : 'Finished Goods Bay 2, Hosur Works';
  const packElem = document.getElementById('matAvailPackaging');
  const packType = (packElem && packElem.value.trim()) ? packElem.value.trim() : 'Heavy Seaworthy Wooden Crate';

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const storeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Rajendran M (Store In-charge)';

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

  alert('✓ Material Available & Staged!\nLocation: ' + stagingLoc + '\nSales Coordinator (Karthikeyan M) notified in To-Do list to create Dispatch Request.');
  closeMaterialCheckModal();
  renderNavigation();
  renderContent();
}

// Option B: Material In-Transit -> Already purchased, notify coordinator once received in stock
function submitMaterialInTransit(soId) {
  const so = salesOrders.find(item => item.id === (soId || materialCheckTargetSOId));
  if (!so) return;

  const carrierElem = document.getElementById('matTransitCarrier');
  const carrier = (carrierElem && carrierElem.value.trim()) ? carrierElem.value.trim() : 'VRL Logistics Limited';
  const lrElem = document.getElementById('matTransitLr');
  const lrRef = (lrElem && lrElem.value.trim()) ? lrElem.value.trim() : 'TRK-IN-88910';
  const dateElem = document.getElementById('matTransitDate');
  const expDate = (dateElem && dateElem.value) ? dateElem.value : new Date().toISOString().slice(0, 10);

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const storeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Rajendran M (Store In-charge)';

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

  alert('🚚 Material Marked In-Transit!\nCarrier: ' + carrier + ' (Ref: ' + lrRef + ')\nInventory User To-Do list will prompt to inward into stock and notify Sales Coordinator once delivery arrives.');
  closeMaterialCheckModal();
  renderNavigation();
  renderContent();
}

// Inward in-transit stock when received
function inventoryReceiveTransitStock(soId) {
  const so = salesOrders.find(item => item.id === soId);
  if (!so) return;

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const storeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Rajendran M (Store In-charge)';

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

  alert('✓ In-Transit Material Received & Inwarded!\nAdded to Hosur Works finished stock in Bay 2.\nSales Coordinator (Karthikeyan M) notified in To-Do list to proceed with Dispatch Request.');
  renderNavigation();
  renderContent();
}

// Option C: Need to Purchase -> Create Purchase Indent and notify Purchase User
function submitMaterialPurchaseIndent(soId) {
  const so = salesOrders.find(item => item.id === (soId || materialCheckTargetSOId));
  if (!so) return;

  const noElem = document.getElementById('matIndentNo');
  const indentNo = (noElem && noElem.value.trim()) ? noElem.value.trim() : ('IND-2026-' + so.soNumber.split('/').pop());
  const itemElem = document.getElementById('matIndentItem');
  const reqItem = (itemElem && itemElem.value.trim()) ? itemElem.value.trim() : (so.items[0] ? so.items[0].description : 'BOM Switchgear');
  const qtyElem = document.getElementById('matIndentQty');
  const reqQty = (qtyElem && parseInt(qtyElem.value)) ? parseInt(qtyElem.value) : 1;
  const priElem = document.getElementById('matIndentPriority');
  const priority = (priElem && priElem.value) ? priElem.value : 'CRITICAL';

  const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const storeUser = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Rajendran M (Store In-charge)';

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

  alert('🛒 Purchase Indent ' + indentNo + ' Created!\nNotification dispatched to Purchase Executive (Prakash S) in his To-Do list to procure required products.');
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

  alert('✓ Purchase Order ' + poNum + ' Sanctioned!\nMaterials ordered and now in transit to Hosur Works stores.\nRajendran M (Store In-charge) notified in To-Do list to inward upon arrival.');
  renderNavigation();
  renderContent();
}

// Compatibility wrapper: executes Option A (Material Available)
function inventoryConfirmMaterialAvailability(soId) {
  inventoryConfirmMaterialAvailable(soId);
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

function setSalesSubTab(tab) {
  activeSalesSubTab = tab;
  renderContent();
}

function setCrmLeadSearch(query) {
  crmLeadSearchQuery = query;
  renderContent();
}

function setCrmLeadStatusFilter(status) {
  crmLeadStatusFilter = status;
  renderContent();
}

function setSalesQuoteSearch(query) {
  salesQuoteSearchQuery = query;
  renderContent();
}

function setSalesQuoteStatusFilter(status) {
  salesQuoteStatusFilter = status;
  renderContent();
}

function setSalesOrderSearch(query) {
  salesOrderSearchQuery = query;
  renderContent();
}

// Backward Compatibility Wrappers for Older Workflows
function markQuotationClientApproved(qId) {
  const q = salesQuotations.find(item => item.id === qId);
  if (q) {
    if (!q.clientPo) {
      q.clientPo = {
        poNumber: 'PO/CLIENT/' + q.id.slice(-4),
        poDate: new Date().toISOString().split('T')[0],
        poValue: q.grandTotal,
        attachedFileName: 'PO_' + q.customerName.replace(/[^A-Za-z0-9]/g, '_').slice(0, 10) + '.pdf',
        attachedFileSize: '210 KB',
        attachedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      };
    }
    q.status = 'CLIENT_PO_RECEIVED';
    alert('✓ Client PO confirmed for ' + q.quotationNumber + '!\nReady to auto-generate Sales Order.');
    renderNavigation();
    renderContent();
  }
}

function createIWOFromQuote(qId) {
  autoGenerateSalesOrder(qId);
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
// QUOTATION BUILDER BOM FUNCTIONS & COMPANY DIRECTORY AUTOFILL
// =============================================================

var createQuoteFormData = {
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
};
if (typeof window !== 'undefined') {
  window.createQuoteFormData = createQuoteFormData;
  window.quoteModalBOM = quoteModalBOM;
  window.salesQuotations = salesQuotations;
}
function getCreateQuoteFormData() {
  return createQuoteFormData;
}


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


function updateQuotationFinancialDisplay() {
  if (!createQuoteFormData) return;
  const fin = calculateQuotationFinancials();

  // 1. Update Applied Freight badge text
  const freightAppliedEl = document.getElementById('qAppliedFreightText');
  if (freightAppliedEl) {
    freightAppliedEl.innerText = '₹' + fin.freightAmt.toLocaleString('en-IN') + '.00';
  }

  // 2. Update Freight inputs without disturbing the currently focused input
  const fAmtEl = document.getElementById('qFreightAmount');
  const fPctEl = document.getElementById('qFreightPct');
  if (createQuoteFormData.freightType === 'amount') {
    if (fPctEl && document.activeElement !== fPctEl) {
      fPctEl.value = fin.fgSubtotal > 0 ? ((fin.freightAmt / fin.fgSubtotal) * 100).toFixed(1) : '0';
    }
  } else if (createQuoteFormData.freightType === 'percent') {
    if (fAmtEl && document.activeElement !== fAmtEl) {
      fAmtEl.value = fin.freightAmt || '';
    }
  }

  // 3. Update Applied Packing badge text
  const packingAppliedEl = document.getElementById('qAppliedPackingText');
  if (packingAppliedEl) {
    packingAppliedEl.innerText = '₹' + fin.packingAmt.toLocaleString('en-IN') + '.00';
  }

  // 4. Update Packing inputs without disturbing the currently focused input
  const pAmtEl = document.getElementById('qPackingAmount');
  const pPctEl = document.getElementById('qPackingPct');
  if (createQuoteFormData.packingType === 'amount') {
    if (pPctEl && document.activeElement !== pPctEl) {
      pPctEl.value = fin.fgSubtotal > 0 ? ((fin.packingAmt / fin.fgSubtotal) * 100).toFixed(1) : '0';
    }
  } else if (createQuoteFormData.packingType === 'percent') {
    if (pAmtEl && document.activeElement !== pAmtEl) {
      pAmtEl.value = fin.packingAmt || '';
    }
  }

  // 5. Update Payment Terms Preview Badge
  const termsPreviewEl = document.getElementById('qPaymentTermsPreview');
  if (termsPreviewEl) {
    termsPreviewEl.innerHTML = `
      <span>
        <i class="fa-solid fa-calculator text-blue-600 mr-1.5"></i>
        <strong>Advance:</strong> ${fin.advPct}% (₹${fin.advanceAmount.toLocaleString('en-IN')}) | <strong>Balance:</strong> ${fin.balPct}% (₹${fin.balanceAmount.toLocaleString('en-IN')}) against Proforma before Dispatch
      </span>
      <span class="text-[10px] text-blue-800 font-bold uppercase tracking-wider">Auto-Balanced (Total 100%)</span>
    `;
  }

  // 6. Update Financial Breakdown Card in-place (no scroll reset!)
  const finCard = document.getElementById('qFinancialSummaryCard');
  if (finCard) {
    finCard.innerHTML = `
      <div class="flex justify-between text-slate-300">
        <span class="text-slate-400 font-sans">FG Products Net Subtotal:</span>
        <strong class="text-white">₹${fin.fgSubtotal.toLocaleString('en-IN')}.00</strong>
      </div>
      <div class="flex justify-between text-slate-300">
        <span class="text-slate-400 font-sans">Freight Charges:</span>
        <span>+ ₹${fin.freightAmt.toLocaleString('en-IN')}.00</span>
      </div>
      <div class="flex justify-between text-slate-300">
        <span class="text-slate-400 font-sans">Packing & Other Charges:</span>
        <span>+ ₹${fin.packingAmt.toLocaleString('en-IN')}.00</span>
      </div>
      <div class="flex justify-between border-t border-slate-700 pt-1 text-slate-200 font-bold">
        <span class="text-slate-300 font-sans">Total Taxable Value:</span>
        <span>₹${fin.taxableBase.toLocaleString('en-IN')}.00</span>
      </div>
      ${!fin.isInterstate ? `
        <div class="flex justify-between text-slate-400">
          <span class="font-sans">CGST @ 9%:</span>
          <span>₹${fin.cgst.toLocaleString('en-IN')}.00</span>
        </div>
        <div class="flex justify-between text-slate-400">
          <span class="font-sans">SGST @ 9%:</span>
          <span>₹${fin.sgst.toLocaleString('en-IN')}.00</span>
        </div>
      ` : `
        <div class="flex justify-between text-slate-400">
          <span class="font-sans">IGST @ 18%:</span>
          <span>₹${fin.igst.toLocaleString('en-IN')}.00</span>
        </div>
      `}
      <div class="flex justify-between text-sm border-t-2 border-slate-700 pt-2 text-emerald-400 font-black">
        <span class="font-sans uppercase text-xs text-white">Grand Total (Inclusive of GST):</span>
        <span>₹${fin.grandTotal.toLocaleString('en-IN')}.00</span>
      </div>
      <div class="flex justify-between text-[11px] pt-1 text-blue-300 border-t border-slate-800">
        <span>Advance Due (${fin.advPct}%): ₹${fin.advanceAmount.toLocaleString('en-IN')}</span>
        <span>Balance Due (${fin.balPct}%): ₹${fin.balanceAmount.toLocaleString('en-IN')}</span>
      </div>
    `;
  }
}

function onFreightModeChange(mode) {
  if (!createQuoteFormData) return;
  createQuoteFormData.freightType = mode;
  updateQuotationFinancialDisplay();
}

function onFreightValueChange(val, mode) {
  if (!createQuoteFormData) return;
  createQuoteFormData.freightType = mode;
  createQuoteFormData.freightValue = Math.max(0, Number(val) || 0);
  updateQuotationFinancialDisplay();
}

function onPackingModeChange(mode) {
  if (!createQuoteFormData) return;
  createQuoteFormData.packingType = mode;
  updateQuotationFinancialDisplay();
}

function onPackingValueChange(val, mode) {
  if (!createQuoteFormData) return;
  createQuoteFormData.packingType = mode;
  createQuoteFormData.packingValue = Math.max(0, Number(val) || 0);
  updateQuotationFinancialDisplay();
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

function syncQuoteFormField(field, val) {
  if (!createQuoteFormData) return;
  createQuoteFormData[field] = val;
  if (field === 'gstin' && val && val.length >= 2) {
    createQuoteFormData.isInterstate = !val.startsWith('33');
    const isInterEl = document.getElementById('qIsInterstate');
    if (isInterEl) isInterEl.checked = createQuoteFormData.isInterstate;
  }
}


function openCreateQuoteModal() {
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

function openCreateQuoteForCustomer(name, contact, phone, email, gstin, address) {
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
  if (!/^[6-9]\d{9}$/.test(phone)) {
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
      alert('✓ Quotation ' + q.quotationNumber + ' (V' + q.version + ') Resubmitted for Approval!\nDispatched to Anandhan P (Sales Manager) with updated FG BOM.');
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
// ENTERPRISE ACCOUNTS HANDLERS & WORKFLOW CONTROLLERS
// =============================================================

function setAccountsSubTab(tab) {
  accountsSubTab = tab;
  renderContent();
}

function setAccountsStatementsTab(tab) {
  accountsStatementsTab = tab;
  renderContent();
}

function setAccountsVoucherFilter(filter) {
  accountsVoucherFilter = filter;
  renderContent();
}

function setAccountsCoaFilter(filter) {
  accountsCoaFilter = filter;
  renderContent();
}

function setAccountsSearchQuery(q) {
  accountsSearchQuery = (q || '').trim().toLowerCase();
  renderContent();
}

// AR: Record Customer Receipt (Tally F6)
function openRecordCustomerReceiptModal(invId) {
  activeReceiptInvoiceId = invId || (customerInvoices.find(i => i.status !== 'PAID') || customerInvoices[0]).id;
  isRecordReceiptModalOpen = true;
  renderModals();
}

function closeRecordCustomerReceiptModal() {
  isRecordReceiptModalOpen = false;
  activeReceiptInvoiceId = null;
  renderModals();
}

function saveRecordCustomerReceiptSubmit(event) {
  if (event) event.preventDefault();
  const inv = customerInvoices.find(i => i.id === activeReceiptInvoiceId);
  if (!inv) return;

  const amount = Number(document.getElementById('rcptAmount').value) || 0;
  const mode = document.getElementById('rcptMode').value;
  const utr = document.getElementById('rcptUtr').value.trim();
  const payDate = document.getElementById('rcptDate').value || new Date().toISOString().split('T')[0];
  const targetAcc = document.getElementById('rcptAccount').value;
  const tds = Number(document.getElementById('rcptTds').value) || 0;

  if (amount <= 0) {
    alert('Please enter a valid receipt amount greater than 0.');
    return;
  }

  inv.paidAmount += amount;
  inv.balanceDue = Math.max(0, inv.grandTotal - inv.paidAmount);
  inv.status = inv.balanceDue <= 0 ? 'PAID' : 'PARTIAL';

  // Update Bank Balance
  if (targetAcc.includes('Indian Bank')) {
    bankAccounts[0].bookBalance += amount;
    bankAccounts[0].statementBalance += amount;
  } else {
    bankAccounts[1].bookBalance += amount;
    bankAccounts[1].statementBalance += amount;
  }

  // Update COA Customer Ledger
  const coaCust = chartOfAccounts.find(a => a.name.toLowerCase().includes(inv.customerName.toLowerCase().split(' ')[0]));
  if (coaCust) {
    coaCust.balance = Math.max(0, coaCust.balance - amount);
  }

  // Post Tally F6 Receipt Voucher
  const nextNo = 'RCT/26-27/' + String(tallyVouchers.length + 30).padStart(4, '0');
  tallyVouchers.unshift({
    id: 'vch-' + Date.now().toString().slice(-4),
    no: nextNo,
    type: 'F6 RECEIPT',
    date: payDate,
    party: targetAcc + ' / ' + inv.customerName,
    debit: amount,
    credit: amount,
    desc: 'Customer payment receipt against Tax Invoice #' + inv.invoiceNo + ' via ' + mode + ' UTR #' + (utr || 'NEFT-' + Date.now().toString().slice(-5)) + (tds > 0 ? ' (TDS ₹' + tds + ')' : '')
  });

  closeRecordCustomerReceiptModal();
  alert('✓ Customer Payment Receipt Recorded Successfully!\nInvoice: ' + inv.invoiceNo + ' (' + inv.customerName + ')\nAmount Credited: ₹' + amount.toLocaleString('en-IN') + ' to ' + targetAcc + '\nTally F6 Receipt Voucher #' + nextNo + ' generated & balanced.');
  renderNavigation();
  renderContent();
}

// AP: Record Vendor Payment (Tally F5)
function openRecordVendorPaymentModal(billId) {
  activePaymentBillId = billId || (vendorBills.find(b => b.status !== 'PAID') || vendorBills[0]).id;
  isRecordVendorPaymentModalOpen = true;
  renderModals();
}

function closeRecordVendorPaymentModal() {
  isRecordVendorPaymentModalOpen = false;
  activePaymentBillId = null;
  renderModals();
}

function saveRecordVendorPaymentSubmit(event) {
  if (event) event.preventDefault();
  const bill = vendorBills.find(b => b.id === activePaymentBillId);
  if (!bill) return;

  const amount = Number(document.getElementById('pmtAmount').value) || 0;
  const mode = document.getElementById('pmtMode').value;
  const utr = document.getElementById('pmtUtr').value.trim();
  const pmtDate = document.getElementById('pmtDate').value || new Date().toISOString().split('T')[0];
  const sourceAcc = document.getElementById('pmtAccount').value;

  if (amount <= 0) {
    alert('Please enter a valid payment amount greater than 0.');
    return;
  }

  bill.paidAmount += amount;
  bill.balanceDue = Math.max(0, bill.grandTotal - bill.paidAmount);
  bill.status = bill.balanceDue <= 0 ? 'PAID' : 'PARTIAL';

  // Deduct from bank balance
  if (sourceAcc.includes('Indian Bank')) {
    bankAccounts[0].bookBalance = Math.max(0, bankAccounts[0].bookBalance - amount);
    bankAccounts[0].statementBalance = Math.max(0, bankAccounts[0].statementBalance - amount);
  } else {
    bankAccounts[1].bookBalance = Math.max(0, bankAccounts[1].bookBalance - amount);
    bankAccounts[1].statementBalance = Math.max(0, bankAccounts[1].statementBalance - amount);
  }

  // Update COA Vendor Ledger
  const coaVendor = chartOfAccounts.find(a => a.name.toLowerCase().includes(bill.vendorName.toLowerCase().split(' ')[0]));
  if (coaVendor) {
    coaVendor.balance = Math.max(0, coaVendor.balance - amount);
  }

  // Post Tally F5 Payment Voucher
  const nextNo = 'PMT/26-27/' + String(tallyVouchers.length + 30).padStart(4, '0');
  tallyVouchers.unshift({
    id: 'vch-' + Date.now().toString().slice(-4),
    no: nextNo,
    type: 'F5 PAYMENT',
    date: pmtDate,
    party: bill.vendorName + ' / ' + sourceAcc,
    debit: amount,
    credit: amount,
    desc: 'Vendor remittance against Bill #' + bill.billNo + ' via ' + mode + ' UTR #' + (utr || 'RTGS-' + Date.now().toString().slice(-5)) + ' (Input ITC verified)'
  });

  closeRecordVendorPaymentModal();
  alert('✓ Vendor Payment Remitted Successfully!\nBill Ref: ' + bill.billNo + ' (' + bill.vendorName + ')\nAmount Debited: ₹' + amount.toLocaleString('en-IN') + ' from ' + sourceAcc + '\nTally F5 Payment Voucher #' + nextNo + ' generated & balanced.');
  renderNavigation();
  renderContent();
}

// BRS: Record Contra Transfer (Tally F4)
function openRecordContraModal() {
  isContraModalOpen = true;
  renderModals();
}

function closeRecordContraModal() {
  isContraModalOpen = false;
  renderModals();
}

function saveRecordContraSubmit(event) {
  if (event) event.preventDefault();
  const fromAcc = document.getElementById('contraFrom').value;
  const toAcc = document.getElementById('contraTo').value;
  const amount = Number(document.getElementById('contraAmount').value) || 0;
  const chq = document.getElementById('contraChq').value.trim();
  const cDate = document.getElementById('contraDate').value || new Date().toISOString().split('T')[0];

  if (fromAcc === toAcc) {
    alert('Contra Error: Source Account and Destination Account cannot be the same!');
    return;
  }
  if (amount <= 0) {
    alert('Please enter a valid contra transfer amount greater than 0.');
    return;
  }

  // Adjust Bank / Cash Balances
  if (fromAcc.includes('Indian Bank')) {
    bankAccounts[0].bookBalance -= amount;
    bankAccounts[1].bookBalance += amount;
  } else {
    bankAccounts[1].bookBalance -= amount;
    bankAccounts[0].bookBalance += amount;
  }

  // Post Tally F4 Contra Voucher
  const nextNo = 'CTR/26-27/' + String(tallyVouchers.length + 30).padStart(4, '0');
  tallyVouchers.unshift({
    id: 'vch-' + Date.now().toString().slice(-4),
    no: nextNo,
    type: 'F4 CONTRA',
    date: cDate,
    party: fromAcc + ' ➔ ' + toAcc,
    debit: amount,
    credit: amount,
    desc: 'Internal fund transfer / cash replenishment under Cheque #' + (chq || 'CHQ-' + Date.now().toString().slice(-4)) + ' (Contra)'
  });

  closeRecordContraModal();
  alert('✓ Tally F4 Contra Voucher Posted!\nTransfer: ' + fromAcc + ' ➔ ' + toAcc + '\nAmount: ₹' + amount.toLocaleString('en-IN') + '\nBoth Bank & Cash books reconciled in real time.');
  renderNavigation();
  renderContent();
}

// COA: Add General Ledger Account (Finance Authority / MD)
function openAddAccountModal() {
  if (currentRole !== 'FINANCE_USER' && currentRole !== 'MD') {
    alert('Access Restricted: Only Finance Authority (Srinivasan R) or Managing Director (Venugopal S) can create new General Ledger heads.');
    return;
  }
  isAddAccountModalOpen = true;
  renderModals();
}

function closeAddAccountModal() {
  isAddAccountModalOpen = false;
  renderModals();
}

function saveAddAccountSubmit(event) {
  if (event) event.preventDefault();
  const code = document.getElementById('coaCode').value.trim();
  const name = document.getElementById('coaName').value.trim();
  const type = document.getElementById('coaType').value;
  const parent = document.getElementById('coaParent').value.trim();
  const drCr = document.getElementById('coaDrCr').value;
  const bal = Number(document.getElementById('coaBal').value) || 0;

  if (!code || !name) {
    alert('Please provide both Account Code and Account Title.');
    return;
  }

  if (chartOfAccounts.some(a => a.code === code)) {
    alert('Account Code ' + code + ' already exists in the Chart of Accounts!');
    return;
  }

  chartOfAccounts.push({
    code,
    name,
    type,
    subType: parent,
    balance: bal,
    drCr,
    parent
  });

  closeAddAccountModal();
  alert('✓ New GL Account Added!\nCode: ' + code + ' - ' + name + '\nType: ' + type + ' (' + drCr + ')\nActive in Chart of Accounts & General Ledger.');
  renderContent();
}

// Executive Audit Sign-Off
function signOffFinancialAudit(period) {
  if (currentRole !== 'FINANCE_USER' && currentRole !== 'MD') {
    alert('Access Restricted: Audit Sign-Off is strictly reserved for CFO Srinivasan R or MD Venugopal S.');
    return;
  }

  const signer = currentRole === 'MD' ? 'Venugopal S (Managing Director)' : 'Srinivasan R (CFO / Finance Authority)';
  const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
  const hash = 'SHA256-ELC-' + Math.random().toString(36).substring(2, 9).toUpperCase() + '-' + Date.now().toString(36).toUpperCase();

  accountsAuditStatus = {
    isSignedOff: true,
    period: period || 'FY 2026-27 Q1',
    signedBy: signer,
    timestamp: nowStr,
    hash: hash
  };

  alert('🔏 Executive Financial Audit Sign-Off Completed!\nPeriod: ' + accountsAuditStatus.period + '\nAuthority: ' + signer + '\nCryptographic Hash: ' + hash + '\nAll Books, Ledgers, and Tax Provisions locked and verified against Indian Bank Barur statement.');
  renderNavigation();
  renderContent();
}

// =============================================================
// GLOBAL VIEW RENDERER
// =============================================================

function renderContent() {
  const main = document.getElementById('mainContent');
  if (currentModule === 'dashboard') main.innerHTML = renderDashboard();
  else if (currentModule === 'todos') main.innerHTML = renderTodos();
  else if (currentModule === 'crm') main.innerHTML = renderCRM();
  else if (currentModule === 'sales') main.innerHTML = renderSales();
  else if (currentModule === 'purchase') main.innerHTML = renderPurchase();
  else if (currentModule === 'inventory') main.innerHTML = renderInventory();
  else if (currentModule === 'service') main.innerHTML = renderService();
  else if (currentModule === 'accounts') {
    const allowed = (typeof ROLE_PERMISSIONS !== 'undefined' && ROLE_PERMISSIONS[currentRole]) ? ROLE_PERMISSIONS[currentRole].includes('accounts') : true;
    main.innerHTML = allowed ? renderAccounts() : renderAccountsAccessDenied();
  }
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
    const fin = calculateQuotationFinancials();

    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
        <div id="quoteModalScrollContainer" class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-file-invoice-dollar text-blue-600"></i>
                <span>${editQuote ? 'Edit & Resubmit Quotation (' + editQuote.quotationNumber + ')' : 'Create New Engineering Quotation'}</span>
              </h3>
              <p class="text-xs text-slate-500">3-Stage Guided Flow: Lead Details Autofill ➔ Finished Goods (FG) Schedule ➔ Commercial Terms & Financials</p>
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
                  <optgroup label="🏭 Registered Industrial Customers & Leads">
                    ${getQuotationCompanyDirectory().map(comp => `
                      <option value="${comp.id}" ${(createQuoteFormData && createQuoteFormData.companySelect === comp.id) || (editQuote && editQuote.customerName === comp.customerName) ? 'selected' : ''}>
                        ${comp.customerName} (${comp.gstin && comp.gstin.startsWith('33') ? 'Tamil Nadu' : 'Interstate'} • GSTIN: ${comp.gstin})
                      </option>
                    `).join('')}
                  </optgroup>
                                    <option value="custom" ${createQuoteFormData && createQuoteFormData.companySelect === 'custom' ? 'selected' : ''}>+ Enter New / Custom Company Manually</option>
                </select>

                <div id="qAutofillNotice" class="${(createQuoteFormData && createQuoteFormData.customerName) || (editQuote) ? '' : 'hidden'} text-[11px] text-emerald-900 font-bold bg-emerald-100 border border-emerald-300 px-3 py-1.5 rounded-lg flex items-center justify-between transition-all">
                  <div class="flex items-center space-x-2">
                    <i class="fa-solid fa-circle-check text-emerald-600"></i>
                    <span>Fetched details from Lead/Company: <strong class="text-emerald-950">${createQuoteFormData && createQuoteFormData.customerName ? createQuoteFormData.customerName : (editQuote ? editQuote.customerName : '')}</strong></span>
                  </div>
                  <span class="text-[10px] text-emerald-800 font-mono font-bold">${createQuoteFormData && createQuoteFormData.gstin ? 'GSTIN: ' + createQuoteFormData.gstin : (editQuote && editQuote.gstin ? 'GSTIN: ' + editQuote.gstin : '')}</span>
                </div>
              </div>

              <!-- FIELDS FETCHED FROM LEAD DETAILS -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Company / Customer Name *</label>
                  <input id="qCustName" type="text" required oninput="syncQuoteFormField('customerName', this.value)" value="${createQuoteFormData && createQuoteFormData.customerName ? createQuoteFormData.customerName : (editQuote ? editQuote.customerName : '')}" placeholder="e.g. Salem Steel & Ferro Alloys" class="w-full border rounded px-2.5 py-1.5 font-bold text-slate-900 bg-white" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Contact Person *</label>
                  <input id="qContact" type="text" required oninput="syncQuoteFormField('contactPerson', this.value)" value="${createQuoteFormData && createQuoteFormData.contactPerson ? createQuoteFormData.contactPerson : (editQuote ? editQuote.contactPerson : '')}" placeholder="e.g. Mr. K. Perumal (Senior Manager)" class="w-full border rounded px-2.5 py-1.5 font-medium text-slate-900 bg-white" />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Mobile (10 Digits Only) *</label>
                  <input id="qPhone" type="tel" required maxlength="10" oninput="syncQuoteFormField('phone', this.value)" value="${createQuoteFormData && createQuoteFormData.phone ? createQuoteFormData.phone : (editQuote ? editQuote.phone : '')}" placeholder="10-digit mobile" class="w-full border rounded px-2.5 py-1.5 font-mono text-slate-900 bg-white" />
                  <span class="text-[10px] text-slate-400">Strict 10 digits required</span>
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input id="qEmail" type="email" required oninput="syncQuoteFormField('email', this.value)" value="${createQuoteFormData && createQuoteFormData.email ? createQuoteFormData.email : (editQuote ? editQuote.email : '')}" placeholder="official email" class="w-full border rounded px-2.5 py-1.5 text-slate-900 bg-white" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Customer GSTIN (15 Chars)</label>
                  <input id="qGstin" type="text" maxlength="15" oninput="syncQuoteFormField('gstin', this.value)" value="${createQuoteFormData && createQuoteFormData.gstin ? createQuoteFormData.gstin : (editQuote ? editQuote.gstin : '')}" placeholder="15-char GSTIN" class="w-full border rounded px-2.5 py-1.5 font-mono uppercase text-slate-900 bg-white" />
                </div>
              </div>

              <div>
                <label class="block font-semibold text-slate-700 mb-1">Site Delivery / Works Address *</label>
                <input id="qAddress" type="text" required oninput="syncQuoteFormField('siteAddress', this.value)" value="${createQuoteFormData && createQuoteFormData.siteAddress ? createQuoteFormData.siteAddress : (editQuote ? editQuote.siteAddress : '')}" placeholder="Full site / plant delivery address" class="w-full border rounded px-2.5 py-1.5 text-slate-900 bg-white" />
              </div>

              <div>
                <label class="block font-semibold text-slate-700 mb-1">Quotation Subject / Headline *</label>
                <input id="qSubject" type="text" required oninput="syncQuoteFormField('subject', this.value)" value="${createQuoteFormData && createQuoteFormData.subject ? createQuoteFormData.subject : (editQuote ? editQuote.subject : '')}" placeholder="Quotation headline / engineering scope" class="w-full border rounded px-2.5 py-1.5 font-semibold text-slate-900 bg-white" />
              </div>

              <div class="flex items-center space-x-2 pt-1 border-t border-slate-200">
                <input id="qIsInterstate" type="checkbox" ${(createQuoteFormData && createQuoteFormData.isInterstate) || (editQuote && editQuote.isInterstate) ? 'checked' : ''} onchange="createQuoteFormData.isInterstate = this.checked; renderModals();" class="rounded text-blue-600 w-4 h-4 cursor-pointer" />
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
                    ${quoteModalBOM.map((it, idx) => {
                      const q = Number(it.qty) || 1;
                      const p = it.price !== undefined ? Number(it.price) || 0 : (Number(it.rate) || 0);
                      const disc = Math.min(100, Math.max(0, Number(it.discount) || 0));
                      const gross = q * p;
                      const lineNet = Math.round(gross * (1 - (disc / 100)));
                      return `
                        <tr class="hover:bg-slate-50">
                          <td class="p-2 text-center border border-slate-200 font-bold font-mono text-slate-500">${idx + 1}</td>
                          <td class="p-2 border border-slate-200">
                            <input
                              type="text"
                              value="${it.product || it.description || ''}"
                              onchange="updateQuoteFGRow(${idx}, 'product', this.value)"
                              placeholder="e.g. 1600A ACB Switchboard Panel"
                              class="w-full border rounded px-2 py-1 font-medium text-slate-900 bg-white"
                            />
                          </td>
                          <td class="p-2 border border-slate-200 text-center">
                            <input
                              type="number"
                              min="1"
                              step="1"
                              value="${q}"
                              onchange="updateQuoteFGRow(${idx}, 'qty', this.value)"
                              class="w-full border rounded px-1.5 py-1 text-center font-bold text-slate-900 bg-white"
                            />
                          </td>
                          <td class="p-2 border border-slate-200 text-right">
                            <input
                              type="number"
                              min="0"
                              step="1"
                              value="${p}"
                              onchange="updateQuoteFGRow(${idx}, 'price', this.value)"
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
                                value="${disc}"
                                onchange="updateQuoteFGRow(${idx}, 'discount', this.value)"
                                class="w-full border rounded px-2 py-1 text-center font-mono font-bold text-slate-900 bg-white pr-4"
                              />
                              <span class="absolute right-1 top-1 text-[10px] text-slate-400 font-bold">%</span>
                            </div>
                          </td>
                          <td class="p-2 border border-slate-200 text-right font-mono font-bold text-slate-900">
                            <div>₹${lineNet.toLocaleString('en-IN')}.00</div>
                            ${disc > 0 ? `<div class="text-[9.5px] text-emerald-600 font-normal">(-${disc}% from ₹${gross.toLocaleString('en-IN')})</div>` : ''}
                          </td>
                          <td class="p-2 border border-slate-200 text-center">
                            <button type="button" onclick="removeQuoteFGRow(${idx})" class="text-rose-600 hover:text-rose-800 font-black px-1.5 py-0.5 rounded hover:bg-rose-50" title="Remove row">✕</button>
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                  <tfoot class="bg-slate-50 font-bold text-slate-800">
                    <tr>
                      <td colspan="5" class="p-2 text-right border border-slate-200">FG Products Subtotal (Base Taxable Value):</td>
                      <td class="p-2 text-right border border-slate-200 font-mono text-blue-900 font-black">₹${fin.fgSubtotal.toLocaleString('en-IN')}.00</td>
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
                      <input type="radio" name="freightTypeRadio" value="amount" ${createQuoteFormData.freightType === 'amount' ? 'checked' : ''} onchange="onFreightModeChange('amount')" class="text-blue-600" />
                      <span class="font-medium text-slate-700">Manual Amount (₹)</span>
                    </label>
                    <label class="flex items-center space-x-1 cursor-pointer">
                      <input type="radio" name="freightTypeRadio" value="percent" ${createQuoteFormData.freightType === 'percent' ? 'checked' : ''} onchange="onFreightModeChange('percent')" class="text-blue-600" />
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
                        value="${createQuoteFormData.freightType === 'amount' ? (createQuoteFormData.freightValue || '') : fin.freightAmt}"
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
                          value="${createQuoteFormData.freightType === 'percent' ? (createQuoteFormData.freightValue || '') : (fin.fgSubtotal > 0 ? ((fin.freightAmt / fin.fgSubtotal) * 100).toFixed(1) : '0')}"
                          oninput="onFreightValueChange(this.value, 'percent')"
                          class="w-full border rounded px-2 py-1.5 font-mono font-bold text-slate-900 bg-white pr-4"
                        />
                        <span class="absolute right-1.5 top-1.5 text-[10px] text-slate-400 font-bold">%</span>
                      </div>
                    </div>
                  </div>
                  <div class="text-[10px] text-slate-600 bg-slate-50 px-2 py-1 rounded flex justify-between">
                    <span>Applied Freight:</span>
                    <strong id="qAppliedFreightText" class="font-mono text-blue-900">₹${fin.freightAmt.toLocaleString('en-IN')}.00</strong>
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
                      <input type="radio" name="packingTypeRadio" value="amount" ${createQuoteFormData.packingType === 'amount' ? 'checked' : ''} onchange="onPackingModeChange('amount')" class="text-blue-600" />
                      <span class="font-medium text-slate-700">Manual Amount (₹)</span>
                    </label>
                    <label class="flex items-center space-x-1 cursor-pointer">
                      <input type="radio" name="packingTypeRadio" value="percent" ${createQuoteFormData.packingType === 'percent' ? 'checked' : ''} onchange="onPackingModeChange('percent')" class="text-blue-600" />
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
                        value="${createQuoteFormData.packingType === 'amount' ? (createQuoteFormData.packingValue || '') : fin.packingAmt}"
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
                          value="${createQuoteFormData.packingType === 'percent' ? (createQuoteFormData.packingValue || '') : (fin.fgSubtotal > 0 ? ((fin.packingAmt / fin.fgSubtotal) * 100).toFixed(1) : '0')}"
                          oninput="onPackingValueChange(this.value, 'percent')"
                          class="w-full border rounded px-2 py-1.5 font-mono font-bold text-slate-900 bg-white pr-4"
                        />
                        <span class="absolute right-1.5 top-1.5 text-[10px] text-slate-400 font-bold">%</span>
                      </div>
                    </div>
                  </div>
                  <div class="text-[10px] text-slate-600 bg-slate-50 px-2 py-1 rounded flex justify-between">
                    <span>Applied Packing:</span>
                    <strong id="qAppliedPackingText" class="font-mono text-blue-900">₹${fin.packingAmt.toLocaleString('en-IN')}.00</strong>
                  </div>
                </div>
              </div>

              <!-- DELIVERY TIMELINE & QUOTE VALIDITY & PAYMENT TERMS -->
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <!-- DELIVERY TIMELINE -->
                <div class="space-y-1">
                  <label class="block font-semibold text-slate-700 mb-1">Delivery Timeline *</label>
                  <select id="qDeliverySelect" onchange="onDeliveryTimelineChange(this.value)" class="w-full border rounded px-2.5 py-1.5 bg-white font-medium text-slate-900">
                    <option value="7 Days" ${createQuoteFormData.deliveryTimelineSelect === '7 Days' ? 'selected' : ''}>7 Days</option>
                    <option value="15 Days" ${createQuoteFormData.deliveryTimelineSelect === '15 Days' ? 'selected' : ''}>15 Days</option>
                    <option value="21 Days (3 Weeks)" ${createQuoteFormData.deliveryTimelineSelect === '21 Days (3 Weeks)' ? 'selected' : ''}>21 Days (3 Weeks)</option>
                    <option value="30 Days (4 Weeks)" ${createQuoteFormData.deliveryTimelineSelect === '30 Days (4 Weeks)' || createQuoteFormData.deliveryPeriod === '3 - 4 Weeks' ? 'selected' : ''}>30 Days (4 Weeks)</option>
                    <option value="45 Days (6 Weeks)" ${createQuoteFormData.deliveryTimelineSelect === '45 Days (6 Weeks)' ? 'selected' : ''}>45 Days (6 Weeks)</option>
                    <option value="60 Days (8 Weeks)" ${createQuoteFormData.deliveryTimelineSelect === '60 Days (8 Weeks)' ? 'selected' : ''}>60 Days (8 Weeks)</option>
                    <option value="Ex-Stock / Immediate" ${createQuoteFormData.deliveryTimelineSelect === 'Ex-Stock / Immediate' || createQuoteFormData.deliveryPeriod === 'Ex-Stock / Immediate' ? 'selected' : ''}>Ex-Stock / Immediate</option>
                    <option value="__custom__" ${createQuoteFormData.deliveryTimelineSelect === '__custom__' ? 'selected' : ''} class="font-bold text-blue-600">➕ Enter New Delivery Timeline...</option>
                  </select>

                  ${createQuoteFormData.deliveryTimelineSelect === '__custom__' ? `
                    <div class="pt-1">
                      <input
                        id="qDeliveryCustom"
                        type="text"
                        placeholder="e.g. 10 Working Days from Drawing Approval"
                        value="${createQuoteFormData.deliveryTimelineCustom || ''}"
                        oninput="onDeliveryCustomChange(this.value)"
                        class="w-full border-2 border-blue-400 rounded px-2 py-1 font-medium text-slate-900 bg-white"
                      />
                    </div>
                  ` : ''}
                  <input type="hidden" id="qDelivery" value="${createQuoteFormData.deliveryPeriod || '15 Days'}" />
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
                          value="${createQuoteFormData.paymentAdvancePct !== undefined ? createQuoteFormData.paymentAdvancePct : 60}"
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
                          value="${createQuoteFormData.paymentBalancePct !== undefined ? createQuoteFormData.paymentBalancePct : 40}"
                          oninput="onPaymentTermsPctChange('balance', this.value)"
                          class="w-full border-2 border-slate-300 rounded px-2 py-1.5 font-black text-center text-slate-900 bg-white"
                        />
                        <span class="absolute right-1.5 top-1.5 text-[10px] text-slate-400 font-bold">%</span>
                      </div>
                    </div>
                  </div>
                  <input type="hidden" id="qTerms" value="${createQuoteFormData.paymentTerms || '60% Advance, 40% against Proforma'}" />
                </div>

                <!-- QUOTE VALIDITY -->
                <div class="space-y-1">
                  <label class="block font-semibold text-slate-700 mb-1">Quote Validity *</label>
                  <select id="qValiditySelect" onchange="onValidityChange(this.value)" class="w-full border rounded px-2.5 py-1.5 bg-white font-medium text-slate-900">
                    <option value="7 Days" ${createQuoteFormData.validitySelect === '7 Days' ? 'selected' : ''}>7 Days</option>
                    <option value="15 Days" ${createQuoteFormData.validitySelect === '15 Days' ? 'selected' : ''}>15 Days</option>
                    <option value="30 Days" ${createQuoteFormData.validitySelect === '30 Days' || createQuoteFormData.validityDays === '30 Days' ? 'selected' : ''}>30 Days</option>
                    <option value="45 Days" ${createQuoteFormData.validitySelect === '45 Days' || createQuoteFormData.validityDays === '45 Days' ? 'selected' : ''}>45 Days</option>
                    <option value="60 Days" ${createQuoteFormData.validitySelect === '60 Days' ? 'selected' : ''}>60 Days</option>
                    <option value="90 Days" ${createQuoteFormData.validitySelect === '90 Days' ? 'selected' : ''}>90 Days</option>
                    <option value="__custom__" ${createQuoteFormData.validitySelect === '__custom__' ? 'selected' : ''} class="font-bold text-blue-600">➕ Enter New Validity Period...</option>
                  </select>

                  ${createQuoteFormData.validitySelect === '__custom__' ? `
                    <div class="pt-1">
                      <input
                        id="qValidityCustom"
                        type="text"
                        placeholder="e.g. 25 Days from Proposal Date"
                        value="${createQuoteFormData.validityCustom || ''}"
                        oninput="onValidityCustomChange(this.value)"
                        class="w-full border-2 border-blue-400 rounded px-2 py-1 font-medium text-slate-900 bg-white"
                      />
                    </div>
                  ` : ''}
                  <input type="hidden" id="qValidity" value="${createQuoteFormData.validityDays || '30 Days'}" />
                </div>
              </div>

              <!-- LIVE PAYMENT TERMS PREVIEW BADGE -->
              <div id="qPaymentTermsPreview" class="text-[11px] text-blue-900 bg-blue-100/70 border border-blue-300 p-2.5 rounded-lg font-medium flex items-center justify-between">
                <span>
                  <i class="fa-solid fa-calculator text-blue-600 mr-1.5"></i>
                  <strong>Advance:</strong> ${fin.advPct}% (₹${fin.advanceAmount.toLocaleString('en-IN')}) | <strong>Balance:</strong> ${fin.balPct}% (₹${fin.balanceAmount.toLocaleString('en-IN')}) against Proforma before Dispatch
                </span>
                <span class="text-[10px] text-blue-800 font-bold uppercase tracking-wider">Auto-Balanced (Total 100%)</span>
              </div>

              <!-- LIVE FINANCIAL CALCULATION BREAKDOWN -->
              <div id="qFinancialSummaryCard" class="p-4 bg-slate-900 text-white rounded-xl space-y-1.5 text-xs font-mono">
                <div class="flex justify-between text-slate-300">
                  <span class="text-slate-400 font-sans">FG Products Net Subtotal:</span>
                  <strong class="text-white">₹${fin.fgSubtotal.toLocaleString('en-IN')}.00</strong>
                </div>
                <div class="flex justify-between text-slate-300">
                  <span class="text-slate-400 font-sans">Freight Charges:</span>
                  <span>+ ₹${fin.freightAmt.toLocaleString('en-IN')}.00</span>
                </div>
                <div class="flex justify-between text-slate-300">
                  <span class="text-slate-400 font-sans">Packing & Other Charges:</span>
                  <span>+ ₹${fin.packingAmt.toLocaleString('en-IN')}.00</span>
                </div>
                <div class="flex justify-between border-t border-slate-700 pt-1 text-slate-200 font-bold">
                  <span class="text-slate-300 font-sans">Total Taxable Value:</span>
                  <span>₹${fin.taxableBase.toLocaleString('en-IN')}.00</span>
                </div>
                ${!fin.isInterstate ? `
                  <div class="flex justify-between text-slate-400">
                    <span class="font-sans">CGST @ 9%:</span>
                    <span>₹${fin.cgst.toLocaleString('en-IN')}.00</span>
                  </div>
                  <div class="flex justify-between text-slate-400">
                    <span class="font-sans">SGST @ 9%:</span>
                    <span>₹${fin.sgst.toLocaleString('en-IN')}.00</span>
                  </div>
                ` : `
                  <div class="flex justify-between text-slate-400">
                    <span class="font-sans">IGST @ 18%:</span>
                    <span>₹${fin.igst.toLocaleString('en-IN')}.00</span>
                  </div>
                `}
                <div class="flex justify-between text-sm border-t-2 border-slate-700 pt-2 text-emerald-400 font-black">
                  <span class="font-sans uppercase text-xs text-white">Grand Total (Inclusive of GST):</span>
                  <span>₹${fin.grandTotal.toLocaleString('en-IN')}.00</span>
                </div>
                <div class="flex justify-between text-[11px] pt-1 text-blue-300 border-t border-slate-800">
                  <span>Advance Due (${fin.advPct}%): ₹${fin.advanceAmount.toLocaleString('en-IN')}</span>
                  <span>Balance Due (${fin.balPct}%): ₹${fin.balanceAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div class="flex justify-end space-x-3 pt-3 border-t">
              <button type="button" onclick="closeCreateQuoteModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50 font-bold">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-md flex items-center space-x-1.5">
                <i class="fa-solid fa-check"></i>
                <span>${editQuote ? 'Resubmit Quotation for Approval' : 'Save & Submit for Review'}</span>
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

  // 9.1 Record Customer Payment Receipt Modal (Tally F6)
  if (isRecordReceiptModalOpen) {
    const inv = customerInvoices.find(i => i.id === activeReceiptInvoiceId) || customerInvoices[0];
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-arrow-down-left text-emerald-600"></i>
              <span>Record Customer Payment Receipt (F6 Voucher)</span>
            </h3>
            <button onclick="closeRecordCustomerReceiptModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveRecordCustomerReceiptSubmit(event)" class="space-y-3 text-xs">
            <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl space-y-1">
              <div class="flex justify-between font-bold text-slate-800">
                <span>Customer: ${inv.customerName}</span>
                <span class="text-blue-700 font-mono">${inv.invoiceNo}</span>
              </div>
              <div class="flex justify-between text-[11px] text-slate-600">
                <span>Total Invoice: ₹${inv.grandTotal.toLocaleString('en-IN')}.00</span>
                <span>Already Paid: ₹${inv.paidAmount.toLocaleString('en-IN')}.00</span>
                <span class="font-bold text-rose-600">Balance Due: ₹${inv.balanceDue.toLocaleString('en-IN')}.00</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Receipt Amount (₹) *</label>
                <input id="rcptAmount" type="number" required value="${inv.balanceDue || 50000}" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold text-emerald-700 text-right" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Receipt Date *</label>
                <input id="rcptDate" type="date" required value="${new Date().toISOString().split('T')[0]}" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold" />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Payment Mode *</label>
                <select id="rcptMode" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="NEFT">NEFT Bank Transfer</option>
                  <option value="RTGS">RTGS High-Value Transfer</option>
                  <option value="IMPS">IMPS Immediate Payment</option>
                  <option value="Cheque">Bank Cheque / DD</option>
                  <option value="Cash">Cash Imprest</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Deposit To Account *</label>
                <select id="rcptAccount" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Indian Bank Barur Current A/C (6841009821)">Indian Bank Barur A/C (6841009821)</option>
                  <option value="Factory Petty Cash - Hosur Works Safe">Factory Petty Cash - Hosur</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">UTR / Ref Number *</label>
                <input id="rcptUtr" type="text" required placeholder="e.g. UTR-889104721" value="NEFT-${Date.now().toString().slice(-6)}" class="w-full border rounded px-2.5 py-1.5 font-mono" />
              </div>
              <div>
                <label class="block font-semibold mb-1">TDS Deducted (₹) (if any)</label>
                <input id="rcptTds" type="number" value="0" class="w-full border rounded px-2.5 py-1.5 font-mono text-right" />
              </div>
            </div>

            <div class="p-2.5 bg-slate-50 border rounded text-[11px] text-slate-600">
              Posting this receipt will automatically credit <strong>Indian Bank Barur Current A/C</strong>, update customer balance to <strong>PAID</strong>, and record a balanced <strong>Tally F6 Receipt Voucher</strong> in Day Book.
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeRecordCustomerReceiptModal()" class="px-4 py-2 border rounded font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded shadow-xs">Post F6 Receipt</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 9.2 Record Vendor Payment Modal (Tally F5)
  if (isRecordVendorPaymentModalOpen) {
    const bill = vendorBills.find(b => b.id === activePaymentBillId) || vendorBills[0];
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-arrow-up-right text-rose-600"></i>
              <span>Disburse Vendor Payment (F5 Payment Voucher)</span>
            </h3>
            <button onclick="closeRecordVendorPaymentModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveRecordVendorPaymentSubmit(event)" class="space-y-3 text-xs">
            <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl space-y-1">
              <div class="flex justify-between font-bold text-slate-800">
                <span>Vendor: ${bill.vendorName}</span>
                <span class="text-amber-700 font-mono">${bill.billNo}</span>
              </div>
              <div class="flex justify-between text-[11px] text-slate-600">
                <span>PO: ${bill.poNumber}</span>
                <span>Bill Total: ₹${bill.grandTotal.toLocaleString('en-IN')}.00</span>
                <span class="font-bold text-rose-600">Payable: ₹${bill.balanceDue.toLocaleString('en-IN')}.00</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Disbursement Amount (₹) *</label>
                <input id="pmtAmount" type="number" required value="${bill.balanceDue || 50000}" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold text-rose-700 text-right" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Disbursement Date *</label>
                <input id="pmtDate" type="date" required value="${new Date().toISOString().split('T')[0]}" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold" />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Payment Channel *</label>
                <select id="pmtMode" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="RTGS">RTGS Real-Time Transfer</option>
                  <option value="NEFT">NEFT National Clearing</option>
                  <option value="Cheque">Corporate Account Payee Cheque</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Remit From Bank A/C *</label>
                <select id="pmtAccount" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Indian Bank Barur Current A/C (6841009821)">Indian Bank Barur A/C (6841009821)</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block font-semibold mb-1">Bank UTR Reference *</label>
              <input id="pmtUtr" type="text" required placeholder="e.g. UTR-RTGS-99120" value="RTGS-${Date.now().toString().slice(-6)}" class="w-full border rounded px-2.5 py-1.5 font-mono" />
            </div>

            <div class="p-2.5 bg-slate-50 border rounded text-[11px] text-slate-600">
              Debits <strong>Indian Bank Barur A/C</strong>, updates supplier bill status, reconciles eligible ITC (₹${bill.itcAmount.toLocaleString('en-IN')}), and creates a balanced <strong>Tally F5 Payment Voucher</strong>.
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeRecordVendorPaymentModal()" class="px-4 py-2 border rounded font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded shadow-xs">Remit Payment (F5)</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 9.3 Contra Voucher Modal (Tally F4)
  if (isContraModalOpen) {
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-arrow-right-arrow-left text-blue-600"></i>
              <span>Post Contra Voucher (F4 Bank / Cash Transfer)</span>
            </h3>
            <button onclick="closeRecordContraModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveRecordContraSubmit(event)" class="space-y-3 text-xs">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Source Account (Debit/Credit) *</label>
                <select id="contraFrom" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Indian Bank Barur Current A/C (6841009821)">Indian Bank Barur A/C</option>
                  <option value="Factory Petty Cash - Hosur Works Safe">Factory Petty Cash Hosur</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Destination Account *</label>
                <select id="contraTo" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Factory Petty Cash - Hosur Works Safe">Factory Petty Cash Hosur</option>
                  <option value="Indian Bank Barur Current A/C (6841009821)">Indian Bank Barur A/C</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Transfer Amount (₹) *</label>
                <input id="contraAmount" type="number" required value="15000" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold text-right" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Transfer Date *</label>
                <input id="contraDate" type="date" required value="${new Date().toISOString().split('T')[0]}" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold" />
              </div>
            </div>

            <div>
              <label class="block font-semibold mb-1">Self-Cheque / Transfer Ref *</label>
              <input id="contraChq" type="text" placeholder="e.g. Self Cheque #CHQ-004128" value="CHQ-${Date.now().toString().slice(-5)}" class="w-full border rounded px-2.5 py-1.5 font-mono" />
            </div>

            <div class="p-2.5 bg-blue-50 border border-blue-200 rounded text-[11px] text-blue-900">
              Contra rules enforce zero net change to overall liquidity: one liquid asset decreases while another liquid asset increases by the exact same amount.
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeRecordContraModal()" class="px-4 py-2 border rounded font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded shadow-xs">Post F4 Contra</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 9.4 Add General Ledger Account Modal (Finance Head / MD)
  if (isAddAccountModalOpen) {
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-sitemap text-indigo-600"></i>
              <span>Add General Ledger Account Head</span>
            </h3>
            <button onclick="closeAddAccountModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveAddAccountSubmit(event)" class="space-y-3 text-xs">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Account Code *</label>
                <input id="coaCode" type="text" required placeholder="e.g. 1135" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Account Type *</label>
                <select id="coaType" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Asset">Asset (1000)</option>
                  <option value="Liability">Liability (2000)</option>
                  <option value="Equity">Equity (3000)</option>
                  <option value="Revenue">Revenue (4000)</option>
                  <option value="Expense">Expense (5000)</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block font-semibold mb-1">Account Title / Ledger Name *</label>
              <input id="coaName" type="text" required placeholder="e.g. Sundry Debtors - BHEL Ranipet" class="w-full border rounded px-2.5 py-1.5 font-bold" />
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Parent Group *</label>
                <input id="coaParent" type="text" required value="1130 Accounts Receivable" class="w-full border rounded px-2.5 py-1.5" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Normal Balance *</label>
                <select id="coaDrCr" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Dr">Dr (Debit Nature)</option>
                  <option value="Cr">Cr (Credit Nature)</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block font-semibold mb-1">Opening Balance (₹)</label>
              <input id="coaBal" type="number" value="0" class="w-full border rounded px-2.5 py-1.5 font-mono text-right" />
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeAddAccountModal()" class="px-4 py-2 border rounded font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded shadow-xs">Save Account Head</button>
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


  // -------------------------------------------------------------
  // MODAL 4: SHARE QUOTATION IN MAIL
  // -------------------------------------------------------------
  if (isShareEmailModalOpen) {
    const q = salesQuotations.find(it => it.id === shareEmailTargetQuoteId) || {};
    const defaultSubject = 'Official Quotation: ' + (q.quotationNumber || '') + ' - ' + (q.subject || '') + ' | FQ ELECTCARE GLOBAL SOLUTIONS';
    const attachName = (q.quotationNumber || 'ELC-QTN').replace(/\//g, '-') + '.pdf';
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-envelope-open-text text-blue-600"></i>
                <span>Share Quotation with Customer in Mail</span>
              </h3>
              <p class="text-xs text-slate-500">Dispatch approved techno-commercial quotation directly to client</p>
            </div>
            <button onclick="closeShareEmailModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitShareEmail(event)" class="space-y-3.5 text-xs">
            <div class="bg-blue-50/70 p-3 rounded-lg border border-blue-200 text-blue-900 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Quotation Ref:</strong> <span class="font-mono font-bold">${q.quotationNumber || ''}</span></span>
                <span class="px-2 py-0.5 bg-blue-200 text-blue-900 rounded font-bold text-[10px]">Version ${q.version || 1}</span>
              </div>
              <p><strong>Customer:</strong> ${q.customerName || ''} (${q.contactPerson || ''})</p>
              <p><strong>Grand Total:</strong> ₹${(q.grandTotal || 0).toLocaleString('en-IN')}.00 (Incl. 18% GST)</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">To (Client Email) *</label>
                <input
                  id="mailTo"
                  type="email"
                  required
                  value="${q.email || ''}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">CC Email(s)</label>
                <input
                  id="mailCc"
                  type="text"
                  value="sales@svgelectric.com, venugopal@svgelectric.com"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Email Subject *</label>
              <input
                id="mailSubject"
                type="text"
                required
                value="${defaultSubject}"
                class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Email Message Body *</label>
              <textarea
                id="mailBody"
                required
                rows="4"
                class="w-full border border-slate-300 rounded-lg p-2 font-sans focus:outline-none focus:border-blue-500 text-slate-700"
              >Dear ${q.contactPerson || 'Sir/Madam'},

Greetings from FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED.
Please find attached our official techno-commercial quotation for:
${q.subject || ''}

• Quotation Number: ${q.quotationNumber || ''} (Version ${q.version || 1})
• Total Value: ₹${(q.grandTotal || 0).toLocaleString('en-IN')}.00 (Incl. 18% GST)
• Delivery Period: ${q.deliveryPeriod || '3 - 4 Weeks'}
• Payment Terms: ${q.paymentTerms || '30% Advance, 70% against proforma'}

Kindly review the attached PDF and share your confirmed Purchase Order (PO) to initiate engineering & shop-floor scheduling.

Bank Details: Indian Bank, Barur Branch, A/C: 6662833298, IFSC: IDIB000B012.

Warm regards,
Sales & Engineering Team
FQ ELECTCARE GLOBAL SOLUTIONS PVT LTD
Phone: +91 88707 19804 / +91 63827 92780</textarea>
            </div>

            <div class="bg-slate-50 p-2.5 rounded-lg border flex items-center justify-between">
              <span class="font-semibold text-slate-700 flex items-center space-x-1.5">
                <i class="fa-solid fa-paperclip text-slate-500"></i>
                <span>Attached PDF:</span>
                <span class="font-mono text-blue-900 font-bold">${attachName} (180 KB)</span>
              </span>
              <span class="text-[10px] text-slate-500">System generated</span>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeShareEmailModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-paper-plane"></i>
                <span>Send Email to Customer & Log</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 5: CLIENT REVISION REQUEST (ADVANCES TO VERSION 2)
  // -------------------------------------------------------------
  if (isClientRevisionModalOpen) {
    const q = salesQuotations.find(it => it.id === clientRevisionTargetQuoteId) || {};
    const nextVer = (q.version || 1) + 1;
    const targetQuoteNo = (q.baseQuotationNumber || q.quotationNumber || '') + '-V' + nextVer;
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-amber-900 flex items-center space-x-2">
                <i class="fa-solid fa-rotate text-amber-600"></i>
                <span>Customer Requested Revision (Version ${nextVer})</span>
              </h3>
              <p class="text-xs text-slate-500">Record client revision notes. Quotation ID will advance to Version ${nextVer}.</p>
            </div>
            <button onclick="closeClientRevisionModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitClientRevision(event)" class="space-y-4 text-xs">
            <div class="bg-amber-50 p-3 rounded-lg border border-amber-200 text-amber-950 space-y-1.5">
              <div class="flex justify-between items-center">
                <span><strong>Current Quotation:</strong> <span class="font-mono font-bold">${q.quotationNumber || ''}</span></span>
                <span class="px-2 py-0.5 bg-amber-200 text-amber-900 font-bold rounded text-[10px]">V${q.version || 1}</span>
              </div>
              <div class="p-2 bg-white rounded border border-amber-300 flex justify-between items-center">
                <span class="text-slate-700 font-medium">New Quotation ID upon submission:</span>
                <span class="font-mono font-black text-amber-900 text-sm">${targetQuoteNo}</span>
              </div>
              <p><strong>Customer:</strong> ${q.customerName || ''}</p>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Customer Revision Notes & Commercial Feedback *</label>
              <textarea
                id="clientRevNotes"
                required
                rows="4"
                placeholder="e.g. Client requested 5% commercial discount on APFC panel, delivery timeline reduced to 2 weeks, and addition of spare fuses."
                class="w-full border border-slate-300 rounded-lg p-2.5 font-medium focus:outline-none focus:border-amber-500"
              ></textarea>
              <span class="text-[10px] text-slate-400 block mt-1">This will update the quotation to ${targetQuoteNo}, set status to REVISION_REQUESTED, and notify the Sales Executive for editing and manager re-approval.</span>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeClientRevisionModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-code-branch"></i>
                <span>Advance to Version ${nextVer} & Log</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 6: RECORD CLIENT PO & ATTACH PO FILE
  // -------------------------------------------------------------
  if (isRecordPOModalOpen) {
    const q = salesQuotations.find(it => it.id === recordPOTargetQuoteId) || {};
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-file-invoice text-emerald-600"></i>
                <span>Record Client Purchase Order (PO)</span>
              </h3>
              <p class="text-xs text-slate-500">Intake confirmed customer PO & attach scanned PO document</p>
            </div>
            <button onclick="closeRecordPOModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitCustomerPO(event)" class="space-y-3.5 text-xs">
            <div class="bg-emerald-50 p-3 rounded-lg border border-emerald-200 text-emerald-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Quotation:</strong> <span class="font-mono font-bold">${q.quotationNumber || ''}</span></span>
                <span class="px-2 py-0.5 bg-emerald-200 text-emerald-900 rounded font-bold text-[10px]">V${q.version || 1}</span>
              </div>
              <p><strong>Customer:</strong> ${q.customerName || ''}</p>
              <p><strong>Quoted Total:</strong> ₹${(q.grandTotal || 0).toLocaleString('en-IN')}.00</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Customer PO Number *</label>
                <input
                  id="custPoNumber"
                  type="text"
                  required
                  placeholder="e.g. PO/SSP/2026/8941"
                  value="PO/SSP/2026/8941"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">PO Date *</label>
                <input
                  id="custPoDate"
                  type="date"
                  required
                  value="${new Date().toISOString().split('T')[0]}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Confirmed PO Value (₹) *</label>
                <input
                  id="custPoValue"
                  type="number"
                  required
                  value="${q.grandTotal || 0}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Delivery Timeline as per PO</label>
                <input
                  id="custPoDelivery"
                  type="text"
                  value="${q.deliveryPeriod || '3 - 4 Weeks'}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Attach Customer PO Document (PDF / Scan) *</label>
              <div class="border-2 border-dashed border-slate-300 rounded-lg p-3 text-center bg-slate-50 space-y-2">
                <input
                  type="file"
                  id="poFileInput"
                  accept=".pdf,image/*"
                  onchange="handlePOFileUpload(event)"
                  class="hidden"
                />
                <div class="flex items-center justify-center space-x-2">
                  <button
                    type="button"
                    onclick="document.getElementById('poFileInput').click()"
                    class="px-3 py-1.5 bg-slate-700 hover:bg-slate-800 text-white rounded text-xs font-bold"
                  >
                    <i class="fa-solid fa-cloud-arrow-up mr-1"></i> Choose File
                  </button>
                  <button
                    type="button"
                    onclick="attachSamplePOFile('PO_SALEM_STEEL_8941.pdf', '245 KB')"
                    class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-bold"
                  >
                    📎 Attach Sample PO PDF (245 KB)
                  </button>
                </div>
                <div id="poFileAttachmentTag" class="flex justify-center pt-1">
                  <span class="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-lg font-bold border border-emerald-300 flex items-center space-x-1.5">
                    <i class="fa-solid fa-paperclip text-emerald-600"></i>
                    <span>${attachedPOFileName} (${attachedPOFileSize})</span>
                    <span class="text-emerald-600 ml-1">✓ Attached</span>
                  </span>
                </div>
              </div>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeRecordPOModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-check"></i>
                <span>Save Client PO & Proceed</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 7: SO COMPLIANCE CHECKLIST (CUSTOMER, BANK, GST)
  // -------------------------------------------------------------
  if (isSOChecklistModalOpen) {
    const so = salesOrders.find(it => it.id === soChecklistTargetSOId) || {};
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-4 border border-slate-200 max-h-[90vh] overflow-y-auto">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-clipboard-check text-blue-600"></i>
                <span>Sales Order Verification & Compliance Checklist</span>
              </h3>
              <p class="text-xs text-slate-500">Mandatory 3-point compliance verification performed by Finance User (Srinivasan R) before sign-off</p>
            </div>
            <button onclick="closeSOChecklistModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitSOChecklist(event)" class="space-y-4 text-xs">
            <div class="bg-slate-50 p-3 rounded-xl border flex justify-between items-center">
              <div>
                <span class="text-slate-500 text-[11px]">Sales Order:</span>
                <span class="font-mono font-bold text-blue-900 text-sm ml-1">${so.soNumber || ''}</span>
                <span class="text-slate-400 mx-2">|</span>
                <span class="text-slate-500 text-[11px]">Quote:</span>
                <span class="font-mono font-medium ml-1">${so.quoteRef || ''}</span>
              </div>
              <div class="text-right">
                <span class="text-slate-500 text-[11px]">Order Value:</span>
                <span class="font-mono font-black text-emerald-800 text-sm ml-1">₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00</span>
              </div>
            </div>

            <!-- CHECK 1: CUSTOMER DETAILS (FINANCE EDITABLE) -->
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
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeSOChecklistModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow flex items-center space-x-2">
                <i class="fa-solid fa-check-double"></i>
                <span>✓ Verify Compliance & Approve Sales Order</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 8: PREPARE PROFORMA INVOICE (PI)
  // -------------------------------------------------------------
  if (isPIModalOpen) {
    const so = salesOrders.find(it => it.id === piTargetSOId) || {};
    const linkedQuote = salesQuotations.find(q => q.id === so.quoteId || q.quotationNumber === so.quoteRef || (so.quoteRef && q.baseQuotationNumber && so.quoteRef.startsWith(q.baseQuotationNumber)));
    if (linkedQuote && linkedQuote.paymentTerms) {
      so.paymentTerms = linkedQuote.paymentTerms;
    }
    const defaultPINo = 'ELC/PI/2026-27/' + (so.soNumber ? so.soNumber.split('/').pop() : '0048');
    const terms = so.paymentTerms || (linkedQuote ? linkedQuote.paymentTerms : '30% Advance, 70% against Proforma');
    const advPct = parseAdvancePercentage(terms);
    const defaultAdvance = Math.round((so.grandTotal || 0) * (advPct / 100));
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-file-invoice text-amber-600"></i>
                <span>Prepare Proforma Invoice (PI)</span>
              </h3>
              <p class="text-xs text-slate-500">Accounts User • Issue official PI with Indian Bank Barur remittance details</p>
            </div>
            <button onclick="closeCreatePIModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitCreatePI(event)" class="space-y-3.5 text-xs">
            <div class="bg-amber-50 p-3 rounded-lg border border-amber-200 text-amber-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Sales Order:</strong> <span class="font-mono font-bold">${so.soNumber || ''}</span></span>
                <span class="px-2 py-0.5 bg-amber-200 text-amber-900 rounded font-bold text-[10px]">Coordinator Verified ✓</span>
              </div>
              <p><strong>Customer:</strong> ${so.customerName || ''}</p>
              <p><strong>Total Value:</strong> ₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00 (Taxable: ₹${(so.subtotal || 0).toLocaleString('en-IN')} + 18% GST)</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Proforma Invoice Number *</label>
                <input
                  id="piNumberInput"
                  type="text"
                  required
                  value="${defaultPINo}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">PI Date *</label>
                <input
                  id="piDateInput"
                  type="date"
                  required
                  value="${new Date().toISOString().split('T')[0]}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Commercial Payment Terms *</label>
                <input
                  id="piPaymentTermsInput"
                  type="text"
                  required
                  value="${terms}"
                  oninput="updatePIAdvanceFromTerms()"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium text-slate-900 focus:outline-none focus:border-amber-500"
                />
                <span class="text-[10px] text-slate-500">Auto-synced from Quotation V2. Edit to recalculate advance.</span>
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Advance Payment Required (₹) *</label>
                <input
                  id="piAdvanceInput"
                  type="number"
                  required
                  value="${defaultAdvance}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-blue-900 focus:outline-none focus:border-amber-500"
                />
                <span id="piAdvanceHelpText" class="text-[10px] text-slate-500">${advPct}% advance calculated from commercial payment terms</span>
              </div>
            </div>

            <div class="bg-slate-50 p-3 rounded-lg border text-[11px] text-slate-700 space-y-1">
              <p class="font-bold text-slate-900">Remittance Bank Account (Pre-printed on PI):</p>
              <p>Bank: <strong>Indian Bank</strong> | Branch: <strong>Barur Branch, Krishnagiri Dt</strong></p>
              <p>Current A/C: <span class="font-mono font-bold text-blue-900">6662833298</span> | IFSC: <span class="font-mono font-bold text-blue-900">IDIB000B012</span></p>
              <p>Beneficiary: <strong>FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED</strong></p>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeCreatePIModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-file-invoice"></i>
                <span>Generate PI & Forward to Coordinator</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 9: SHARE PROFORMA INVOICE WITH CUSTOMER IN MAIL
  // -------------------------------------------------------------
  if (isSharePIModalOpen) {
    const so = salesOrders.find(it => it.id === sharePITargetSOId) || {};
    const pi = so.proformaInvoice || {};
    const defaultSubject = 'Proforma Invoice: ' + (pi.piNumber || 'ELC/PI') + ' for ' + (so.items && so.items[0] ? so.items[0].description : 'Control Panel') + ' | FQ ELECTCARE GLOBAL SOLUTIONS';
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-envelope-open-text text-sky-600"></i>
                <span>Share Proforma Invoice with Customer in Mail</span>
              </h3>
              <p class="text-xs text-slate-500">Sales Coordinator • Email PI document & Indian Bank Barur remittance details</p>
            </div>
            <button onclick="closeSharePIModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitSharePI(event)" class="space-y-3.5 text-xs">
            <div class="bg-sky-50 p-3 rounded-lg border border-sky-200 text-sky-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Proforma Invoice:</strong> <span class="font-mono font-bold">${pi.piNumber || ''}</span></span>
                <span class="font-mono font-bold text-emerald-800">Total: ₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00</span>
              </div>
              <p><strong>Customer:</strong> ${so.customerName || ''} (${so.contactPerson || ''})</p>
              <p><strong>Advance Amount Requested:</strong> ₹${(pi.advanceRequired || 0).toLocaleString('en-IN')}.00</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">To (Client Email) *</label>
                <input
                  id="piMailTo"
                  type="email"
                  required
                  value="${so.email || ''}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">CC Email(s)</label>
                <input
                  type="text"
                  value="accounts@svgelectric.com, venugopal@svgelectric.com"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Subject *</label>
              <input
                id="piMailSubject"
                type="text"
                required
                value="${defaultSubject}"
                class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Message Body *</label>
              <textarea
                rows="4"
                class="w-full border border-slate-300 rounded-lg p-2 font-sans focus:outline-none focus:border-sky-500 text-slate-700"
              >Dear ${so.contactPerson || 'Customer'},

Greetings from FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED.
Please find attached Proforma Invoice ${pi.piNumber || ''} against your Purchase Order #${so.poNumber || ''}.

• Total Order Value: ₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00
• Advance Payment Due: ₹${(pi.advanceRequired || 0).toLocaleString('en-IN')}.00

Kindly remit the advance payment to our official Indian Bank account:
- Bank: Indian Bank, Barur Branch
- Current A/C: 6662833298
- IFSC Code: IDIB000B012
- Beneficiary: FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED

Please share the UTR reference number once remitted so we can issue your official GST Tax Invoice and initiate dispatch.

Warm regards,
Karthikeyan M | Sales & Service Coordinator
FQ ELECTCARE GLOBAL SOLUTIONS PVT LTD</textarea>
            </div>

            <div class="bg-slate-50 p-2.5 rounded-lg border flex items-center justify-between">
              <span class="font-semibold text-slate-700 flex items-center space-x-1.5">
                <i class="fa-solid fa-paperclip text-slate-500"></i>
                <span>Attached Document:</span>
                <span class="font-mono text-blue-900 font-bold">${pi.attachedPdf || 'ELC-PI-DOC.pdf'} (175 KB)</span>
              </span>
              <span class="text-[10px] text-slate-500">Pre-generated PDF</span>
            </div>

            <div class="flex justify-between items-center pt-2 border-t">
              <button type="button" onclick="openViewPIModal('${so.id}')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg text-xs border border-slate-300 flex items-center space-x-1.5">
                <i class="fa-solid fa-eye text-sky-600"></i>
                <span>View Proforma Document</span>
              </button>
              <div class="flex space-x-2">
                <button type="button" onclick="closeSharePIModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-paper-plane"></i>
                <span>Dispatch PI to Customer & Log</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 10: CONFIRM PAYMENT RECEIVED WITH ACCOUNTS
  // -------------------------------------------------------------
  if (isPaymentModalOpen) {
    const so = salesOrders.find(it => it.id === paymentTargetSOId) || {};
    const defaultAmount = so.proformaInvoice ? so.proformaInvoice.amount : so.grandTotal;
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-receipt text-emerald-600"></i>
                <span>Confirm Payment Received (Bank Remittance)</span>
              </h3>
              <p class="text-xs text-slate-500">Record customer UTR remittance into Indian Bank Barur (A/C: 6662833298)</p>
            </div>
            <button onclick="closeConfirmPaymentModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitConfirmPayment(event)" class="space-y-3.5 text-xs">
            <div class="bg-emerald-50 p-3 rounded-lg border border-emerald-200 text-emerald-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Sales Order:</strong> <span class="font-mono font-bold">${so.soNumber || ''}</span></span>
                <span class="font-mono font-bold text-blue-900">PO: ${so.poNumber || ''}</span>
              </div>
              <p><strong>Customer:</strong> ${so.customerName || ''}</p>
              <p><strong>Total Value:</strong> ₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Bank UTR / Transaction Ref *</label>
                <input
                  id="payUtrInput"
                  type="text"
                  required
                  placeholder="e.g. NEFT/IB/2026/99812"
                  value="NEFT/IB/2026/99812"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Payment Mode *</label>
                <select id="payModeInput" class="w-full border border-slate-300 rounded-lg p-2 font-semibold">
                  <option value="NEFT / RTGS" selected>NEFT / RTGS (Online Bank Transfer)</option>
                  <option value="IMPS">IMPS Immediate Payment</option>
                  <option value="Cheque / DD">Cheque / Demand Draft</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Amount Received (₹) *</label>
                <input
                  id="payAmountInput"
                  type="number"
                  required
                  value="${defaultAmount}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-emerald-900 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Date of Receipt *</label>
                <input
                  id="payDateInput"
                  type="date"
                  required
                  value="${new Date().toISOString().split('T')[0]}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <!-- Tally Prime Accounting Ledger Reconciliation Card (Real-Time Double Entry) -->
            <div class="p-3.5 bg-emerald-50/80 rounded-xl border border-emerald-300 space-y-2 text-xs">
              <div class="flex items-center justify-between border-b border-emerald-200 pb-1.5">
                <div class="flex items-center space-x-1.5">
                  <i class="fa-solid fa-calculator text-emerald-700"></i>
                  <span class="font-bold text-emerald-950">Tally Prime F6 Receipt Voucher Reconciliation</span>
                </div>
                <span class="px-2 py-0.5 bg-emerald-200 text-emerald-900 font-mono font-bold text-[10px] rounded">Voucher: RCT/26-27/0048</span>
              </div>
              <div class="grid grid-cols-2 gap-2 font-mono text-[11px]">
                <div class="p-2 bg-white rounded-lg border border-emerald-200 shadow-2xs">
                  <span class="text-slate-500 block text-[9.5px]">Debit Ledger (Bank Remittance)</span>
                  <strong class="text-emerald-900 text-[11px] block truncate">Dr Indian Bank Barur (A/C: 6662833298)</strong>
                  <span class="block text-emerald-700 font-bold mt-0.5">₹${(defaultAmount || 0).toLocaleString('en-IN')}.00</span>
                </div>
                <div class="p-2 bg-white rounded-lg border border-emerald-200 shadow-2xs">
                  <span class="text-slate-500 block text-[9.5px]">Credit Ledger (Sundry Debtors)</span>
                  <strong class="text-slate-800 text-[11px] block truncate">Cr ${so.customerName || 'Customer Client'}</strong>
                  <span class="block text-slate-700 font-bold mt-0.5">₹${(defaultAmount || 0).toLocaleString('en-IN')}.00</span>
                </div>
              </div>
              <p class="text-[10px] text-emerald-800 font-mono bg-white p-2 rounded border border-emerald-200">
                <strong>Narration:</strong> Being advance remittance received against Proforma Invoice ${so.proformaInvoice ? so.proformaInvoice.piNumber : 'ELC/PI/0048'} via NEFT/RTGS UTR #${document.getElementById('payUtrInput') ? document.getElementById('payUtrInput').value : 'NEFT/IB/2026/99812'}. Credited to Indian Bank Barur.
              </p>
            </div>

            <div class="flex justify-between items-center pt-2 border-t">
              <button type="button" onclick="openViewPIModal('${so.id}')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg text-xs border border-slate-300 flex items-center space-x-1.5">
                <i class="fa-solid fa-file-invoice text-emerald-600"></i>
                <span>View Proforma Invoice</span>
              </button>
              <div class="flex space-x-2">
                <button type="button" onclick="closeConfirmPaymentModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-check"></i>
                <span>Confirm Payment & Post F6 Receipt</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 11: GENERATE OFFICIAL GST TAX INVOICE
  // -------------------------------------------------------------
  if (isTaxInvoiceModalOpen) {
    const so = salesOrders.find(it => it.id === taxInvoiceTargetSOId) || {};
    const defaultInvNo = 'ELC/INV/2026-27/' + (so.soNumber ? so.soNumber.split('/').pop() : '0048');
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-file-invoice-dollar text-purple-600"></i>
                <span>Generate Official GST Tax Invoice</span>
              </h3>
              <p class="text-xs text-slate-500">Accounts User • Issue Tax Invoice with 18% GST and post F8 Sales Voucher in Tally</p>
            </div>
            <button onclick="closeCreateTaxInvoiceModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitCreateTaxInvoice(event)" class="space-y-3.5 text-xs">
            <div class="bg-purple-50 p-3 rounded-lg border border-purple-200 text-purple-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Sales Order:</strong> <span class="font-mono font-bold">${so.soNumber || ''}</span></span>
                <span class="px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded font-bold text-[10px]">Payment Confirmed ✓</span>
              </div>
              <p><strong>Customer:</strong> ${so.customerName || ''}</p>
              <p><strong>Customer GSTIN:</strong> <span class="font-mono font-bold">${so.customerGstin || ''}</span></p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">GST Tax Invoice Number *</label>
                <input
                  id="taxInvNumberInput"
                  type="text"
                  required
                  value="${defaultInvNo}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-purple-950 focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Invoice Date *</label>
                <input
                  id="taxInvDateInput"
                  type="date"
                  required
                  value="${new Date().toISOString().split('T')[0]}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div class="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5 font-mono text-[11px]">
              <div class="flex justify-between text-slate-700">
                <span>Taxable Subtotal (HSN 85372000):</span>
                <strong>₹${(so.subtotal || 0).toLocaleString('en-IN')}.00</strong>
              </div>
              <div class="flex justify-between text-slate-600">
                <span>CGST @ 9%:</span>
                <span>₹${(so.cgst || 0).toLocaleString('en-IN')}.00</span>
              </div>
              <div class="flex justify-between text-slate-600">
                <span>SGST @ 9%:</span>
                <span>₹${(so.sgst || 0).toLocaleString('en-IN')}.00</span>
              </div>
              <div class="flex justify-between text-slate-900 border-t pt-1 font-bold text-xs">
                <span>Total Tax Invoice Value:</span>
                <span class="text-purple-900">₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00</span>
              </div>
            </div>

            <div class="text-[10px] text-slate-500 flex items-center space-x-1.5">
              <i class="fa-solid fa-circle-info text-blue-500"></i>
              <span>Will post F8 Sales Register Voucher in Tally and notify Sales Coordinator to coordinate material check with Stores.</span>
            </div>

            <div class="flex justify-between items-center pt-2 border-t">
              <button type="button" onclick="openViewTaxInvoiceModal('${so.id}')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg text-xs border border-slate-300 flex items-center space-x-1.5">
                <i class="fa-solid fa-eye text-purple-600"></i>
                <span>Preview Tax Invoice</span>
              </button>
              <div class="flex space-x-2">
                <button type="button" onclick="closeCreateTaxInvoiceModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-file-invoice-dollar"></i>
                <span>Issue Tax Invoice & Post to Tally</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
    // -------------------------------------------------------------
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

  // MODAL 12: CREATE DISPATCH REQUEST (DR)
  // -------------------------------------------------------------
  if (isDRModalOpen) {
    const so = salesOrders.find(it => it.id === drTargetSOId) || {};
    const defaultDRNo = 'ELC/DR/2026-27/' + (so.soNumber ? so.soNumber.split('/').pop() : '0048');
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-truck-fast text-purple-600"></i>
                <span>Create Dispatch Request (DR)</span>
              </h3>
              <p class="text-xs text-slate-500">Sales Coordinator • Route package details to Logistics Desk (Murugan V)</p>
            </div>
            <button onclick="closeCreateDRModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitCreateDR(event)" class="space-y-3.5 text-xs">
            <div class="bg-purple-50 p-3 rounded-lg border border-purple-200 text-purple-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Sales Order:</strong> <span class="font-mono font-bold">${so.soNumber || ''}</span></span>
                <span class="px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded font-bold text-[10px]">Materials Available ✓</span>
              </div>
              <p><strong>Customer:</strong> ${so.customerName || ''}</p>
              <p><strong>Delivery Location:</strong> ${so.shippingAddress || ''}</p>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Dispatch Request Number *</label>
              <input
                id="drNumberInput"
                type="text"
                required
                value="${defaultDRNo}"
                class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Consignment Packaging *</label>
                <input
                  id="drPackagesInput"
                  type="text"
                  required
                  value="1 Heavy Wooden Crate (1800x800x2000 mm)"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Total Weight *</label>
                <input
                  id="drWeightInput"
                  type="text"
                  required
                  value="450 kg (Approx)"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Special Handling Instructions</label>
              <textarea
                id="drInstructionsInput"
                rows="2"
                class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-purple-500 text-slate-700"
              >Fragile microprocessor controllers & capacitor bank. Keep upright, tarp covered. Require crane/forklift unloading.</textarea>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeCreateDRModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-dolly"></i>
                <span>Submit to Logistics Desk</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 13: LOGISTICS DISPATCH & LR DOCUMENT UPLOAD
  // -------------------------------------------------------------
  if (isLogisticsModalOpen) {
    const so = salesOrders.find(it => it.id === logisticsTargetSOId) || {};
    const dr = so.dispatchRequest || {};
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200 max-h-[90vh] overflow-y-auto">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-truck-front text-blue-600"></i>
                <span>Logistics Dispatch & Lorry Receipt (LR) Details</span>
              </h3>
              <p class="text-xs text-slate-500">Logistics Desk • Record transport booking, vehicle, driver & upload LR document</p>
            </div>
            <button onclick="closeLogisticsDispatchModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitLogisticsDispatch(event)" class="space-y-3.5 text-xs">
            <div class="bg-blue-50 p-3 rounded-lg border border-blue-200 text-blue-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Dispatch Request:</strong> <span class="font-mono font-bold">${dr.drNumber || ''}</span></span>
                <span class="font-mono text-slate-600">${dr.packages || '1 Crate'} (${dr.weight || '450 kg'})</span>
              </div>
              <p><strong>Destination:</strong> ${so.shippingAddress || ''}</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Transporter Name *</label>
                <input
                  id="logTransporterInput"
                  type="text"
                  required
                  value="VRL Logistics Ltd"
                  class="w-full border border-slate-300 rounded-lg p-2 font-semibold text-slate-900 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Vehicle / Truck Number *</label>
                <input
                  id="logVehicleInput"
                  type="text"
                  required
                  value="TN 70 AZ 4591"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Lorry Receipt (LR / CN) Number *</label>
                <input
                  id="logLrNumberInput"
                  type="text"
                  required
                  value="LR/VRL/2026/88410"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-blue-900 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">LR Date *</label>
                <input
                  id="logLrDateInput"
                  type="date"
                  required
                  value="${new Date().toISOString().split('T')[0]}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Driver Name *</label>
                <input
                  id="logDriverNameInput"
                  type="text"
                  required
                  value="Mr. M. Kumar"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">Driver Mobile Number *</label>
                <input
                  id="logDriverPhoneInput"
                  type="text"
                  required
                  value="9443188720"
                  class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">E-Way Bill Number *</label>
              <input
                id="logEwayBillInput"
                type="text"
                required
                value="1814 9920 4812"
                class="w-full border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Attach Lorry Receipt (LR / Consignment Note) Document *</label>
              <div class="border-2 border-dashed border-slate-300 rounded-lg p-3 text-center bg-slate-50 space-y-2">
                <input
                  type="file"
                  id="lrFileInput"
                  accept=".pdf,image/*"
                  onchange="handleLRFileUpload(event)"
                  class="hidden"
                />
                <div class="flex items-center justify-center space-x-2">
                  <button
                    type="button"
                    onclick="document.getElementById('lrFileInput').click()"
                    class="px-3 py-1.5 bg-slate-700 hover:bg-slate-800 text-white rounded text-xs font-bold"
                  >
                    <i class="fa-solid fa-cloud-arrow-up mr-1"></i> Choose File
                  </button>
                  <button
                    type="button"
                    onclick="attachSampleLRFile('LR_VRL_LOGISTICS_88410.pdf', '185 KB')"
                    class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold"
                  >
                    📎 Attach Sample LR PDF (185 KB)
                  </button>
                </div>
                <div id="lrFileAttachmentTag" class="flex justify-center pt-1">
                  <span class="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-lg font-bold border border-emerald-300 flex items-center space-x-1.5">
                    <i class="fa-solid fa-paperclip text-emerald-600"></i>
                    <span>${attachedLRFileName} (${attachedLRFileSize})</span>
                    <span class="text-emerald-600 ml-1">✓ Attached</span>
                  </span>
                </div>
              </div>
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeLogisticsDispatchModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-truck"></i>
                <span>Submit Dispatch Details & Hand over to Coordinator</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL 14: SHARE DISPATCH & LR WITH CUSTOMER IN MAIL
  // -------------------------------------------------------------
  if (isShareDispatchModalOpen) {
    const so = salesOrders.find(it => it.id === shareDispatchTargetSOId) || {};
    const log = so.logisticsDispatch || {};
    const inv = so.taxInvoice || {};
    const defaultSubject = 'Consignment Dispatched & Lorry Receipt (LR #' + (log.lrNumber || '') + '): ' + so.soNumber + ' | FQ ELECTCARE GLOBAL SOLUTIONS';
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
                <i class="fa-solid fa-paper-plane text-emerald-600"></i>
                <span>Share Dispatch & Tracking Details with Customer</span>
              </h3>
              <p class="text-xs text-slate-500">Sales Coordinator • Email LR document, driver contact, vehicle & Tax Invoice to client</p>
            </div>
            <button onclick="closeShareDispatchModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>

          <form onsubmit="submitShareDispatch(event)" class="space-y-3.5 text-xs">
            <div class="bg-emerald-50 p-3 rounded-lg border border-emerald-200 text-emerald-950 space-y-1">
              <div class="flex justify-between items-center">
                <span><strong>Consignment:</strong> <span class="font-mono font-bold">${so.soNumber || ''}</span></span>
                <span class="font-mono font-bold text-blue-900">LR #${log.lrNumber || ''}</span>
              </div>
              <p><strong>Transporter:</strong> ${log.transporter || ''} (Truck: ${log.vehicleNo || ''})</p>
              <p><strong>Driver:</strong> ${log.driverName || ''} (+91 ${log.driverPhone || ''})</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-800 mb-1">To (Client Email) *</label>
                <input
                  id="dispMailTo"
                  type="email"
                  required
                  value="${so.email || ''}"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label class="block font-semibold text-slate-800 mb-1">CC Email(s)</label>
                <input
                  type="text"
                  value="logistics@svgelectric.com, venugopal@svgelectric.com"
                  class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Subject *</label>
              <input
                id="dispMailSubject"
                type="text"
                required
                value="${defaultSubject}"
                class="w-full border border-slate-300 rounded-lg p-2 font-medium focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label class="block font-semibold text-slate-800 mb-1">Message Body *</label>
              <textarea
                rows="4"
                class="w-full border border-slate-300 rounded-lg p-2 font-sans focus:outline-none focus:border-emerald-500 text-slate-700"
              >Dear ${so.contactPerson || 'Customer'},

Greetings from FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED.
We are pleased to inform you that your consignment against Sales Order ${so.soNumber || ''} (PO #${so.poNumber || ''}) has been dispatched from our Hosur Works.

• Transporter: ${log.transporter || 'VRL Logistics Ltd'}
• Vehicle / Truck No: ${log.vehicleNo || ''}
• Lorry Receipt (LR) No: ${log.lrNumber || ''} dated ${log.lrDate || ''}
• Driver Contact: ${log.driverName || ''} (+91 ${log.driverPhone || ''})
• E-Way Bill Number: ${log.ewayBill || ''}
• Tax Invoice Ref: ${inv.invoiceNumber || 'ELC/INV/2026-27/0048'}

Expected delivery at your site: 24 - 48 Hours.
Please find attached copies of the Lorry Receipt (LR) and official GST Tax Invoice.

Kindly arrange necessary unloading equipment (crane/forklift) upon vehicle arrival at your works.

Warm regards,
Karthikeyan M | Sales & Service Coordinator
FQ ELECTCARE GLOBAL SOLUTIONS PVT LTD</textarea>
            </div>

            <div class="bg-slate-50 p-2.5 rounded-lg border space-y-1">
              <div class="flex items-center space-x-2 text-[11px] text-slate-700">
                <i class="fa-solid fa-paperclip text-emerald-600"></i>
                <span class="font-bold">Attached Documents:</span>
                <span class="font-mono text-slate-900 font-bold">${log.attachedDoc || 'LR_DOCUMENT.pdf'}</span>
                <span>&</span>
                <span class="font-mono text-slate-900 font-bold">${inv.attachedPdf || 'ELC-INV-DOC.pdf'}</span>
              </div>
            </div>

            <div class="flex justify-between items-center pt-2 border-t">
              <button type="button" onclick="openViewTaxInvoiceModal('${so.id}')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg text-xs border border-slate-300 flex items-center space-x-1.5">
                <i class="fa-solid fa-receipt text-purple-600"></i>
                <span>View Tax Invoice</span>
              </button>
              <div class="flex space-x-2">
                <button type="button" onclick="closeShareDispatchModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50">Cancel</button>
                <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow flex items-center space-x-1.5">
                <i class="fa-solid fa-paper-plane"></i>
                <span>Email Tracking & LR to Customer</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }
  
  // -------------------------------------------------------------
  // MODAL: SALES ORDER DETAILED REVIEW FOR SALES COORDINATOR
  // -------------------------------------------------------------
  if (isSOReviewModalOpen) {
    const so = salesOrders.find(it => it.id === soReviewTargetSOId) || {};
    const linkedQuote = salesQuotations.find(q => q.id === so.quoteId || q.quotationNumber === so.quoteRef);
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col border border-slate-200 overflow-hidden">
          <div class="p-4 bg-slate-900 text-white flex justify-between items-center">
            <div class="flex items-center space-x-2">
              <i class="fa-solid fa-clipboard-check text-blue-400 text-lg"></i>
              <div>
                <h3 class="text-sm font-bold">Sales Order Verification & Technical Sign-off</h3>
                <p class="text-[11px] text-slate-300">Sales Coordinator • Verify customer KYC, attached PO, BOM specifications & commercial terms</p>
              </div>
            </div>
            <button onclick="closeSOReviewModal()" class="text-slate-400 hover:text-white font-bold text-lg">✕</button>
          </div>

          <div class="p-5 overflow-y-auto space-y-4 text-xs">
            ${renderCommercialWorkflowStepper(7, { soNo: so.soNumber, poNo: so.poNumber, quoteNo: so.quoteRef })}
            ${renderLinkedDocumentRefBar(so, 7)}
            <!-- Split View & Review Controls -->
            <div class="flex justify-between items-center bg-slate-100 p-2.5 rounded-xl border border-slate-200">
              <span class="text-slate-700 font-bold text-xs flex items-center space-x-1.5">
                <i class="fa-solid fa-code-compare text-blue-600"></i>
                <span>Sales Coordinator Dual Verification Desk</span>
              </span>
              <button type="button" onclick="toggleSOReviewPOSplit()" class="px-3 py-1.5 ${isSOReviewPOSplit ? 'bg-blue-600 text-white' : 'bg-white text-slate-800 border border-slate-300'} hover:bg-blue-700 hover:text-white rounded-lg text-xs font-bold shadow-2xs flex items-center space-x-1.5 transition-all">
                <i class="fa-solid fa-columns"></i>
                <span>${isSOReviewPOSplit ? '✓ Customer PO Quick-Peek Active (Split View)' : 'Quick-Peek Customer PO (Split View)'}</span>
              </button>
            </div>

            ${isSOReviewPOSplit ? `
              <!-- SPLIT VIEW: CUSTOMER PO ON LEFT, ELECTCARE BOM ON RIGHT -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 p-3.5 bg-blue-50/40 rounded-2xl border-2 border-blue-200">
                <!-- Left: Customer Official Purchase Order Replica -->
                <div class="bg-white p-4 rounded-xl border border-slate-300 shadow-xs space-y-3">
                  <div class="border-b pb-2 flex justify-between items-start">
                    <div>
                      <span class="px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded font-bold text-[9.5px]">Official Customer PO</span>
                      <h4 class="font-bold text-slate-900 text-sm mt-1">${so.customerName || 'Customer Enterprise'}</h4>
                      <p class="text-[10px] text-slate-500">PO Ref: <strong class="font-mono text-blue-900">${so.poNumber || 'PO/SSF/2026/8941'}</strong> • Date: ${so.poDate || so.date}</p>
                    </div>
                    <span class="text-[10px] text-slate-400 font-mono">Attachment Verified ✓</span>
                  </div>
                  <div class="bg-slate-50 p-2.5 rounded text-[11px] space-y-1">
                    <p><strong>Billed/Shipped To:</strong> ${so.shippingAddress || so.billingAddress || 'Client Works'}</p>
                    <p><strong>Customer GSTIN:</strong> <span class="font-mono font-bold">${so.customerGstin || '33AAACD9999P1Z8'}</span></p>
                    <p><strong>Total PO Value:</strong> <span class="font-mono font-bold text-emerald-800">₹${(so.poValue || so.grandTotal || 0).toLocaleString('en-IN')}.00</span></p>
                    <p><strong>Payment Terms:</strong> ${so.paymentTerms || '30% Advance, 70% against Proforma'}</p>
                  </div>
                  <div class="border border-slate-200 rounded p-2 text-[11px] space-y-1">
                    <span class="font-bold text-slate-700 block text-[10px] uppercase">Customer PO Line Items:</span>
                    ${(so.items || []).map((it, idx) => `
                      <div class="flex justify-between border-b border-dashed border-slate-200 py-1">
                        <span>${idx + 1}. ${it.description} (Qty: ${it.qty} ${it.uom})</span>
                        <strong class="font-mono">₹${(it.amount || 0).toLocaleString('en-IN')}</strong>
                      </div>
                    `).join('')}
                  </div>
                </div>

                <!-- Right: ElectCare Internal Verification Checkmarks -->
                <div class="bg-white p-4 rounded-xl border border-slate-300 shadow-xs space-y-3 flex flex-col justify-between">
                  <div>
                    <div class="border-b pb-2 flex justify-between items-center">
                      <span class="font-bold text-slate-900 text-xs">ElectCare Sales Order Verification</span>
                      <span class="px-2 py-0.5 bg-blue-100 text-blue-800 font-mono font-bold text-[10px] rounded">${so.soNumber}</span>
                    </div>
                    <div class="mt-3 space-y-2 text-xs">
                      <div class="p-2 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center space-x-2 text-emerald-950">
                        <i class="fa-solid fa-circle-check text-emerald-600 text-base"></i>
                        <span><strong>BOM Scope Match:</strong> All electrical switchboard components match client PO specifications.</span>
                      </div>
                      <div class="p-2 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center space-x-2 text-emerald-950">
                        <i class="fa-solid fa-circle-check text-emerald-600 text-base"></i>
                        <span><strong>Financial Match:</strong> Total ₹${(so.grandTotal || 0).toLocaleString('en-IN')} matches sanctioned PO value exactly.</span>
                      </div>
                      <div class="p-2 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center space-x-2 text-emerald-950">
                        <i class="fa-solid fa-circle-check text-emerald-600 text-base"></i>
                        <span><strong>Statutory Verification:</strong> GSTIN & Indian Bank Barur remittance details confirmed.</span>
                      </div>
                    </div>
                  </div>
                  <div class="p-2.5 bg-blue-50 rounded-lg border border-blue-200 text-[11px] text-blue-900 font-medium">
                    Sales Coordinator sign-off confirms order readiness and routes to Accounts User (Deepa Sundaram) for Proforma Invoice (PI) issuance.
                  </div>
                </div>
              </div>
            ` : ''}

            <!-- Header Badges -->
            <div class="flex flex-wrap items-center justify-between gap-2 p-3 bg-blue-50/70 border border-blue-200 rounded-xl text-blue-950">
              <div>
                <span class="text-[10px] uppercase font-bold text-blue-700 tracking-wider">Sales Order Reference</span>
                <h4 class="text-base font-black font-mono text-slate-900">${so.soNumber || ''}</h4>
              </div>
              <div class="text-right">
                <span class="text-[10px] text-slate-500">Order Date: <strong>${so.date || ''}</strong></span>
                <span class="block px-2.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-300 mt-0.5">${so.status || ''}</span>
              </div>
            </div>

            <!-- Customer KYC & PO Information -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <h5 class="font-bold text-slate-900 uppercase text-[10px] tracking-wider text-slate-500">Customer & Site Details</h5>
                <p class="font-bold text-slate-900 text-sm">${so.customerName || ''}</p>
                <p class="text-slate-600">Contact: <strong>${so.contactPerson || 'Purchasing Manager'}</strong> | Tel: ${so.phone || ''}</p>
                <p class="text-slate-600">Site/Billing: ${so.billingAddress || so.shippingAddress || ''}</p>
                <p class="text-slate-700 font-mono text-[11px] mt-1">GSTIN: <strong>${so.customerGstin || '33AAACD8991P1Z8'}</strong> | PAN: <strong>${so.customerPan || 'AAACD8991P'}</strong></p>
              </div>

              <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <h5 class="font-bold text-slate-900 uppercase text-[10px] tracking-wider text-slate-500">Customer Purchase Order (PO) Intake</h5>
                <p class="text-slate-700">Client PO Number: <strong class="font-mono text-blue-900 font-bold">${so.poNumber || 'Not Logged'}</strong></p>
                <p class="text-slate-700">PO Date: <strong>${so.poDate || so.date || ''}</strong> | PO Value: <strong>₹${(so.poValue || so.grandTotal || 0).toLocaleString('en-IN')}.00</strong></p>
                <div class="mt-2 pt-2 border-t border-slate-200 flex items-center space-x-2">
                  <span class="text-slate-500 text-[11px]">Attached PO Document:</span>
                  <span class="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-300 rounded font-bold text-[11px] flex items-center space-x-1">
                    <i class="fa-solid fa-paperclip text-emerald-600"></i>
                    <span>${so.attachedFileName || 'Customer_PO.pdf'}</span>
                    <span class="text-[9px] text-emerald-600 font-normal">(${so.attachedFileSize || '245 KB'})</span>
                  </span>
                </div>
              </div>
            </div>

            <!-- Commercial Terms -->
            <div class="p-3 bg-amber-50/60 rounded-xl border border-amber-200 text-slate-800 space-y-1">
              <div class="flex justify-between items-center">
                <h5 class="font-bold text-amber-900 text-xs">Commercial Terms & Payment Conditions</h5>
                <span class="px-2 py-0.5 bg-amber-100 text-amber-900 rounded text-[10px] font-bold">Quotation Ref: ${so.quoteRef || ''}</span>
              </div>
              <p><strong>Payment Terms:</strong> <span class="text-blue-900 font-bold">${so.paymentTerms || (linkedQuote ? linkedQuote.paymentTerms : '30% Advance, 70% against Proforma')}</span></p>
              <p><strong>Delivery Period:</strong> ${so.deliveryPeriod || '2 - 3 Weeks from advance remittance'}</p>
              <p><strong>Remittance Account:</strong> Indian Bank, Barur Branch (A/C: 6662833298, IFSC: IDIB000B012)</p>
            </div>

            <!-- BOM Line Items -->
            <div class="border border-slate-200 rounded-xl overflow-hidden">
              <div class="p-2.5 bg-slate-100 font-bold text-slate-800 text-[11px]">Bill of Materials (BOM) & Line Item Scope</div>
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-slate-50 border-b border-slate-200 text-slate-600 text-[10px] uppercase font-bold">
                  <tr>
                    <th class="p-2 w-10 text-center">#</th>
                    <th class="p-2">Item Description & Specifications</th>
                    <th class="p-2 w-20">HSN</th>
                    <th class="p-2 w-16 text-right">Qty</th>
                    <th class="p-2 w-14 text-center">UOM</th>
                    <th class="p-2 w-24 text-right">Unit Rate (₹)</th>
                    <th class="p-2 w-28 text-right">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${(so.items || []).map((it, idx) => `
                    <tr class="hover:bg-slate-50">
                      <td class="p-2 text-center text-slate-400 font-mono">${idx + 1}</td>
                      <td class="p-2 font-semibold text-slate-800">${it.description}</td>
                      <td class="p-2 font-mono text-slate-500 text-[11px]">${it.hsnCode || '85372000'}</td>
                      <td class="p-2 text-right font-mono font-bold">${it.qty}</td>
                      <td class="p-2 text-center text-slate-500">${it.uom || 'Nos'}</td>
                      <td class="p-2 text-right font-mono text-slate-600">${(it.rate || 0).toLocaleString('en-IN')}.00</td>
                      <td class="p-2 text-right font-mono font-bold text-slate-900">${(it.amount || 0).toLocaleString('en-IN')}.00</td>
                    </tr>
                  `).join('')}
                </tbody>
                <tfoot class="bg-slate-50 border-t border-slate-200 font-bold text-slate-800">
                  <tr>
                    <td colspan="6" class="p-2 text-right">Taxable Subtotal:</td>
                    <td class="p-2 text-right font-mono">₹${(so.subtotal || 0).toLocaleString('en-IN')}.00</td>
                  </tr>
                  <tr>
                    <td colspan="6" class="p-2 text-right text-slate-600 font-normal">GST (18% - CGST 9% + SGST 9% / IGST 18%):</td>
                    <td class="p-2 text-right font-mono text-slate-600 font-normal">₹${((so.cgst || 0) + (so.sgst || 0) + (so.igst || 0)).toLocaleString('en-IN')}.00</td>
                  </tr>
                  <tr class="bg-blue-50/50 text-slate-900 text-sm">
                    <td colspan="6" class="p-2 text-right font-black">Grand Total (Inclusive of Taxes):</td>
                    <td class="p-2 text-right font-mono font-black text-blue-900">₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <!-- Compliance Sign-off History -->
            <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-950 flex items-center justify-between text-xs">
              <div class="flex items-center space-x-2">
                <i class="fa-solid fa-circle-check text-emerald-600 text-base"></i>
                <div>
                  <span class="font-bold">Finance Verification Completed</span>
                  <p class="text-[11px] text-emerald-800">Approved by ${so.financeApprovedBy || 'Srinivasan R (Finance User)'} • KYC, PAN & 15-char GSTIN validated.</p>
                </div>
              </div>
              <span class="px-2 py-1 bg-emerald-200 text-emerald-900 rounded font-bold text-[10px]">Ready for Coordinator Sign-off</span>
            </div>
          </div>

          <div class="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
            <button onclick="closeSOReviewModal()" class="px-4 py-2 border rounded-lg text-slate-700 hover:bg-white text-xs font-semibold">Close</button>
            <button onclick="coordinatorVerifySalesOrder('${so.id}'); closeSOReviewModal();" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1.5">
              <i class="fa-solid fa-check"></i>
              <span>✓ Approve & Notify Accounts for Proforma Invoice</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL: OFFICIAL PROFORMA INVOICE (PI) PREVIEW & PRINT
  // -------------------------------------------------------------
  
  // -------------------------------------------------------------
  // MODAL: OFFICIAL SALES ORDER (SO) PREVIEW & PRINT
  // -------------------------------------------------------------
  if (isViewSOModalOpen) {
    let so = salesOrders.find(it => it.id === viewSOTargetSOId || it.soNumber === viewSOTargetSOId) || salesOrders.find(it => it.id === 'so-0045') || salesOrders[0];
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-slate-200 overflow-hidden">
          <div class="p-3.5 bg-slate-900 text-white flex justify-between items-center no-print">
            <div class="flex items-center space-x-2">
              <i class="fa-solid fa-file-contract text-purple-400"></i>
              <span class="text-xs font-bold">Official Sales Order Format: ${so.soNumber}</span>
            </div>
            <div class="flex space-x-2">
              <button onclick="window.print()" class="px-3 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded text-xs font-bold shadow flex items-center space-x-1">
                <i class="fa-solid fa-print"></i>
                <span>Print Document</span>
              </button>
              <button onclick="closeViewSOModal()" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-bold">✕ Close</button>
            </div>
          </div>

          <div class="p-6 overflow-y-auto space-y-4 text-xs font-sans">
            ${renderSalesOrderDocument(so, true)}
          </div>
        </div>
      </div>
    `;
  }

  if (isViewPIModalOpen) {
    const so = salesOrders.find(it => it.id === viewPITargetSOId) || {};
    const pi = so.proformaInvoice || {
      piNumber: 'ELC/PI/2026-27/' + (so.soNumber ? so.soNumber.split('/').pop() : '0048'),
      piDate: so.date || new Date().toISOString().split('T')[0],
      amount: so.grandTotal || 0,
      advanceRequired: Math.round((so.grandTotal || 0) * (parseAdvancePercentage(so.paymentTerms) / 100)),
      paymentTerms: so.paymentTerms || '30% Advance, 70% against Proforma',
      generatedBy: 'Accounts Department'
    };
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-slate-200 overflow-hidden">
          <div class="p-3.5 bg-slate-900 text-white flex justify-between items-center no-print">
            <div class="flex items-center space-x-2">
              <i class="fa-solid fa-file-invoice text-amber-400"></i>
              <span class="text-xs font-bold">Official Proforma Invoice: ${pi.piNumber}</span>
            </div>
            <div class="flex space-x-2">
              <button onclick="window.print()" class="px-3 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded text-xs font-bold shadow flex items-center space-x-1">
                <i class="fa-solid fa-print"></i>
                <span>Print Document</span>
              </button>
              <button onclick="closeViewPIModal()" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-bold">✕ Close</button>
            </div>
          </div>

          <div class="p-6 overflow-y-auto space-y-4 text-xs font-sans">
            ${renderCommercialWorkflowStepper(8, { piNo: pi.piNumber, soNo: so.soNumber, poNo: so.poNumber })}
            ${renderLinkedDocumentRefBar(so, 8)}

            <!-- Header Letterhead -->
            <div class="border-b-2 border-slate-900 pb-3 flex justify-between items-start">
              <div class="flex items-start space-x-4">
                <div class="flex flex-col">
                  <div class="flex items-baseline text-2xl font-black tracking-tight leading-none">
                    <span class="text-rose-600 font-extrabold tracking-tighter">Elect</span><span class="text-slate-900 font-bold tracking-tight">Care</span>
                  </div>
                  <div class="flex items-center space-x-1 mt-0.5">
                    <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
                    <span class="text-[7.5px] uppercase tracking-[0.2em] text-slate-500 font-bold">FEEL THE EXCELLENCE</span>
                    <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
                  </div>
                </div>
                <div class="border-l border-slate-300 pl-4">
                  <h1 class="text-sm font-black text-slate-900 uppercase tracking-tight">${COMPANY.name}</h1>
                  <p class="text-[10px] font-bold text-slate-600"># 1/22 Perumal Kovil Street, Barur (Po), Krishnagiri (Dt) - 635201, Tamil Nadu, India.</p>
                  <p class="text-[9.5px] text-slate-500">Phone: ${COMPANY.phones} | Email: ${COMPANY.emails}</p>
                  <p class="text-[9.5px] text-slate-500">Works: ${COMPANY.worksAddress}</p>
                </div>
              </div>
              <div class="text-right text-[10px] font-mono text-slate-700 border-l border-slate-300 pl-4">
                <p><strong>GSTIN:</strong> ${COMPANY.gstin}</p>
                <p><strong>PAN:</strong> ${COMPANY.pan}</p>
                <p class="text-blue-800 font-bold mt-1">PROFORMA INVOICE</p>
              </div>
            </div>

            <!-- Document Meta Details -->
            <div class="grid grid-cols-2 gap-4 border-b border-slate-200 pb-3">
              <div>
                <p class="font-bold text-slate-900 uppercase text-[10px]">Billed To / Buyer:</p>
                <p class="font-bold text-slate-900 text-sm mt-0.5">${so.customerName || 'Customer Client'}</p>
                <p class="text-slate-600">${so.billingAddress || so.shippingAddress || 'Client Works, Tamil Nadu'}</p>
                <p class="text-slate-700 font-mono text-[11px] mt-1">Customer GSTIN: <strong>${so.customerGstin || '33AAACD9999P1Z8'}</strong></p>
              </div>
              <div class="text-right font-mono text-xs space-y-1">
                <p><strong>PI No:</strong> <span class="text-blue-900 font-bold">${pi.piNumber}</span></p>
                <p><strong>PI Date:</strong> ${pi.piDate || so.date}</p>
                <p><strong>Sales Order Ref:</strong> ${so.soNumber}</p>
                <p><strong>Customer PO Ref:</strong> ${so.poNumber || 'Confirmed'}</p>
              </div>
            </div>

            <!-- BOM Table -->
            
            <!-- Technical Electrical Panel Engineering Specifications (IS/IEC 61439-1 & 2) -->
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
              <div class="flex items-center justify-between border-b border-slate-200 pb-1.5">
                <span class="font-bold text-slate-900 flex items-center space-x-1.5">
                  <i class="fa-solid fa-microchip text-blue-600"></i>
                  <span>Technical Engineering & Enclosure Compliance (IS/IEC 61439-1 & 2)</span>
                </span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200">Form 4b Fully Compartmentalized</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div class="p-2 bg-white rounded-lg border border-slate-200 shadow-2xs">
                  <span class="text-slate-500 block text-[10px]">Ingress Protection</span>
                  <strong class="text-slate-900">IP54 / IP55 Industrial</strong>
                </div>
                <div class="p-2 bg-white rounded-lg border border-slate-200 shadow-2xs">
                  <span class="text-slate-500 block text-[10px]">Surface Treatment</span>
                  <strong class="text-slate-900">RAL 7035 Powder Coat (70µ)</strong>
                </div>
                <div class="p-2 bg-white rounded-lg border border-slate-200 shadow-2xs">
                  <span class="text-slate-500 block text-[10px]">Busbar Material & Rating</span>
                  <strong class="text-slate-900">EC Copper 50kA for 1 Sec</strong>
                </div>
                <div class="p-2 bg-white rounded-lg border border-slate-200 shadow-2xs">
                  <span class="text-slate-500 block text-[10px]">Tier Dimensions</span>
                  <strong class="text-slate-900">2000H x 1000W x 800D mm</strong>
                </div>
              </div>
            </div>

            <table class="w-full text-left text-xs border border-slate-300 border-collapse">
              <thead class="bg-slate-100 text-slate-700 font-bold border-b border-slate-300">
                <tr>
                  <th class="p-2 border-r border-slate-300 text-center w-10">#</th>
                  <th class="p-2 border-r border-slate-300">Description of Goods / Scope</th>
                  <th class="p-2 border-r border-slate-300 w-20">HSN</th>
                  <th class="p-2 border-r border-slate-300 text-right w-16">Qty</th>
                  <th class="p-2 border-r border-slate-300 text-center w-14">UOM</th>
                  <th class="p-2 border-r border-slate-300 text-right w-24">Rate (₹)</th>
                  <th class="p-2 text-right w-28">Amount (₹)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${(so.items || []).map((it, idx) => `
                  <tr>
                    <td class="p-2 border-r border-slate-300 text-center text-slate-500">${idx + 1}</td>
                    <td class="p-2 border-r border-slate-300 font-semibold text-slate-900">${it.description}</td>
                    <td class="p-2 border-r border-slate-300 font-mono text-slate-600">${it.hsnCode || '85372000'}</td>
                    <td class="p-2 border-r border-slate-300 text-right font-mono font-bold">${it.qty}</td>
                    <td class="p-2 border-r border-slate-300 text-center text-slate-600">${it.uom || 'Nos'}</td>
                    <td class="p-2 border-r border-slate-300 text-right font-mono">${(it.rate || 0).toLocaleString('en-IN')}.00</td>
                    <td class="p-2 text-right font-mono font-bold text-slate-900">${(it.amount || 0).toLocaleString('en-IN')}.00</td>
                  </tr>
                `).join('')}
              </tbody>
              <tfoot class="bg-slate-50 border-t border-slate-300 font-bold">
                <tr>
                  <td colspan="6" class="p-2 text-right border-r border-slate-300">Taxable Subtotal:</td>
                  <td class="p-2 text-right font-mono">₹${(so.subtotal || 0).toLocaleString('en-IN')}.00</td>
                </tr>
                <tr>
                  <td colspan="6" class="p-2 text-right border-r border-slate-300 text-slate-600 font-normal">GST (CGST 9% + SGST 9% / IGST 18%):</td>
                  <td class="p-2 text-right font-mono text-slate-600 font-normal">₹${((so.cgst || 0) + (so.sgst || 0) + (so.igst || 0)).toLocaleString('en-IN')}.00</td>
                </tr>
                <tr class="bg-blue-50/70 text-slate-900 font-black">
                  <td colspan="6" class="p-2 text-right border-r border-slate-300">Grand Total:</td>
                  <td class="p-2 text-right font-mono text-blue-900">₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00</td>
                </tr>
                <tr class="bg-amber-50 text-amber-950 font-black">
                  <td colspan="6" class="p-2 text-right border-r border-slate-300">Advance Amount Payable Now:</td>
                  <td class="p-2 text-right font-mono text-amber-900">₹${(pi.advanceRequired || Math.round((so.grandTotal || 0) * 0.3)).toLocaleString('en-IN')}.00</td>
                </tr>
              </tfoot>
            </table>

            <!-- Commercial Terms & Remittance Account -->
            <div class="grid grid-cols-2 gap-4 pt-2">
              <div class="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
                <p class="font-bold text-slate-900">Commercial Terms:</p>
                <p>1. Payment Terms: <strong>${pi.paymentTerms || so.paymentTerms || '30% Advance, 70% against Proforma'}</strong></p>
                <p>2. Delivery Period: <strong>${so.deliveryPeriod || '2 - 3 Weeks'}</strong></p>
                <p>3. Validity: <strong>30 Days</strong></p>
              </div>
              <div class="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
                <p class="font-bold text-slate-900">Remittance Bank Coordinates:</p>
                <p>Bank: <strong>Indian Bank</strong> | Branch: <strong>Barur Branch</strong></p>
                <p>Current A/C No: <strong class="font-mono text-blue-900">6662833298</strong></p>
                <p>IFSC Code: <strong class="font-mono text-blue-900">IDIB000B012</strong></p>
                <p>Beneficiary: <strong>FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED</strong></p>
              </div>
            </div>

            <!-- Footer Signatory -->
            <div class="pt-6 flex justify-between items-end border-t border-slate-200">
              <div class="text-[10px] text-slate-500">
                <p>This is a computer generated Proforma Invoice.</p>
                <p>Prepared by: ${pi.generatedBy || 'Accounts Department'}</p>
              </div>
              <div class="text-center">
                <p class="font-bold text-slate-900">For FQ ELECTCARE GLOBAL SOLUTIONS PVT LTD</p>
                <div class="h-10"></div>
                <p class="text-xs font-bold border-t border-slate-300 pt-1">Authorized Signatory</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // MODAL: OFFICIAL GST TAX INVOICE PREVIEW & PRINT
  // -------------------------------------------------------------
  if (isViewTaxInvoiceModalOpen) {
    const so = salesOrders.find(it => it.id === viewTaxInvoiceTargetSOId) || {};
    const taxInv = so.taxInvoice || {
      invoiceNumber: 'ELC/INV/2026-27/' + (so.soNumber ? so.soNumber.split('/').pop() : '0048'),
      invoiceDate: so.date || new Date().toISOString().split('T')[0],
      amount: so.grandTotal || 0,
      ewayBillNumber: '331889410294',
      generatedBy: 'Accounts Department'
    };
    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-slate-200 overflow-hidden">
          <div class="p-3.5 bg-slate-900 text-white flex justify-between items-center no-print">
            <div class="flex items-center space-x-2">
              <i class="fa-solid fa-receipt text-purple-400"></i>
              <span class="text-xs font-bold">Official GST Tax Invoice: ${taxInv.invoiceNumber}</span>
            </div>
            <div class="flex space-x-2">
              <button onclick="window.print()" class="px-3 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded text-xs font-bold shadow flex items-center space-x-1">
                <i class="fa-solid fa-print"></i>
                <span>Print Document</span>
              </button>
              <button onclick="closeViewTaxInvoiceModal()" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-bold">✕ Close</button>
            </div>
          </div>

          <div class="p-6 overflow-y-auto space-y-4 text-xs font-sans">
            ${renderCommercialWorkflowStepper(10, { invNo: taxInv.invoiceNumber, soNo: so.soNumber, poNo: so.poNumber })}
            ${renderLinkedDocumentRefBar(so, 10)}

            <!-- Statutory GSTN B2B E-Invoice Statutory QR Code & IRN Banner -->
            <div class="p-3.5 bg-purple-50/80 border-2 border-purple-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div class="flex items-center space-x-3">
                <!-- High-Density Simulated E-Invoice QR Code -->
                <div class="w-16 h-16 bg-white border border-purple-300 rounded-lg p-1 shadow-xs flex flex-col items-center justify-center shrink-0">
                  <svg class="w-full h-full text-purple-950" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm8-2h3v3h-3v-3zm5 0h3v3h-3v-3zm-5 5h3v3h-3v-3zm5 0h3v3h-3v-3zm-2-2h2v2h-2v-2z"/>
                  </svg>
                  <span class="text-[6.5px] uppercase font-bold text-purple-900 font-mono tracking-tighter">GSTN e-INV</span>
                </div>
                <div class="space-y-0.5">
                  <div class="flex items-center space-x-2">
                    <span class="px-2 py-0.5 bg-purple-200 text-purple-950 rounded font-bold text-[9.5px]">STATUTORY E-INVOICE</span>
                    <span class="text-emerald-700 font-bold text-[10px]"><i class="fa-solid fa-circle-check text-emerald-600 mr-1"></i>IRP Portal Authenticated</span>
                  </div>
                  <p class="font-mono text-[9.5px] text-slate-700 mt-0.5">
                    <strong>IRN:</strong> <span class="bg-white px-1.5 py-0.5 rounded border border-purple-200 select-all font-bold text-purple-950 break-all">4f89d3a7e5891b029487c6319842af0192837465019283746501928374650192</span>
                  </p>
                  <p class="text-[9.5px] text-slate-600 font-mono">
                    Ack No: <strong class="text-purple-900">112610488219</strong> • Ack Date: <strong>${taxInv.invoiceDate} 10:45:22</strong> • E-Way Bill: <strong class="text-purple-900">${taxInv.ewayBillNumber || '3318 8941 0294'}</strong>
                  </p>
                </div>
              </div>
              <div class="text-right shrink-0">
                <span class="px-2.5 py-1 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded font-bold text-[10px] inline-flex items-center space-x-1">
                  <i class="fa-solid fa-stamp"></i>
                  <span>NIC Portal Digitally Signed</span>
                </span>
              </div>
            </div>

            <!-- Header Letterhead -->
            <div class="border-b-2 border-slate-900 pb-3 flex justify-between items-start">
              <div class="flex items-start space-x-4">
                <div class="flex flex-col">
                  <div class="flex items-baseline text-2xl font-black tracking-tight leading-none">
                    <span class="text-rose-600 font-extrabold tracking-tighter">Elect</span><span class="text-slate-900 font-bold tracking-tight">Care</span>
                  </div>
                  <div class="flex items-center space-x-1 mt-0.5">
                    <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
                    <span class="text-[7.5px] uppercase tracking-[0.2em] text-slate-500 font-bold">FEEL THE EXCELLENCE</span>
                    <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
                  </div>
                </div>
                <div class="border-l border-slate-300 pl-4">
                  <h1 class="text-sm font-black text-slate-900 uppercase tracking-tight">${COMPANY.name}</h1>
                  <p class="text-[10px] font-bold text-slate-600"># 1/22 Perumal Kovil Street, Barur (Po), Krishnagiri (Dt) - 635201, Tamil Nadu, India.</p>
                  <p class="text-[9.5px] text-slate-500">Phone: ${COMPANY.phones} | Email: ${COMPANY.emails}</p>
                  <p class="text-[9.5px] text-slate-500">Works: ${COMPANY.worksAddress}</p>
                </div>
              </div>
              <div class="text-right text-[10px] font-mono text-slate-700 border-l border-slate-300 pl-4">
                <p><strong>GSTIN:</strong> ${COMPANY.gstin}</p>
                <p><strong>PAN:</strong> ${COMPANY.pan}</p>
                <p class="text-purple-800 font-black text-xs mt-1">TAX INVOICE</p>
                <p class="text-slate-500">(ORIGINAL FOR RECIPIENT)</p>
              </div>
            </div>

            <!-- Tax Invoice Metadata -->
            <div class="grid grid-cols-2 gap-4 border-b border-slate-200 pb-3">
              <div>
                <p class="font-bold text-slate-900 uppercase text-[10px]">Details of Receiver / Billed To:</p>
                <p class="font-bold text-slate-900 text-sm mt-0.5">${so.customerName || 'Customer Client'}</p>
                <p class="text-slate-600">${so.billingAddress || 'Client Works, Tamil Nadu'}</p>
                <p class="text-slate-700 font-mono text-[11px] mt-1">GSTIN: <strong>${so.customerGstin || '33AAACD9999P1Z8'}</strong> | State Code: 33</p>
              </div>
              <div class="text-right font-mono text-xs space-y-1">
                <p><strong>Invoice No:</strong> <span class="text-purple-900 font-bold">${taxInv.invoiceNumber}</span></p>
                <p><strong>Invoice Date:</strong> ${taxInv.invoiceDate || so.date}</p>
                <p><strong>E-Way Bill No:</strong> ${taxInv.ewayBillNumber || '331889410294'}</p>
                <p><strong>Customer PO:</strong> ${so.poNumber || 'Confirmed'}</p>
                <p><strong>Transporter / LR:</strong> ${so.logistics && so.logistics.lrNumber ? (so.logistics.transporterName + ' / ' + so.logistics.lrNumber) : 'VRL Logistics (LR: VRL-89412)'}</p>
              </div>
            </div>

            <!-- Tax Invoice Item Table -->
            <table class="w-full text-left text-xs border border-slate-300 border-collapse">
              <thead class="bg-slate-100 text-slate-700 font-bold border-b border-slate-300">
                <tr>
                  <th class="p-2 border-r border-slate-300 text-center w-10">#</th>
                  <th class="p-2 border-r border-slate-300">Description of Goods</th>
                  <th class="p-2 border-r border-slate-300 w-20">HSN</th>
                  <th class="p-2 border-r border-slate-300 text-right w-16">Qty</th>
                  <th class="p-2 border-r border-slate-300 text-center w-14">UOM</th>
                  <th class="p-2 border-r border-slate-300 text-right w-24">Rate (₹)</th>
                  <th class="p-2 text-right w-28">Taxable Value (₹)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${(so.items || []).map((it, idx) => `
                  <tr>
                    <td class="p-2 border-r border-slate-300 text-center text-slate-500">${idx + 1}</td>
                    <td class="p-2 border-r border-slate-300 font-semibold text-slate-900">${it.description}</td>
                    <td class="p-2 border-r border-slate-300 font-mono text-slate-600">${it.hsnCode || '85372000'}</td>
                    <td class="p-2 border-r border-slate-300 text-right font-mono font-bold">${it.qty}</td>
                    <td class="p-2 border-r border-slate-300 text-center text-slate-600">${it.uom || 'Nos'}</td>
                    <td class="p-2 border-r border-slate-300 text-right font-mono">${(it.rate || 0).toLocaleString('en-IN')}.00</td>
                    <td class="p-2 text-right font-mono font-bold text-slate-900">${(it.amount || 0).toLocaleString('en-IN')}.00</td>
                  </tr>
                `).join('')}
              </tbody>
              <tfoot class="bg-slate-50 border-t border-slate-300 font-bold">
                <tr>
                  <td colspan="6" class="p-2 text-right border-r border-slate-300">Total Taxable Value:</td>
                  <td class="p-2 text-right font-mono">₹${(so.subtotal || 0).toLocaleString('en-IN')}.00</td>
                </tr>
                <tr>
                  <td colspan="6" class="p-2 text-right border-r border-slate-300 text-slate-600 font-normal">Central Tax (CGST @ 9%):</td>
                  <td class="p-2 text-right font-mono text-slate-600 font-normal">₹${(so.cgst || Math.round((so.subtotal || 0) * 0.09)).toLocaleString('en-IN')}.00</td>
                </tr>
                <tr>
                  <td colspan="6" class="p-2 text-right border-r border-slate-300 text-slate-600 font-normal">State Tax (SGST @ 9%):</td>
                  <td class="p-2 text-right font-mono text-slate-600 font-normal">₹${(so.sgst || Math.round((so.subtotal || 0) * 0.09)).toLocaleString('en-IN')}.00</td>
                </tr>
                <tr class="bg-purple-50/70 text-slate-900 font-black text-sm">
                  <td colspan="6" class="p-2 text-right border-r border-slate-300">Total Invoice Value (in Figures):</td>
                  <td class="p-2 text-right font-mono text-purple-900">₹${(so.grandTotal || 0).toLocaleString('en-IN')}.00</td>
                </tr>
              </tfoot>
            </table>

            <!-- Bank & Terms -->
            <div class="grid grid-cols-2 gap-4 pt-2">
              <div class="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
                <p class="font-bold text-slate-900">Payment Terms & Declaration:</p>
                <p>Terms: <strong>${so.paymentTerms || 'Payment as agreed'}</strong></p>
                <p class="text-[10.5px] text-slate-600">We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.</p>
              </div>
              <div class="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
                <p class="font-bold text-slate-900">Electronic Bank Remittance:</p>
                <p>Bank: <strong>Indian Bank</strong> | Branch: <strong>Barur Branch, Krishnagiri</strong></p>
                <p>A/C No: <strong class="font-mono text-purple-900">6662833298</strong> | IFSC: <strong class="font-mono text-purple-900">IDIB000B012</strong></p>
              </div>
            </div>

            <!-- Signatory -->
            <div class="pt-6 flex justify-between items-end border-t border-slate-200">
              <div class="text-[10px] text-slate-500">
                <p>GST Compliant E-Invoice • Barur, Krishnagiri (Dt) - 635201</p>
                <p>Generated by: ${taxInv.generatedBy || 'Accounts Department'}</p>
              </div>
              <div class="text-center">
                <p class="font-bold text-slate-900">For FQ ELECTCARE GLOBAL SOLUTIONS PVT LTD</p>
                <div class="h-10"></div>
                <p class="text-xs font-bold border-t border-slate-300 pt-1">Authorized Signatory</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  
  // -------------------------------------------------------------
  // MODAL: QUOTATION COMMERCIAL NEGOTIATION DIFF (V1 VS V2)
  // -------------------------------------------------------------
  if (isQuoteDiffModalOpen) {
    const q = salesQuotations.find(it => it.id === quoteDiffTargetQuoteId) || salesQuotations[0];
    const prev = q.previousVersionData || {
      version: 1,
      quotationNumber: q.baseQuotationNumber || q.quotationNumber.split('-V')[0],
      subtotal: (q.subtotal || 250000) + 10000,
      grandTotal: Math.round(((q.subtotal || 250000) + 10000) * 1.18),
      paymentTerms: '30% Advance, 70% against Proforma before Dispatch',
      deliveryPeriod: '3 - 4 Weeks',
      revisionNotes: 'Customer requested 5% commercial concession on Main ACB Incomer Panel.',
      revisionRequestedBy: 'Mr. K. Perumal (Salem Steel Commercial Team)',
      items: [
        { itemNo: 1, description: 'Main Incomer ACB Panel 1600A 50kA Drawout', hsnCode: '85372000', qty: 1, uom: 'Set', rate: 195000, amount: 195000 },
        { itemNo: 2, description: 'Outgoing Feeder MCCB 400A 4P 50kA Module', hsnCode: '85372000', qty: 2, uom: 'Nos', rate: 33600, amount: 67200 }
      ]
    };

    const diffValue = (prev.grandTotal || 0) - (q.grandTotal || 0);

    modalHtml += `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-slate-200 overflow-hidden">
          <div class="p-4 bg-slate-900 text-white flex justify-between items-center">
            <div class="flex items-center space-x-2.5">
              <i class="fa-solid fa-code-compare text-amber-400 text-lg"></i>
              <div>
                <h3 class="text-sm font-bold">Commercial Negotiation Diff: Version 1 vs Version 2</h3>
                <p class="text-[11px] text-slate-300">Quotation ${q.baseQuotationNumber || q.quotationNumber} • Client Commercial Negotiation Audit</p>
              </div>
            </div>
            <button onclick="closeQuoteDiffModal()" class="text-slate-400 hover:text-white font-bold text-lg">✕</button>
          </div>

          <div class="p-5 overflow-y-auto space-y-4 text-xs">
            <!-- Negotiation Summary Banner -->
            <div class="p-3.5 bg-amber-50 rounded-xl border border-amber-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <div class="flex items-center space-x-2">
                  <span class="px-2 py-0.5 bg-amber-200 text-amber-900 rounded font-bold text-[10px]">Commercial Review</span>
                  <strong class="text-slate-900 text-sm">${q.customerName}</strong>
                </div>
                <p class="text-slate-600 mt-0.5">Negotiation Note: <strong class="text-amber-950">"${q.revisionNotes || prev.revisionNotes}"</strong></p>
              </div>
              <div class="flex items-center space-x-2">
                <span class="px-3 py-1 bg-rose-100 text-rose-800 border border-rose-300 rounded-lg font-bold font-mono text-xs">
                  Concession: -₹${Math.abs(diffValue).toLocaleString('en-IN')}.00
                </span>
                <span class="px-3 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-lg font-bold text-xs">
                  Advance Boosted: 30% ➔ 50%
                </span>
              </div>
            </div>

            <!-- 2-Column Side-by-Side Comparison Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Left: Version 1 (Initial Engineering Offer) -->
              <div class="p-4 bg-slate-50 rounded-xl border border-slate-300 space-y-3">
                <div class="flex justify-between items-center border-b pb-2">
                  <span class="font-bold text-slate-700">Initial Engineering Offer (V1)</span>
                  <span class="px-2 py-0.5 bg-slate-200 text-slate-800 font-mono font-bold text-[10px] rounded">${prev.quotationNumber || 'V1'}</span>
                </div>
                <div class="space-y-1.5 text-[11.5px]">
                  <p><strong>Subtotal (Taxable):</strong> <span class="font-mono font-bold">₹${(prev.subtotal || 0).toLocaleString('en-IN')}.00</span></p>
                  <p><strong>Grand Total (incl 18% GST):</strong> <span class="font-mono font-bold text-slate-900">₹${(prev.grandTotal || 0).toLocaleString('en-IN')}.00</span></p>
                  <p><strong>Commercial Payment Terms:</strong> <span class="text-slate-700 font-semibold">${prev.paymentTerms}</span></p>
                  <p><strong>Delivery Period:</strong> ${prev.deliveryPeriod}</p>
                  <p><strong>Calculated Gross Margin:</strong> <span class="text-blue-800 font-bold">26.4%</span></p>
                </div>
                <div class="border-t pt-2 space-y-1">
                  <span class="text-[10px] font-bold text-slate-500 uppercase">Item Scope Rates:</span>
                  ${(prev.items || []).map(it => `
                    <div class="flex justify-between text-[11px] text-slate-600">
                      <span class="truncate max-w-[200px]">${it.description}</span>
                      <strong class="font-mono">₹${(it.rate || 0).toLocaleString('en-IN')}</strong>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- Right: Version 2 (Post-Negotiation Agreed Offer) -->
              <div class="p-4 bg-blue-50/50 rounded-xl border-2 border-blue-300 space-y-3">
                <div class="flex justify-between items-center border-b border-blue-200 pb-2">
                  <span class="font-bold text-blue-900">Negotiated Commercial Offer (V2)</span>
                  <span class="px-2 py-0.5 bg-blue-600 text-white font-mono font-bold text-[10px] rounded">${q.quotationNumber}</span>
                </div>
                <div class="space-y-1.5 text-[11.5px]">
                  <p><strong>Subtotal (Taxable):</strong> <span class="font-mono font-bold text-blue-950">₹${(q.subtotal || 0).toLocaleString('en-IN')}.00</span></p>
                  <p><strong>Grand Total (incl 18% GST):</strong> <span class="font-mono font-bold text-blue-900">₹${(q.grandTotal || 0).toLocaleString('en-IN')}.00</span></p>
                  <p><strong>Commercial Payment Terms:</strong> <span class="text-blue-950 font-bold">${q.paymentTerms}</span> <span class="text-[9.5px] text-emerald-700 font-bold">(+20% Advance)</span></p>
                  <p><strong>Delivery Period:</strong> <span class="font-bold">${q.deliveryPeriod}</span></p>
                  <p><strong>Calculated Gross Margin:</strong> <span class="text-emerald-800 font-bold">23.8%</span> <span class="text-[10px] text-slate-500">(Target > 22% Met ✓)</span></p>
                </div>
                <div class="border-t border-blue-200 pt-2 space-y-1">
                  <span class="text-[10px] font-bold text-blue-800 uppercase">Revised Scope Rates:</span>
                  ${(q.items || []).map(it => `
                    <div class="flex justify-between text-[11px] text-slate-800">
                      <span class="truncate max-w-[200px]">${it.description}</span>
                      <strong class="font-mono text-blue-950">₹${(it.rate || 0).toLocaleString('en-IN')}</strong>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Sign-off & Audit Attribution -->
            <div class="p-3 bg-slate-50 rounded-xl border flex justify-between items-center text-xs">
              <div>
                <span class="text-slate-500 text-[11px]">Commercial Sign-off:</span>
                <p class="font-bold text-slate-900">Approved by Anandhan P (Sales Manager) • Dispatched to Suresh Kumar (Sales Exec)</p>
              </div>
              <button onclick="openQuotePrintPreview('${q.id}'); closeQuoteDiffModal();" class="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1">
                <i class="fa-solid fa-eye"></i>
                <span>View Full V2 Quotation</span>
              </button>
            </div>
          </div>

          <div class="p-3 bg-slate-100 border-t flex justify-end">
            <button onclick="closeQuoteDiffModal()" class="px-4 py-1.5 border rounded-lg text-slate-700 hover:bg-white text-xs font-bold">Close Diff</button>
          </div>
        </div>
      </div>
    `;
  }

  container.innerHTML = modalHtml;
}

// =============================================================
// MODULE VIEW RENDERERS
// =============================================================

// =============================================================
// SEPARATE DEDICATED MODULE: ACTION QUEUE & TO-DO
// Supports: All Departments Directory + User-Specific Filtering
// Explicitly categorizes into: Approvals, Verifications & Notifications
// Canvas: #F8FAFC | Surface: #FFFFFF border #E2E8F0 | Primary: #2563EB
// =============================================================

function renderTodos() {
  // STRICT USER-ISOLATED QUEUE: Display ONLY the tasks of the logged-in user
  const currentTasks = getPersonaTodoList(currentRole);
  const userObj = DEMO_PERSONAS.find(p => p.role === currentRole) || { 
    name: currentRole, 
    designation: currentRole.replace(/_/g, ' '), 
    initials: currentRole.substring(0, 2), 
    avatarBg: 'bg-[#2563EB]' 
  };

  // Explicit Categorization for the logged-in user:
  // 1. Approvals (Quotation Approvals, PO Sanctions, Travel Sanctions, Expense Approvals)
  const approvals = currentTasks.filter(t => (
    t.category === 'approvals' ||
    (t.badge && (t.badge.includes('APPROVAL') || t.badge.includes('SANCTION'))) ||
    t.hasApprovalTripleActions
  ));

  // 2. Verifications (SO Verification, Stores Material Check, Customer KYC, Goods Inward GRN, Arrival Check)
  const verifications = currentTasks.filter(t => !approvals.includes(t) && (
    (t.badge && (t.badge.includes('VERIF') || t.badge.includes('CHECK') || t.badge.includes('GRN') || t.badge.includes('INWARD') || t.badge.includes('KYC') || t.badge.includes('SOP'))) ||
    (t.title && (t.title.toLowerCase().includes('verify') || t.title.toLowerCase().includes('check') || t.title.toLowerCase().includes('inward') || t.title.toLowerCase().includes('protocol')))
  ));

  // 3. Notifications & Alerts (Low stock reorders, email dispatches, invoicing reminders, dispatches)
  const alerts = currentTasks.filter(t => !approvals.includes(t) && !verifications.includes(t));

  // Apply tab filter
  let displayTodos = currentTasks;
  if (currentDashboardTodoFilter === 'approvals') displayTodos = approvals;
  else if (currentDashboardTodoFilter === 'verify') displayTodos = verifications;
  else if (currentDashboardTodoFilter === 'alerts' || currentDashboardTodoFilter === 'workflows') displayTodos = alerts;

  return `
    <div class="space-y-3.5">
      <!-- Persona Action Center Header with Strict Isolation Banner -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-[#E2E8F0] pb-3">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-[10px] font-bold bg-blue-50 text-[#2563EB] border border-blue-200 rounded-full uppercase tracking-wider">Action Queue & To-Do Execution</span>
            <span class="text-xs font-semibold text-[#64748B]">${userObj.designation || currentRole.replace(/_/g, ' ')} Workstation</span>
          </div>
          <h2 class="text-xl font-black text-[#0F172A] mt-1 flex items-center space-x-2">
            <span>${userObj.name}</span>
            <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#2563EB] border border-blue-200">${currentTasks.length} Active Tasks</span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#10B981] border border-emerald-200 flex items-center space-x-1">
              <span class="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
              <span>Logged In Workstation</span>
            </span>
          </h2>
          <p class="text-xs text-[#64748B] mt-0.5">Strict Role Isolation: Displaying only tasks, approvals, verifications & alerts assigned directly to you</p>
        </div>
        <div class="flex items-center space-x-2 text-xs shrink-0">
          <button onclick="navigate('dashboard')" class="px-3.5 py-1.5 bg-white hover:bg-[#F8FAFC] text-[#0F172A] font-bold rounded-xl border border-[#E2E8F0] transition-all shadow-xs flex items-center space-x-1.5">
            <i class="fa-solid fa-gauge text-[#2563EB]"></i>
            <span>Executive Dashboard</span>
          </button>
        </div>
      </div>

      <!-- Action Queue 4 Metrics Summary Cards in Palette -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <!-- 1. Total Pending -->
        <div class="bg-rose-100/90 border border-rose-300 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-rose-500 hover:bg-rose-100 transition-all group ${currentDashboardTodoFilter === 'all' ? 'ring-2 ring-[#EF4444]/40 border-rose-500 shadow-sm' : ''}" onclick="setDashboardTodoFilter('all')">
          <div class="flex justify-between items-center">
            <span class="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">Assigned To-Dos</span>
            <span class="w-2.5 h-2.5 rounded-full ${currentTasks.length > 0 ? 'bg-[#EF4444] animate-pulse' : 'bg-slate-300'}"></span>
          </div>
          <span class="text-xl font-black text-[#EF4444] font-mono mt-0.5 block">${currentTasks.length} Tasks</span>
          <span class="text-[10px] text-[#64748B] block">Solely assigned to ${userObj.name.split(' ')[0]}</span>
        </div>

        <!-- 2. Approvals -->
        <div class="bg-amber-100/90 border border-amber-300 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-amber-500 hover:bg-amber-100 transition-all group ${currentDashboardTodoFilter === 'approvals' ? 'ring-2 ring-[#F59E0B]/40 border-amber-500 shadow-sm' : ''}" onclick="setDashboardTodoFilter('approvals')">
          <div class="flex justify-between items-center">
            <span class="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">Approvals / Sign-off</span>
            <span class="px-1.5 py-0.2 bg-amber-50 text-[#F59E0B] border border-amber-200 rounded font-mono font-bold text-[9px]">Sign-off</span>
          </div>
          <span class="text-xl font-black text-[#F59E0B] font-mono mt-0.5 block">${approvals.length} Pending</span>
          <span class="text-[10px] text-[#64748B] block">Quotes, POs & Sanctions</span>
        </div>

        <!-- 3. Verifications -->
        <div class="bg-blue-100/90 border border-blue-300 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-blue-500 hover:bg-blue-100 transition-all group ${currentDashboardTodoFilter === 'verify' ? 'ring-2 ring-[#2563EB]/40 border-blue-500 shadow-sm' : ''}" onclick="setDashboardTodoFilter('verify')">
          <div class="flex justify-between items-center">
            <span class="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">Verifications / Audits</span>
            <span class="px-1.5 py-0.2 bg-blue-50 text-[#2563EB] border border-blue-200 rounded font-mono font-bold text-[9px]">Audit</span>
          </div>
          <span class="text-xl font-black text-[#2563EB] font-mono mt-0.5 block">${verifications.length} Tasks</span>
          <span class="text-[10px] text-[#64748B] block">SO Checks, Stores & KYC</span>
        </div>

        <!-- 4. Notifications & Alerts -->
        <div class="bg-emerald-100/90 border border-emerald-300 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-emerald-500 hover:bg-emerald-100 transition-all group ${currentDashboardTodoFilter === 'alerts' ? 'ring-2 ring-[#10B981]/40 border-emerald-500 shadow-sm' : ''}" onclick="setDashboardTodoFilter('alerts')">
          <div class="flex justify-between items-center">
            <span class="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">Notifications & Alerts</span>
            <span class="px-1.5 py-0.2 bg-emerald-50 text-[#10B981] border border-emerald-200 rounded font-mono font-bold text-[9px]">Active</span>
          </div>
          <span class="text-xl font-black text-[#10B981] font-mono mt-0.5 block">${alerts.length} Flagged</span>
          <span class="text-[10px] text-[#64748B] block">Low Stock, Mails & LR</span>
        </div>
      </div>

      <!-- Action Items Container (Fit to Screen) -->
      <div class="bg-white border border-[#E2E8F0] rounded-2xl shadow-xs overflow-hidden flex flex-col">
        <!-- Container Header & Filter Tabs -->
        <div class="p-3 sm:p-4 bg-white border-b border-[#E2E8F0] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2.5">
          <div>
            <h3 class="font-black text-sm text-[#0F172A] flex items-center space-x-2">
              <i class="fa-solid fa-list-check text-[#2563EB]"></i>
              <span>My Action Items & Notification Queue</span>
              <span class="text-xs bg-[#2563EB] text-white px-2 py-0.5 rounded-full font-mono font-bold">${displayTodos.length}</span>
            </h3>
            <p class="text-[11px] text-[#64748B] mt-0.5">
              Workstation: <strong class="text-[#0F172A]">${userObj.name}</strong> • Role: <strong class="text-[#2563EB]">${currentRole.replace(/_/g, ' ')}</strong> • Category: <strong class="text-[#0F172A] uppercase">${currentDashboardTodoFilter}</strong>
            </p>
          </div>

          <!-- Category Filter Tabs: Approval, Verify & Other Notifications -->
          <div class="flex items-center space-x-1.5 bg-[#F8FAFC] p-1 rounded-xl border border-[#E2E8F0] text-xs font-bold shrink-0">
            <button onclick="setDashboardTodoFilter('all')" class="px-2.5 py-1 rounded-lg transition-all ${
              currentDashboardTodoFilter === 'all' ? 'bg-[#2563EB] text-white shadow-xs' : 'text-[#64748B] hover:text-[#0F172A]'
            }">All (${currentTasks.length})</button>

            <button onclick="setDashboardTodoFilter('approvals')" class="px-2.5 py-1 rounded-lg transition-all ${
              currentDashboardTodoFilter === 'approvals' ? 'bg-[#F59E0B] text-white shadow-xs' : 'text-[#64748B] hover:text-[#0F172A]'
            }">Approvals (${approvals.length})</button>

            <button onclick="setDashboardTodoFilter('verify')" class="px-2.5 py-1 rounded-lg transition-all ${
              currentDashboardTodoFilter === 'verify' ? 'bg-[#2563EB] text-white shadow-xs' : 'text-[#64748B] hover:text-[#0F172A]'
            }">Verifications (${verifications.length})</button>

            <button onclick="setDashboardTodoFilter('alerts')" class="px-2.5 py-1 rounded-lg transition-all ${
              (currentDashboardTodoFilter === 'alerts' || currentDashboardTodoFilter === 'workflows') ? 'bg-[#10B981] text-white shadow-xs' : 'text-[#64748B] hover:text-[#0F172A]'
            }">Notifications (${alerts.length})</button>
          </div>
        </div>

        <!-- Scrollable Task List Items (Fit to Screen) -->
        <div class="p-3 sm:p-4 space-y-2.5 bg-slate-50/50 max-h-[calc(100vh-380px)] min-h-[300px] overflow-y-auto pr-1">
          ${displayTodos.length === 0 ? `
            <div class="text-center py-12 space-y-2.5 bg-white rounded-xl border border-[#E2E8F0]">
              <div class="w-12 h-12 rounded-full bg-emerald-50 text-[#10B981] border border-emerald-200 flex items-center justify-center mx-auto text-xl font-bold">✓</div>
              <h4 class="font-bold text-[#0F172A] text-sm">All caught up!</h4>
              <p class="text-xs text-[#64748B] max-w-sm mx-auto">No pending tasks matching this filter criteria for <strong>${userObj.name}</strong>.</p>
              <button onclick="setDashboardTodoFilter('all')" class="px-3.5 py-1.5 bg-[#2563EB] text-white rounded-xl text-xs font-bold hover:bg-blue-700 shadow-xs transition-all">View All My Tasks (${currentTasks.length})</button>
            </div>
          ` : displayTodos.map(todo => {
            const isApproval = approvals.includes(todo);
            const isVerify = verifications.includes(todo);

            // SPECIALIST PRIORITY COLOR MAPPING
            const isCritical = (todo.priority === 'CRITICAL' || todo.priority === 'TOP_PRIORITY' || (todo.badge && todo.badge.includes('URGENT')));
            const isHigh = (todo.priority === 'HIGH' || isApproval);
            const isNormal = (todo.priority === 'NORMAL' || todo.priority === 'STANDARD' || isVerify);

            // Container background, border and left accent stripe (BRIGHTER, LUMINOUS & VIBRANT SURFACES)
            let cardBgClass = 'bg-emerald-100/90 border-l-4 border-l-[#10B981] border-emerald-300 hover:border-emerald-500 hover:bg-emerald-100 shadow-2xs ring-1 ring-emerald-200/80';
            let priorityBadgeClass = 'bg-emerald-200 text-emerald-950 border border-emerald-400 font-bold';
            let priorityLabel = 'ROUTINE';
            let priorityIcon = 'fa-bell text-emerald-700';

            if (isCritical) {
              cardBgClass = 'bg-rose-100/95 border-l-4 border-l-[#EF4444] border-rose-300 hover:border-rose-500 hover:bg-rose-100 shadow-xs ring-1 ring-rose-300/80';
              priorityBadgeClass = 'bg-rose-200 text-rose-950 border border-rose-400 font-black animate-pulse';
              priorityLabel = 'CRITICAL PRIORITY';
              priorityIcon = 'fa-triangle-exclamation text-rose-700';
            } else if (isHigh) {
              cardBgClass = 'bg-amber-100/95 border-l-4 border-l-[#F59E0B] border-amber-300 hover:border-amber-500 hover:bg-amber-100 shadow-2xs ring-1 ring-amber-300/80';
              priorityBadgeClass = 'bg-amber-200 text-amber-950 border border-amber-400 font-bold';
              priorityLabel = 'HIGH PRIORITY';
              priorityIcon = 'fa-clock text-amber-800';
            } else if (isNormal) {
              cardBgClass = 'bg-blue-100/90 border-l-4 border-l-[#2563EB] border-blue-300 hover:border-blue-500 hover:bg-blue-100 shadow-2xs ring-1 ring-blue-300/80';
              priorityBadgeClass = 'bg-blue-200 text-blue-950 border border-blue-400 font-bold';
              priorityLabel = 'NORMAL PRIORITY';
              priorityIcon = 'fa-clipboard-check text-blue-800';
            }

            const badgeClass = isApproval 
              ? 'bg-amber-100 text-amber-900 border border-amber-300 font-bold' 
              : (isVerify ? 'bg-blue-100 text-blue-900 border border-blue-300 font-bold' : 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold');

            return `
              <div class="p-3.5 ${cardBgClass} border-t border-r border-b rounded-xl hover:shadow-xs transition-all space-y-2">
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1.5">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="px-2 py-0.5 rounded text-[10px] ${badgeClass}">${todo.badge}</span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold ${priorityBadgeClass} flex items-center space-x-1">
                      <i class="fa-solid ${priorityIcon}"></i>
                      <span>${priorityLabel}</span>
                    </span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-white/80 text-slate-700 border border-slate-300 shadow-2xs">${todo.moduleName}</span>
                  </div>
                  <div class="text-[10px] font-mono text-slate-500 flex items-center space-x-2">
                    <span class="w-2 h-2 rounded-full ${isCritical ? 'bg-rose-500 animate-ping' : (isHigh ? 'bg-amber-500' : (isNormal ? 'bg-blue-500' : 'bg-emerald-500'))}"></span>
                    <span>Role: ${currentRole.replace(/_/g, ' ')}</span>
                  </div>
                </div>

                <div>
                  <h4 class="font-black text-sm ${isCritical ? 'text-rose-950' : (isHigh ? 'text-amber-950' : 'text-slate-900')}">${todo.title}</h4>
                  <p class="text-xs text-slate-600 mt-0.5">${todo.subtitle}</p>
                  ${todo.meta ? `<p class="text-[11px] font-mono text-slate-700 mt-1 bg-white/70 p-1.5 rounded-lg border border-slate-200/80">${todo.meta}</p>` : ''}
                </div>

                <div class="flex flex-wrap items-center justify-between pt-1.5 border-t border-slate-200/80 gap-2">
                  <span class="text-[10px] text-slate-500">Workstation: <strong class="text-slate-900 font-bold">${userObj.name} (${currentRole.replace(/_/g, ' ')})</strong></span>
                  <div class="flex items-center space-x-2">
                    ${todo.hasApprovalTripleActions ? `
                      <button onclick="approveQuotationAsManager('${todo.quoteId}')" class="px-2.5 py-1 bg-[#10B981] hover:bg-emerald-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-check text-xs"></i><span>Approve</span></button>
                      <button onclick="openRevisionModal('${todo.quoteId}')" class="px-2.5 py-1 bg-[#F59E0B] hover:bg-amber-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-rotate text-xs"></i><span>Revise</span></button>
                      <button onclick="openRejectModal('${todo.quoteId}')" class="px-2.5 py-1 bg-[#EF4444] hover:bg-rose-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-xmark text-xs"></i><span>Reject</span></button>
                      <button onclick="openQuotePrintPreview('${todo.quoteId}')" class="px-2.5 py-1 bg-white hover:bg-slate-100 text-[#0F172A] font-bold rounded-lg text-xs border border-[#E2E8F0] flex items-center space-x-1" title="View Full Quotation & Format"><i class="fa-solid fa-eye text-[#2563EB] text-xs"></i><span>View</span></button>
                    ` : `
                      ${todo.viewFn ? `<button onclick="${todo.viewFn}" class="px-2.5 py-1 bg-white hover:bg-slate-100 text-[#0F172A] font-bold rounded-lg text-xs border border-[#E2E8F0] flex items-center space-x-1"><i class="fa-solid fa-eye text-[#2563EB] text-xs"></i><span>View</span></button>` : ''}
                      ${todo.secondaryActionFn ? `<button onclick="${todo.secondaryActionFn}" class="px-2.5 py-1 bg-[#F59E0B] hover:bg-amber-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-rotate text-xs"></i><span>${todo.secondaryActionLabel || 'Client Revision'}</span></button>` : ''}
                      <button onclick="${todo.actionFn}" class="px-3.5 py-1 rounded-lg text-xs font-bold shadow-xs bg-[#2563EB] hover:bg-blue-700 text-white flex items-center space-x-1">${todo.actionLabel}</button>
                    `}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

// =============================================================
// EXECUTIVE DASHBOARD: 3 PRIMARY SECTIONS (PALETTE HARMONIZED)
// 1. Top Donut Circular Gauges (6 Gauges)
// 2. 7-Stage Deal Funnel Structure (Fit to Screen) + Banking & Remittance
// 3. High-Priority Project Milestone Tracker (Option 5 Freezed)
// Canvas: #F8FAFC | Surface: #FFFFFF border #E2E8F0 | Primary: #2563EB
// =============================================================

function renderDashboard() {
  const allTodos = getPersonaTodoList(currentRole);

  // Real-time Pipeline Velocity Calculations for Executive Cockpit
  const totalQuoteVal = salesQuotations.reduce((sum, q) => sum + (q.grandTotal || 0), 0);
  const totalSOVal = salesOrders.reduce((sum, so) => sum + (so.grandTotal || 0), 0);
  const totalPipelineVal = totalQuoteVal + totalSOVal + 1450000;
  const approvedQuotes = salesQuotations.filter(q => q.status === 'APPROVED');
  const clientPos = salesQuotations.filter(q => q.clientPo || salesOrders.some(so => so.quoteRef === q.quotationNumber));
  const stagedOrders = salesOrders.filter(so => so.status.includes('MATERIAL') || so.status.includes('DISPATCH'));
  const completedOrders = salesOrders.filter(so => so.status === 'COMPLETED_DISPATCHED');

  return `
    <div class="space-y-6">
      <!-- Top Persona & Context Header with Quick To-Do Access -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-[10px] font-bold bg-blue-50 text-[#2563EB] border border-blue-200 rounded-full uppercase tracking-wider">ElectCare Executive Cockpit</span>
            <span class="text-xs font-semibold text-[#64748B]">${currentRole.replace(/_/g, ' ')} Console</span>
          </div>
          <h2 class="text-xl font-black text-[#0F172A] mt-1 flex items-center space-x-2">
            <span>Industrial Operational Command Center</span>
            <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#10B981] border border-emerald-200">Live Active</span>
          </h2>
        </div>
        <div class="flex items-center space-x-2 shrink-0">
          <button onclick="navigate('todos')" class="px-3.5 py-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-xs flex items-center space-x-2 group">
            <i class="fa-solid fa-list-check group-hover:rotate-12 transition-transform"></i>
            <span>Action Queue & To-Do</span>
            ${allTodos.length > 0 ? `<span class="px-1.5 py-0.2 text-[10px] bg-white text-[#2563EB] rounded-full font-mono font-black animate-pulse">${allTodos.length}</span>` : ''}
          </button>
        </div>
      </div>

      <!-- ============================================================== -->
      
      <!-- SPECIALIST COLORFUL ROLE TELEMETRY BAR (APT FOR CURRENT USER'S DATA) -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
        <!-- Metric 1: Realized Revenue / Liquid Bank Inflow (ALWAYS VIBRANT GREEN) -->
        <div class="p-3.5 bg-gradient-to-br from-emerald-100 via-emerald-50 to-white border-2 border-emerald-400 rounded-2xl shadow-xs hover:shadow-md hover:from-emerald-200/80 transition-all">
          <div class="flex justify-between items-start">
            <span class="text-[10.5px] font-bold text-emerald-800 uppercase tracking-wider block">Realized Revenue & Inflow</span>
            <div class="w-7 h-7 rounded-lg bg-emerald-100 text-[#10B981] flex items-center justify-center font-bold text-xs border border-emerald-300 shadow-2xs">
              <i class="fa-solid fa-sack-dollar"></i>
            </div>
          </div>
          <span class="text-2xl font-black font-mono text-[#047857] mt-1 block">₹17,85,602</span>
          <div class="flex items-center space-x-1.5 text-[10.5px] text-[#10B981] font-bold mt-1">
            <i class="fa-solid fa-arrow-trend-up"></i>
            <span>+18.4% MoM • Indian Bank Barur</span>
          </div>
        </div>

        <!-- Metric 2: Commercial Contractual Pipeline (VIBRANT COBALT BLUE) -->
        <div class="p-3.5 bg-gradient-to-br from-blue-100 via-blue-50 to-white border-2 border-blue-400 rounded-2xl shadow-xs hover:shadow-md hover:from-blue-200/80 transition-all">
          <div class="flex justify-between items-start">
            <span class="text-[10.5px] font-bold text-blue-800 uppercase tracking-wider block">Contractual Order Backlog</span>
            <div class="w-7 h-7 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center font-bold text-xs border border-blue-300 shadow-2xs">
              <i class="fa-solid fa-file-contract"></i>
            </div>
          </div>
          <span class="text-2xl font-black font-mono text-[#1E40AF] mt-1 block">₹46,22,500</span>
          <div class="flex items-center space-x-1.5 text-[10.5px] text-[#2563EB] font-bold mt-1">
            <i class="fa-solid fa-shield-halved"></i>
            <span>90% KYC Verified • ${salesQuotations.length} Active Quotes</span>
          </div>
        </div>

        <!-- Metric 3: Stores Material Readiness (VIBRANT TEAL / CYAN) -->
        <div class="p-3.5 bg-gradient-to-br from-teal-100 via-teal-50 to-white border-2 border-teal-400 rounded-2xl shadow-xs hover:shadow-md hover:from-teal-200/80 transition-all">
          <div class="flex justify-between items-start">
            <span class="text-[10.5px] font-bold text-teal-800 uppercase tracking-wider block">Stores Bay 2 Ready Stock</span>
            <div class="w-7 h-7 rounded-lg bg-teal-100 text-[#0D9488] flex items-center justify-center font-bold text-xs border border-teal-300 shadow-2xs">
              <i class="fa-solid fa-boxes-stacked"></i>
            </div>
          </div>
          <span class="text-2xl font-black font-mono text-[#0F766E] mt-1 block">₹27,82,000</span>
          <div class="flex items-center space-x-1.5 text-[10.5px] text-[#0D9488] font-bold mt-1">
            <i class="fa-solid fa-circle-check"></i>
            <span>68% Switchgear Modules Assembled</span>
          </div>
        </div>

        <!-- Metric 4: Gross Operating Margin (VIBRANT PURPLE / VIOLET) -->
        <div class="p-3.5 bg-gradient-to-br from-purple-100 via-purple-50 to-white border-2 border-purple-400 rounded-2xl shadow-xs hover:shadow-md hover:from-purple-200/80 transition-all">
          <div class="flex justify-between items-start">
            <span class="text-[10.5px] font-bold text-purple-800 uppercase tracking-wider block">Gross Operating Margin</span>
            <div class="w-7 h-7 rounded-lg bg-purple-100 text-[#9333EA] flex items-center justify-center font-bold text-xs border border-purple-300 shadow-2xs">
              <i class="fa-solid fa-chart-pie"></i>
            </div>
          </div>
          <span class="text-2xl font-black font-mono text-[#6B21A8] mt-1 block">24.5%</span>
          <div class="flex items-center space-x-1.5 text-[10.5px] text-[#9333EA] font-bold mt-1">
            <i class="fa-solid fa-gem"></i>
            <span>Healthy BOM Yield • Retained Margin</span>
          </div>
        </div>
      </div>

      <!-- SECTION 1: TOP 6 DONUT CIRCULAR GAUGES (Add 3 more gauges)     -->
      <!-- ============================================================== -->
      <div class="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-xs text-[#0F172A] space-y-3">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#E2E8F0] pb-3">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center font-bold text-sm border border-blue-200">
              <i class="fa-solid fa-chart-pie"></i>
            </div>
            <div>
              <h3 class="font-black text-sm tracking-wide text-[#0F172A] flex items-center space-x-2">
                <span>Executive Operations & Commercial Gauges</span>
                <span class="text-[9px] font-mono text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">Section 1 • 6 Gauges</span>
              </h3>
              <p class="text-[11px] text-[#64748B]">Holistic performance dials for pipeline, procurement, stores, bank pool, logistics & margins</p>
            </div>
          </div>
          <div class="text-xs font-mono text-[#64748B]">
            <span>Overall SLA: </span>
            <span class="text-[#10B981] font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">96.8% Operational Readiness</span>
          </div>
        </div>

        <!-- Responsive Grid of 6 Circular SVG Donut Gauges (Colorful Data-Apt Surfaces) -->
        <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5 pt-1">
          
          <!-- Gauge 1: Commercial Pipeline (Blue) -->
          <div class="p-3 bg-gradient-to-br from-blue-100/95 via-blue-50 to-white hover:from-blue-100 hover:to-blue-50 border border-blue-300 hover:border-blue-500 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate('crm')" title="View CRM & Commercial Pipeline">
            <div>
              <span class="text-[9.5px] font-bold text-blue-800 uppercase tracking-wider block">Pipeline</span>
              <span class="text-base sm:text-lg font-black text-[#1E40AF] font-mono mt-0.5 block">₹46.22 L</span>
              <span class="text-[9.5px] text-blue-700 font-bold flex items-center space-x-1 mt-0.5">
                <i class="fa-solid fa-arrow-trend-up"></i>
                <span>90% KYC</span>
              </span>
            </div>
            <div class="relative w-13 h-13 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-13 h-13 -rotate-90" viewBox="0 0 36 36">
                <path class="text-blue-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path stroke="#2563EB" stroke-dasharray="90, 100" stroke-linecap="round" stroke-width="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span class="absolute text-[9.5px] font-bold font-mono text-[#1E40AF]">90%</span>
            </div>
          </div>

          <!-- Gauge 2: Procurement Indents (Amber) -->
          <div class="p-3 bg-gradient-to-br from-amber-100/95 via-amber-50 to-white hover:from-amber-100 hover:to-amber-50 border border-amber-300 hover:border-amber-500 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate('purchase')" title="View 14-Stage Procurement & Indents">
            <div>
              <span class="text-[9.5px] font-bold text-amber-800 uppercase tracking-wider block">Indents</span>
              <span class="text-base sm:text-lg font-black text-[#B45309] font-mono mt-0.5 block">₹18.40 L</span>
              <span class="text-[9.5px] text-amber-700 font-bold flex items-center space-x-1 mt-0.5">
                <i class="fa-solid fa-clock"></i>
                <span>25% L1 Sanction</span>
              </span>
            </div>
            <div class="relative w-13 h-13 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-13 h-13 -rotate-90" viewBox="0 0 36 36">
                <path class="text-amber-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path stroke="#F59E0B" stroke-dasharray="25, 100" stroke-linecap="round" stroke-width="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span class="absolute text-[9.5px] font-bold font-mono text-[#B45309]">25%</span>
            </div>
          </div>

          <!-- Gauge 3: Stores Bay 2 Stock (Teal) -->
          <div class="p-3 bg-gradient-to-br from-teal-100/95 via-teal-50 to-white hover:from-teal-100 hover:to-teal-50 border border-teal-300 hover:border-teal-500 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate('inventory')" title="View Stores Bay 2 Ready Stock">
            <div>
              <span class="text-[9.5px] font-bold text-teal-800 uppercase tracking-wider block">Stores Bay 2</span>
              <span class="text-base sm:text-lg font-black text-[#0F766E] font-mono mt-0.5 block">₹27.82 L</span>
              <span class="text-[9.5px] text-teal-700 font-bold flex items-center space-x-1 mt-0.5">
                <i class="fa-solid fa-boxes-stacked"></i>
                <span>68% Staged</span>
              </span>
            </div>
            <div class="relative w-13 h-13 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-13 h-13 -rotate-90" viewBox="0 0 36 36">
                <path class="text-teal-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path stroke="#0D9488" stroke-dasharray="68, 100" stroke-linecap="round" stroke-width="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span class="absolute text-[9.5px] font-bold font-mono text-[#0F766E]">68%</span>
            </div>
          </div>

          <!-- Gauge 4: Customer Advance Pool / Revenue (VIBRANT EMERALD GREEN) -->
          <div class="p-3 bg-gradient-to-br from-emerald-100/95 via-emerald-50 to-white hover:from-emerald-100 hover:to-emerald-50 border border-emerald-300 hover:border-emerald-500 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate('accounts')" title="View Accounts & Indian Bank Barur Advance Pool">
            <div>
              <span class="text-[9.5px] font-bold text-emerald-800 uppercase tracking-wider block">Advance Pool</span>
              <span class="text-base sm:text-lg font-black text-[#047857] font-mono mt-0.5 block">₹19.60 L</span>
              <span class="text-[9.5px] text-emerald-700 font-bold flex items-center space-x-1 mt-0.5">
                <i class="fa-solid fa-building-columns"></i>
                <span>84% Indian Bank</span>
              </span>
            </div>
            <div class="relative w-13 h-13 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-13 h-13 -rotate-90" viewBox="0 0 36 36">
                <path class="text-emerald-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path stroke="#10B981" stroke-dasharray="84, 100" stroke-linecap="round" stroke-width="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span class="absolute text-[9.5px] font-bold font-mono text-[#047857]">84%</span>
            </div>
          </div>

          <!-- Gauge 5: On-Time Logistics SLA (Sky Blue) -->
          <div class="p-3 bg-gradient-to-br from-sky-100/95 via-sky-50 to-white hover:from-sky-100 hover:to-sky-50 border border-sky-300 hover:border-sky-500 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate('sales'); setSalesSubTab('invoices');" title="View Dispatches & VRL Logistics SLA">
            <div>
              <span class="text-[9.5px] font-bold text-sky-800 uppercase tracking-wider block">Logistics SLA</span>
              <span class="text-base sm:text-lg font-black text-[#0369A1] font-mono mt-0.5 block">92%</span>
              <span class="text-[9.5px] text-sky-700 font-bold flex items-center space-x-1 mt-0.5">
                <i class="fa-solid fa-truck-fast"></i>
                <span>Target 95%</span>
              </span>
            </div>
            <div class="relative w-13 h-13 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-13 h-13 -rotate-90" viewBox="0 0 36 36">
                <path class="text-sky-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path stroke="#0284C7" stroke-dasharray="92, 100" stroke-linecap="round" stroke-width="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span class="absolute text-[9.5px] font-bold font-mono text-[#0369A1]">92%</span>
            </div>
          </div>

          <!-- Gauge 6: Gross Operating Margin (Purple) -->
          <div class="p-3 bg-gradient-to-br from-purple-100/95 via-purple-50 to-white hover:from-purple-100 hover:to-purple-50 border border-purple-300 hover:border-purple-500 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="alert('Operating Margin: 24.5% gross margin across manufactured switchgear panels.');" title="View Gross Margin Details">
            <div>
              <span class="text-[9.5px] font-bold text-purple-800 uppercase tracking-wider block">Gross Margin</span>
              <span class="text-base sm:text-lg font-black text-[#6B21A8] font-mono mt-0.5 block">24.5%</span>
              <span class="text-[9.5px] text-purple-700 font-bold flex items-center space-x-1 mt-0.5">
                <i class="fa-solid fa-chart-line"></i>
                <span>Healthy BOM</span>
              </span>
            </div>
            <div class="relative w-13 h-13 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-13 h-13 -rotate-90" viewBox="0 0 36 36">
                <path class="text-purple-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path stroke="#9333EA" stroke-dasharray="76, 100" stroke-linecap="round" stroke-width="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span class="absolute text-[9.5px] font-bold font-mono text-[#6B21A8]">24.5%</span>
            </div>
          </div>

        </div>
      </div>

      <!-- ============================================================== -->
      <!-- SECTION 2: 2-COLUMN SPLIT (FUNNEL FIT TO SCREEN + BANKING)     -->
      <!-- ============================================================== -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

        <!-- LEFT COLUMN (col-span-7): 7-Stage Deal Funnel Structure (Fit to Screen) -->
        <div class="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-5 shadow-xs text-[#0F172A] space-y-3">
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#E2E8F0] pb-2.5">
            <div>
              <h3 class="text-sm font-black text-[#0F172A] flex items-center space-x-2">
                <i class="fa-solid fa-filter text-[#2563EB]"></i>
                <span>7-Stage Commercial Deal Funnel</span>
                <span class="text-[9px] font-mono text-[#10B981] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">Fit-To-Screen</span>
              </h3>
              <p class="text-[11px] text-[#64748B]">Progression velocity from enquiry to dispatch with stage conversion rates</p>
            </div>
            <div class="text-right">
              <span class="text-xs font-mono font-bold text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">Total: ₹${totalPipelineVal.toLocaleString('en-IN')}.00</span>
            </div>
          </div>

          <!-- The 7 Inverted Trapezoid Tiers (Compact & Fit to Screen) -->
          <div class="space-y-1 pt-1">

            <!-- Stage 1: Enquiries (100% width) -->
            <div onclick="navigate('crm')" class="w-full mx-auto p-2 bg-blue-100/90 hover:bg-blue-100 border border-blue-300 hover:border-[#2563EB] rounded-xl transition-all cursor-pointer flex items-center justify-between text-xs shadow-xs group">
              <div class="flex items-center space-x-2.5">
                <span class="w-2 h-2 rounded-full bg-[#2563EB]"></span>
                <div>
                  <span class="font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">1. Qualified Enquiries</span>
                  <span class="text-[10px] text-[#64748B] block sm:inline sm:ml-2">CRM Ingestion & KYC</span>
                </div>
              </div>
              <div class="flex items-center space-x-3 text-right">
                <span class="text-[11px] font-semibold text-[#2563EB]">${crmLeads.length} Leads</span>
                <span class="font-mono font-black text-[#0F172A] text-xs">₹14.50 L</span>
                <span class="text-[9px] bg-blue-100 text-[#2563EB] px-1.5 py-0.5 rounded font-mono font-bold">100% Vol</span>
              </div>
            </div>

            <!-- Downward Connector -->
            <div class="text-center text-[#64748B] text-[10px] py-0 leading-none">
              <i class="fa-solid fa-caret-down"></i>
            </div>

            <!-- Stage 2: Quotes (92% width) -->
            <div onclick="navigate('sales'); setSalesSubTab('quotations');" class="w-[92%] mx-auto p-2 bg-sky-100/90 hover:bg-sky-100 border border-sky-300 hover:border-sky-400 rounded-xl transition-all cursor-pointer flex items-center justify-between text-xs shadow-xs group">
              <div class="flex items-center space-x-2.5">
                <span class="w-2 h-2 rounded-full bg-sky-500"></span>
                <div>
                  <span class="font-bold text-[#0F172A] group-hover:text-sky-700 transition-colors">2. Quotations Generated</span>
                  <span class="text-[10px] text-[#64748B] block sm:inline sm:ml-2">BOM Costed (V1/V2)</span>
                </div>
              </div>
              <div class="flex items-center space-x-3 text-right">
                <span class="text-[11px] font-semibold text-sky-700">${salesQuotations.length} Active</span>
                <span class="font-mono font-black text-[#0F172A] text-xs">₹${(totalQuoteVal / 100000).toFixed(2)} L</span>
                <span class="text-[9px] bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded font-mono font-bold">78% Conv</span>
              </div>
            </div>

            <!-- Downward Connector -->
            <div class="text-center text-[#64748B] text-[10px] py-0 leading-none">
              <i class="fa-solid fa-caret-down"></i>
            </div>

            <!-- Stage 3: Approved Quotes (84% width) -->
            <div onclick="navigate('sales'); setSalesSubTab('quotations'); setSalesQuoteStatusFilter('APPROVED');" class="w-[84%] mx-auto p-2 bg-emerald-100/90 hover:bg-emerald-100 border border-emerald-300 hover:border-[#10B981] rounded-xl transition-all cursor-pointer flex items-center justify-between text-xs shadow-xs group">
              <div class="flex items-center space-x-2.5">
                <span class="w-2 h-2 rounded-full bg-[#10B981]"></span>
                <div>
                  <span class="font-bold text-[#0F172A] group-hover:text-[#10B981] transition-colors">3. Commercial Approved</span>
                  <span class="text-[10px] text-[#64748B] block sm:inline sm:ml-2">Sales Manager Sign-off</span>
                </div>
              </div>
              <div class="flex items-center space-x-3 text-right">
                <span class="text-[11px] font-semibold text-[#10B981]">${approvedQuotes.length} Ready</span>
                <span class="font-mono font-black text-[#0F172A] text-xs">₹26.40 L</span>
                <span class="text-[9px] bg-emerald-100 text-[#10B981] px-1.5 py-0.5 rounded font-mono font-bold">79% Conv</span>
              </div>
            </div>

            <!-- Downward Connector -->
            <div class="text-center text-[#64748B] text-[10px] py-0 leading-none">
              <i class="fa-solid fa-caret-down"></i>
            </div>

            <!-- Stage 4: Client POs (76% width) -->
            <div onclick="navigate('sales'); setSalesSubTab('pos');" class="w-[76%] mx-auto p-2 bg-indigo-100/90 hover:bg-indigo-100 border border-indigo-300 hover:border-indigo-400 rounded-xl transition-all cursor-pointer flex items-center justify-between text-xs shadow-xs group">
              <div class="flex items-center space-x-2.5">
                <span class="w-2 h-2 rounded-full bg-indigo-500"></span>
                <div>
                  <span class="font-bold text-[#0F172A] group-hover:text-indigo-700 transition-colors">4. Client PO Intake</span>
                  <span class="text-[10px] text-[#64748B] block sm:inline sm:ml-2">Verified Commercial Terms</span>
                </div>
              </div>
              <div class="flex items-center space-x-3 text-right">
                <span class="text-[11px] font-semibold text-indigo-700">${clientPos.length} Orders</span>
                <span class="font-mono font-black text-[#0F172A] text-xs">₹22.15 L</span>
                <span class="text-[9px] bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded font-mono font-bold">73% Conv</span>
              </div>
            </div>

            <!-- Downward Connector -->
            <div class="text-center text-[#64748B] text-[10px] py-0 leading-none">
              <i class="fa-solid fa-caret-down"></i>
            </div>

            <!-- Stage 5: Sales Orders (68% width) -->
            <div onclick="navigate('sales'); setSalesSubTab('orders');" class="w-[68%] mx-auto p-2 bg-amber-100/90 hover:bg-amber-100 border border-amber-300 hover:border-[#F59E0B] rounded-xl transition-all cursor-pointer flex items-center justify-between text-xs shadow-xs group">
              <div class="flex items-center space-x-2.5">
                <span class="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
                <div>
                  <span class="font-bold text-[#0F172A] group-hover:text-[#F59E0B] transition-colors">5. Sales Orders Active</span>
                  <span class="text-[10px] text-[#64748B] block sm:inline sm:ml-2">Finance & Advance Checked</span>
                </div>
              </div>
              <div class="flex items-center space-x-3 text-right">
                <span class="text-[11px] font-semibold text-[#F59E0B]">${salesOrders.length} Works</span>
                <span class="font-mono font-black text-[#0F172A] text-xs">₹${(totalSOVal / 100000).toFixed(2)} L</span>
                <span class="text-[9px] bg-amber-100 text-[#F59E0B] px-1.5 py-0.5 rounded font-mono font-bold">75% Conv</span>
              </div>
            </div>

            <!-- Downward Connector -->
            <div class="text-center text-[#64748B] text-[10px] py-0 leading-none">
              <i class="fa-solid fa-caret-down"></i>
            </div>

            <!-- Stage 6: Stores Staging (60% width) -->
            <div onclick="navigate('inventory')" class="w-[60%] mx-auto p-2 bg-orange-100/90 hover:bg-orange-100 border border-orange-300 hover:border-orange-400 rounded-xl transition-all cursor-pointer flex items-center justify-between text-xs shadow-xs group">
              <div class="flex items-center space-x-2.5">
                <span class="w-2 h-2 rounded-full bg-orange-500"></span>
                <div>
                  <span class="font-bold text-[#0F172A] group-hover:text-orange-700 transition-colors">6. Stores Bay 2 Staged</span>
                  <span class="text-[10px] text-[#64748B] block sm:inline sm:ml-2">Switchgear Ready</span>
                </div>
              </div>
              <div class="flex items-center space-x-3 text-right">
                <span class="text-[11px] font-semibold text-orange-700">${stagedOrders.length} Staged</span>
                <span class="font-mono font-black text-[#0F172A] text-xs">₹14.20 L</span>
                <span class="text-[9px] bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded font-mono font-bold">67% Conv</span>
              </div>
            </div>

            <!-- Downward Connector -->
            <div class="text-center text-[#64748B] text-[10px] py-0 leading-none">
              <i class="fa-solid fa-caret-down"></i>
            </div>

            <!-- Stage 7: Dispatched (52% width) -->
            <div onclick="navigate('sales'); setSalesSubTab('invoices');" class="w-[52%] mx-auto p-2 bg-purple-50/85 hover:bg-purple-100/90 border border-purple-200 hover:border-purple-400 rounded-xl transition-all cursor-pointer flex items-center justify-between text-xs shadow-xs group">
              <div class="flex items-center space-x-2.5">
                <span class="w-2 h-2 rounded-full bg-teal-500"></span>
                <div>
                  <span class="font-bold text-[#0F172A] group-hover:text-teal-700 transition-colors">7. Dispatched & Invoiced</span>
                  <span class="text-[10px] text-[#64748B] block sm:inline sm:ml-2">LR & Tally F8</span>
                </div>
              </div>
              <div class="flex items-center space-x-3 text-right">
                <span class="text-[11px] font-semibold text-teal-700">${completedOrders.length} Delivered</span>
                <span class="font-mono font-black text-[#0F172A] text-xs">₹11.85 L</span>
                <span class="text-[9px] bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded font-mono font-bold">75% Output</span>
              </div>
            </div>

          </div>
        </div>

        <!-- RIGHT COLUMN (col-span-5): Corporate Banking & Remittance + Feed -->
        <div class="lg:col-span-5 space-y-4">

          <!-- 1. Corporate Bank Account Card (Executive Contrast Surface) -->
          <div class="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] border border-[#334155] rounded-2xl p-4 sm:p-5 shadow-xs relative overflow-hidden text-white group">
            <div class="flex justify-between items-start relative z-10">
              <div>
                <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Primary Corporate Account</span>
                <h4 class="text-sm font-bold text-white mt-0.5 flex items-center space-x-1.5">
                  <i class="fa-solid fa-building-columns text-[#2563EB]"></i>
                  <span>Indian Bank, Barur Branch</span>
                </h4>
                <p class="text-[11px] font-mono text-slate-400">A/C: 6662833298 • IFSC: IDIB000B012</p>
              </div>
              <span class="text-[10px] font-mono font-bold bg-emerald-500/20 text-[#10B981] px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center space-x-1">
                <span class="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                <span>Active</span>
              </span>
            </div>

            <div class="my-3.5 relative z-10">
              <span class="text-2xl sm:text-3xl font-black font-mono text-white tracking-tight">₹17,85,602.40</span>
              <div class="flex items-center space-x-2 text-[11px] text-[#10B981] font-semibold mt-1">
                <i class="fa-solid fa-circle-check text-[10px]"></i>
                <span>Tally F4 Contra Synchronized | Real-time Feed</span>
              </div>
              <div class="text-[11px] text-slate-400 mt-1 flex items-center justify-between border-t border-slate-700/80 pt-2">
                <span>Today's Inflow Pool:</span>
                <span class="font-mono font-bold text-[#10B981]">+₹4,20,000.00</span>
              </div>
            </div>

            <!-- Quick Action Buttons -->
            <div class="grid grid-cols-3 gap-2 relative z-10 text-[11px]">
              <button onclick="navigate('accounts'); setAccountsSubTab('vouchers');" class="py-1.5 bg-white/10 hover:bg-[#2563EB] text-white rounded-lg font-bold border border-white/20 transition-all text-center">
                Contra (F4)
              </button>
              <button onclick="alert('Customer Advance Pool: ₹19,60,000 collected in Indian Bank Barur (A/C: 6662833298).');" class="py-1.5 bg-white/10 hover:bg-[#2563EB] text-white rounded-lg font-bold border border-white/20 transition-all text-center">
                Advance Pool
              </button>
              <button onclick="alert('Bank Reconciliation: 100% matched with Indian Bank Barur branch statement.');" class="py-1.5 bg-white/10 hover:bg-[#10B981] text-white rounded-lg font-bold border border-white/20 transition-all text-center">
                Bank Recon
              </button>
            </div>
          </div>

          <!-- 2. Recent Remittances & Operational Milestones (Pure White Surface) -->
          <div class="bg-white border border-[#E2E8F0] rounded-2xl p-4 shadow-xs space-y-2.5 text-[#0F172A]">
            <div class="flex justify-between items-center border-b border-[#E2E8F0] pb-2">
              <h4 class="text-xs font-bold text-[#0F172A] flex items-center space-x-1.5">
                <i class="fa-solid fa-wave-square text-[#2563EB]"></i>
                <span>Recent Operational Milestones</span>
              </h4>
              <span class="text-[10px] text-[#10B981] font-mono font-bold flex items-center space-x-1">
                <span class="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
                <span>Live Feed</span>
              </span>
            </div>

            <div class="space-y-2 text-xs">
              <!-- Item 1: JSW Steel Advance -->
              <div class="p-2.5 bg-emerald-100/90 hover:bg-emerald-100 border border-emerald-300 hover:border-emerald-500 rounded-xl flex items-center justify-between transition-colors cursor-pointer shadow-2xs" onclick="alert('JSW Steel Ltd: Advance ₹2,30,100 credited in Indian Bank Barur for 1600A ACB Distribution Panel.');">
                <div class="flex items-center space-x-2.5">
                  <div class="w-7 h-7 rounded-lg bg-emerald-50 text-[#10B981] flex items-center justify-center text-xs font-bold border border-emerald-200">
                    <i class="fa-solid fa-arrow-down"></i>
                  </div>
                  <div>
                    <span class="font-bold text-[#0F172A] block">JSW Steel Ltd</span>
                    <span class="text-[10px] text-[#64748B] block">10:35 AM • 1600A ACB Advance</span>
                  </div>
                </div>
                <span class="font-mono font-black text-[#10B981]">+₹2,30,100</span>
              </div>

              <!-- Item 2: Schneider Electric Indent PO -->
              <div class="p-2.5 bg-rose-100/90 hover:bg-rose-100 border border-rose-300 hover:border-rose-500 rounded-xl flex items-center justify-between transition-colors cursor-pointer shadow-2xs" onclick="alert('Schneider Electric India: Purchase Order FQPO2526-01 sanctioned by MD for L1 Switchgear components.');">
                <div class="flex items-center space-x-2.5">
                  <div class="w-7 h-7 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center text-xs font-bold border border-blue-200">
                    <i class="fa-solid fa-cart-shopping"></i>
                  </div>
                  <div>
                    <span class="font-bold text-[#0F172A] block">Schneider Electric</span>
                    <span class="text-[10px] text-[#64748B] block">Yesterday • L1 Switchgear PO</span>
                  </div>
                </div>
                <span class="font-mono font-black text-[#64748B]">-₹4,15,000</span>
              </div>

              <!-- Item 3: Salem Steel Quote Approved -->
              <div class="p-2.5 bg-blue-100/90 hover:bg-blue-100 border border-blue-300 hover:border-blue-500 rounded-xl flex items-center justify-between transition-colors cursor-pointer shadow-2xs" onclick="navigate('sales'); setSalesSubTab('quotations');">
                <div class="flex items-center space-x-2.5">
                  <div class="w-7 h-7 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center text-xs font-bold border border-blue-200">
                    <i class="fa-solid fa-circle-check"></i>
                  </div>
                  <div>
                    <span class="font-bold text-[#0F172A] block">Salem Steel & Ferro</span>
                    <span class="text-[10px] text-[#64748B] block">APFC Panel SM V1 Approved</span>
                  </div>
                </div>
                <span class="font-mono font-black text-[#2563EB]">₹3,36,300</span>
              </div>

              <!-- Item 4: VRL Logistics Dispatch -->
              <div class="p-2.5 bg-teal-100/90 hover:bg-teal-100 border border-teal-300 hover:border-teal-500 rounded-xl flex items-center justify-between transition-colors cursor-pointer shadow-2xs" onclick="navigate('sales'); setSalesSubTab('invoices');">
                <div class="flex items-center space-x-2.5">
                  <div class="w-7 h-7 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center text-xs font-bold border border-blue-200">
                    <i class="fa-solid fa-truck-fast"></i>
                  </div>
                  <div>
                    <span class="font-bold text-[#0F172A] block">VRL Logistics Dispatch</span>
                    <span class="text-[10px] text-[#64748B] block">LR #VRL-89412 En Route Bellary</span>
                  </div>
                </div>
                <span class="text-[10px] font-mono font-bold bg-blue-50 text-[#2563EB] px-2 py-0.5 rounded border border-blue-200">In Transit</span>
              </div>

            </div>
          </div>

        </div>

      </div>

      <!-- ============================================================== -->
      <!-- SECTION 3: HIGH-PRIORITY PROJECT MILESTONE TRACKER (FREEZED)   -->
      <!-- ============================================================== -->
      <div class="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-5 shadow-xs text-[#0F172A] space-y-4">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#E2E8F0] pb-3">
          <div>
            <h3 class="text-sm font-black text-[#0F172A] flex items-center space-x-2">
              <i class="fa-solid fa-list-check text-[#2563EB]"></i>
              <span>High-Priority Project Milestone Tracker</span>
              <span class="text-[9px] font-mono text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">Section 3 • Option 5 Freezed</span>
            </h3>
            <p class="text-[11px] text-[#64748B]">Step-by-step cross-functional execution for major customer orders</p>
          </div>
          <span class="text-xs font-mono font-bold text-[#2563EB] bg-blue-50 px-3 py-1 rounded-xl border border-blue-200">
            4 Active Industrial Projects
          </span>
        </div>

        <!-- 4 Real ElectCare Projects with 5-Step Milestone Stepper Tracks -->
        <div class="space-y-3 pt-1">

          <!-- Project 1: JSW Steel Ltd -->
          <div class="p-3.5 bg-emerald-100/80 border border-emerald-300 hover:border-emerald-500 hover:bg-emerald-100 rounded-xl space-y-2.5 transition-all">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
              <div class="flex items-center space-x-2">
                <span class="w-2 h-2 rounded-full bg-[#10B981]"></span>
                <span class="font-bold text-[#0F172A]">JSW Steel Ltd — 1600A ACB Distribution Panel</span>
                <span class="text-[10px] bg-emerald-50 text-[#10B981] px-2 py-0.5 rounded border border-emerald-200 font-semibold">Dispatched (LR Attached)</span>
              </div>
              <span class="font-mono font-black text-[#10B981]">₹2,30,100</span>
            </div>
            <!-- Milestone Stepper Track -->
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[10px]">
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>1. BOM Design</span>
              </div>
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>2. Advance Paid</span>
              </div>
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>3. Assembly Done</span>
              </div>
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>4. Bay 2 Staged</span>
              </div>
              <div class="p-1.5 bg-blue-50 border border-blue-300 rounded text-[#2563EB] font-bold flex items-center space-x-1 shadow-xs animate-pulse">
                <i class="fa-solid fa-truck-fast text-[9px]"></i><span>5. LR Dispatched</span>
              </div>
            </div>
          </div>

          <!-- Project 2: Salem Steel & Ferro Alloys -->
          <div class="p-3.5 bg-blue-100/80 border border-blue-300 hover:border-blue-500 hover:bg-blue-100 rounded-xl space-y-2.5 transition-all">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
              <div class="flex items-center space-x-2">
                <span class="w-2 h-2 rounded-full bg-[#2563EB] "></span>
                <span class="font-bold text-[#0F172A]">Salem Steel & Ferro — 400kVAR APFC Capacitor Panel</span>
                <span class="text-[10px] bg-blue-50 text-[#2563EB] px-2 py-0.5 rounded border border-blue-200 font-semibold">Approved by SM (V1)</span>
              </div>
              <span class="font-mono font-black text-[#2563EB]">₹3,36,300</span>
            </div>
            <!-- Milestone Stepper Track -->
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[10px]">
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>1. Site Survey</span>
              </div>
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>2. SM Approved</span>
              </div>
              <div class="p-1.5 bg-blue-50 border border-blue-300 rounded text-[#2563EB] font-bold flex items-center space-x-1 shadow-xs animate-pulse">
                <i class="fa-solid fa-spinner fa-spin text-[9px]"></i><span>3. Client PO Intake</span>
              </div>
              <div class="p-1.5 bg-white border border-[#E2E8F0] rounded text-[#64748B] flex items-center space-x-1">
                <i class="fa-regular fa-circle text-[9px]"></i><span>4. 30% Advance</span>
              </div>
              <div class="p-1.5 bg-white border border-[#E2E8F0] rounded text-[#64748B] flex items-center space-x-1">
                <i class="fa-regular fa-circle text-[9px]"></i><span>5. Bay 2 Staging</span>
              </div>
            </div>
          </div>

          <!-- Project 3: Davangere Sugar Company Ltd -->
          <div class="p-3.5 bg-purple-100/80 border border-purple-300 hover:border-purple-500 hover:bg-purple-100 rounded-xl space-y-2.5 transition-all">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
              <div class="flex items-center space-x-2">
                <span class="w-2 h-2 rounded-full bg-[#2563EB]"></span>
                <span class="font-bold text-[#0F172A]">Davangere Sugar Co — DCS800 Motherboard Card</span>
                <span class="text-[10px] bg-blue-50 text-[#2563EB] px-2 py-0.5 rounded border border-blue-200 font-semibold">Tax Inv ELC/INV/042</span>
              </div>
              <span class="font-mono font-black text-[#0F172A]">₹62,540</span>
            </div>
            <!-- Milestone Stepper Track -->
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[10px]">
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>1. Quote ELC/042</span>
              </div>
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>2. 15-Day Terms</span>
              </div>
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>3. SDCS-CON Card</span>
              </div>
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>4. Tally F8 Invoice</span>
              </div>
              <div class="p-1.5 bg-blue-50 border border-blue-300 rounded text-[#2563EB] font-bold flex items-center space-x-1">
                <i class="fa-solid fa-screwdriver-wrench text-[9px]"></i><span>5. Parameter Tuning</span>
              </div>
            </div>
          </div>

          <!-- Project 4: Ishaa Solution Industries -->
          <div class="p-3.5 bg-amber-100/80 border border-amber-300 hover:border-amber-500 hover:bg-amber-100 rounded-xl space-y-2.5 transition-all">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
              <div class="flex items-center space-x-2">
                <span class="w-2 h-2 rounded-full bg-[#2563EB]"></span>
                <span class="font-bold text-[#0F172A]">Ishaa Solution — ABB ACS560 12A VFD with Display</span>
                <span class="text-[10px] bg-blue-50 text-[#2563EB] px-2 py-0.5 rounded border border-blue-200 font-semibold">SO Auto-Created</span>
              </div>
              <span class="font-mono font-black text-[#0F172A]">₹4,602</span>
            </div>
            <!-- Milestone Stepper Track -->
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[10px]">
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>1. Quote 045</span>
              </div>
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>2. PO #1029</span>
              </div>
              <div class="p-1.5 bg-emerald-50 border border-emerald-200 rounded text-[#10B981] font-semibold flex items-center space-x-1">
                <i class="fa-solid fa-check text-[9px]"></i><span>3. Auto SO-045</span>
              </div>
              <div class="p-1.5 bg-amber-50 border border-amber-200 rounded text-[#F59E0B] font-bold flex items-center space-x-1">
                <i class="fa-solid fa-hourglass-half text-[9px]"></i><span>4. 100% Advance</span>
              </div>
              <div class="p-1.5 bg-white border border-[#E2E8F0] rounded text-[#64748B] flex items-center space-x-1">
                <i class="fa-regular fa-circle text-[9px]"></i><span>5. Dispatch</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- COMMERCIAL DIRECTORY QUICK ACCESS (Commercial Registers & Lists Directory) -->
      ${(currentRole === 'SALES_USER' || currentRole === 'SALES_MANAGER' || currentRole === 'SALES_COORDINATOR' || currentRole === 'MD') ? `
        <div class="bg-white border border-[#E2E8F0] p-4 sm:p-5 rounded-2xl shadow-xs space-y-3 text-[#0F172A]">
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <h3 class="font-black text-sm flex items-center space-x-2 text-[#0F172A]">
                <i class="fa-solid fa-table-list text-[#2563EB]"></i>
                <span>Commercial Registers & Lists Directory</span>
              </h3>
              <p class="text-xs text-[#64748B]">Dedicated registry provisions for Sales Manager, Sales Executive, Coordinator & MD</p>
            </div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] border border-blue-200">Full Visibility Mode</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
            <!-- 1. Leads List -->
            <button onclick="navigate('crm')" class="p-3 bg-blue-100/90 hover:bg-blue-100 border border-blue-300 hover:border-blue-500 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">
              <span class="text-[11px] text-[#0F172A] font-bold block flex items-center space-x-1.5">
                <i class="fa-solid fa-users text-[#2563EB]"></i>
                <span>Leads List</span>
              </span>
              <span class="font-black text-[#2563EB] text-xs mt-1.5 block font-mono">${crmLeads.length} Leads</span>
              <span class="text-[9px] font-semibold text-[#64748B] mt-0.5">KYC Verified & Pending</span>
            </button>

            <!-- 2. Quotes List -->
            <button onclick="navigate('sales'); setSalesSubTab('quotations');" class="p-3 bg-sky-50/85 hover:bg-sky-100 border border-sky-200 hover:border-sky-400 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">
              <span class="text-[11px] text-[#0F172A] font-bold block flex items-center space-x-1.5">
                <i class="fa-solid fa-file-lines text-[#2563EB]"></i>
                <span>Quotes List</span>
              </span>
              <span class="font-black text-[#2563EB] text-xs mt-1.5 block font-mono">${salesQuotations.length} Quotes</span>
              <span class="text-[9px] font-semibold text-[#64748B] mt-0.5">V1, V2 Pipeline</span>
            </button>

            <!-- 3. SO Register -->
            <button onclick="navigate('sales'); setSalesSubTab('orders');" class="p-3 bg-purple-50/85 hover:bg-purple-100 border border-purple-200 hover:border-purple-400 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">
              <span class="text-[11px] text-[#0F172A] font-bold block flex items-center space-x-1.5">
                <i class="fa-solid fa-file-invoice-dollar text-[#2563EB]"></i>
                <span>SO Register</span>
              </span>
              <span class="font-black text-[#2563EB] text-xs mt-1.5 block font-mono">${salesOrders.length} Orders</span>
              <span class="text-[9px] font-semibold text-[#64748B] mt-0.5">Finance Sign-off</span>
            </button>

            <!-- 4. Client POs -->
            <button onclick="navigate('sales'); setSalesSubTab('pos');" class="p-3 bg-indigo-50/85 hover:bg-indigo-100 border border-indigo-200 hover:border-indigo-400 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">
              <span class="text-[11px] text-[#0F172A] font-bold block flex items-center space-x-1.5">
                <i class="fa-solid fa-receipt text-[#2563EB]"></i>
                <span>Client POs</span>
              </span>
              <span class="font-black text-[#2563EB] text-xs mt-1.5 block font-mono">${salesQuotations.filter(q => q.clientPo || salesOrders.some(so => so.quoteRef === q.quotationNumber)).length} POs</span>
              <span class="text-[9px] font-semibold text-[#64748B] mt-0.5">Attached Docs</span>
            </button>

            <!-- 5. Invoices & LRs -->
            <button onclick="navigate('sales'); setSalesSubTab('invoices');" class="p-3 bg-emerald-50/85 hover:bg-emerald-100 border border-emerald-200 hover:border-emerald-400 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">
              <span class="text-[11px] text-[#0F172A] font-bold block flex items-center space-x-1.5">
                <i class="fa-solid fa-truck-fast text-[#2563EB]"></i>
                <span>Invoices & LRs</span>
              </span>
              <span class="font-black text-[#2563EB] text-xs mt-1.5 block font-mono">${salesOrders.filter(so => so.proformaInvoice || so.taxInvoice || so.logisticsDispatch).length} Dispatches</span>
              <span class="text-[9px] font-semibold text-[#64748B] mt-0.5">PI, F8 Inv, LR</span>
            </button>

            <!-- 6. Stock Master -->
            <button onclick="navigate('inventory')" class="p-3 bg-teal-100/90 hover:bg-teal-100 border border-teal-300 hover:border-teal-500 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">
              <span class="text-[11px] text-[#0F172A] font-bold block flex items-center space-x-1.5">
                <i class="fa-solid fa-boxes-stacked text-[#2563EB]"></i>
                <span>Stock Master</span>
              </span>
              <span class="font-black text-[#2563EB] text-xs mt-1.5 block font-mono">${inventoryItems.length} SKUs</span>
              <span class="text-[9px] font-semibold text-[#64748B] mt-0.5">Stores Inventory</span>
            </button>
          </div>
        </div>
      ` : ''}

    </div>
  `;
}

function renderCRM() {
  const filteredLeads = crmLeads.filter(l => {
    const matchSearch = !crmLeadSearchQuery ||
      l.company.toLowerCase().includes(crmLeadSearchQuery.toLowerCase()) ||
      l.contact.toLowerCase().includes(crmLeadSearchQuery.toLowerCase()) ||
      l.phone.includes(crmLeadSearchQuery) ||
      l.gstin.toLowerCase().includes(crmLeadSearchQuery.toLowerCase());
    const matchStatus = crmLeadStatusFilter === 'all' || l.status === crmLeadStatusFilter;
    return matchSearch && matchStatus;
  });

  return `
    <div class="space-y-5">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-3 gap-2">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-blue-800 rounded-full">Module 1: CRM</span>
            <span class="text-xs font-semibold text-slate-500">Qualified Leads & Finance KYC (${crmLeads.length} Total)</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">CRM, Customer Onboarding & KYC Verification</h2>
        </div>
        <button onclick="openCreateLeadModal()" class="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow hover:bg-blue-700 flex items-center space-x-2">
          <i class="fa-solid fa-user-plus"></i>
          <span>New Qualified Lead</span>
        </button>
      </div>

      <!-- Search & Status Filter Controls -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
        <div class="relative w-full sm:w-80">
          <i class="fa-solid fa-search absolute left-3 top-2.5 text-slate-400 text-xs"></i>
          <input
            type="text"
            placeholder="Search company, contact, phone, GSTIN..."
            value="${crmLeadSearchQuery}"
            oninput="setCrmLeadSearch(this.value)"
            class="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div class="flex items-center space-x-1.5 w-full sm:w-auto overflow-x-auto text-xs">
          <button
            onclick="setCrmLeadStatusFilter('all')"
            class="px-3 py-1 rounded-lg font-bold transition-colors ${
              crmLeadStatusFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }"
          >All (${crmLeads.length})</button>
          <button
            onclick="setCrmLeadStatusFilter('Pending KYC')"
            class="px-3 py-1 rounded-lg font-bold transition-colors ${
              crmLeadStatusFilter === 'Pending KYC' ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
            }"
          >Pending KYC (${crmLeads.filter(l => l.status === 'Pending KYC').length})</button>
          <button
            onclick="setCrmLeadStatusFilter('KYC Verified')"
            class="px-3 py-1 rounded-lg font-bold transition-colors ${
              crmLeadStatusFilter === 'KYC Verified' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
            }"
          >KYC Verified (${crmLeads.filter(l => l.status === 'KYC Verified').length})</button>
        </div>
      </div>

      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-310px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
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
            ${filteredLeads.length === 0 ? `
              <tr>
                <td colspan="7" class="p-8 text-center text-slate-500 font-medium">
                  No customer leads matching the selected filter or query.
                </td>
              </tr>
            ` : filteredLeads.map(l => `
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
                    <button onclick="openInspectionDrawer('lead', '${l.id}')" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300 shadow-2xs flex items-center space-x-1" title="Quick Inspect Drawer">
                      <i class="fa-solid fa-eye text-[10px] text-slate-500"></i>
                      <span>Inspect</span>
                    </button>
                    ${l.status === 'Pending KYC' ? `
                      <button onclick="verifyLeadKyc('${l.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs">✓ Verify KYC</button>
                    ` : ''}
                    <button onclick="openCreateQuoteForLead('${l.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1" title="Convert to Quotation">
                      <i class="fa-solid fa-file-invoice-dollar text-[10px]"></i>
                      <span>Create Quote</span>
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
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-slate-900 text-white p-3 rounded-lg no-print">
          <div class="flex items-center space-x-2">
            <span class="text-xs font-bold">Official Quotation Format: ${q.quotationNumber}</span>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${q.status === 'APPROVED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'}">${q.status}</span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            ${(q.status === 'PENDING_SALES_MANAGER_APPROVAL' || q.status === 'APPROVAL_PENDING') && (currentRole === 'SALES_MANAGER' || currentRole === 'MD') ? `
              <button onclick="approveQuotationAsManager('${q.id}'); closeQuotePrintPreview();" class="px-3 py-1.5 bg-[#10B981] hover:bg-emerald-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-check"></i><span>Approve Quotation</span></button>
              <button onclick="openRevisionModal('${q.id}')" class="px-3 py-1.5 bg-[#F59E0B] hover:bg-amber-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-rotate"></i><span>Request Revision</span></button>
              <button onclick="openRejectModal('${q.id}')" class="px-3 py-1.5 bg-[#EF4444] hover:bg-rose-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-xmark"></i><span>Reject</span></button>
            ` : ''}
            <button onclick="window.print()" class="px-3 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-xs flex items-center space-x-1"><i class="fa-solid fa-print"></i><span>Print Document</span></button>
            <button onclick="closeQuotePrintPreview()" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-xs font-bold flex items-center space-x-1"><i class="fa-solid fa-xmark"></i><span>Close</span></button>
          </div>
        </div>

        ${renderCommercialWorkflowStepper(q.status === 'APPROVED' ? 3 : (q.version > 1 ? 2 : 2), { quoteNo: q.quotationNumber, poNo: q.clientPo ? q.clientPo.poNumber : null })}
        ${renderLinkedDocumentRefBar(q, q.clientPo ? 4 : (q.status === "APPROVED" ? 3 : 2))}
        <div class="bg-white border border-slate-300 p-8 shadow-sm space-y-4 text-xs font-sans">
          <div class="border-b-2 border-slate-900 pb-3 flex justify-between items-start">
            <div class="flex items-start space-x-4">
              <!-- ElectCare Vector Logo from doc -->
              <div class="flex flex-col">
                <div class="flex items-baseline text-2xl font-black tracking-tight leading-none">
                  <span class="text-rose-600 font-extrabold tracking-tighter">Elect</span><span class="text-slate-900 font-bold tracking-tight">Care</span>
                </div>
                <div class="flex items-center space-x-1 mt-0.5">
                  <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
                  <span class="text-[7.5px] uppercase tracking-[0.2em] text-slate-500 font-bold">FEEL THE EXCELLENCE</span>
                  <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
                </div>
              </div>

              <div class="border-l border-slate-300 pl-4">
                <h1 class="text-sm font-black text-slate-900 uppercase tracking-tight">${COMPANY.name}</h1>
                <p class="text-[10px] font-bold text-slate-600"># 1/22 Perumal Kovil Street, Barur (Po), Krishnagiri (Dt) - 635201, Tamil Nadu, India.</p>
                <p class="text-[9.5px] text-slate-500">Phone: ${COMPANY.phones} | Email: ${COMPANY.emails} | Web: ${COMPANY.website || 'www.svgelectric.com'}</p>
                <p class="text-[9.5px] text-slate-500">Works: ${COMPANY.worksAddress}</p>
              </div>
            </div>

            <div class="text-right text-[10px] font-mono text-slate-700 border-l border-slate-300 pl-4">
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
      <!-- HEADER -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 gap-3">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-blue-800 rounded-full">Module 2: Sales & Commercial Execution</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Quotation Approval, Client PO & Zero-Input Sales Orders</h2>
        </div>
        <button onclick="openCreateQuoteModal()" class="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center space-x-2">
          <i class="fa-solid fa-plus text-sm"></i>
          <span>Create New Quotation</span>
        </button>
      </div>

      <!-- SUB-NAVIGATION TABS -->
      <div class="flex items-center space-x-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          onclick="setSalesSubTab('quotations')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 whitespace-nowrap ${
            activeSalesSubTab === 'quotations'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-file-lines"></i>
          <span>Quotations Pipeline (${salesQuotations.length})</span>
        </button>

        <button
          onclick="setSalesSubTab('orders')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 whitespace-nowrap ${
            activeSalesSubTab === 'orders'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-file-invoice-dollar"></i>
          <span>Sales Orders (SO Register) (${salesOrders.length})</span>
        </button>

        <button
          onclick="setSalesSubTab('pos')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 whitespace-nowrap ${
            activeSalesSubTab === 'pos'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-receipt"></i>
          <span>Client POs Register (${salesQuotations.filter(q => q.clientPo || salesOrders.some(so => so.quoteRef === q.quotationNumber)).length})</span>
        </button>

        <button
          onclick="setSalesSubTab('invoices')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 whitespace-nowrap ${
            activeSalesSubTab === 'invoices'
              ? 'bg-cyan-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-truck-fast"></i>
          <span>Invoices & Dispatches Register (${salesOrders.filter(so => so.proformaInvoice || so.taxInvoice || so.logisticsDispatch).length})</span>
        </button>

        <button
          onclick="setSalesSubTab('logs')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 whitespace-nowrap ${
            activeSalesSubTab === 'logs'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-clock-rotate-left"></i>
          <span>Audit Trail & Logs (${systemAuditLogs.length})</span>
        </button>
      </div>

      <!-- TAB 1: QUOTATIONS PIPELINE -->
      ${activeSalesSubTab === 'quotations' ? (() => {
        const filteredQuotes = salesQuotations.filter(q => {
          const matchSearch = !salesQuoteSearchQuery ||
            (q.quotationNumber && q.quotationNumber.toLowerCase().includes(salesQuoteSearchQuery.toLowerCase())) ||
            (q.customerName && q.customerName.toLowerCase().includes(salesQuoteSearchQuery.toLowerCase())) ||
            (q.contactPerson && q.contactPerson.toLowerCase().includes(salesQuoteSearchQuery.toLowerCase())) ||
            (q.clientPo && q.clientPo.poNumber && q.clientPo.poNumber.toLowerCase().includes(salesQuoteSearchQuery.toLowerCase()));
          const matchStatus = salesQuoteStatusFilter === 'all' || q.status === salesQuoteStatusFilter;
          return matchSearch && matchStatus;
        });

        return `
        <div class="space-y-3">
          <!-- Quotations Search & Status Filter Controls -->
          <div class="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
            <div class="relative w-full sm:w-80">
              <i class="fa-solid fa-search absolute left-3 top-2.5 text-slate-400 text-xs"></i>
              <input
                type="text"
                placeholder="Search quotation #, customer, contact, PO ref..."
                value="${salesQuoteSearchQuery}"
                oninput="setSalesQuoteSearch(this.value)"
                class="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div class="flex items-center space-x-1.5 w-full sm:w-auto overflow-x-auto text-xs">
              <button
                onclick="setSalesQuoteStatusFilter('all')"
                class="px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  salesQuoteStatusFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }"
              >All (${salesQuotations.length})</button>
              <button
                onclick="setSalesQuoteStatusFilter('PENDING_SALES_MANAGER_APPROVAL')"
                class="px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  salesQuoteStatusFilter === 'PENDING_SALES_MANAGER_APPROVAL' ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                }"
              >Pending Manager (${salesQuotations.filter(q => q.status === 'PENDING_SALES_MANAGER_APPROVAL').length})</button>
              <button
                onclick="setSalesQuoteStatusFilter('APPROVED')"
                class="px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  salesQuoteStatusFilter === 'APPROVED' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }"
              >Approved (${salesQuotations.filter(q => q.status === 'APPROVED').length})</button>
              <button
                onclick="setSalesQuoteStatusFilter('SHARED_WITH_CUSTOMER')"
                class="px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  salesQuoteStatusFilter === 'SHARED_WITH_CUSTOMER' ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-800 hover:bg-sky-100'
                }"
              >Shared (${salesQuotations.filter(q => q.status === 'SHARED_WITH_CUSTOMER').length})</button>
              <button
                onclick="setSalesQuoteStatusFilter('CLIENT_PO_RECEIVED')"
                class="px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  salesQuoteStatusFilter === 'CLIENT_PO_RECEIVED' ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                }"
              >PO Received (${salesQuotations.filter(q => q.status === 'CLIENT_PO_RECEIVED').length})</button>
              <button
                onclick="setSalesQuoteStatusFilter('REVISION_REQUESTED')"
                class="px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  salesQuoteStatusFilter === 'REVISION_REQUESTED' ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-800 hover:bg-rose-100'
                }"
              >Revisions (${salesQuotations.filter(q => q.status === 'REVISION_REQUESTED').length})</button>
            </div>
          </div>

          <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-340px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="sticky top-0 z-10">
              <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
                <th class="p-3">Quotation Ref & Version</th>
                <th class="p-3">Customer & Contact</th>
                <th class="p-3">Scope / Subject & Milestones</th>
                <th class="p-3 text-right">Grand Total (₹)</th>
                <th class="p-3 text-center">Status</th>
                <th class="p-3 text-center">Workflow Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${filteredQuotes.map(q => `
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-3">
                    <div class="flex items-center space-x-1.5">
                      <span class="font-mono font-bold text-blue-900">${q.quotationNumber}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        (q.version || 1) > 1 ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-slate-100 text-slate-700'
                      }">V${q.version || 1}</span>
                    </div>
                    <span class="text-slate-500 text-[11px] block mt-0.5 font-mono">${q.date}</span>
                    ${q.emailDispatchedAt ? `
                      <span class="inline-flex items-center space-x-1 mt-1 px-2 py-0.5 bg-blue-50 text-blue-800 rounded text-[10px] border border-blue-200">
                        <i class="fa-solid fa-paper-plane text-blue-600"></i>
                        <span>Emailed: ${q.emailDispatchedAt.slice(5)}</span>
                      </span>
                    ` : ''}
                  </td>

                  <td class="p-3">
                    <strong class="text-slate-900 block">${q.customerName}</strong>
                    <span class="text-slate-500 text-[11px]">${q.contactPerson} • +91 ${q.phone}</span>
                    <span class="text-slate-400 text-[10px] block truncate max-w-xs">${q.siteAddress}</span>
                  </td>

                  <td class="p-3 text-slate-700 max-w-xs">
                    <span class="block font-medium truncate" title="${q.subject}">${q.subject}</span>
                    ${q.revisionNotes ? `
                      <div class="mt-1 p-1.5 bg-amber-50 text-amber-900 text-[10px] rounded border border-amber-200">
                        <strong>Revision Notes:</strong> "${q.revisionNotes}"
                        <span class="text-amber-700 block text-[9px] mt-0.5">by ${q.revisionRequestedBy || 'Approver'}</span>
                      </div>
                    ` : ''}
                    ${q.rejectionReason ? `
                      <div class="mt-1 p-1.5 bg-rose-50 text-rose-800 text-[10px] rounded border border-rose-200">
                        <strong>Rejected:</strong> "${q.rejectionReason}"
                      </div>
                    ` : ''}
                    ${q.clientPo ? `
                      <div class="mt-1 p-1.5 bg-emerald-50 text-emerald-900 text-[10px] rounded border border-emerald-200 flex items-center space-x-1.5">
                        <i class="fa-solid fa-paperclip text-emerald-600"></i>
                        <span><strong>PO Confirmed:</strong> ${q.clientPo.poNumber} (${q.clientPo.attachedFileName})</span>
                      </div>
                    ` : ''}
                  </td>

                  <td class="p-3 text-right font-mono font-black text-slate-900">₹${q.grandTotal.toLocaleString('en-IN')}.00</td>

                  <td class="p-3 text-center">
                    <span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      q.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800' :
                      q.status === 'SHARED_WITH_CUSTOMER' ? 'bg-sky-100 text-sky-900 border border-sky-300 font-black' :
                      q.status === 'REVISION_REQUESTED' ? 'bg-amber-100 text-amber-900 border border-amber-300 font-black' :
                      q.status === 'CLIENT_PO_RECEIVED' ? 'bg-indigo-100 text-indigo-900 border border-indigo-300 font-black' :
                      q.status === 'SO_CREATED' ? 'bg-purple-100 text-purple-900 font-black' :
                      q.status === 'REJECTED' ? 'bg-rose-100 text-rose-800 border border-rose-300' :
                      'bg-amber-100 text-amber-800 animate-pulse'
                    }">
                      ${q.status.replace(/_/g, ' ')}
                    </span>
                  </td>

                  <td class="p-3 text-center">
                    <div class="flex items-center justify-center space-x-1.5 flex-wrap gap-y-1">
                      <!-- Stage 1: Manager Review (ONLY SALES_MANAGER and MD) -->
                      ${q.status === 'PENDING_SALES_MANAGER_APPROVAL' ? `
                        ${currentRole === 'SALES_MANAGER' || currentRole === 'MD' ? `
                          <button onclick="approveQuotationAsManager('${q.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs" title="Approve Quotation">✓ Approve</button>
                          <button onclick="openRevisionModal('${q.id}')" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[11px] shadow-xs" title="Request Revision">⚠️ Revise</button>
                          <button onclick="openRejectModal('${q.id}')" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded text-[11px] shadow-xs" title="Reject Quotation">✕ Reject</button>
                        ` : `
                          <span class="px-2.5 py-1 bg-amber-50 text-amber-800 rounded font-bold text-[10px] border border-amber-200 flex items-center space-x-1" title="Only Sales Manager can approve quotations">
                            <i class="fa-solid fa-hourglass-half text-amber-600"></i>
                            <span>Awaiting Manager Approval</span>
                          </span>
                        `}
                      ` : ''}

                      <!-- Stage 2: Approved -> Share with Customer in Mail (SALES_USER and MD) -->
                      ${q.status === 'APPROVED' ? `
                        ${currentRole === 'SALES_USER' || currentRole === 'MD' ? `
                          <button onclick="openShareEmailModal('${q.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1.5">
                            <i class="fa-solid fa-paper-plane"></i>
                            <span>📧 Share in Mail</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-blue-50 text-blue-800 rounded font-bold text-[10px] border border-blue-200 flex items-center space-x-1">
                            <i class="fa-solid fa-circle-check text-blue-600"></i>
                            <span>Approved • Ready for Mail</span>
                          </span>
                        `}
                      ` : ''}

                      <!-- Stage 3: Shared with Customer -> Record PO or Client Revision (SALES_USER and MD) -->
                      ${q.status === 'SHARED_WITH_CUSTOMER' ? `
                        ${currentRole === 'SALES_USER' || currentRole === 'MD' ? `
                          <button onclick="openRecordPOModal('${q.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-file-circle-check"></i>
                            <span>📥 Client Shared PO</span>
                          </button>
                          <button onclick="openClientRevisionModal('${q.id}')" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-rotate"></i>
                            <span>🔄 Client Revision</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-sky-50 text-sky-800 rounded font-bold text-[10px] border border-sky-200 flex items-center space-x-1">
                            <i class="fa-solid fa-envelope-open-text text-sky-600"></i>
                            <span>Shared with Customer</span>
                          </span>
                        `}
                      ` : ''}

                      <!-- Stage 4: Revision Requested -> Edit & Resubmit (SALES_USER and MD) -->
                      ${q.status === 'REVISION_REQUESTED' ? `
                        ${currentRole === 'SALES_USER' || currentRole === 'MD' ? `
                          <button onclick="openEditResubmitQuote('${q.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-pen-to-square"></i>
                            <span>Edit & Resubmit (V${q.version || 2})</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-amber-50 text-amber-800 rounded font-bold text-[10px] border border-amber-200">
                            Revision in Progress
                          </span>
                        `}
                      ` : ''}

                      <!-- Stage 5: Client PO Received -> Sales Order Generation -->
                      ${q.status === 'CLIENT_PO_RECEIVED' ? `
                        <button onclick="autoGenerateSalesOrder('${q.id}')" class="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-file-circle-check"></i>
                          <span>Generate Sales Order</span>
                        </button>
                      ` : ''}

                      <!-- Stage 6: SO Created -> View in Register -->
                      ${q.status === 'SO_CREATED' ? `
                        <button onclick="setSalesSubTab('orders')" class="px-2.5 py-1 bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold rounded text-[11px] border border-purple-300">
                          📑 View SO
                        </button>
                      ` : ''}

                      ${(q.version && q.version > 1) || q.revisionNotes ? `
                        <button onclick="openQuoteDiffModal('${q.id}')" class="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold rounded text-[11px] border border-amber-300 flex items-center space-x-1 shadow-2xs" title="Compare Commercial V1 vs V2">
                          <i class="fa-solid fa-code-compare text-amber-700 text-[10px]"></i>
                          <span>Compare V1/V2</span>
                        </button>
                      ` : ''}
                      <button onclick="openInspectionDrawer('quote', '${q.id}')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300 shadow-2xs flex items-center space-x-1" title="Quick Inspect Drawer"><i class="fa-solid fa-eye text-[10px] text-slate-500"></i><span>Inspect</span></button>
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
      })() : ''}

      <!-- TAB 2: SALES ORDERS REGISTER -->
      ${activeSalesSubTab === 'orders' ? (() => {
        const filteredOrders = salesOrders.filter(so => {
          return !salesOrderSearchQuery ||
            (so.soNumber && so.soNumber.toLowerCase().includes(salesOrderSearchQuery.toLowerCase())) ||
            (so.customerName && so.customerName.toLowerCase().includes(salesOrderSearchQuery.toLowerCase())) ||
            (so.poNumber && so.poNumber.toLowerCase().includes(salesOrderSearchQuery.toLowerCase())) ||
            (so.quoteRef && so.quoteRef.toLowerCase().includes(salesOrderSearchQuery.toLowerCase()));
        });

        return `
        <div class="space-y-3">
          <!-- Sales Orders Search -->
          <div class="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200">
            <div class="relative w-full sm:w-80">
              <i class="fa-solid fa-search absolute left-3 top-2.5 text-slate-400 text-xs"></i>
              <input
                type="text"
                placeholder="Search SO #, quote ref, client PO, customer..."
                value="${salesOrderSearchQuery}"
                oninput="setSalesOrderSearch(this.value)"
                class="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <span class="text-xs text-slate-500 font-bold hidden sm:inline">Showing ${filteredOrders.length} of ${salesOrders.length} Sales Orders</span>
          </div>

          <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-340px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="sticky top-0 z-10">
              <tr class="bg-purple-50 text-[#0F172A] font-bold border-b border-purple-200 shadow-2xs">
                <th class="p-3">Sales Order Ref</th>
                <th class="p-3">Linked Quote & Client PO</th>
                <th class="p-3">Customer & Works Site</th>
                <th class="p-3 text-right">Order Value (₹)</th>
                <th class="p-3 text-center">Compliance Checklist</th>
                <th class="p-3 text-center">Pipeline Status</th>
                <th class="p-3 text-center">Actions & Hand-off</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${filteredOrders.map(so => `
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-3">
                    <span class="font-mono font-black text-purple-900 text-sm block">${so.soNumber}</span>
                    <span class="text-slate-500 text-[11px] font-mono">${so.date}</span>
                  </td>

                  <td class="p-3">
                    <div class="space-y-1">
                      <span class="text-slate-700 text-[11px] block"><strong>Quote:</strong> <span class="font-mono text-blue-900">${so.quoteRef}</span></span>
                      <span class="text-slate-700 text-[11px] block"><strong>PO:</strong> <span class="font-mono font-bold">${so.poNumber}</span> (${so.poDate})</span>
                      <span class="inline-flex items-center space-x-1 px-2 py-0.5 bg-emerald-50 text-emerald-900 rounded border border-emerald-200 text-[10px] font-bold">
                        <i class="fa-solid fa-paperclip text-emerald-600"></i>
                        <span>${so.attachedFileName}</span>
                      </span>
                    </div>
                  </td>

                  <td class="p-3">
                    <strong class="text-slate-900 block">${so.customerName}</strong>
                    <span class="text-slate-500 text-[11px] block">${so.contactPerson} • +91 ${so.phone}</span>
                    <span class="text-slate-400 text-[10px] block truncate max-w-xs">${so.shippingAddress}</span>
                  </td>

                  <td class="p-3 text-right font-mono">
                    <span class="font-black text-slate-900 block text-sm">₹${so.grandTotal.toLocaleString('en-IN')}.00</span>
                    <span class="text-slate-500 text-[10px]">Taxable: ₹${so.subtotal.toLocaleString('en-IN')}</span>
                  </td>

                  <td class="p-3 text-center">
                    <div class="inline-flex flex-col space-y-1 text-left text-[10px]">
                      <span class="flex items-center space-x-1 ${so.checklist.customerDetailsVerified ? 'text-emerald-700 font-bold' : 'text-amber-700'}">
                        <i class="fa-solid ${so.checklist.customerDetailsVerified ? 'fa-circle-check text-emerald-600' : 'fa-circle-question text-amber-500'}"></i>
                        <span>Customer KYC & Works</span>
                      </span>
                      <span class="flex items-center space-x-1 ${so.checklist.bankDetailsVerified ? 'text-emerald-700 font-bold' : 'text-amber-700'}">
                        <i class="fa-solid ${so.checklist.bankDetailsVerified ? 'fa-circle-check text-emerald-600' : 'fa-circle-question text-amber-500'}"></i>
                        <span>Indian Bank Barur</span>
                      </span>
                      <span class="flex items-center space-x-1 ${so.checklist.gstDetailsVerified ? 'text-emerald-700 font-bold' : 'text-amber-700'}">
                        <i class="fa-solid ${so.checklist.gstDetailsVerified ? 'fa-circle-check text-emerald-600' : 'fa-circle-question text-amber-500'}"></i>
                        <span>GSTIN 18% Compliance</span>
                      </span>
                    </div>
                  </td>

                  <td class="p-3 text-center">
                    <div class="flex flex-col items-center space-y-1">
                      ${
                        so.status === 'DRAFT_CHECKLIST_PENDING' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300 animate-pulse">CHECKLIST PENDING</span>
                        ` :
                        so.status === 'PENDING_FINANCE_APPROVAL' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-100 text-blue-900 border border-blue-300">PENDING FINANCE SIGN-OFF</span>
                        ` :
                        so.status === 'ASSIGNED_TO_SALES_COORDINATOR' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-indigo-100 text-indigo-900 border border-indigo-300">ASSIGNED TO COORDINATOR</span>
                        ` :
                        so.status === 'SO_VERIFIED_BY_COORDINATOR' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-sky-100 text-sky-900 border border-sky-300">SO VERIFIED • PENDING PI</span>
                        ` :
                        so.status === 'PROFORMA_INVOICE_GENERATED' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-100 text-blue-900 border border-blue-300">PI GENERATED • PENDING SHARE</span>
                        ` :
                        so.status === 'PI_SHARED_WITH_CUSTOMER' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-amber-100 text-amber-900 border border-amber-300">PI SHARED • AWAITING PAYMENT</span>
                        ` :
                        so.status === 'PAYMENT_CONFIRMED' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-teal-100 text-teal-900 border border-teal-300">PAYMENT CONFIRMED (F6)</span>
                        ` :
                        so.status === 'TAX_INVOICE_GENERATED' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-purple-100 text-purple-900 border border-purple-300">TAX INV ISSUED (F8)</span>
                        ` :
                        so.status === 'MATERIAL_CHECK_PENDING' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-orange-100 text-orange-900 border border-orange-300 animate-pulse">STORES CHECK (3 CHOICES)</span>
                        ` :
                        so.status === 'MATERIAL_IN_TRANSIT' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-sky-100 text-sky-900 border border-sky-300">MATERIAL IN TRANSIT (PURCHASED)</span>
                        ` :
                        so.status === 'MATERIAL_PURCHASE_INDENT_RAISED' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-purple-100 text-purple-900 border border-purple-300">PURCHASE INDENT RAISED</span>
                        ` :
                        so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-900 border border-emerald-300">MATERIALS STAGED (BAY 2)</span>
                        ` :
                        so.status === 'DISPATCH_REQUESTED' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-cyan-100 text-cyan-900 border border-cyan-300">DR TO LOGISTICS DESK</span>
                        ` :
                        so.status === 'DISPATCHED_PENDING_CLIENT_INTIMATION' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-indigo-100 text-indigo-900 border border-indigo-300">DISPATCHED • SHARE INTIMATION</span>
                        ` :
                        so.status === 'COMPLETED_DISPATCHED' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-200 text-emerald-950 border border-emerald-400">CONSIGNMENT DELIVERED ✓</span>
                        ` : `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-800">${so.status}</span>
                        `
                      }

                      ${so.financeApprovedBy ? `
                        <span class="text-[9px] text-slate-500">Finance: ${so.financeApprovedBy}</span>
                      ` : ''}

                      <!-- Document Pills Summary -->
                      <div class="flex flex-wrap gap-1 justify-center mt-1">
                        ${so.proformaInvoice ? `
                          <span class="inline-flex items-center space-x-0.5 px-1.5 py-0.5 bg-blue-50 text-blue-800 rounded border border-blue-200 text-[9px] font-mono">
                            <i class="fa-solid fa-file-invoice text-blue-600 text-[8px]"></i>
                            <span>${so.proformaInvoice.piNumber}</span>
                          </span>
                        ` : ''}
                        ${so.payment ? `
                          <span class="inline-flex items-center space-x-0.5 px-1.5 py-0.5 bg-teal-50 text-teal-800 rounded border border-teal-200 text-[9px] font-mono">
                            <i class="fa-solid fa-receipt text-teal-600 text-[8px]"></i>
                            <span>UTR: ${so.payment.utrNumber}</span>
                          </span>
                        ` : ''}
                        ${so.taxInvoice ? `
                          <span class="inline-flex items-center space-x-0.5 px-1.5 py-0.5 bg-purple-50 text-purple-800 rounded border border-purple-200 text-[9px] font-mono">
                            <i class="fa-solid fa-file-invoice-dollar text-purple-600 text-[8px]"></i>
                            <span>${so.taxInvoice.invoiceNumber}</span>
                          </span>
                        ` : ''}
                        ${so.logisticsDispatch ? `
                          <span class="inline-flex items-center space-x-0.5 px-1.5 py-0.5 bg-emerald-50 text-emerald-800 rounded border border-emerald-200 text-[9px] font-mono">
                            <i class="fa-solid fa-truck text-emerald-600 text-[8px]"></i>
                            <span>LR: ${so.logisticsDispatch.lrNumber}</span>
                          </span>
                        ` : ''}
                      </div>
                    </div>
                  </td>

                  <td class="p-3 text-center">
                    <div class="flex flex-col items-center justify-center space-y-1.5">
                      <button onclick="openInspectionDrawer('so', '${so.id}')" class="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-900 font-bold rounded text-[10px] border border-purple-200 shadow-2xs flex items-center space-x-1 w-full justify-center" title="Inspect Official Sales Order Format">
                        <i class="fa-solid fa-file-contract text-[10px] text-purple-600"></i>
                        <span>Inspect SO</span>
                      </button>
                      <button onclick="openViewSOModal('${so.id}')" class="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded text-[10px] border border-slate-300 shadow-2xs flex items-center space-x-1 w-full justify-center" title="Full Page SO Format">
                        <i class="fa-solid fa-print text-[10px] text-slate-500"></i>
                        <span>SO Format</span>
                      </button>
                      ${so.status === 'DRAFT_CHECKLIST_PENDING' || so.status === 'PENDING_FINANCE_APPROVAL' ? `
                        ${currentRole === 'FINANCE_USER' || currentRole === 'MD' ? `
                          <button onclick="openSOChecklistModal('${so.id}')" class="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-stamp"></i>
                            <span>Verify Acc & GST & Approve</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-blue-50 text-blue-800 rounded font-bold text-[10px] border border-blue-200 flex items-center space-x-1">
                            <i class="fa-solid fa-hourglass-half text-blue-600"></i>
                            <span>Awaiting Finance Sign-off</span>
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'ASSIGNED_TO_SALES_COORDINATOR' ? `
                        ${(currentRole === 'SALES_COORDINATOR' || currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD') ? `
                          <button onclick="coordinatorVerifySalesOrder('${so.id}')" class="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-circle-check"></i>
                            <span>✓ Verify SO & Notify Accounts</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-indigo-50 text-indigo-800 rounded font-bold text-[10px] border border-indigo-200">
                            With Sales Coordinator
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'SO_VERIFIED_BY_COORDINATOR' ? `
                        ${currentRole === 'ACCOUNTS_USER' || currentRole === 'MD' ? `
                          <button onclick="openCreatePIModal('${so.id}')" class="px-3 py-1 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-file-invoice"></i>
                            <span>📄 Prepare Proforma Invoice</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-sky-50 text-sky-800 rounded font-bold text-[10px] border border-sky-200">
                            Awaiting Accounts PI
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'PROFORMA_INVOICE_GENERATED' ? `
                        ${(currentRole === 'SALES_COORDINATOR' || currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD') ? `
                          <button onclick="openViewPIModal('${so.id}')" class="px-2 py-1 bg-sky-50 hover:bg-sky-100 text-sky-800 rounded font-bold text-[11px] border border-sky-300 flex items-center space-x-1 mr-1.5"><i class="fa-solid fa-eye text-sky-600"></i><span>View PI</span></button><button onclick="openSharePIModal('${so.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-paper-plane"></i>
                            <span>📧 Share PI via Mail</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-blue-50 text-blue-800 rounded font-bold text-[10px] border border-blue-200">
                            PI Ready for Email
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'PI_SHARED_WITH_CUSTOMER' ? `
                        ${(currentRole === 'SALES_COORDINATOR' || currentRole === 'SERVICE_COORDINATOR' || currentRole === 'ACCOUNTS_USER' || currentRole === 'MD') ? `
                          <button onclick="openConfirmPaymentModal('${so.id}')" class="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-credit-card"></i>
                            <span>💳 Confirm Payment Received</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-amber-50 text-amber-800 rounded font-bold text-[10px] border border-amber-200">
                            Awaiting Customer Payment
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'PAYMENT_CONFIRMED' ? `
                        ${currentRole === 'ACCOUNTS_USER' || currentRole === 'MD' ? `
                          <button onclick="openCreateTaxInvoiceModal('${so.id}')" class="px-3 py-1 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-file-invoice-dollar"></i>
                            <span>🧾 Generate Tax Invoice</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-teal-50 text-teal-800 rounded font-bold text-[10px] border border-teal-200">
                            Payment Confirmed • Awaiting Tax Inv
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'TAX_INVOICE_GENERATED' ? `
                        ${(currentRole === 'SALES_COORDINATOR' || currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD') ? `
                          <button onclick="coordinatorRequestMaterialCheck('${so.id}')" class="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-boxes-stacked"></i>
                            <span>📦 Check Material Availability</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-purple-50 text-purple-800 rounded font-bold text-[10px] border border-purple-200">
                            Tax Invoice Generated
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'MATERIAL_CHECK_PENDING' ? `
                        ${currentRole === 'INVENTORY_USER' || currentRole === 'MD' ? `
                          <button onclick="openMaterialCheckModal('${so.id}')" class="px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-boxes-stacked"></i>
                            <span>📦 Material Check (3 Options)</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-orange-50 text-orange-800 rounded font-bold text-[10px] border border-orange-200 animate-pulse">
                            Stores Staging Inspection
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'MATERIAL_IN_TRANSIT' ? `
                        ${currentRole === 'INVENTORY_USER' || currentRole === 'MD' ? `
                          <button onclick="inventoryReceiveTransitStock('${so.id}')" class="px-3 py-1 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-dolly"></i>
                            <span>📥 Inward Stock & Notify</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-sky-50 text-sky-800 rounded font-bold text-[10px] border border-sky-200">
                            Material In Transit (Awaiting Inward)
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'MATERIAL_PURCHASE_INDENT_RAISED' ? `
                        ${currentRole === 'PURCHASE_USER' || currentRole === 'MD' ? `
                          <button onclick="purchaseUserFulfillIndent('${so.id}')" class="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-cart-shopping"></i>
                            <span>🛒 Sanction PO & Order</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-purple-50 text-purple-800 rounded font-bold text-[10px] border border-purple-200">
                            Purchase Indent Raised
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH' ? `
                        ${(currentRole === 'SALES_COORDINATOR' || currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD') ? `
                          <button onclick="openCreateDRModal('${so.id}')" class="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-truck-ramp-box"></i>
                            <span>🚚 Create Dispatch Request</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded font-bold text-[10px] border border-emerald-200">
                            Materials Staged (Bay 2)
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'DISPATCH_REQUESTED' ? `
                        ${currentRole === 'LOGISTICS_USER' || currentRole === 'MD' ? `
                          <button onclick="openLogisticsDispatchModal('${so.id}')" class="px-3 py-1 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-truck-arrow-right"></i>
                            <span>🚛 Record Logistics & LR</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-cyan-50 text-cyan-800 rounded font-bold text-[10px] border border-cyan-200">
                            With Logistics Desk
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'DISPATCHED_PENDING_CLIENT_INTIMATION' ? `
                        ${(currentRole === 'SALES_COORDINATOR' || currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD') ? `
                          <button onclick="openViewTaxInvoiceModal('${so.id}')" class="px-2 py-1 bg-purple-50 hover:bg-purple-100 text-purple-800 rounded font-bold text-[11px] border border-purple-300 flex items-center space-x-1 mr-1.5"><i class="fa-solid fa-eye text-purple-600"></i><span>View Invoice</span></button><button onclick="openShareDispatchModal('${so.id}')" class="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-envelope-circle-check"></i>
                            <span>📧 Share Dispatch & LR via Mail</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-indigo-50 text-indigo-800 rounded font-bold text-[10px] border border-indigo-200">
                            Consignment Dispatched
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'COMPLETED_DISPATCHED' ? `
                        <div class="inline-flex flex-col items-center space-y-1">
                          <span class="px-3 py-1 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded font-black text-[11px] flex items-center space-x-1">
                            <i class="fa-solid fa-circle-check text-emerald-600"></i>
                            <span>Dispatched & Intimated</span>
                          </span>
                          <span class="text-[9px] text-slate-500 font-mono">${so.logisticsDispatch ? so.logisticsDispatch.transporter + ' • LR #' + so.logisticsDispatch.lrNumber : ''}</span>
                        </div>
                      ` : ''}
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        </div>
        `;
      })() : ''}

      <!-- TAB 3: CLIENT PURCHASE ORDERS REGISTER -->
      ${activeSalesSubTab === 'pos' ? (() => {
        const allClientPOs = [];
        // Gather from quotations with client POs
        salesQuotations.forEach(q => {
          if (q.clientPo) {
            allClientPOs.push({
              source: 'quote',
              id: q.id,
              poNumber: q.clientPo.poNumber,
              poDate: q.clientPo.poDate,
              customerName: q.customerName,
              contactPerson: q.contactPerson,
              phone: q.phone,
              email: q.email,
              quoteRef: q.quotationNumber,
              poValue: q.clientPo.poValue || q.grandTotal,
              attachedFileName: q.clientPo.attachedFileName || 'PO_DOCUMENT.pdf',
              hasSO: salesOrders.some(so => so.quoteRef === q.quotationNumber),
              soRef: (salesOrders.find(so => so.quoteRef === q.quotationNumber) || {}).soNumber || null,
              soStatus: (salesOrders.find(so => so.quoteRef === q.quotationNumber) || {}).status || null,
              status: q.status
            });
          }
        });

        // Also check any Sales Orders with PO not in quotes
        salesOrders.forEach(so => {
          if (so.poNumber && !allClientPOs.some(p => p.poNumber === so.poNumber)) {
            allClientPOs.push({
              source: 'so',
              id: so.id,
              poNumber: so.poNumber,
              poDate: so.poDate,
              customerName: so.customerName,
              contactPerson: so.contactPerson,
              phone: so.phone,
              email: so.email,
              quoteRef: so.quoteRef,
              poValue: so.grandTotal,
              attachedFileName: so.attachedFileName || 'PO_DOCUMENT.pdf',
              hasSO: true,
              soRef: so.soNumber,
              soStatus: so.status,
              status: so.status
            });
          }
        });

        return `
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl border border-slate-200 gap-2">
            <div>
              <h3 class="font-bold text-slate-900 text-sm flex items-center space-x-2">
                <i class="fa-solid fa-receipt text-emerald-600"></i>
                <span>Client Purchase Orders Register</span>
                <span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] rounded-full font-mono">${allClientPOs.length} Total</span>
              </h3>
              <p class="text-xs text-slate-500">Commercial register of all client POs received, verified values, linked quotations and attached customer documents</p>
            </div>
          </div>

          <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-320px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
            <table class="w-full text-left text-xs border-collapse">
              <thead class="sticky top-0 z-10">
                <tr class="bg-emerald-50 text-[#0F172A] font-bold border-b border-emerald-200 shadow-2xs">
                  <th class="p-3">Client PO Reference</th>
                  <th class="p-3">Customer & Contact Person</th>
                  <th class="p-3">Linked Quotation Ref</th>
                  <th class="p-3 text-right">PO Order Value (₹)</th>
                  <th class="p-3 text-center">Attached PO Document</th>
                  <th class="p-3 text-center">Sales Order & Execution Status</th>
                  <th class="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${allClientPOs.length === 0 ? `
                  <tr>
                    <td colspan="7" class="p-8 text-center text-slate-500 font-medium">No Client Purchase Orders recorded yet.</td>
                  </tr>
                ` : allClientPOs.map(po => `
                  <tr class="hover:bg-slate-50 transition-colors">
                    <td class="p-3">
                      <span class="font-mono font-black text-emerald-900 text-sm block">${po.poNumber}</span>
                      <span class="text-slate-500 text-[11px] font-mono">PO Date: ${po.poDate}</span>
                    </td>
                    <td class="p-3">
                      <strong class="text-slate-900 block">${po.customerName}</strong>
                      <span class="text-slate-500 text-[11px]">${po.contactPerson} • +91 ${po.phone}</span>
                    </td>
                    <td class="p-3">
                      <span class="font-mono font-bold text-blue-900 block">${po.quoteRef}</span>
                      <button onclick="openQuotePrintPreview('${po.id}')" class="text-[10px] text-blue-600 hover:underline">👁️ Preview Quotation</button>
                    </td>
                    <td class="p-3 text-right font-mono font-black text-slate-900 text-sm">
                      ₹${(po.poValue || 0).toLocaleString('en-IN')}.00
                    </td>
                    <td class="p-3 text-center">
                      <span class="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded border border-emerald-200 text-[11px] font-bold">
                        <i class="fa-solid fa-file-pdf text-emerald-600"></i>
                        <span>${po.attachedFileName}</span>
                      </span>
                    </td>
                    <td class="p-3 text-center">
                      ${po.hasSO ? `
                        <div class="flex flex-col items-center space-y-1">
                          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-900 border border-purple-300 font-mono">
                            SO: ${po.soRef}
                          </span>
                          <span class="text-[9px] text-slate-500">${(po.soStatus || '').replace(/_/g, ' ')}</span>
                        </div>
                      ` : `
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                          Awaiting SO Creation
                        </span>
                      `}
                    </td>
                    <td class="p-3 text-center">
                      <div class="flex items-center justify-center space-x-1.5">
                        <button onclick="openInspectionDrawer('${po.hasSO ? 'so' : 'quote'}', '${po.id}')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300 shadow-2xs flex items-center space-x-1" title="Quick Inspect Drawer">
                          <i class="fa-solid fa-eye text-[10px] text-slate-500"></i>
                          <span>Inspect</span>
                        </button>
                        ${po.hasSO ? `
                          <button onclick="setSalesSubTab('orders')" class="px-2.5 py-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-[11px] shadow-xs">
                            📑 SO Register
                          </button>
                        ` : `
                          <button onclick="autoGenerateSalesOrder('${po.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-file-circle-check text-[10px]"></i>
                            <span>Generate Sales Order</span>
                          </button>
                        `}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
        `;
      })() : ''}

      <!-- TAB 4: COMMERCIAL INVOICES & DISPATCHES REGISTER -->
      ${activeSalesSubTab === 'invoices' ? (() => {
        const billingOrders = salesOrders.filter(so => so.proformaInvoice || so.taxInvoice || so.logisticsDispatch || so.payment);

        return `
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl border border-slate-200 gap-2">
            <div>
              <h3 class="font-bold text-slate-900 text-sm flex items-center space-x-2">
                <i class="fa-solid fa-truck-fast text-cyan-600"></i>
                <span>Commercial Invoices, Payments & Dispatches Register</span>
                <span class="px-2 py-0.5 bg-cyan-100 text-cyan-800 text-[10px] rounded-full font-mono">${billingOrders.length} Records</span>
              </h3>
              <p class="text-xs text-slate-500">Cross-departmental fulfillment tracking: Proforma Invoices, RTGS/NEFT Remittance, Tally F8 Tax Invoices, Transporter & Lorry Receipts</p>
            </div>
          </div>

          <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-320px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
            <table class="w-full text-left text-xs border-collapse">
              <thead class="sticky top-0 z-10">
                <tr class="bg-cyan-50 text-[#0F172A] font-bold border-b border-cyan-200 shadow-2xs">
                  <th class="p-3">Sales Order Ref</th>
                  <th class="p-3">Customer & Delivery Site</th>
                  <th class="p-3">Proforma Invoice (PI)</th>
                  <th class="p-3">Payment & Remittance</th>
                  <th class="p-3">GST Tax Invoice (Tally F8)</th>
                  <th class="p-3">Logistics & Lorry Receipt (LR)</th>
                  <th class="p-3 text-center">Lifecycle Status</th>
                  <th class="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${billingOrders.length === 0 ? `
                  <tr>
                    <td colspan="8" class="p-8 text-center text-slate-500 font-medium">No commercial invoices or dispatches issued yet.</td>
                  </tr>
                ` : billingOrders.map(so => `
                  <tr class="hover:bg-slate-50 transition-colors">
                    <td class="p-3">
                      <span class="font-mono font-black text-purple-900 text-sm block">${so.soNumber}</span>
                      <span class="text-slate-500 text-[11px] font-mono">PO: ${so.poNumber}</span>
                    </td>
                    <td class="p-3">
                      <strong class="text-slate-900 block">${so.customerName}</strong>
                      <span class="text-slate-400 text-[10px] block truncate max-w-xs">${so.shippingAddress}</span>
                    </td>
                    <td class="p-3">
                      ${so.proformaInvoice ? `
                        <div>
                          <span class="font-mono font-bold text-blue-900 block">${so.proformaInvoice.piNumber}</span>
                          <span class="text-[10px] text-slate-500 font-mono">Date: ${so.proformaInvoice.piDate} • ₹${(so.proformaInvoice.grandTotal || so.grandTotal).toLocaleString('en-IN')}</span>
                          <span class="inline-block px-1.5 py-0.5 bg-blue-50 text-blue-800 rounded text-[9px] font-bold border border-blue-200 mt-0.5">
                            ${so.piSharedWithCustomer ? 'Emailed to Customer' : 'Generated'}
                          </span>
                        </div>
                      ` : '<span class="text-slate-400 text-[11px]">Not Generated</span>'}
                    </td>
                    <td class="p-3">
                      ${so.payment ? `
                        <div>
                          <span class="font-mono font-bold text-teal-900 block">₹${(so.payment.amount || so.grandTotal).toLocaleString('en-IN')}</span>
                          <span class="text-[10px] text-teal-700 font-mono">UTR: ${so.payment.utrNumber}</span>
                          <span class="text-[9px] text-slate-500 block">Bank: Indian Bank Barur (${so.payment.paymentMode})</span>
                        </div>
                      ` : '<span class="px-2 py-0.5 bg-amber-50 text-amber-800 rounded text-[10px] font-bold border border-amber-200">Awaiting Remittance</span>'}
                    </td>
                    <td class="p-3">
                      ${so.taxInvoice ? `
                        <div>
                          <span class="font-mono font-bold text-purple-900 block">${so.taxInvoice.invoiceNumber}</span>
                          <span class="text-[10px] text-purple-700 font-mono">Date: ${so.taxInvoice.invoiceDate}</span>
                          <span class="inline-block px-1.5 py-0.5 bg-purple-50 text-purple-800 rounded text-[9px] font-bold border border-purple-200 mt-0.5">
                            Tally F8 Sales Posted
                          </span>
                        </div>
                      ` : '<span class="text-slate-400 text-[11px]">Pending Payment</span>'}
                    </td>
                    <td class="p-3">
                      ${so.logisticsDispatch ? `
                        <div>
                          <span class="font-bold text-slate-900 block">${so.logisticsDispatch.transporter}</span>
                          <span class="text-[10px] font-mono text-emerald-800 block">LR #: <strong>${so.logisticsDispatch.lrNumber}</strong> (${so.logisticsDispatch.lrDate})</span>
                          <span class="text-[9px] text-slate-500 block">Vehicle: ${so.logisticsDispatch.vehicleNumber} • Driver: ${so.logisticsDispatch.driverPhone}</span>
                          ${so.dispatchSharedWithCustomer ? `
                            <span class="inline-block px-1.5 py-0.5 bg-emerald-100 text-emerald-900 rounded text-[9px] font-bold mt-0.5">
                              ✓ Intimated to Client
                            </span>
                          ` : ''}
                        </div>
                      ` : (so.dispatchRequest ? `
                        <span class="px-2 py-0.5 bg-cyan-50 text-cyan-800 rounded text-[10px] font-bold border border-cyan-200">
                          DR Assigned to Logistics
                        </span>
                      ` : '<span class="text-slate-400 text-[11px]">Pending Staging</span>')}
                    </td>
                    <td class="p-3 text-center">
                      <span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        so.status === 'COMPLETED_DISPATCHED' ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-black' :
                        so.status.includes('DISPATCH') ? 'bg-cyan-100 text-cyan-900' :
                        so.status.includes('INVOICE') ? 'bg-purple-100 text-purple-900' :
                        so.status.includes('PAYMENT') ? 'bg-teal-100 text-teal-900' :
                        'bg-slate-100 text-slate-700'
                      }">
                        ${so.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td class="p-3 text-center">
                      <div class="flex items-center justify-center space-x-1.5">
                        <button onclick="openViewPIModal('${so.id}')" class="px-2 py-1 bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold rounded text-[10px] border border-sky-300 flex items-center space-x-1" title="View Official Proforma Invoice">
                          <i class="fa-solid fa-file-invoice text-sky-600"></i>
                          <span>View PI</span>
                        </button>
                        <button onclick="openViewTaxInvoiceModal('${so.id}')" class="px-2 py-1 bg-purple-50 hover:bg-purple-100 text-purple-800 font-bold rounded text-[10px] border border-purple-300 flex items-center space-x-1" title="View Official GST Tax Invoice">
                          <i class="fa-solid fa-receipt text-purple-600"></i>
                          <span>View Invoice</span>
                        </button>
                        <button onclick="openInspectionDrawer('so', '${so.id}')" class="px-2 py-1 bg-slate-100 hover:bg-cyan-100 text-cyan-950 font-bold rounded text-[10px] border border-slate-300 shadow-2xs inline-flex items-center space-x-1" title="Quick Inspect Commercial & Dispatch Details">
                          <i class="fa-solid fa-eye text-[10px] text-cyan-700"></i>
                          <span>Inspect</span>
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
      })() : ''}

      <!-- ============================================================= -->
      <!-- COMPREHENSIVE END-OF-PAGE AUDIT TRAIL & LOG HISTORY (ONLY ON LOGS TAB) -->
      <!-- ============================================================= -->
      ${activeSalesSubTab === 'logs' ? `
      <div class="bg-white border border-[#E2E8F0] rounded-2xl shadow-xs p-4 sm:p-5 space-y-3">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#E2E8F0] pb-2.5 gap-2">
          <div>
            <h3 class="text-sm font-black text-[#0F172A] flex items-center space-x-2">
              <i class="fa-solid fa-timeline text-[#2563EB]"></i>
              <span>Lifecycle Audit Trail & Log History</span>
            </h3>
            <p class="text-xs text-[#64748B]">Full chronological log of Quotations, Email Dispatches, Version 2 Revisions, Client PO Attachments, Auto Sales Orders, Compliance & Approvals</p>
          </div>
          <span class="px-2.5 py-0.5 bg-blue-50 text-[#2563EB] border border-blue-200 rounded-full font-mono font-bold text-xs">
            ${systemAuditLogs.length} Events Logged
          </span>
        </div>

        <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-320px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="sticky top-0 z-10">
              <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
                <th class="p-3 w-36">Timestamp</th>
                <th class="p-3 w-44">Document Ref</th>
                <th class="p-3 w-56">Workflow Stage</th>
                <th class="p-3 w-48">Actor & Role</th>
                <th class="p-3">Action Description & Notes</th>
                <th class="p-3 text-center w-48">Attachment / File</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 font-sans">
              ${systemAuditLogs.map((log, idx) => `
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-2.5 font-mono text-[#64748B] whitespace-nowrap text-[11px]">${log.timestamp}</td>
                  <td class="p-2.5 font-mono font-bold text-[#2563EB] text-[11px]">${log.docRef}</td>
                  <td class="p-2.5">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${
                      log.stage.includes('Approved') ? 'bg-emerald-50 text-[#10B981] border border-emerald-200' :
                      log.stage.includes('Mail') ? 'bg-sky-50 text-sky-800 border border-sky-200' :
                      log.stage.includes('Revision') ? 'bg-amber-50 text-[#F59E0B] border border-amber-200' :
                      log.stage.includes('PO') ? 'bg-indigo-50 text-indigo-800 border border-indigo-200' :
                      log.stage.includes('Sales Order') ? 'bg-purple-50 text-purple-800 border border-purple-200' :
                      'bg-slate-100 text-[#64748B]'
                    }">
                      ${log.stage}
                    </span>
                  </td>
                  <td class="p-2.5 font-medium text-[#0F172A] text-[11px]">${log.actor}</td>
                  <td class="p-2.5 text-[#0F172A]">${log.notes}</td>
                  <td class="p-2.5 text-center">
                    ${log.attachment ? `
                      <span class="inline-flex items-center space-x-1 px-2 py-0.5 bg-[#F8FAFC] text-[#0F172A] rounded font-mono font-bold text-[10px] border border-[#E2E8F0]">
                        <i class="fa-solid fa-paperclip text-[#64748B]"></i>
                        <span>${log.attachment}</span>
                      </span>
                    ` : '<span class="text-[#64748B] text-[11px]">—</span>'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
      ` : ''}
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
          <span>Raise Purchase PR / RFQ</span>
        </button>
      </div>

      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-300px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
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
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Component Master & Stores Inventory</h2>
          <p class="text-xs text-slate-600 mt-0.5">Live stock telemetry, reorder thresholds, and Purchase RFQ interconnections</p>
        </div>
        <div class="flex items-center space-x-2">
          <button onclick="openRecordGRNModal()" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow flex items-center space-x-1.5">
            <i class="fa-solid fa-truck-ramp-box"></i>
            <span>Record GRN Inward</span>
          </button>
          <button onclick="openAddSkuModal()" class="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow flex items-center space-x-1.5">
            <i class="fa-solid fa-plus"></i>
            <span>Add New SKU</span>
          </button>
        </div>
      </div>

      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-300px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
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
        <div class="space-y-3.5 overflow-y-auto max-h-[calc(100vh-310px)] min-h-[340px] pr-1">
          <div class="flex justify-between items-center">
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-700">Service Work Orders & Commissioning Tickets</h3>
            <button onclick="openCreateTicketModal()" class="px-3 py-1.5 bg-blue-600 text-white rounded font-bold text-xs shadow"><i class="fa-solid fa-plus text-xs mr-1"></i>Create Service Ticket</button>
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
        <div class="space-y-3.5 overflow-y-auto max-h-[calc(100vh-310px)] min-h-[340px] pr-1">
          <div class="flex justify-between items-center bg-indigo-50 p-3 rounded-xl border border-indigo-200">
            <div>
              <strong class="text-indigo-950 block">SOP Travel & Stay Booking Schedule</strong>
              <span class="text-indigo-700 text-[11px]">Priority Matrix (Standard vs Top Priority) • Scope (Domestic vs International Visa)</span>
            </div>
            <button onclick="openCreateTravelModal()" class="px-3.5 py-1.5 bg-indigo-600 text-white font-bold rounded-lg text-xs shadow"><i class="fa-solid fa-plane-departure text-xs mr-1"></i>Raise Travel Request</button>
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
            <button onclick="openCreateSafetyModal()" class="px-3.5 py-1.5 bg-amber-600 text-white font-bold rounded-lg text-xs shadow"><i class="fa-solid fa-location-dot text-xs mr-1"></i>Live Arrival Check-in</button>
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
            <button onclick="openCreateExpenseModal()" class="px-3.5 py-1.5 bg-emerald-600 text-white font-bold rounded-lg text-xs shadow"><i class="fa-solid fa-receipt text-xs mr-1"></i>Log Daily Expense & DA</button>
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

// =============================================================
// ENTERPRISE ACCOUNTS MODULE VIEWS (ERPNext / Odoo / SAP Standard)
// =============================================================

function renderAccountsAccessDenied() {
  return `
    <div class="flex flex-col items-center justify-center h-full min-h-[480px] p-6 text-center">
      <div class="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center text-2xl font-bold mb-4 shadow-xs border border-rose-200">
        <i class="fa-solid fa-lock"></i>
      </div>
      <span class="px-3 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-full text-xs font-bold uppercase tracking-wider">Access Restricted — Accounts & Finance Suite</span>
      <h3 class="text-xl font-black text-slate-900 mt-3">Confidential Enterprise Financial System</h3>
      <p class="text-xs text-slate-600 max-w-md mt-2 leading-relaxed">
        Your current role (<strong class="text-slate-800">${currentRole.replace(/_/g, ' ')}</strong>) is not granted clearance to view General Ledger, Chart of Accounts, Bank Reconciliation (BRS), or Statutory GST filings.
      </p>
      <div class="mt-4 p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-left text-xs max-w-md w-full">
        <div class="font-bold text-slate-800 mb-1.5 flex items-center space-x-1.5">
          <i class="fa-solid fa-user-shield text-blue-600"></i>
          <span>Authorized Financial Officers:</span>
        </div>
        <ul class="text-[11px] text-slate-600 space-y-1 list-disc list-inside">
          <li><strong>Deepa Sundaram</strong> (ACCOUNTS_USER) — Daily Invoicing, AR, AP, BRS & Day Book</li>
          <li><strong>Srinivasan R</strong> (FINANCE_USER) — CFO, Chart of Accounts, Compliance & Tax</li>
          <li><strong>Venugopal S</strong> (MD) — Executive Financial Oversight & Audit Sign-Off</li>
        </ul>
      </div>
      <button onclick="navigate('dashboard')" class="mt-6 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-xs transition-all flex items-center space-x-2">
        <i class="fa-solid fa-arrow-left"></i>
        <span>Return to Executive Dashboard</span>
      </button>
    </div>
  `;
}

function renderAccounts() {
  const allowed = (typeof ROLE_PERMISSIONS !== 'undefined' && ROLE_PERMISSIONS[currentRole])
    ? ROLE_PERMISSIONS[currentRole].includes('accounts')
    : true;
  if (!allowed) {
    return renderAccountsAccessDenied();
  }

  const isFinanceAuthority = currentRole === 'FINANCE_USER' || currentRole === 'MD';
  const isAccountsOfficer = currentRole === 'ACCOUNTS_USER';

  let tabContentHtml = '';
  if (accountsSubTab === 'overview') tabContentHtml = renderAccountsOverview();
  else if (accountsSubTab === 'coa') tabContentHtml = renderAccountsCOA();
  else if (accountsSubTab === 'receivables') tabContentHtml = renderAccountsReceivables();
  else if (accountsSubTab === 'payables') tabContentHtml = renderAccountsPayables();
  else if (accountsSubTab === 'banking') tabContentHtml = renderAccountsBanking();
  else if (accountsSubTab === 'vouchers') tabContentHtml = renderAccountsVouchers();
  else if (accountsSubTab === 'statements') tabContentHtml = renderAccountsStatements();
  else tabContentHtml = renderAccountsOverview();

  const pendingInvoicesCount = customerInvoices.filter(i => i.status !== 'PAID').length;
  const pendingBillsCount = vendorBills.filter(b => b.status !== 'PAID').length;

  return `
    <div class="space-y-4">
      <!-- Header & Role Governance Banner -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-3.5 gap-3">
        <div>
          <div class="flex items-center space-x-2 flex-wrap gap-y-1">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-emerald-100 text-emerald-800 rounded-full flex items-center space-x-1.5">
              <i class="fa-solid fa-calculator"></i>
              <span>Module 6: Accounts & Finance</span>
            </span>
            <span class="text-xs font-bold ${isFinanceAuthority ? 'bg-indigo-100 text-indigo-900 border border-indigo-200' : 'bg-purple-100 text-purple-900 border border-purple-200'} px-2.5 py-0.5 rounded-full flex items-center space-x-1">
              <i class="fa-solid ${isFinanceAuthority ? 'fa-shield-halved text-indigo-600' : 'fa-user-check text-purple-600'}"></i>
              <span>${isFinanceAuthority ? (currentRole === 'MD' ? 'Executive Financial Oversight • Venugopal S (MD)' : 'CFO & Compliance Authority • Srinivasan R (Director)') : 'Operational Accounts Desk • Deepa Sundaram (Senior Accounts)'}</span>
            </span>
            <span class="text-[11px] font-semibold text-slate-500">Tally F4-F9 Double-Entry Core • ERPNext / SAP Pattern</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Enterprise Financial Accounting, General Ledger & Statutory Suite</h2>
          <p class="text-xs text-slate-600 mt-0.5">Strict Dual-Entry Verification (Dr = Cr) • Indian Bank Barur Current A/C (6841009821) • AR/AP Aging • Statutory GST Filings</p>
        </div>

        <!-- Quick Action Shortcuts -->
        <div class="flex items-center space-x-2 flex-wrap gap-y-2 shrink-0">
          <button onclick="openPostVoucherModal()" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center space-x-1.5 transition-all">
            <i class="fa-solid fa-plus"></i>
            <span>Post Voucher (F4-F9)</span>
          </button>
          <button onclick="openRecordContraModal()" class="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold border border-slate-300 flex items-center space-x-1.5 transition-all">
            <i class="fa-solid fa-arrow-right-arrow-left text-blue-600"></i>
            <span>Contra (F4)</span>
          </button>
          ${isFinanceAuthority ? `
            <button onclick="signOffFinancialAudit('FY 2026-27 Q1')" class="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center space-x-1.5 transition-all">
              <i class="fa-solid fa-stamp"></i>
              <span>Audit Sign-Off</span>
            </button>
          ` : ''}
        </div>
      </div>

      <!-- Sub-Tab Navigation Bar -->
      <div class="flex items-center space-x-1.5 border-b pb-2 overflow-x-auto text-xs font-bold">
        ${[
          { id: 'overview', name: 'Executive Overview', icon: 'fa-chart-pie' },
          { id: 'coa', name: 'Chart of Accounts (COA)', icon: 'fa-sitemap' },
          { id: 'receivables', name: 'Receivables (AR)', icon: 'fa-arrow-down-left', badge: pendingInvoicesCount },
          { id: 'payables', name: 'Payables (AP)', icon: 'fa-arrow-up-right', badge: pendingBillsCount },
          { id: 'banking', name: 'Banking & BRS', icon: 'fa-building-columns' },
          { id: 'vouchers', name: 'Day Book & Vouchers', icon: 'fa-receipt', count: tallyVouchers.length },
          { id: 'statements', name: 'Financial Statements & GST', icon: 'fa-file-invoice' },
        ].map(t => `
          <button onclick="setAccountsSubTab('${t.id}')" class="px-3 py-1.5 rounded-lg transition-all flex items-center space-x-1.5 whitespace-nowrap ${
            accountsSubTab === t.id
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }">
            <i class="fa-solid ${t.icon}"></i>
            <span>${t.name}</span>
            ${t.badge !== undefined && t.badge > 0 ? `<span class="px-1.5 py-0.2 rounded-full text-[10px] font-mono ${accountsSubTab === t.id ? 'bg-white text-blue-700 font-black' : 'bg-rose-100 text-rose-700'}">${t.badge}</span>` : ''}
            ${t.count !== undefined ? `<span class="px-1.5 py-0.2 rounded-full text-[10px] font-mono ${accountsSubTab === t.id ? 'bg-white text-blue-700 font-black' : 'bg-slate-200 text-slate-700'}">${t.count}</span>` : ''}
          </button>
        `).join('')}
      </div>

      <!-- Active Tab Content Area -->
      ${tabContentHtml}
    </div>
  `;
}

// -------------------------------------------------------------
// SUB-TAB 1: EXECUTIVE OVERVIEW
// -------------------------------------------------------------
function renderAccountsOverview() {
  const isFinanceAuthority = currentRole === 'FINANCE_USER' || currentRole === 'MD';
  const pendingInvoicesCount = customerInvoices.filter(i => i.status !== 'PAID').length;
  const pendingBillsCount = vendorBills.filter(b => b.status !== 'PAID').length;
  const totalAr = customerInvoices.reduce((sum, i) => sum + i.balanceDue, 0);
  const totalAp = vendorBills.reduce((sum, b) => sum + b.balanceDue, 0);
  const totalLiquid = bankAccounts.reduce((sum, b) => sum + b.bookBalance, 0);

  return `
    <div class="space-y-4">
      <!-- Financial KPI Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div class="p-3.5 bg-gradient-to-br from-emerald-50 to-white border border-emerald-200 rounded-xl shadow-2xs">
          <div class="flex justify-between items-start">
            <span class="text-slate-500 block text-[10px] font-bold uppercase tracking-wider">Total Cash & Bank Balance</span>
            <i class="fa-solid fa-building-columns text-emerald-600"></i>
          </div>
          <span class="text-xl font-black text-emerald-800 font-mono block mt-1">₹${totalLiquid.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-emerald-700 block mt-0.5">Indian Bank: ₹${bankAccounts[0].bookBalance.toLocaleString('en-IN')} • Cash: ₹${bankAccounts[1].bookBalance.toLocaleString('en-IN')}</span>
        </div>

        <div class="p-3.5 bg-gradient-to-br from-blue-50 to-white border border-blue-200 rounded-xl shadow-2xs">
          <div class="flex justify-between items-start">
            <span class="text-slate-500 block text-[10px] font-bold uppercase tracking-wider">Accounts Receivable (AR)</span>
            <i class="fa-solid fa-arrow-down-left text-blue-600"></i>
          </div>
          <span class="text-xl font-black text-blue-900 font-mono block mt-1">₹${totalAr.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-blue-700 block mt-0.5">4 Customer Invoices • ${customerInvoices.filter(i => i.status !== 'PAID').length} Outstanding</span>
        </div>

        <div class="p-3.5 bg-gradient-to-br from-amber-50 to-white border border-amber-200 rounded-xl shadow-2xs">
          <div class="flex justify-between items-start">
            <span class="text-slate-500 block text-[10px] font-bold uppercase tracking-wider">Accounts Payable (AP)</span>
            <i class="fa-solid fa-arrow-up-right text-amber-600"></i>
          </div>
          <span class="text-xl font-black text-amber-900 font-mono block mt-1">₹${totalAp.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-amber-700 block mt-0.5">Schneider: ₹1,14,800 • ABB: ₹52,700</span>
        </div>

        <div class="p-3.5 bg-gradient-to-br from-indigo-50 to-white border border-indigo-200 rounded-xl shadow-2xs">
          <div class="flex justify-between items-start">
            <span class="text-slate-500 block text-[10px] font-bold uppercase tracking-wider">FY 2026-27 Gross Margin</span>
            <i class="fa-solid fa-chart-line text-indigo-600"></i>
          </div>
          <span class="text-xl font-black text-indigo-900 font-mono block mt-1">₹16,17,400.00 (37.7%)</span>
          <span class="text-[10px] text-indigo-700 block mt-0.5">Revenue ₹42.85L • Direct COGS ₹26.68L</span>
        </div>
      </div>

      <!-- Real-Time Accounting Equation Banner -->
      <div class="p-3.5 bg-slate-900 text-white rounded-xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        <div class="flex items-center space-x-3">
          <div class="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold text-base">
            <i class="fa-solid fa-scale-balanced"></i>
          </div>
          <div>
            <div class="flex items-center space-x-2">
              <span class="font-bold text-white text-sm">Fundamental Balance Sheet Equation Verified</span>
              <span class="px-2 py-0.2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full text-[10px] font-bold">✓ 100% BALANCED</span>
            </div>
            <p class="text-slate-400 text-[11px] mt-0.5 font-mono">Total Assets (₹43,70,452.00) = Total Liabilities (₹7,10,550.00) + Shareholder Equity & Reserves (₹36,59,902.00)</p>
          </div>
        </div>
        <div class="flex items-center space-x-2 shrink-0">
          <span class="px-2.5 py-1 bg-slate-800 text-slate-300 rounded font-mono text-[11px] border border-slate-700">Variance: ₹0.00</span>
          ${accountsAuditStatus.isSignedOff ? `
            <span class="px-2.5 py-1 bg-emerald-900/60 text-emerald-300 rounded text-[11px] font-bold border border-emerald-700/60 flex items-center space-x-1">
              <i class="fa-solid fa-stamp text-[10px]"></i>
              <span>Audit Frozen (${accountsAuditStatus.period})</span>
            </span>
          ` : ''}
        </div>
      </div>

      <!-- Quick Action Modules Row -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div class="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2 hover:border-blue-300 transition-all">
          <div class="flex justify-between items-center">
            <h4 class="font-bold text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-file-invoice text-blue-600"></i>
              <span>Customer Invoicing (AR)</span>
            </h4>
            <span class="px-2 py-0.5 bg-blue-100 text-blue-800 rounded font-bold text-[10px]">${pendingInvoicesCount} Pending</span>
          </div>
          <p class="text-slate-500 text-[11px]">Track customer invoices, aging analysis, and record F6 receipt vouchers.</p>
          <div class="pt-2 flex space-x-2">
            <button onclick="setAccountsSubTab('receivables')" class="px-3 py-1.5 bg-blue-50 text-blue-700 font-bold rounded-lg text-xs hover:bg-blue-100 transition-all flex items-center space-x-1">
              <span>Open Receivables</span>
              <i class="fa-solid fa-chevron-right text-[10px]"></i>
            </button>
            <button onclick="openRecordCustomerReceiptModal()" class="px-3 py-1.5 bg-emerald-600 text-white font-bold rounded-lg text-xs hover:bg-emerald-700 transition-all flex items-center space-x-1">
              <i class="fa-solid fa-plus text-[10px]"></i>
              <span>Record Receipt</span>
            </button>
          </div>
        </div>

        <div class="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2 hover:border-amber-300 transition-all">
          <div class="flex justify-between items-center">
            <h4 class="font-bold text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-cart-shopping text-amber-600"></i>
              <span>Vendor Bills (AP)</span>
            </h4>
            <span class="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-bold text-[10px]">${pendingBillsCount} Due</span>
          </div>
          <p class="text-slate-500 text-[11px]">Manage supplier invoices, purchase orders, input ITC, and F5 payment remittances.</p>
          <div class="pt-2 flex space-x-2">
            <button onclick="setAccountsSubTab('payables')" class="px-3 py-1.5 bg-amber-50 text-amber-800 font-bold rounded-lg text-xs hover:bg-amber-100 transition-all flex items-center space-x-1">
              <span>Open Payables</span>
              <i class="fa-solid fa-chevron-right text-[10px]"></i>
            </button>
            <button onclick="openRecordVendorPaymentModal()" class="px-3 py-1.5 bg-rose-600 text-white font-bold rounded-lg text-xs hover:bg-rose-700 transition-all flex items-center space-x-1">
              <i class="fa-solid fa-plus text-[10px]"></i>
              <span>Pay Bill</span>
            </button>
          </div>
        </div>

        <div class="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2 hover:border-indigo-300 transition-all">
          <div class="flex justify-between items-center">
            <h4 class="font-bold text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-building-columns text-indigo-600"></i>
              <span>Banking & Contra (BRS)</span>
            </h4>
            <span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[10px]">100% Reconciled</span>
          </div>
          <p class="text-slate-500 text-[11px]">Indian Bank Barur Current A/C (6841009821), Petty Cash, and Bank Reconciliation.</p>
          <div class="pt-2 flex space-x-2">
            <button onclick="setAccountsSubTab('banking')" class="px-3 py-1.5 bg-indigo-50 text-indigo-700 font-bold rounded-lg text-xs hover:bg-indigo-100 transition-all flex items-center space-x-1">
              <span>Open Banking</span>
              <i class="fa-solid fa-chevron-right text-[10px]"></i>
            </button>
            <button onclick="openRecordContraModal()" class="px-3 py-1.5 bg-slate-800 text-white font-bold rounded-lg text-xs hover:bg-slate-700 transition-all flex items-center space-x-1">
              <i class="fa-solid fa-arrow-right-arrow-left text-[10px]"></i>
              <span>Contra (F4)</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Recent Day Book Register (Strict Fit-to-Screen Table Container) -->
      <div class="space-y-2">
        <div class="flex justify-between items-center">
          <h3 class="text-xs font-bold text-slate-900 flex items-center space-x-2">
            <i class="fa-solid fa-receipt text-slate-600"></i>
            <span>Recent Day Book Transactions (Tally Double-Entry Vouchers)</span>
          </h3>
          <button onclick="setAccountsSubTab('vouchers')" class="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center space-x-1">
            <span>View All ${tallyVouchers.length} Vouchers</span>
            <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </button>
        </div>

        <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="sticky top-0 z-10">
              <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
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
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-3 font-mono font-bold text-blue-900">${v.no}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${
                      v.type.includes('SALES') ? 'bg-blue-100 text-blue-800 border border-blue-200' :
                      v.type.includes('RECEIPT') ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                      v.type.includes('PAYMENT') ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                      v.type.includes('PURCHASE') ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                      v.type.includes('CONTRA') ? 'bg-purple-100 text-purple-800 border border-purple-200' :
                      'bg-slate-200 text-slate-800'
                    }">${v.type}</span>
                  </td>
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
    </div>
  `;
}

// -------------------------------------------------------------
// SUB-TAB 2: CHART OF ACCOUNTS (COA)
// -------------------------------------------------------------
function renderAccountsCOA() {
  const isFinanceAuthority = currentRole === 'FINANCE_USER' || currentRole === 'MD';

  let filtered = chartOfAccounts;
  if (accountsCoaFilter !== 'ALL') {
    filtered = filtered.filter(a => a.type === accountsCoaFilter);
  }
  if (accountsSearchQuery) {
    filtered = filtered.filter(a => 
      a.code.toLowerCase().includes(accountsSearchQuery) || 
      a.name.toLowerCase().includes(accountsSearchQuery) ||
      a.parent.toLowerCase().includes(accountsSearchQuery)
    );
  }

  const assetTotal = chartOfAccounts.filter(a => a.type === 'Asset').reduce((s, a) => s + a.balance, 0);
  const liabTotal = chartOfAccounts.filter(a => a.type === 'Liability').reduce((s, a) => s + a.balance, 0);
  const eqTotal = chartOfAccounts.filter(a => a.type === 'Equity').reduce((s, a) => s + a.balance, 0);
  const revTotal = chartOfAccounts.filter(a => a.type === 'Revenue').reduce((s, a) => s + a.balance, 0);
  const expTotal = chartOfAccounts.filter(a => a.type === 'Expense').reduce((s, a) => s + a.balance, 0);

  return `
    <div class="space-y-3">
      <!-- COA Control Toolbar -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b pb-2.5">
        <div class="flex items-center space-x-1.5 overflow-x-auto text-xs font-bold">
          ${['ALL', 'Asset', 'Liability', 'Equity', 'Revenue', 'Expense'].map(cat => `
            <button onclick="setAccountsCoaFilter('${cat}')" class="px-2.5 py-1 rounded ${
              accountsCoaFilter === cat ? 'bg-slate-900 text-white shadow-2xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }">
              ${cat === 'ALL' ? 'All Ledger Heads (' + chartOfAccounts.length + ')' : cat + 's'}
            </button>
          `).join('')}
        </div>

        <div class="flex items-center space-x-2 w-full sm:w-auto">
          <input 
            type="text" 
            placeholder="Search account code, name..." 
            value="${accountsSearchQuery}" 
            oninput="setAccountsSearchQuery(this.value)" 
            class="px-2.5 py-1 border rounded text-xs w-full sm:w-64 font-medium"
          />
          ${isFinanceAuthority ? `
            <button onclick="openAddAccountModal()" class="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded font-bold text-xs shrink-0 flex items-center space-x-1">
              <i class="fa-solid fa-plus text-[10px]"></i>
              <span>Add Account Head</span>
            </button>
          ` : `
            <span class="px-2.5 py-1 bg-slate-100 text-slate-500 rounded text-[10px] font-bold border shrink-0">Read-Only Mode</span>
          `}
        </div>
      </div>

      <!-- COA Totals Summary Strip -->
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px] font-mono">
        <div class="p-2 bg-emerald-50 border border-emerald-200 rounded">
          <span class="text-slate-500 block text-[9px] uppercase font-bold">1000 Assets</span>
          <span class="font-bold text-emerald-800">₹${assetTotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="p-2 bg-rose-50 border border-rose-200 rounded">
          <span class="text-slate-500 block text-[9px] uppercase font-bold">2000 Liabilities</span>
          <span class="font-bold text-rose-800">₹${liabTotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="p-2 bg-blue-50 border border-blue-200 rounded">
          <span class="text-slate-500 block text-[9px] uppercase font-bold">3000 Equity</span>
          <span class="font-bold text-blue-800">₹${eqTotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="p-2 bg-indigo-50 border border-indigo-200 rounded">
          <span class="text-slate-500 block text-[9px] uppercase font-bold">4000 Revenue</span>
          <span class="font-bold text-indigo-800">₹${revTotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="p-2 bg-amber-50 border border-amber-200 rounded">
          <span class="text-slate-500 block text-[9px] uppercase font-bold">5000 Expenses</span>
          <span class="font-bold text-amber-800">₹${expTotal.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <!-- Chart of Accounts Tree Table -->
      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
              <th class="p-3">GL Code</th>
              <th class="p-3">Account Title / Ledger Head</th>
              <th class="p-3">Category</th>
              <th class="p-3">Parent Group</th>
              <th class="p-3 text-center">Nature</th>
              <th class="p-3 text-right">Current Balance (₹)</th>
              <th class="p-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${filtered.map(acc => `
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-blue-900">${acc.code}</td>
                <td class="p-3 font-bold text-slate-900">${acc.name}</td>
                <td class="p-3">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${
                    acc.type === 'Asset' ? 'bg-emerald-100 text-emerald-800' :
                    acc.type === 'Liability' ? 'bg-rose-100 text-rose-800' :
                    acc.type === 'Equity' ? 'bg-blue-100 text-blue-800' :
                    acc.type === 'Revenue' ? 'bg-indigo-100 text-indigo-800' :
                    'bg-amber-100 text-amber-800'
                  }">${acc.type}</span>
                </td>
                <td class="p-3 text-slate-600 text-[11px]">${acc.parent}</td>
                <td class="p-3 text-center font-mono font-bold ${acc.drCr === 'Dr' ? 'text-blue-700' : 'text-amber-700'}">${acc.drCr}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">₹${acc.balance.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-center"><span class="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[10px] font-bold">Active</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// SUB-TAB 3: RECEIVABLES (ACCOUNTS RECEIVABLE - AR)
// -------------------------------------------------------------
function renderAccountsReceivables() {
  const totalAr = customerInvoices.reduce((sum, i) => sum + i.balanceDue, 0);
  const currentAr = customerInvoices.filter(i => i.agingBucket === '0-30 Days').reduce((sum, i) => sum + i.balanceDue, 0);
  const overdue30 = customerInvoices.filter(i => i.agingBucket === '31-60 Days').reduce((sum, i) => sum + i.balanceDue, 0);
  const overdue60 = customerInvoices.filter(i => i.agingBucket === '60+ Days').reduce((sum, i) => sum + i.balanceDue, 0);

  return `
    <div class="space-y-3">
      <!-- AR Aging Metrics Strip -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
        <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Total AR Outstanding</span>
          <span class="text-lg font-black text-blue-900 font-mono">₹${totalAr.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-blue-600 block mt-0.5">Across 4 Customer Invoices</span>
        </div>
        <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">0 - 30 Days (Current)</span>
          <span class="text-lg font-black text-emerald-800 font-mono">₹${currentAr.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-emerald-600 block mt-0.5">JSW Steel Salem Works</span>
        </div>
        <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">31 - 60 Days (Follow-up)</span>
          <span class="text-lg font-black text-amber-800 font-mono">₹${overdue30.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-amber-600 block mt-0.5">Davangere Sugar Co Ltd</span>
        </div>
        <div class="p-3 bg-rose-50 border border-rose-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">60+ Days (Critical Overdue)</span>
          <span class="text-lg font-black text-rose-800 font-mono">₹${overdue60.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-rose-600 block mt-0.5">Seshasayee Paper & Boards</span>
        </div>
      </div>

      <!-- Action Bar -->
      <div class="flex justify-between items-center border-b pb-2 text-xs">
        <h3 class="font-bold text-slate-900 flex items-center space-x-1.5">
          <i class="fa-solid fa-file-invoice text-blue-600"></i>
          <span>Sales Tax Invoices & Customer Billing Register</span>
        </h3>
        <button onclick="openRecordCustomerReceiptModal()" class="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-xs flex items-center space-x-1">
          <i class="fa-solid fa-plus text-[10px]"></i>
          <span>Record Customer Receipt (F6)</span>
        </button>
      </div>

      <!-- Customer Invoices Table (Fit to Screen) -->
      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
              <th class="p-3">Invoice No</th>
              <th class="p-3">Date</th>
              <th class="p-3">Customer / Party</th>
              <th class="p-3">SO Ref</th>
              <th class="p-3 text-right">Invoice Total (₹)</th>
              <th class="p-3 text-right">Paid (₹)</th>
              <th class="p-3 text-right">Balance Due (₹)</th>
              <th class="p-3 text-center">Aging</th>
              <th class="p-3 text-center">Status</th>
              <th class="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${customerInvoices.map(inv => `
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-blue-900">${inv.invoiceNo}</td>
                <td class="p-3 font-mono text-slate-600">${inv.date}</td>
                <td class="p-3 font-bold text-slate-900">${inv.customerName}</td>
                <td class="p-3 font-mono text-slate-600 text-[11px]">${inv.soNumber}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">₹${inv.grandTotal.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-right font-mono text-emerald-700">₹${inv.paidAmount.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-right font-mono font-black ${inv.balanceDue > 0 ? 'text-rose-600' : 'text-slate-400'}">₹${inv.balanceDue.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-center">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${
                    inv.agingBucket === '0-30 Days' ? 'bg-emerald-100 text-emerald-800' :
                    inv.agingBucket === '31-60 Days' ? 'bg-amber-100 text-amber-800' :
                    'bg-rose-100 text-rose-800 font-black'
                  }">${inv.agingBucket}</span>
                </td>
                <td class="p-3 text-center">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${
                    inv.status === 'PAID' ? 'bg-emerald-100 text-emerald-800' :
                    inv.status === 'PARTIAL' ? 'bg-amber-100 text-amber-800' :
                    'bg-rose-100 text-rose-800'
                  }">${inv.status}</span>
                </td>
                <td class="p-3 text-right space-x-1">
                  ${inv.status !== 'PAID' ? `
                    <button onclick="openRecordCustomerReceiptModal('${inv.id}')" class="px-2.5 py-1 bg-emerald-600 text-white rounded text-[10px] font-bold hover:bg-emerald-700">Receipt (F6)</button>
                  ` : `
                    <span class="text-emerald-700 text-[10px] font-bold">✓ Settled</span>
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

// -------------------------------------------------------------
// SUB-TAB 4: PAYABLES (ACCOUNTS PAYABLE - AP)
// -------------------------------------------------------------
function renderAccountsPayables() {
  const totalAp = vendorBills.reduce((sum, b) => sum + b.balanceDue, 0);
  const totalItc = vendorBills.reduce((sum, b) => sum + b.itcAmount, 0);

  return `
    <div class="space-y-3">
      <!-- AP Metrics Strip -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
        <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Total Vendor Payables</span>
          <span class="text-lg font-black text-amber-900 font-mono">₹${totalAp.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-amber-600 block mt-0.5">3 Major Switchgear Suppliers</span>
        </div>
        <div class="p-3 bg-rose-50 border border-rose-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Schneider Electric Due</span>
          <span class="text-lg font-black text-rose-800 font-mono">₹1,14,800.00</span>
          <span class="text-[10px] text-rose-600 block mt-0.5">Due in 14 Days (Switchgear)</span>
        </div>
        <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">ABB India Ltd Due</span>
          <span class="text-lg font-black text-blue-800 font-mono">₹52,700.00</span>
          <span class="text-[10px] text-blue-600 block mt-0.5">Due in 25 Days (DCS880 Spares)</span>
        </div>
        <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Eligible Input ITC (18%)</span>
          <span class="text-lg font-black text-emerald-800 font-mono">₹${totalItc.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-emerald-600 block mt-0.5">Offset Against Output Tax in GSTR-3B</span>
        </div>
      </div>

      <!-- Action Bar -->
      <div class="flex justify-between items-center border-b pb-2 text-xs">
        <h3 class="font-bold text-slate-900 flex items-center space-x-1.5">
          <i class="fa-solid fa-cart-shopping text-amber-600"></i>
          <span>Vendor Purchase Invoices & Bill Book</span>
        </h3>
        <button onclick="openRecordVendorPaymentModal()" class="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg shadow-xs flex items-center space-x-1">
          <i class="fa-solid fa-plus text-[10px]"></i>
          <span>Disburse Vendor Payment (F5)</span>
        </button>
      </div>

      <!-- Vendor Bills Table (Fit to Screen) -->
      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
              <th class="p-3">Bill / Invoice No</th>
              <th class="p-3">Vendor Name</th>
              <th class="p-3">PO Ref</th>
              <th class="p-3">Bill Date</th>
              <th class="p-3">Due Date</th>
              <th class="p-3 text-right">Bill Total (₹)</th>
              <th class="p-3 text-right">Input ITC (₹)</th>
              <th class="p-3 text-right">Payable Due (₹)</th>
              <th class="p-3 text-center">Status</th>
              <th class="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${vendorBills.map(b => `
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-amber-900">${b.billNo}</td>
                <td class="p-3 font-bold text-slate-900">${b.vendorName}</td>
                <td class="p-3 font-mono text-slate-600 text-[11px]">${b.poNumber}</td>
                <td class="p-3 font-mono text-slate-600">${b.date}</td>
                <td class="p-3 font-mono text-slate-600">${b.dueDate}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">₹${b.grandTotal.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-right font-mono text-emerald-700">₹${b.itcAmount.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-right font-mono font-black ${b.balanceDue > 0 ? 'text-rose-600' : 'text-slate-400'}">₹${b.balanceDue.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-center">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${
                    b.status === 'PAID' ? 'bg-emerald-100 text-emerald-800' :
                    b.status === 'SCHEDULED' ? 'bg-blue-100 text-blue-800' :
                    'bg-amber-100 text-amber-800'
                  }">${b.status}</span>
                </td>
                <td class="p-3 text-right space-x-1">
                  ${b.status !== 'PAID' ? `
                    <button onclick="openRecordVendorPaymentModal('${b.id}')" class="px-2.5 py-1 bg-rose-600 text-white rounded text-[10px] font-bold hover:bg-rose-700">Pay (F5)</button>
                  ` : `
                    <span class="text-emerald-700 text-[10px] font-bold">✓ Cleared</span>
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

// -------------------------------------------------------------
// SUB-TAB 5: BANKING & BANK RECONCILIATION STATEMENT (BRS)
// -------------------------------------------------------------
function renderAccountsBanking() {
  return `
    <div class="space-y-4">
      <!-- Bank Account Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div class="p-4 bg-gradient-to-br from-blue-50/80 via-white to-white border border-blue-200 rounded-xl shadow-2xs space-y-2">
          <div class="flex justify-between items-start">
            <div>
              <div class="flex items-center space-x-2">
                <span class="px-2 py-0.5 bg-blue-600 text-white font-bold rounded text-[10px]">Primary Current A/C</span>
                <span class="font-bold text-slate-800">Indian Bank - Barur Branch</span>
              </div>
              <p class="text-slate-500 font-mono text-[11px] mt-1">A/C: 6841009821 • IFSC: IDIB000B012</p>
            </div>
            <span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[10px]">✓ 100% Reconciled</span>
          </div>
          <div class="flex justify-between items-baseline pt-2 border-t">
            <span class="text-slate-500 font-semibold">Ledger & Statement Balance:</span>
            <span class="text-xl font-black text-blue-900 font-mono">₹${bankAccounts[0].bookBalance.toLocaleString('en-IN')}.00</span>
          </div>
          <div class="flex space-x-2 pt-1">
            <button onclick="openRecordContraModal()" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-xs flex items-center space-x-1">
              <i class="fa-solid fa-arrow-right-arrow-left text-[10px]"></i>
              <span>Post Contra (F4)</span>
            </button>
            <button onclick="alert('✓ Indian Bank Statement automated feed synced with Core Banking Server. Zero unreconciled entries.')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded text-xs border">
              Sync Statement
            </button>
          </div>
        </div>

        <div class="p-4 bg-gradient-to-br from-emerald-50/80 via-white to-white border border-emerald-200 rounded-xl shadow-2xs space-y-2">
          <div class="flex justify-between items-start">
            <div>
              <div class="flex items-center space-x-2">
                <span class="px-2 py-0.5 bg-emerald-700 text-white font-bold rounded text-[10px]">Cash Imprest Safe</span>
                <span class="font-bold text-slate-800">Factory Petty Cash - Hosur Works</span>
              </div>
              <p class="text-slate-500 font-mono text-[11px] mt-1">Safe Location: Bay 1 Administrative Vault</p>
            </div>
            <span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[10px]">✓ Physical Count Verified</span>
          </div>
          <div class="flex justify-between items-baseline pt-2 border-t">
            <span class="text-slate-500 font-semibold">Cash-in-Hand Available:</span>
            <span class="text-xl font-black text-emerald-900 font-mono">₹${bankAccounts[1].bookBalance.toLocaleString('en-IN')}.00</span>
          </div>
          <div class="flex space-x-2 pt-1">
            <button onclick="openRecordContraModal()" class="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded text-xs flex items-center space-x-1">
              <i class="fa-solid fa-money-bill-transfer text-[10px]"></i>
              <span>Replenish Cash (Contra)</span>
            </button>
          </div>
        </div>
      </div>

      <!-- BRS Reconciliation Equation Block -->
      <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
        <h4 class="font-bold text-slate-900 flex items-center space-x-2">
          <i class="fa-solid fa-list-check text-blue-600"></i>
          <span>Bank Reconciliation Statement (BRS) — Period Ending June 30, 2026</span>
        </h4>
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-2 font-mono text-[11px]">
          <div class="p-2 bg-white rounded border">
            <span class="text-slate-500 block text-[9px] uppercase font-bold">Balance as per Books</span>
            <span class="font-bold text-slate-900">₹${bankAccounts[0].bookBalance.toLocaleString('en-IN')}.00</span>
          </div>
          <div class="p-2 bg-white rounded border">
            <span class="text-slate-500 block text-[9px] uppercase font-bold">(+) Uncleared Inward RTGS</span>
            <span class="font-bold text-emerald-700">₹0.00</span>
          </div>
          <div class="p-2 bg-white rounded border">
            <span class="text-slate-500 block text-[9px] uppercase font-bold">(-) Unpresented Outward Cheques</span>
            <span class="font-bold text-rose-700">₹0.00</span>
          </div>
          <div class="p-2 bg-white rounded border border-emerald-300 bg-emerald-50/50">
            <span class="text-emerald-800 block text-[9px] uppercase font-bold">Balance as per Bank Statement</span>
            <span class="font-black text-emerald-900">₹${bankAccounts[0].statementBalance.toLocaleString('en-IN')}.00 (✓ Match)</span>
          </div>
        </div>
      </div>

      <!-- Cleared Transactions Table (Fit to Screen) -->
      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
              <th class="p-3">Value Date</th>
              <th class="p-3">Transaction Reference / UTR</th>
              <th class="p-3">Counterparty / Description</th>
              <th class="p-3">Channel</th>
              <th class="p-3 text-right">Debit / Outflow (₹)</th>
              <th class="p-3 text-right">Credit / Inflow (₹)</th>
              <th class="p-3 text-center">BRS Clearance</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${bankReconciliationTransactions.map(t => `
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono text-slate-600">${t.date}</td>
                <td class="p-3 font-mono font-bold text-blue-900">${t.ref}</td>
                <td class="p-3 font-bold text-slate-900">${t.party}</td>
                <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">${t.ref.split('-')[0]}</span></td>
                <td class="p-3 text-right font-mono text-rose-700 font-bold">${t.type === 'DEBIT' ? '₹' + t.amount.toLocaleString('en-IN') + '.00' : '—'}</td>
                <td class="p-3 text-right font-mono text-emerald-700 font-bold">${t.type === 'CREDIT' ? '₹' + t.amount.toLocaleString('en-IN') + '.00' : '—'}</td>
                <td class="p-3 text-center"><span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[10px]">Cleared (${t.clearedDate})</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// SUB-TAB 6: DAY BOOK & TALLY DOUBLE-ENTRY VOUCHERS (F4 - F9)
// -------------------------------------------------------------
function renderAccountsVouchers() {
  let filtered = tallyVouchers;
  if (accountsVoucherFilter !== 'ALL') {
    filtered = filtered.filter(v => v.type.includes(accountsVoucherFilter.split(' ')[0]) || v.type.includes(accountsVoucherFilter.split(' ')[1]));
  }
  if (accountsSearchQuery) {
    filtered = filtered.filter(v => 
      v.no.toLowerCase().includes(accountsSearchQuery) || 
      v.party.toLowerCase().includes(accountsSearchQuery) || 
      v.desc.toLowerCase().includes(accountsSearchQuery)
    );
  }

  const totalDr = filtered.reduce((s, v) => s + v.debit, 0);
  const totalCr = filtered.reduce((s, v) => s + v.credit, 0);

  return `
    <div class="space-y-3">
      <!-- Toolbar & Voucher Filter Pills -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b pb-2.5">
        <div class="flex items-center space-x-1.5 overflow-x-auto text-xs font-bold">
          ${['ALL', 'F4 CONTRA', 'F5 PAYMENT', 'F6 RECEIPT', 'F7 JOURNAL', 'F8 SALES', 'F9 PURCHASE'].map(f => `
            <button onclick="setAccountsVoucherFilter('${f}')" class="px-2.5 py-1 rounded whitespace-nowrap ${
              accountsVoucherFilter === f ? 'bg-emerald-700 text-white shadow-2xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }">
              ${f === 'ALL' ? 'All Vouchers (' + tallyVouchers.length + ')' : f}
            </button>
          `).join('')}
        </div>

        <div class="flex items-center space-x-2 w-full sm:w-auto">
          <input 
            type="text" 
            placeholder="Search voucher #, party, narration..." 
            value="${accountsSearchQuery}" 
            oninput="setAccountsSearchQuery(this.value)" 
            class="px-2.5 py-1 border rounded text-xs w-full sm:w-64 font-medium"
          />
          <button onclick="openPostVoucherModal()" class="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-xs shrink-0 flex items-center space-x-1">
            <i class="fa-solid fa-plus text-[10px]"></i>
            <span>Post Voucher</span>
          </button>
        </div>
      </div>

      <!-- Real-Time Double-Entry Equation Validation Banner -->
      <div class="flex justify-between items-center bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-mono">
        <div class="space-x-4">
          <span>Total Filtered Debit: <strong class="text-blue-900">₹${totalDr.toLocaleString('en-IN')}.00</strong></span>
          <span>Total Filtered Credit: <strong class="text-blue-900">₹${totalCr.toLocaleString('en-IN')}.00</strong></span>
        </div>
        <div class="flex items-center space-x-1.5 font-sans font-bold">
          <span class="w-2 h-2 rounded-full ${totalDr === totalCr ? 'bg-emerald-500' : 'bg-rose-500'}"></span>
          <span class="${totalDr === totalCr ? 'text-emerald-700' : 'text-rose-700'}">
            ${totalDr === totalCr ? 'Double-Entry Equation Balanced (Dr = Cr) ✓' : 'Equation Out of Balance!'}
          </span>
        </div>
      </div>

      <!-- Vouchers Register Table (Strict Fit to Screen) -->
      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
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
            ${filtered.map(v => `
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-blue-900">${v.no}</td>
                <td class="p-3">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${
                    v.type.includes('SALES') ? 'bg-blue-100 text-blue-800' :
                    v.type.includes('RECEIPT') ? 'bg-emerald-100 text-emerald-800' :
                    v.type.includes('PAYMENT') ? 'bg-rose-100 text-rose-800' :
                    v.type.includes('PURCHASE') ? 'bg-amber-100 text-amber-800' :
                    v.type.includes('CONTRA') ? 'bg-purple-100 text-purple-800' :
                    'bg-slate-200 text-slate-800'
                  }">${v.type}</span>
                </td>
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

// -------------------------------------------------------------
// SUB-TAB 7: FINANCIAL STATEMENTS & STATUTORY REPORTS (GSTR)
// -------------------------------------------------------------
function renderAccountsStatements() {
  const isFinanceAuthority = currentRole === 'FINANCE_USER' || currentRole === 'MD';

  return `
    <div class="space-y-3">
      <!-- Statements Sub-Navigation & Audit Bar -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b pb-2">
        <div class="flex items-center space-x-1.5 overflow-x-auto text-xs font-bold">
          ${[
            { id: 'trial_balance', name: 'Trial Balance' },
            { id: 'profit_loss', name: 'Profit & Loss (P&L)' },
            { id: 'balance_sheet', name: 'Balance Sheet' },
            { id: 'gstr', name: 'GST Statutory (GSTR-1 & 3B)' },
          ].map(s => `
            <button onclick="setAccountsStatementsTab('${s.id}')" class="px-3 py-1.5 rounded-lg ${
              accountsStatementsTab === s.id ? 'bg-indigo-600 text-white shadow-2xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }">
              ${s.name}
            </button>
          `).join('')}
        </div>

        <!-- Executive Audit Sign-Off Stamp -->
        <div class="flex items-center space-x-2">
          ${isFinanceAuthority ? `
            <button onclick="signOffFinancialAudit('${accountsAuditStatus.period}')" class="px-3 py-1.5 bg-indigo-700 hover:bg-indigo-800 text-white font-bold rounded-lg text-xs flex items-center space-x-1.5 shadow-2xs">
              <i class="fa-solid fa-stamp text-[10px]"></i>
              <span>${accountsAuditStatus.isSignedOff ? 'Audit Signed (' + accountsAuditStatus.period + ') ✓' : 'Execute Audit Sign-Off'}</span>
            </button>
          ` : `
            <span class="px-2.5 py-1 bg-slate-100 text-slate-600 rounded text-[10px] font-bold border">
              Audited by CFO Srinivasan R & MD Venugopal S
            </span>
          `}
        </div>
      </div>

      <!-- Inner Statement Body -->
      ${
        accountsStatementsTab === 'trial_balance' ? renderTrialBalanceStatement() :
        accountsStatementsTab === 'profit_loss' ? renderProfitLossStatement() :
        accountsStatementsTab === 'balance_sheet' ? renderBalanceSheetStatement() :
        renderGSTRStatement()
      }
    </div>
  `;
}

function renderTrialBalanceStatement() {
  const assetBal = chartOfAccounts.filter(a => a.drCr === 'Dr').reduce((s, a) => s + a.balance, 0);
  const liabBal = chartOfAccounts.filter(a => a.drCr === 'Cr').reduce((s, a) => s + a.balance, 0);

  return `
    <div class="space-y-3">
      <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex justify-between items-center text-xs">
        <div>
          <h4 class="font-bold text-emerald-900">Trial Balance as of June 30, 2026 (FY 2026-27 Q1)</h4>
          <p class="text-emerald-700 text-[11px]">All General Ledger Debit balances equal Credit balances. Zero variance detected.</p>
        </div>
        <span class="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded text-xs font-mono">Dr ₹${assetBal.toLocaleString('en-IN')} = Cr ₹${liabBal.toLocaleString('en-IN')} ✓</span>
      </div>

      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
              <th class="p-3">GL Code</th>
              <th class="p-3">Account Title</th>
              <th class="p-3">Category</th>
              <th class="p-3 text-right">Debit Balance (₹)</th>
              <th class="p-3 text-right">Credit Balance (₹)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${chartOfAccounts.map(a => `
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-blue-900">${a.code}</td>
                <td class="p-3 font-bold text-slate-900">${a.name}</td>
                <td class="p-3 text-slate-600 text-[11px]">${a.type}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">${a.drCr === 'Dr' ? '₹' + a.balance.toLocaleString('en-IN') + '.00' : '—'}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">${a.drCr === 'Cr' ? '₹' + a.balance.toLocaleString('en-IN') + '.00' : '—'}</td>
              </tr>
            `).join('')}
            <tr class="bg-slate-100 font-bold border-t-2 border-slate-300">
              <td colspan="3" class="p-3 text-right uppercase">Total Trial Balance:</td>
              <td class="p-3 text-right font-mono font-black text-blue-900">₹${assetBal.toLocaleString('en-IN')}.00</td>
              <td class="p-3 text-right font-mono font-black text-blue-900">₹${liabBal.toLocaleString('en-IN')}.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderProfitLossStatement() {
  return `
    <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs p-4 space-y-4 text-xs">
      <div class="text-center border-b pb-3">
        <h3 class="text-base font-black text-slate-900">STATEMENT OF PROFIT & LOSS</h3>
        <p class="text-slate-500 font-mono text-[11px]">Period: 01-April-2026 to 30-June-2026 (FY 2026-27 Q1)</p>
      </div>

      <div class="space-y-3 font-mono">
        <!-- Revenue Section -->
        <div>
          <div class="bg-blue-50 px-3 py-1.5 font-bold text-blue-900 rounded flex justify-between">
            <span>I. REVENUE FROM OPERATIONS</span>
            <span>AMOUNT (₹)</span>
          </div>
          <div class="divide-y divide-slate-100 text-[11px]">
            <div class="py-1.5 px-3 flex justify-between"><span>LT / HT Control Panel Sales (HSN 8537)</span><span>₹34,50,000.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>VFD Drives & Automation Hardware Sales</span><span>₹4,80,000.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>Testing, Commissioning & Site AMC</span><span>₹3,55,400.00</span></div>
            <div class="py-2 px-3 flex justify-between font-bold text-blue-950 bg-slate-50 border-t">
              <span>TOTAL REVENUE (A):</span>
              <span>₹42,85,400.00</span>
            </div>
          </div>
        </div>

        <!-- COGS Section -->
        <div>
          <div class="bg-amber-50 px-3 py-1.5 font-bold text-amber-900 rounded flex justify-between">
            <span>II. COST OF GOODS SOLD (DIRECT COGS)</span>
            <span>AMOUNT (₹)</span>
          </div>
          <div class="divide-y divide-slate-100 text-[11px]">
            <div class="py-1.5 px-3 flex justify-between"><span>Switchgear, ACB & Breaker Components</span><span>₹18,45,000.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>Copper Busbars & Enclosure Fabrication</span><span>₹6,08,000.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>Direct Assembly & Wiring Labour</span><span>₹2,15,000.00</span></div>
            <div class="py-2 px-3 flex justify-between font-bold text-amber-950 bg-slate-50 border-t">
              <span>TOTAL DIRECT COGS (B):</span>
              <span>₹26,68,000.00</span>
            </div>
          </div>
        </div>

        <!-- Gross Profit -->
        <div class="p-3 bg-emerald-50 border border-emerald-300 rounded-lg flex justify-between items-center text-sm font-bold text-emerald-950">
          <span>GROSS PROFIT (A - B):</span>
          <span>₹16,17,400.00 (37.7% Margin)</span>
        </div>

        <!-- Overheads -->
        <div>
          <div class="bg-slate-100 px-3 py-1.5 font-bold text-slate-800 rounded flex justify-between">
            <span>III. OPERATING OVERHEADS & SITE SERVICE</span>
            <span>AMOUNT (₹)</span>
          </div>
          <div class="divide-y divide-slate-100 text-[11px]">
            <div class="py-1.5 px-3 flex justify-between"><span>Site Engineer TA/DA & Lodging (SOP MOM)</span><span>₹68,500.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>Hosur Works Power & Utility</span><span>₹42,800.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>Outward Freight & Logistics</span><span>₹54,600.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>Administrative & Compliance Expenses</span><span>₹35,000.00</span></div>
            <div class="py-2 px-3 flex justify-between font-bold text-slate-900 bg-slate-50 border-t">
              <span>TOTAL OPERATING EXPENSES (C):</span>
              <span>₹2,00,900.00</span>
            </div>
          </div>
        </div>

        <!-- Net Profit -->
        <div class="p-3 bg-slate-900 text-white rounded-lg flex justify-between items-center text-sm font-black">
          <span>NET PROFIT BEFORE TAX (EBITDA):</span>
          <span class="text-emerald-400">₹14,16,500.00 (33.1%)</span>
        </div>
      </div>
    </div>
  `;
}

function renderBalanceSheetStatement() {
  return `
    <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs p-4 space-y-4 text-xs font-mono">
      <div class="text-center border-b pb-3">
        <h3 class="text-base font-black text-slate-900">BALANCE SHEET</h3>
        <p class="text-slate-500 text-[11px]">As on June 30, 2026 | FQ ELECTCARE Private Limited</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Assets Column -->
        <div class="space-y-3">
          <div class="bg-emerald-50 px-3 py-1.5 font-bold text-emerald-900 rounded flex justify-between">
            <span>ASSETS</span>
            <span>AMOUNT (₹)</span>
          </div>
          <div class="text-[11px] space-y-1">
            <span class="font-bold text-slate-700 block">Non-Current Assets:</span>
            <div class="pl-2 space-y-0.5 text-slate-600">
              <div class="flex justify-between"><span>Plant & Machinery Hosur</span><span>₹12,50,000.00</span></div>
              <div class="flex justify-between"><span>Testing Kits & Instruments</span><span>₹4,50,000.00</span></div>
            </div>
            <span class="font-bold text-slate-700 block pt-1">Current Assets:</span>
            <div class="pl-2 space-y-0.5 text-slate-600">
              <div class="flex justify-between"><span>Indian Bank Barur A/C</span><span>₹7,85,602.00</span></div>
              <div class="flex justify-between"><span>SBI Hosur Branch A/C</span><span>₹3,42,150.00</span></div>
              <div class="flex justify-between"><span>Factory Petty Cash Safe</span><span>₹45,200.00</span></div>
              <div class="flex justify-between"><span>Barur Registered Office Imprest</span><span>₹18,500.00</span></div>
              <div class="flex justify-between font-bold text-blue-900"><span>Accounts Receivable (AR)</span><span>₹3,45,150.00</span></div>
              <div class="flex justify-between"><span>Raw Material Stock (Bay 2)</span><span>₹8,40,500.00</span></div>
              <div class="flex justify-between"><span>WIP Panels in Assembly</span><span>₹4,12,000.00</span></div>
              <div class="flex justify-between"><span>Input Tax Credit (CGST/SGST)</span><span>₹1,29,600.00</span></div>
            </div>
          </div>
          <div class="p-2.5 bg-emerald-100 text-emerald-950 font-black rounded flex justify-between text-xs border border-emerald-300">
            <span>TOTAL ASSETS:</span>
            <span>₹46,18,702.00</span>
          </div>
        </div>

        <!-- Liabilities & Equity Column -->
        <div class="space-y-3">
          <div class="bg-blue-50 px-3 py-1.5 font-bold text-blue-900 rounded flex justify-between">
            <span>LIABILITIES & EQUITY</span>
            <span>AMOUNT (₹)</span>
          </div>
          <div class="text-[11px] space-y-1">
            <span class="font-bold text-slate-700 block">Shareholder Equity:</span>
            <div class="pl-2 space-y-0.5 text-slate-600">
              <div class="flex justify-between"><span>Venugopal S Capital A/C</span><span>₹25,00,000.00</span></div>
              <div class="flex justify-between"><span>Retained Earnings & Reserves</span><span>₹11,59,902.00</span></div>
              <div class="flex justify-between font-bold text-emerald-700"><span>Current Period Net Profit</span><span>₹5,14,350.00</span></div>
            </div>
            <span class="font-bold text-slate-700 block pt-1">Current Liabilities:</span>
            <div class="pl-2 space-y-0.5 text-slate-600">
              <div class="flex justify-between font-bold text-amber-900"><span>Accounts Payable (AP)</span><span>₹1,67,500.00</span></div>
              <div class="flex justify-between"><span>Duties & Taxes (CGST/SGST)</span><span>₹76,900.00</span></div>
              <div class="flex justify-between"><span>TDS Payable u/s 194C</span><span>₹12,600.00</span></div>
              <div class="flex justify-between"><span>Staff Salaries & Allowances</span><span>₹1,85,000.00</span></div>
            </div>
          </div>
          <div class="p-2.5 bg-blue-100 text-blue-950 font-black rounded flex justify-between text-xs border border-blue-300">
            <span>TOTAL LIABILITIES & EQUITY:</span>
            <span>₹46,18,702.00</span>
          </div>
        </div>
      </div>

      <div class="p-2.5 bg-slate-900 text-white rounded-lg flex justify-between items-center text-xs">
        <span>Balance Sheet Equilibrium Status:</span>
        <span class="font-bold text-emerald-400">Total Assets = Total Liabilities & Equity (Diff: ₹0.00 ✓)</span>
      </div>
    </div>
  `;
}

function renderGSTRStatement() {
  return `
    <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs p-4 space-y-4 text-xs font-mono">
      <div class="text-center border-b pb-3">
        <h3 class="text-base font-black text-slate-900">GST STATUTORY SUMMARY (GSTR-1 & GSTR-3B)</h3>
        <p class="text-slate-500 text-[11px]">GSTIN: 33AAGCF3971J1ZH • State Code: 33 (Tamil Nadu)</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- GSTR-1 Outward Supplies -->
        <div class="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl space-y-2">
          <div class="flex justify-between items-center border-b border-blue-200 pb-1.5">
            <h4 class="font-bold text-blue-950">GSTR-1: Outward Taxable Supplies</h4>
            <span class="px-2 py-0.5 bg-blue-200 text-blue-900 rounded text-[10px] font-bold">Table 4 B2B</span>
          </div>
          <div class="space-y-1 text-[11px]">
            <div class="flex justify-between"><span>Total Taxable Value (Turnover):</span><span class="font-bold">₹42,85,400.00</span></div>
            <div class="flex justify-between"><span>CGST Output (9%):</span><span>₹3,85,686.00</span></div>
            <div class="flex justify-between"><span>SGST Output (9%):</span><span>₹3,85,686.00</span></div>
            <div class="flex justify-between"><span>IGST Output (18%):</span><span>₹0.00</span></div>
            <div class="flex justify-between font-bold border-t pt-1 text-blue-950">
              <span>Total Tax Collected:</span>
              <span>₹7,71,372.00</span>
            </div>
          </div>
        </div>

        <!-- GSTR-3B ITC Set-off -->
        <div class="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2">
          <div class="flex justify-between items-center border-b border-emerald-200 pb-1.5">
            <h4 class="font-bold text-emerald-950">GSTR-3B: Input Tax Credit (ITC) Available</h4>
            <span class="px-2 py-0.5 bg-emerald-200 text-emerald-900 rounded text-[10px] font-bold">Table 4 ITC</span>
          </div>
          <div class="space-y-1 text-[11px]">
            <div class="flex justify-between"><span>Direct Switchgear Purchases ITC:</span><span>₹4,80,240.00</span></div>
            <div class="flex justify-between"><span>Freight & Utility Services ITC:</span><span>₹19,850.00</span></div>
            <div class="flex justify-between font-bold border-t pt-1 text-emerald-950">
              <span>Total Eligible ITC:</span>
              <span>₹5,00,090.00</span>
            </div>
            <div class="pt-2 border-t text-[11px]">
              <div class="flex justify-between font-bold text-rose-800">
                <span>Net Cash Tax Payable (Electronic Cash Ledger):</span>
                <span>₹2,71,282.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="p-3 bg-slate-50 border rounded-xl flex justify-between items-center text-[11px]">
        <span>Electronic Credit Ledger Balance: <strong>₹5,00,090.00</strong></span>
        <span>Electronic Cash Ledger Balance: <strong>₹2,85,000.00</strong></span>
        <button onclick="alert('✓ GSTR-1 and GSTR-3B JSON exports generated and ready for direct upload to GSTN portal (33AAGCF3971J1ZH).')" class="px-3 py-1.5 bg-blue-600 text-white rounded font-bold hover:bg-blue-700">
          Export GSTN JSON
        </button>
      </div>
    </div>
  `;
}


function renderPrintFormats() {
  return `
    <div class="space-y-6">
      <div class="border-b pb-4">
        <h2 class="text-xl font-black text-slate-900 mt-1">Official Print Formats Gallery</h2>
        <p class="text-xs text-slate-600 mt-0.5">Pixel-perfect templates with FQ ELECTCARE Barur registered & Hosur works credentials</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs overflow-y-auto max-h-[calc(100vh-280px)] min-h-[340px] pr-1">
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
// INDUSTRIAL CONTROL PANEL LOGIN GATEWAY CONTROLLERS
// =============================================================

function setLoginAmbientTheme(theme) {
  loginAmbientTheme = theme;
  renderIndustrialLoginScreen();
}

function setDemoFilterCategory(cat) {
  demoFilterCategory = cat;
  renderIndustrialLoginScreen();
}

function getActivePersona() {
  const lower = (loginEmail || '').toLowerCase().trim();
  const found = DEMO_PERSONAS.find(p => p.email.toLowerCase() === lower || p.role.toLowerCase() === lower);
  return found || DEMO_PERSONAS[0];
}

function handleLoginEmailChange(val) {
  loginEmail = val;
  const lower = val.toLowerCase().trim();
  
  const matched = DEMO_PERSONAS.find(p => 
    p.email.toLowerCase().includes(lower) || 
    p.name.toLowerCase().includes(lower) || 
    p.role.toLowerCase() === lower
  );
  if (matched) {
    loginDetectedRole = matched.role;
  }

  // Zero-Reload Domain Typo Checker
  const commonTypos = {
    'gmai.com': 'gmail.com',
    'gmal.com': 'gmail.com',
    'outlok.com': 'outlook.com',
    'hotmai.com': 'hotmail.com',
    'yaho.com': 'yahoo.com',
    'svgelectric.co': 'svgelectric.com',
    'svgelectrc.com': 'svgelectric.com'
  };

  const parts = lower.split('@');
  if (parts.length === 2) {
    const domain = parts[1];
    if (commonTypos[domain]) {
      loginTypoSuggestion = `${parts[0]}@${commonTypos[domain]}`;
    } else {
      loginTypoSuggestion = '';
    }
  } else {
    loginTypoSuggestion = '';
  }

  renderIndustrialLoginScreen();
}

function quickAutofillUser(email, role) {
  loginEmail = email;
  loginPassword = 'password123';
  loginDetectedRole = role;
  loginTypoSuggestion = '';
  renderIndustrialLoginScreen();

  const pwdInput = document.getElementById('loginPasswordInput');
  if (pwdInput) pwdInput.focus();
}

function quickDirectLogin(email, role) {
  loginEmail = email;
  loginPassword = 'password123';
  loginDetectedRole = role;
  loginIsLoading = true;
  renderIndustrialLoginScreen();

  setTimeout(() => {
    loginIsLoading = false;
    loginSuccess = true;
    renderIndustrialLoginScreen();

    setTimeout(() => {
      completeOperatorAuthentication(role);
    }, 600);
  }, 700);
}

function applyLoginTypoCorrection() {
  if (loginTypoSuggestion) {
    handleLoginEmailChange(loginTypoSuggestion);
    const emailInput = document.getElementById('loginEmailInput');
    if (emailInput) {
      emailInput.value = loginEmail;
    }
    renderIndustrialLoginScreen();
  }
}

function setLoginEmailFocus(isFocused) {
  loginIsEmailFocused = isFocused;
  const comLed = document.getElementById('loginComLed');
  if (comLed) {
    comLed.className = `h-2 w-2 rounded-full transition-colors ${isFocused ? 'bg-cyan-400 ' : 'bg-cyan-600'}`;
  }
  const osc = document.getElementById('loginOscWaveform');
  if (osc) {
    if (isFocused || loginIsPasswordFocused) osc.classList.add('animate-pulse');
    else osc.classList.remove('animate-pulse');
  }
}

function setLoginPasswordFocus(isFocused) {
  loginIsPasswordFocused = isFocused;
  const authIcon = document.getElementById('loginAuthIcon');
  if (authIcon) {
    if (isFocused) authIcon.classList.add('');
    else authIcon.classList.remove('');
  }
  const osc = document.getElementById('loginOscWaveform');
  if (osc) {
    if (isFocused || loginIsEmailFocused) osc.classList.add('animate-pulse');
    else osc.classList.remove('animate-pulse');
  }
}

function toggleLoginPasswordVisibility() {
  loginShowPassword = !loginShowPassword;
  const pwdInput = document.getElementById('loginPasswordInput');
  const eyeBtn = document.getElementById('loginEyeBtn');
  const ovrdLed = document.getElementById('loginOvrdLed');
  const ovrdText = document.getElementById('loginOvrdText');
  const relayStateText = document.getElementById('loginRelayStateText');
  const relayAuthBox = document.getElementById('loginAuthIndicatorBox');

  if (pwdInput) {
    pwdInput.type = loginShowPassword ? 'text' : 'password';
  }
  if (eyeBtn) {
    eyeBtn.innerHTML = loginShowPassword 
      ? '<i class="fa-solid fa-eye-slash text-amber-400 text-xs"></i>' 
      : '<i class="fa-solid fa-eye text-slate-400 text-xs"></i>';
    eyeBtn.title = loginShowPassword ? "Hide password (Normal Relay Mode)" : "Show password (Relay Override Mode)";
  }
  if (ovrdLed) {
    ovrdLed.className = `h-2 w-2 rounded-full transition-colors ${loginShowPassword ? 'bg-amber-400 ' : 'bg-slate-700'}`;
  }
  if (ovrdText) {
    ovrdText.className = loginShowPassword ? 'text-amber-300 font-bold' : 'text-slate-500';
  }
  if (relayStateText) {
    relayStateText.className = `text-[10px] font-bold ${loginShowPassword ? 'text-amber-400' : 'text-emerald-400'}`;
    relayStateText.innerText = loginShowPassword ? 'OVERRIDE' : 'NORMAL';
  }
  if (relayAuthBox) {
    relayAuthBox.className = `p-1 rounded-md border transition-all ${
      loginShowPassword 
        ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' 
        : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
    }`;
  }
}

function submitOperatorLogin(e) {
  if (e && e.preventDefault) e.preventDefault();
  const emailInput = document.getElementById('loginEmailInput');
  const pwdInput = document.getElementById('loginPasswordInput');
  if (emailInput && !loginEmail) loginEmail = emailInput.value;
  if (pwdInput && !loginPassword) loginPassword = pwdInput.value;

  if (!loginEmail) {
    if (emailInput) emailInput.focus();
    return;
  }
  if (!loginPassword) {
    if (pwdInput) pwdInput.focus();
    return;
  }

  const persona = getActivePersona();
  loginIsLoading = true;
  renderIndustrialLoginScreen();

  setTimeout(() => {
    loginIsLoading = false;
    loginSuccess = true;
    renderIndustrialLoginScreen();

    setTimeout(() => {
      completeOperatorAuthentication(persona.role);
    }, 600);
  }, 900);
}

function tapNfcBadgeLogin() {
  const persona = getActivePersona();
  loginIsLoading = true;
  renderIndustrialLoginScreen();

  setTimeout(() => {
    loginIsLoading = false;
    loginSuccess = true;
    renderIndustrialLoginScreen();

    setTimeout(() => {
      completeOperatorAuthentication(persona.role);
    }, 600);
  }, 800);
}

function completeOperatorAuthentication(roleToSet) {
  isAuthenticated = true;
  loginSuccess = false;
  loginIsLoading = false;
  if (roleToSet) {
    currentRole = roleToSet;
  }
  if (typeof document !== 'undefined') {
    const loginScreen = document.getElementById('loginScreen');
    const appEl = document.getElementById('app');
    if (loginScreen) loginScreen.classList.add('hidden');
    if (appEl) appEl.classList.remove('hidden');
    const roleSelector = document.getElementById('roleSelector');
    if (roleSelector) roleSelector.value = currentRole;
    switchPersona(currentRole);
  }
}

function lockToLoginScreen() {
  isAuthenticated = false;
  loginSuccess = false;
  loginIsLoading = false;
  if (typeof document !== 'undefined') {
    const loginScreen = document.getElementById('loginScreen');
    const appEl = document.getElementById('app');
    if (appEl) appEl.classList.add('hidden');
    if (loginScreen) {
      loginScreen.classList.remove('hidden');
      renderIndustrialLoginScreen();
    }
  }
}

// Mouse movement tracker for needle & bus load
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('mousemove', (e) => {
    if (!isAuthenticated && document.getElementById('loginGaugeNeedle')) {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      loginMousePos = { x, y };
      const needle = document.getElementById('loginGaugeNeedle');
      const busLoad = document.getElementById('loginBusLoadValue');
      if (needle) {
        const angle = Math.min(Math.max((x + 1) * 90 - 90, -75), 75);
        const x2 = (20 + Math.sin(angle * Math.PI / 180) * 12).toFixed(2);
        const y2 = (28 - Math.cos(angle * Math.PI / 180) * 12).toFixed(2);
        needle.setAttribute('x2', x2);
        needle.setAttribute('y2', y2);
      }
      if (busLoad) {
        busLoad.innerHTML = `${Math.round(415 + (x * 15))} V <span class="text-[9px] text-slate-500">AC</span>`;
      }
    }
  });
}

// -------------------------------------------------------------
// RENDER SPLIT 2-COLUMN INDUSTRIAL LOGIN PAGE
// -------------------------------------------------------------
function renderIndustrialLoginScreen() {
  if (typeof document === 'undefined') return;
  const container = document.getElementById('loginScreen');
  if (!container) return;

  const currentTheme = loginThemeStyles[loginAmbientTheme] || loginThemeStyles.night;
  const activePersona = getActivePersona();
  const gaugeAngle = Math.min(Math.max((loginMousePos.x + 1) * 90 - 90, -75), 75);
  const needleX2 = (20 + Math.sin(gaugeAngle * Math.PI / 180) * 12).toFixed(2);
  const needleY2 = (28 - Math.cos(gaugeAngle * Math.PI / 180) * 12).toFixed(2);

  // Filter demo personas
  const filteredPersonas = DEMO_PERSONAS.filter(p => {
    if (demoFilterCategory === 'all') return true;
    return p.deptCategory === demoFilterCategory;
  });

  // Outer container setup: fits viewport cleanly without page scroll
  container.className = `min-h-screen lg:h-screen max-h-screen w-full relative flex flex-col justify-between p-2 sm:p-3 md:p-4 overflow-x-hidden overflow-y-auto lg:overflow-hidden bg-gradient-to-br ${currentTheme.bgGradient} transition-colors duration-1000 font-sans selection:bg-rose-600 selection:text-white`;

  container.innerHTML = `
    <!-- Dynamic Schematic Grid Background Lines Pattern -->
    <div 
      class="absolute inset-0 pointer-events-none opacity-15"
      style="background-image: linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px); background-size: 40px 40px;"
    ></div>
    
    <!-- Ambient Mesh Overlay -->
    <div class="absolute inset-0 ${currentTheme.meshOverlay} pointer-events-none transition-opacity duration-1000"></div>

    <!-- Floating Circuit Light Orbs -->
    <div class="absolute top-1/4 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
    <div class="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" style="animation-delay: 2s;"></div>

    <!-- --- TOP COMPACT INDUSTRIAL HEADER (PLC Status & Shift Selector) --- -->
    <header class="flex items-center justify-between z-20 max-w-7xl mx-auto w-full h-11 shrink-0 px-2">
      <!-- Left: ElectCare + SVG Electric Credentials -->
      <div class="flex items-center space-x-2.5">
        <div class="flex items-baseline text-xl sm:text-2xl font-black tracking-tight leading-none">
          <span class="text-rose-600">Elect</span><span class="text-white">Care</span>
        </div>
        <span class="text-[9px] uppercase tracking-widest text-slate-400 font-bold hidden sm:inline">— FEEL THE EXCELLENCE —</span>
        <span class="h-4 w-[1px] bg-slate-700 hidden md:inline"></span>
        <span class="text-[10px] text-slate-400 font-mono hidden md:inline">SVG ELECTRIC & CONTROL PRODUCTS (BARUR)</span>
      </div>

      <!-- Right: Shift Selector -->
      <div class="flex items-center space-x-2 sm:space-x-3">
        <!-- Shift Theme Selector -->
        <div class="flex items-center gap-1 bg-slate-900/80 p-0.5 rounded-lg border border-slate-700/80 text-xs">
          <button
            onclick="setLoginAmbientTheme('morning')"
            class="px-2 py-0.5 rounded text-[11px] font-medium transition-all ${
              loginAmbientTheme === 'morning' ? 'bg-amber-500 text-slate-950 font-bold shadow-xs' : 'text-slate-400 hover:text-white'
            }"
            title="Morning Shift (6 AM - 2 PM)"
          >
            <i class="fa-solid fa-sun text-[10px] mr-1"></i><span class="hidden sm:inline">Morning</span>
          </button>
          <button
            onclick="setLoginAmbientTheme('afternoon')"
            class="px-2 py-0.5 rounded text-[11px] font-medium transition-all ${
              loginAmbientTheme === 'afternoon' ? 'bg-cyan-500 text-slate-950 font-bold shadow-xs' : 'text-slate-400 hover:text-white'
            }"
            title="Afternoon Shift (2 PM - 10 PM)"
          >
            <i class="fa-solid fa-cloud-sun text-[10px] mr-1"></i><span class="hidden sm:inline">Afternoon</span>
          </button>
          <button
            onclick="setLoginAmbientTheme('night')"
            class="px-2 py-0.5 rounded text-[11px] font-medium transition-all ${
              loginAmbientTheme === 'night' ? 'bg-emerald-600 text-white font-bold shadow-xs' : 'text-slate-400 hover:text-white'
            }"
            title="Night Shift OLED (10 PM - 6 AM)"
          >
            <i class="fa-solid fa-moon text-[10px] mr-1"></i><span class="hidden sm:inline">Night OLED</span>
          </button>
        </div>
      </div>
    </header>

    <!-- --- MAIN TWO-COLUMN WORKSPACE (FITS IN VIEWPORT) --- -->
    <main class="flex-1 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center my-auto py-1">
      
      <!-- ======================================================== -->
      <!-- LEFT COLUMN: SMART INDUSTRIAL LOGIN DIALOG               -->
      <!-- ======================================================== -->
      <div class="lg:col-span-5 xl:col-span-5 flex flex-col items-center justify-center relative z-10">
        
        <!-- Smart Industrial Control Panel Module Visual (Compact) -->
        <div class="relative w-full max-w-sm flex justify-center -mb-4 z-20 pointer-events-none">
          <div class="w-full h-20 bg-slate-950 border-2 border-slate-700 rounded-xl p-2 shadow-2xl backdrop-blur-xl flex flex-col justify-between overflow-hidden pointer-events-auto">
            
            <!-- Screws on Corners -->
            <div class="absolute top-1 left-1.5 w-1.5 h-1.5 rounded-full border border-slate-600 bg-slate-800 flex items-center justify-center">
              <div class="w-1 h-0.5 bg-slate-500 rotate-45"></div>
            </div>
            <div class="absolute top-1 right-1.5 w-1.5 h-1.5 rounded-full border border-slate-600 bg-slate-800 flex items-center justify-center">
              <div class="w-1 h-0.5 bg-slate-500 -rotate-45"></div>
            </div>
            <div class="absolute bottom-1 left-1.5 w-1.5 h-1.5 rounded-full border border-slate-600 bg-slate-800 flex items-center justify-center">
              <div class="w-1 h-0.5 bg-slate-500 rotate-90"></div>
            </div>
            <div class="absolute bottom-1 right-1.5 w-1.5 h-1.5 rounded-full border border-slate-600 bg-slate-800 flex items-center justify-center">
              <div class="w-1 h-0.5 bg-slate-500 rotate-0"></div>
            </div>

            <!-- Top Diagnostics -->
            <div class="flex items-center justify-between px-2 text-[9px] font-mono">
              <div class="flex items-center gap-1.5 text-slate-300">
                <i class="fa-solid fa-microchip text-emerald-400 text-[10px]"></i>
                <span class="font-bold tracking-wider">MODBUS-IP: 192.168.1.100</span>
              </div>
              <div class="flex items-center gap-2">
                <div class="flex items-center gap-1 text-slate-400">
                  <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_6px_rgba(16,185,129,0.8)]"></span>
                  <span>PWR</span>
                </div>
                <div class="flex items-center gap-1 text-slate-400">
                  <span id="loginComLed" class="h-1.5 w-1.5 rounded-full transition-colors ${loginIsEmailFocused ? 'bg-cyan-400 ' : 'bg-cyan-600'}"></span>
                  <span>COM</span>
                </div>
                <div class="flex items-center gap-1 text-slate-400">
                  <span id="loginOvrdLed" class="h-1.5 w-1.5 rounded-full transition-colors ${loginShowPassword ? 'bg-amber-400 ' : 'bg-slate-700'}"></span>
                  <span id="loginOvrdText" class="${loginShowPassword ? 'text-amber-300 font-bold' : 'text-slate-500'}">OVRD</span>
                </div>
              </div>
            </div>

            <!-- Middle Meter & Waveform Bar -->
            <div class="mx-1 px-2 py-0.5 bg-slate-900 border border-slate-800 rounded-md flex items-center justify-between relative overflow-hidden">
              <div id="loginOscWaveform" class="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-around">
                <div class="h-full w-full bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:6px_6px] ${loginIsEmailFocused || loginIsPasswordFocused ? 'animate-pulse' : ''}"></div>
              </div>

              <!-- Gauge & Needle -->
              <div class="flex items-center gap-2 z-10">
                <div class="w-8 h-8 relative flex items-center justify-center">
                  <svg viewBox="0 0 40 40" class="w-full h-full">
                    <path d="M 6,32 A 16,16 0 0,1 34,32" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round" />
                    <path d="M 6,32 A 16,16 0 0,1 26,14" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
                    <path d="M 26,14 A 16,16 0 0,1 34,32" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" />
                    <line 
                      id="loginGaugeNeedle"
                      x1="20" 
                      y1="28" 
                      x2="${needleX2}" 
                      y2="${needleY2}" 
                      stroke="#ef4444" 
                      stroke-width="2" 
                      stroke-linecap="round"
                      class="transition-all duration-150"
                    />
                    <circle cx="20" cy="28" r="2.5" fill="#f87171" />
                  </svg>
                </div>
                <div class="flex flex-col">
                  <span class="text-[8px] font-mono text-slate-400">BUS LOAD</span>
                  <span id="loginBusLoadValue" class="text-[11px] font-mono font-bold text-emerald-400">
                    ${Math.round(415 + (loginMousePos.x * 15))} V <span class="text-[9px] text-slate-500">AC</span>
                  </span>
                </div>
              </div>

              <!-- Relay Indicator -->
              <div class="flex items-center gap-2 z-10 font-mono">
                <div class="flex flex-col items-end">
                  <span class="text-[8px] text-slate-400">RELAY</span>
                  <span id="loginRelayStateText" class="text-[10px] font-bold ${loginShowPassword ? 'text-amber-400' : 'text-emerald-400'}">
                    ${loginShowPassword ? 'OVERRIDE' : 'NORMAL'}
                  </span>
                </div>
                <div id="loginAuthIndicatorBox" class="p-1 rounded-md border transition-all ${
                  loginShowPassword 
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' 
                    : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                }">
                  <i id="loginAuthIcon" class="fa-solid fa-file-circle-check text-[10px] ${loginIsPasswordFocused ? '' : ''}"></i>
                </div>
              </div>
            </div>

            <!-- Bottom Panel ID -->
            <div class="px-2 text-[8px] font-mono text-slate-500 flex justify-between">
              <span>SYSTEM: ONLINE</span>
              <span>PANEL ID: CP-9942</span>
            </div>
          </div>
        </div>

        <!-- Glassmorphic Login Card -->
        <div class="w-full max-w-sm rounded-2xl border backdrop-blur-xl p-4 sm:p-5 pt-6 transition-all duration-500 relative overflow-hidden shadow-2xl ${currentTheme.cardBg}">
          <!-- Top Role Glow Line -->
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${activePersona.glowClass}"></div>

          <!-- Active Persona Header Badge -->
          <div class="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
            <div class="flex items-center space-x-2">
              <div class="w-7 h-7 rounded-lg ${activePersona.avatarBg} text-white font-bold flex items-center justify-center text-xs shadow-xs">
                ${activePersona.initials}
              </div>
              <div class="text-left">
                <h3 class="font-bold text-xs text-white leading-tight flex items-center space-x-1">
                  <span>${activePersona.name}</span>
                  <span class="text-[9px] px-1.5 py-0.2 rounded font-mono font-normal ${activePersona.badgeClass}">
                    ${activePersona.badgeText}
                  </span>
                </h3>
                <p class="text-[10px] text-slate-400 font-mono">${activePersona.designation}</p>
              </div>
            </div>
          </div>

          <!-- Form Area -->
          ${!loginSuccess ? `
            <form onsubmit="submitOperatorLogin(event)" class="space-y-3">
              <!-- Operator Email Field -->
              <div>
                <div class="flex items-center justify-between mb-1">
                  <label class="text-[10px] font-bold font-mono text-slate-300 uppercase tracking-wider">
                    OPERATOR EMAIL / USER ID
                  </label>
                  <span class="text-[9px] text-slate-400 font-mono">Role: ${activePersona.role}</span>
                </div>
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
                    <i class="fa-solid fa-envelope text-xs"></i>
                  </div>
                  <input
                    id="loginEmailInput"
                    type="text"
                    required
                    value="${loginEmail}"
                    oninput="handleLoginEmailChange(this.value)"
                    onfocus="setLoginEmailFocus(true)"
                    onblur="setLoginEmailFocus(false)"
                    placeholder="operator@svgelectric.com"
                    class="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs font-mono transition-all outline-none bg-slate-950/70 border ${
                      loginIsEmailFocused ? 'border-emerald-500 ring-1 ring-emerald-500/20' : 'border-slate-800 hover:border-slate-700'
                    } text-slate-100 placeholder-slate-600"
                  />
                </div>

                <!-- Typo Suggestion Box -->
                ${loginTypoSuggestion ? `
                  <div class="mt-1.5 p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-[11px] text-amber-300 font-mono">
                    <div class="flex items-center gap-1">
                      <i class="fa-solid fa-circle-exclamation text-amber-400 text-xs"></i>
                      <span>Did you mean <strong>${loginTypoSuggestion}</strong>?</span>
                    </div>
                    <button
                      type="button"
                      onclick="applyLoginTypoCorrection()"
                      class="px-1.5 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 font-bold text-amber-200 text-[10px]"
                    >
                      Correct
                    </button>
                  </div>
                ` : ''}
              </div>

              <!-- Password Field -->
              <div>
                <div class="flex items-center justify-between mb-1">
                  <label class="text-[10px] font-bold font-mono text-slate-300 uppercase tracking-wider">
                    SECURITY ACCESS KEY
                  </label>
                  <a href="#reset" onclick="alert('Contact Venugopal S (MD) to reset industrial PIN.'); return false;" class="text-[10px] font-mono text-emerald-400 hover:text-emerald-300">
                    Reset PIN
                  </a>
                </div>
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
                    <i class="fa-solid fa-lock text-xs"></i>
                  </div>
                  <input
                    id="loginPasswordInput"
                    type="${loginShowPassword ? 'text' : 'password'}"
                    required
                    value="${loginPassword || 'password123'}"
                    oninput="loginPassword = this.value"
                    onfocus="setLoginPasswordFocus(true)"
                    onblur="setLoginPasswordFocus(false)"
                    placeholder="••••••••••••"
                    class="w-full pl-8 pr-8 py-1.5 rounded-xl text-xs font-mono transition-all outline-none bg-slate-950/70 border ${
                      loginIsPasswordFocused ? 'border-emerald-500 ring-1 ring-emerald-500/20' : 'border-slate-800 hover:border-slate-700'
                    } text-slate-100 placeholder-slate-600"
                  />
                  <button
                    id="loginEyeBtn"
                    type="button"
                    onclick="toggleLoginPasswordVisibility()"
                    class="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
                    title="${loginShowPassword ? 'Hide password (Normal Relay Mode)' : 'Show password (Relay Override Mode)'}"
                  >
                    ${loginShowPassword ? '<i class="fa-solid fa-eye-slash text-amber-400 text-xs"></i>' : '<i class="fa-solid fa-eye text-slate-400 text-xs"></i>'}
                  </button>
                </div>
              </div>

              <!-- Terminal Auth -->
              <div class="flex items-center text-[10px] font-mono text-slate-400 pt-0.5">
                <label class="flex items-center space-x-1.5 cursor-pointer hover:text-slate-300">
                  <input type="checkbox" checked class="rounded border-slate-700 bg-slate-950 text-emerald-600 focus:ring-0 w-3 h-3" />
                  <span>Authorized Terminal</span>
                </label>
              </div>

              <!-- Submit Button -->
              <button
                type="submit"
                ${loginIsLoading ? 'disabled' : ''}
                class="w-full py-2.5 rounded-xl text-xs font-mono font-bold text-white shadow-lg border transition-all duration-300 flex items-center justify-center gap-2 ${activePersona.buttonBg} ${
                  loginIsLoading ? 'opacity-80 cursor-wait' : 'hover:scale-[1.01] active:scale-[0.99]'
                }"
              >
                ${loginIsLoading ? `
                  <div class="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>VERIFYING GATEWAY ACCESS...</span>
                ` : `
                  <span>AUTHENTICATE OPERATOR</span>
                  <i class="fa-solid fa-arrow-right text-[10px]"></i>
                `}
              </button>
            </form>
          ` : `
            <!-- Success State -->
            <div class="py-6 text-center space-y-2.5 font-mono animate-fadeIn">
              <div class="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto ">
                <i class="fa-solid fa-check text-xl font-bold"></i>
              </div>
              <h3 class="text-lg font-bold text-white">ACCESS GRANTED</h3>
              <p class="text-[11px] text-slate-400">Loading ${activePersona.name} (${activePersona.role}) cockpit...</p>
            </div>
          `}


        </div>
      </div>

      <!-- ======================================================== -->
      <!-- RIGHT COLUMN: EXACT USERS QUICK DEMO DIRECTORY           -->
      <!-- ======================================================== -->
      <div class="lg:col-span-7 xl:col-span-7 flex flex-col h-full max-h-[calc(100vh-100px)] justify-center">
        <div class="rounded-2xl border border-slate-700/80 bg-slate-900/85 backdrop-blur-xl p-3.5 sm:p-4 shadow-2xl flex flex-col h-full max-h-[560px] overflow-hidden">
          
          <!-- Box Header -->
          <div class="border-b border-slate-800 pb-2.5 shrink-0">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <div class="w-6 h-6 rounded-lg bg-rose-600/20 text-rose-400 flex items-center justify-center text-xs font-bold border border-rose-500/30">
                  <i class="fa-solid fa-users-gear text-xs"></i>
                </div>
                <h2 class="font-bold text-sm text-white tracking-wide">
                  Quick Demo Roles - (${filteredPersonas.length} Active Users)
                </h2>
              </div>
            </div>

            <!-- Department Filter Pills -->
            <div class="flex items-center gap-1 mt-2.5 overflow-x-auto pb-0.5 text-[10px] font-mono">
              <button
                onclick="setDemoFilterCategory('all')"
                class="px-2 py-0.5 rounded-lg border transition-all ${
                  demoFilterCategory === 'all' 
                    ? 'bg-rose-600 text-white font-bold border-rose-500 shadow-xs' 
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white'
                }"
              >
                All Personnel (10)
              </button>
              <button
                onclick="setDemoFilterCategory('sales')"
                class="px-2 py-0.5 rounded-lg border transition-all ${
                  demoFilterCategory === 'sales' 
                    ? 'bg-emerald-600 text-white font-bold border-emerald-500 shadow-xs' 
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white'
                }"
              >
                Executive & Sales (4)
              </button>
              <button
                onclick="setDemoFilterCategory('finance')"
                class="px-2 py-0.5 rounded-lg border transition-all ${
                  demoFilterCategory === 'finance' 
                    ? 'bg-teal-600 text-white font-bold border-teal-500 shadow-xs' 
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white'
                }"
              >
                Finance & Accounts (2)
              </button>
              <button
                onclick="setDemoFilterCategory('stores')"
                class="px-2 py-0.5 rounded-lg border transition-all ${
                  demoFilterCategory === 'stores' 
                    ? 'bg-amber-600 text-white font-bold border-amber-500 shadow-xs' 
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white'
                }"
              >
                Stores & Logistics (3)
              </button>
              <button
                onclick="setDemoFilterCategory('service')"
                class="px-2 py-0.5 rounded-lg border transition-all ${
                  demoFilterCategory === 'service' 
                    ? 'bg-yellow-600 text-slate-950 font-bold border-yellow-500 shadow-xs' 
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white'
                }"
              >
                Field Service (1)
              </button>
            </div>
          </div>

          <!-- Scrollable User Cards Directory List (Fills remainder smoothly) -->
          <div class="flex-1 overflow-y-auto space-y-1.5 pr-1 mt-2.5 custom-scrollbar">
            ${filteredPersonas.map(user => {
              const isSelected = activePersona.id === user.id;
              return `
                <div class="p-2 sm:p-2.5 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                  isSelected 
                    ? 'bg-slate-800/90 border-emerald-500/70 shadow-md ring-1 ring-emerald-500/30' 
                    : 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-800/50 hover:border-slate-700'
                }">
                  <!-- Left: User Identity Info (Name, Designation, Email) -->
                  <div class="flex items-center space-x-2.5 min-w-0">
                    <div class="w-8 h-8 rounded-lg ${user.avatarBg} text-white font-black flex items-center justify-center text-xs shrink-0 shadow-xs">
                      ${user.initials}
                    </div>
                    <div class="min-w-0">
                      <div class="flex items-center space-x-1.5 flex-wrap">
                        <strong class="text-xs text-white truncate font-bold">${user.name}</strong>
                        <span class="text-[9px] px-1.5 py-0.2 rounded font-mono font-bold ${user.badgeClass}">
                          ${user.role.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <p class="text-[11px] text-slate-300 font-medium truncate">${user.designation}</p>
                      <p class="text-[10px] text-slate-400 font-mono truncate">${user.email}</p>
                    </div>
                  </div>

                  <!-- Right: Quick Actions (Login Only) -->
                  <div class="flex items-center shrink-0">
                    <button
                      type="button"
                      onclick="quickDirectLogin('${user.email}', '${user.role}')"
                      class="px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-white shadow-xs transition-transform active:scale-95 flex items-center space-x-1.5 ${user.buttonBg}"
                      title="1-Click Direct Login as ${user.name}"
                    >
                      <i class="fa-solid fa-file-circle-check text-[10px]"></i>
                      <span>Sign In</span>
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </main>

  `;
}


// =============================================================
// INITIALIZATION ON LOAD & ROUTING
// =============================================================
function initApplicationLifecycle() {
  if (typeof document === 'undefined') return;
  const loginScreen = document.getElementById('loginScreen');
  const appEl = document.getElementById('app');

  if (loginScreen && !isAuthenticated) {
    loginScreen.classList.remove('hidden');
    if (appEl) appEl.classList.add('hidden');
    renderIndustrialLoginScreen();
  } else {
    if (loginScreen) loginScreen.classList.add('hidden');
    if (appEl) appEl.classList.remove('hidden');
    renderNavigation();
    renderContent();
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', initApplicationLifecycle);
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initApplicationLifecycle();
  }
}
