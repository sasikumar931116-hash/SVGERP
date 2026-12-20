/**
 * ELECTCARE SOLUTIONS ENTERPRISE ERP
 * Shared Types & Contracts
 * Aligned with Electcare Industrial Workflows
 */

export enum Role {
  MD = 'MD',                                   // Managing Director
  SALES_USER = 'SALES_USER',                   // Lead, Opportunity, Enquiry Type, Quotation, Internal Work Order
  SALES_MANAGER = 'SALES_MANAGER',             // Quotation Review & Approval (Sales)
  SALES_COORDINATOR = 'SALES_COORDINATOR',     // Sales Order verification, Client follow-up, Dispatch coordination
  SERVICE_COORDINATOR = 'SERVICE_COORDINATOR', // Maintenance Visit request, Document coordination, Client payment follow-up
  SERVICE_MANAGER = 'SERVICE_MANAGER',         // Quotation approval (Service), Maintenance User allocation, Service Report review
  MAINTENANCE_USER = 'MAINTENANCE_USER',       // Site Visit execution, Site Service Report / MOM
  SERVICE_CENTER_USER = 'SERVICE_CENTER_USER', // In-house Service Center / Repair user, Material Requests
  PURCHASE_USER = 'PURCHASE_USER',             // Material Purchase Requests, Supplier RFQs, Supplier Quotations, PO Creation
  PURCHASE_MANAGER = 'PURCHASE_MANAGER',       // Quotation Analysis (L1/L2/L3), Submitting to MD
  INVENTORY_USER = 'INVENTORY_USER',           // Store / Stock check, Allocation, Material Inward (GRN), Stock update
  ACCOUNTS_USER = 'ACCOUNTS_USER',             // Proforma Invoice, Client Payment receipt, Tax Invoice
  FINANCE_USER = 'FINANCE_USER',               // Bank details & GST details verification before Sales/Internal Work Order
  LOGISTICS_USER = 'LOGISTICS_USER',           // Dispatch readiness, Packing, E-Way Bill, Dispatch documents
  CLIENT = 'CLIENT',                           // Client portal / External Contact
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
  URGENT = 'URGENT',
}

export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  ESCALATED = 'ESCALATED',
}

export enum TaskSourceType {
  LEAD_FOLLOW_UP = 'LEAD_FOLLOW_UP',
  OPPORTUNITY_CONVERSION = 'OPPORTUNITY_CONVERSION',
  ENQUIRY_SPEC_REVIEW = 'ENQUIRY_SPEC_REVIEW',
  QUOTATION_SERVICE_APPROVAL = 'QUOTATION_SERVICE_APPROVAL',
  QUOTATION_SALES_APPROVAL = 'QUOTATION_SALES_APPROVAL',
  CLIENT_QUOTATION_FOLLOWUP = 'CLIENT_QUOTATION_FOLLOWUP',
  FINANCE_CUSTOMER_VERIFICATION = 'FINANCE_CUSTOMER_VERIFICATION',
  INTERNAL_WORK_ORDER_ROUTING = 'INTERNAL_WORK_ORDER_ROUTING',
  MAINTENANCE_VISIT_ALLOCATION = 'MAINTENANCE_VISIT_ALLOCATION',
  MAINTENANCE_VISIT_EXECUTION = 'MAINTENANCE_VISIT_EXECUTION',
  SERVICE_REPORT_REVIEW = 'SERVICE_REPORT_REVIEW',
  PROFORMA_INVOICE_PREPARATION = 'PROFORMA_INVOICE_PREPARATION',
  TAX_INVOICE_PREPARATION = 'TAX_INVOICE_PREPARATION',
  PAYMENT_FOLLOWUP = 'PAYMENT_FOLLOWUP',
  MATERIAL_PURCHASE_REQUEST = 'MATERIAL_PURCHASE_REQUEST',
  QUOTATION_ANALYSIS_APPROVAL = 'QUOTATION_ANALYSIS_APPROVAL',
  PURCHASE_ORDER_ISSUANCE = 'PURCHASE_ORDER_ISSUANCE',
  GRN_INWARD_QC_INSPECTION = 'GRN_INWARD_QC_INSPECTION',
  DISPATCH_REQUEST_EXECUTION = 'DISPATCH_REQUEST_EXECUTION',
  MANUAL_TODO = 'MANUAL_TODO',
}

export interface TaskDto {
  id: string;
  taskNumber: string;
  title: string;
  description?: string | null;
  priority: TaskPriority;
  status: TaskStatus;
  sourceType: TaskSourceType;
  sourceId?: string | null;
  actionUrl?: string | null;
  dueDate?: string | null;
  completedAt?: string | null;
  assignedToId: string;
  assignedToName?: string;
  assignedRole?: Role;
  createdById?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  priority?: TaskPriority;
  sourceType?: TaskSourceType;
  sourceId?: string;
  actionUrl?: string;
  dueDate?: string;
  assignedToId: string;
}

// -------------------------------------------------------------
// CRM MODULE TYPES
// -------------------------------------------------------------

export enum LeadStage {
  NEW_LEAD = 'NEW_LEAD',
  CONTACTED = 'CONTACTED',
  CONVERTED_TO_OPPORTUNITY = 'CONVERTED_TO_OPPORTUNITY',
  DISQUALIFIED = 'DISQUALIFIED',
}

export enum EnquiryType {
  MAINTENANCE_AND_SERVICE = 'MAINTENANCE_AND_SERVICE',
  NEW_PANEL_MANUFACTURING = 'NEW_PANEL_MANUFACTURING',
  SPARES_SUPPLY = 'SPARES_SUPPLY',
}

export enum OpportunityStage {
  NEW_OPPORTUNITY = 'NEW_OPPORTUNITY',
  ENQUIRY_SPEC_CAPTURED = 'ENQUIRY_SPEC_CAPTURED',
  QUOTATION_CREATED = 'QUOTATION_CREATED',
  SENT_FOR_MANAGER_APPROVAL = 'SENT_FOR_MANAGER_APPROVAL',
  QUOTATION_APPROVED = 'QUOTATION_APPROVED',
  SENT_TO_CLIENT = 'SENT_TO_CLIENT',
  CLIENT_APPROVED = 'CLIENT_APPROVED',
  INTERNAL_WORK_ORDER_CREATED = 'INTERNAL_WORK_ORDER_CREATED',
  WON = 'WON',
  LOST = 'LOST',
}

export enum FinanceVerificationStatus {
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED',
}

export interface LeadDto {
  id: string;
  leadNumber: string;
  clientName: string;
  companyName?: string | null;
  email?: string | null;
  phone: string;
  locationCity?: string | null;
  source?: string | null;
  stage: LeadStage;
  estimatedValue?: number | null;
  notes?: string | null;
  assignedToId: string;
  assignedToName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OpportunityDto {
  id: string;
  opportunityNumber: string;
  title: string;
  enquiryType: EnquiryType;
  stage: OpportunityStage;
  estimatedValue?: number | null;
  notes?: string | null;
  leadId?: string | null;
  customerId?: string | null;
  customerName?: string;
  assignedToId: string;
  assignedToName?: string;
  serviceDetails?: any;
  panelSpecs?: any;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerDto {
  id: string;
  customerCode: string;
  companyName: string;
  contactPerson: string;
  email?: string | null;
  phone: string;
  gstin?: string | null;
  pan?: string | null;
  billingAddress: string;
  shippingAddress?: string | null;
  creditDays: number;
  bankName?: string | null;
  bankAccountNo?: string | null;
  bankIfsc?: string | null;
  bankBranch?: string | null;
  financeVerificationStatus: FinanceVerificationStatus;
  financeVerifiedAt?: string | null;
  financeVerifiedBy?: string | null;
  financeRemarks?: string | null;
  createdAt: string;
}

// -------------------------------------------------------------
// SERVICE MODULE TYPES (FLOW 2 & FLOW 3)
// -------------------------------------------------------------

export enum ServiceFlowPath {
  TAX_INVOICE = 'TAX_INVOICE',         // Flow 2: Standard Service -> Visit -> SSR -> Tax Invoice -> Payment
  PROFORMA_INVOICE = 'PROFORMA_INVOICE', // Flow 3: Proforma Invoice -> Advance Payment -> Visit -> SSR -> Tax Invoice
}

export enum ServiceStatus {
  IWO_RECEIVED = 'IWO_RECEIVED',
  PROFORMA_REQUESTED = 'PROFORMA_REQUESTED',
  PROFORMA_ISSUED = 'PROFORMA_ISSUED',
  ADVANCE_PAYMENT_CONFIRMED = 'ADVANCE_PAYMENT_CONFIRMED',
  VISIT_REQUESTED = 'VISIT_REQUESTED',
  ENGINEER_ALLOCATED = 'ENGINEER_ALLOCATED',
  ENGINEER_ON_SITE = 'ENGINEER_ON_SITE',
  REPORT_SUBMITTED = 'REPORT_SUBMITTED',
  REPORT_APPROVED = 'REPORT_APPROVED',
  TAX_INVOICE_REQUESTED = 'TAX_INVOICE_REQUESTED',
  TAX_INVOICE_ISSUED = 'TAX_INVOICE_ISSUED',
  DOCUMENTS_SENT_TO_CLIENT = 'DOCUMENTS_SENT_TO_CLIENT',
  COMPLETED = 'COMPLETED',
}

export enum NatureOfCall {
  CHARGEABLE = 'CHARGEABLE',
  NON_CHARGEABLE = 'NON_CHARGEABLE',
}

export enum NatureOfWork {
  COMMISSIONING = 'COMMISSIONING',
  AMC = 'AMC',
  SERVICE_AND_MAINTENANCE = 'SERVICE_AND_MAINTENANCE',
  BREAKDOWN = 'BREAKDOWN',
}

export interface SiteServiceReportDto {
  id: string;
  reportNumber: string; // SSR-2026-0001
  ticketNumber: string; // SVG-SRV-2026-0012
  reportDate: string;   // 29.05.2025
  poNumberAndDate: string; // PO: IPI/25-26/019 Dt: 20.06.2025
  natureOfCall: NatureOfCall;
  natureOfWork: NatureOfWork;
  
  // Customer details
  customerName: string;
  customerAddress: string;
  contactPersons: Array<{
    name: string;
    designation: string;
    phone: string;
    email: string;
  }>;

  // Engineer travel / time
  serviceEngineers: Array<{
    name: string;
    designation: string;
    empId: string;
  }>;
  startFromLocation: { date: string; time: string; place: string };
  reachedSite: { date: string; time: string };
  leaveSite: { date: string; time: string };
  chargeableDays: string; // e.g. "Lumsum" or "2 Days"

  // System & equipment
  controlSystemTypes: string[]; // ['MCC PANEL', 'PLC / DCS PANEL', ...]
  driveVfdModel?: string; // DCS800-S02-680A-5
  plcHmiModel?: string;   // N5K & CP405
  productSrNo?: string;   // KCP-2512
  machineDetails?: string; // DC Centrifuge Control System
  suppliedByOem?: string;  // KCP
  application?: string;

  // Field Observations
  customerReportedProblem: string[];
  workDoneOnSite: string[];
  workConclusionOnSite: string[];
  dailyTimeReports: Array<{
    date: string;
    workStartTime: string;
    workEndTime: string;
  }>;
  recommendationsToCustomer: string[];
  ifNotCompletedAction?: string;
  ticketStatus: 'COMPLETED' | 'NOT_COMPLETED';

  // Dual Sign-off
  customerSignOff: {
    name: string;
    designation: string;
    date: string;
    place: string;
    signatureUrl?: string;
  };
  engineerSignOff: {
    name: string;
    designation: string;
    date: string;
    place: string;
    signatureUrl?: string;
  };

  // Photos & Geolocation Verification
  geolocation?: ServiceGeolocationDto;
  photos?: ServicePhotoDto[];

  approvedByManager?: string;
  managerApprovedAt?: string;
}

export interface ServiceGeolocationDto {
  latitude: number;
  longitude: number;
  accuracyMeters?: number;
  locationName?: string;
  capturedAt: string;
  mapUrl?: string;
}

export interface ServicePhotoDto {
  id: string;
  url: string;
  caption: string;
  category:
    | 'SAFETY_PHOTO_CHECKIN'
    | 'PANEL_NAMEPLATE'
    | 'BEFORE_WORK'
    | 'WORK_IN_PROGRESS'
    | 'AFTER_WORK'
    | 'DEFECT_COMPONENT'
    | 'THERMAL_SCAN'
    | 'SIGNED_SSR_SOFTCOPY'
    | 'EXPENSE_BILL';
  uploadedAt: string;
}

// -------------------------------------------------------------
// SOP EXTENSIONS: TRAVEL, SAFETY, PROTOCOL & DAILY EXPENSES / DA
// -------------------------------------------------------------

export enum SchedulePriority {
  STANDARD = 'STANDARD',       // Schedule Date Based on Customer Request
  TOP_PRIORITY = 'TOP_PRIORITY', // Schedule Date Immediately Based on Customer Request
}

export enum TravelScope {
  DOMESTIC = 'DOMESTIC',
  INTERNATIONAL = 'INTERNATIONAL',
}

export enum TravelMode {
  FLIGHT = 'FLIGHT',
  TRAIN = 'TRAIN',
  CAB_TAXI = 'CAB_TAXI',
  BUS = 'BUS',
  COMPANY_VEHICLE = 'COMPANY_VEHICLE',
}

export enum AccommodationType {
  HOTEL = 'HOTEL',
  GUEST_HOUSE = 'GUEST_HOUSE',
  CLIENT_QUARTERS = 'CLIENT_QUARTERS',
  SELF_ARRANGED = 'SELF_ARRANGED',
}

export enum TravelBookingStatus {
  REQUESTED = 'REQUESTED',
  COORDINATOR_REVIEWED = 'COORDINATOR_REVIEWED',
  BOOKED = 'BOOKED',
  TICKETS_ISSUED = 'TICKETS_ISSUED',
  CANCELLED = 'CANCELLED',
}

export interface TravelBookingRequestDto {
  id: string;
  requestNo: string;
  ticketId: string;
  ticketNumber: string;
  customerName: string;
  destinationCity: string;
  destinationStateOrCountry: string;
  travelScope: TravelScope;
  priority: SchedulePriority;
  departureDate: string;
  returnDate: string;
  travelMode: TravelMode;
  accommodationType: AccommodationType;
  passengerNames: string[];
  visaRequired?: boolean;
  visaStatus?: 'NOT_APPLICABLE' | 'APPLIED' | 'VISA_APPROVED' | 'REJECTED';
  visaDocumentUrl?: string;
  ticketAttachments?: string[];
  hotelDetails?: string;
  specialInstructions?: string;
  status: TravelBookingStatus;
  requestedBy: string;
  requestedAt: string;
  bookedBy?: string;
  bookedAt?: string;
}

export interface SiteSafetyCheckDto {
  hasSafetyHelmet: boolean;
  hasSafetyShoes: boolean;
  hasHighVisVest: boolean;
  hasSafetyGlasses: boolean;
  hasArcFlashSuitOrGloves: boolean;
  hasLockoutTagoutKit: boolean;
  safetyBriefingCompleted: boolean;
  sitePermitToWorkNumber?: string;
  checkedAt: string;
  safetyPhotoUrl?: string;
}

export interface SiteArrivalProtocolDto {
  customerDiscussionCompleted: boolean;
  customerDiscussionNotes: string;
  problemIdentified: boolean;
  problemDataAndValues: string;
  sparesAssessment: 'SPARES_AVAILABLE' | 'SPARES_REQUIRED_FROM_COMPANY' | 'NO_SPARES_NEEDED';
  fieldPrNumber?: string;
  solutionExecuted: boolean;
  solutionParametersAndValues: string;
  reportSignedByClient: boolean;
  customerFeedbackScore: 1 | 2 | 3 | 4 | 5;
  customerFeedbackComments: string;
  financeClearanceApproved: boolean;
}

export enum ExpenseCategory {
  DAILY_ALLOWANCE = 'DAILY_ALLOWANCE',
  TRAVEL_CONVEYANCE = 'TRAVEL_CONVEYANCE',
  LODGING_HOTEL = 'LODGING_HOTEL',
  FOOD_MEALS = 'FOOD_MEALS',
  TOOLS_SPARES_PURCHASE = 'TOOLS_SPARES_PURCHASE',
  INCIDENTAL_EXPENSE = 'INCIDENTAL_EXPENSE',
}

export enum ExpenseApprovalStatus {
  SUBMITTED = 'SUBMITTED',
  COORDINATOR_APPROVED = 'COORDINATOR_APPROVED',
  MD_APPROVED = 'MD_APPROVED',
  FINANCE_PAID = 'FINANCE_PAID',
  REJECTED = 'REJECTED',
}

export interface ServiceExpenseItemDto {
  id: string;
  date: string;
  category: ExpenseCategory;
  description: string;
  amount: number;
  billNumber?: string;
  receiptAttachmentUrl?: string;
}

export interface ServiceExpenseClaimDto {
  id: string;
  claimNumber: string;
  ticketId: string;
  ticketNumber: string;
  engineerName: string;
  engineerEmpId: string;
  periodStart: string;
  periodEnd: string;
  totalDays: number;
  dailyAllowanceRate: number;
  totalDaAmount: number;
  totalBillableExpenses: number;
  grandTotalClaimed: number;
  items: ServiceExpenseItemDto[];
  status: ExpenseApprovalStatus;
  submittedAt: string;
  coordinatorApprovedBy?: string;
  coordinatorApprovedAt?: string;
  coordinatorRemarks?: string;
  mdApprovedBy?: string;
  mdApprovedAt?: string;
  mdRemarks?: string;
  financeReleasedBy?: string;
  financeReleasedAt?: string;
  financePaymentRef?: string;
}

export interface ServiceBudgetLimitDto {
  allowedManDays: number;
  actualManDays: number;
  fixedLumpsumBudget: number;
  actualCostIncurred: number;
  isOverLimit: boolean;
  supplementaryWorkOrderNo?: string;
  clientApprovalDate?: string;
  salesEngineerNotified: boolean;
}

// -------------------------------------------------------------
// INVOICE MODULE TYPES (PROFORMA & TAX INVOICE)
// -------------------------------------------------------------

export enum InvoiceType {
  PROFORMA_INVOICE = 'PROFORMA_INVOICE',
  TAX_INVOICE = 'TAX_INVOICE',
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  PARTIALLY_PAID = 'PARTIALLY_PAID',
  PAID = 'PAID',
}

export interface InvoiceItemDto {
  itemNo: number;
  description: string;
  hsnCode: string;
  gstPct: number;
  quantity: number;
  uom: string;
  unitRate: number;
  amount: number;
}

export interface HsnSummaryDto {
  hsnCode: string;
  taxableValue: number;
  cgstPct: number;
  cgstAmount: number;
  sgstPct: number;
  sgstAmount: number;
  igstPct: number;
  igstAmount: number;
  totalTax: number;
}

export interface InvoiceDto {
  id: string;
  invoiceNumber: string; // e.g. FQSL2526-01
  invoiceType: InvoiceType;
  invoiceDate: string; // 21.06.2025
  proformaInvoiceNo?: string;
  proformaInvoiceDate?: string;
  eWayBillNo?: string;
  eWayBillDate?: string;
  buyersOrderNo?: string;
  buyersOrderDate?: string;
  deliveryNoteNo?: string;
  deliveryNoteDate?: string;
  transportLrNo?: string;
  vehicleNo?: string;
  modeOfPayment?: string;
  freightChargesType?: string;
  termsOfDelivery?: string;
  despatchThrough?: string;
  destination?: string;

  // Company details
  companyName: string;
  companyAddress: string;
  companyCin?: string;
  companyGstin: string;
  companyPan: string;
  companyState: string;
  companyStateCode: string;

  // Consignee (Ship To)
  consigneeName: string;
  consigneeAddress: string;
  consigneeGstin?: string;
  consigneePan?: string;
  consigneeState: string;
  consigneeStateCode: string;

  // Buyer (Bill To)
  buyerName: string;
  buyerAddress: string;
  buyerGstin?: string;
  buyerPan?: string;
  buyerState: string;
  buyerStateCode: string;

  items: InvoiceItemDto[];
  hsnSummary: HsnSummaryDto[];
  taxableAmount: number;
  totalCgst: number;
  totalSgst: number;
  totalIgst: number;
  grandTotal: number;
  taxAmountInWords: string;
  grandTotalInWords: string;

  bankDetails: {
    bankName: string;
    accountNo: string;
    ifscCode: string;
    branch: string;
  };

  paymentStatus: PaymentStatus;
  amountPaid?: number;
  balanceDue?: number;
  paidAt?: string;
  transactionRef?: string;
}

// -------------------------------------------------------------
// TALLY-STYLE ACCOUNTS & FINANCIAL MANAGEMENT MODULE
// -------------------------------------------------------------

export enum VoucherType {
  SALES = 'SALES',       // F8 in Tally - Panel Sales & Service Billing
  PURCHASE = 'PURCHASE', // F9 in Tally - Vendor Bills & Material Purchases
  PAYMENT = 'PAYMENT',   // F5 in Tally - Vendor Remittance, Expenses, Salaries
  RECEIPT = 'RECEIPT',   // F6 in Tally - Client Collections, Advance UTRs
  JOURNAL = 'JOURNAL',   // F7 in Tally - Adjustments, Provisions, Depreciation
  CONTRA = 'CONTRA',     // F4 in Tally - Cash to Bank / Bank to Cash / Inter-bank
}

export enum AccountGroup {
  CURRENT_ASSETS = 'CURRENT_ASSETS',
  FIXED_ASSETS = 'FIXED_ASSETS',
  CURRENT_LIABILITIES = 'CURRENT_LIABILITIES',
  CAPITAL_ACCOUNT = 'CAPITAL_ACCOUNT',
  DIRECT_INCOMES = 'DIRECT_INCOMES',
  INDIRECT_INCOMES = 'INDIRECT_INCOMES',
  DIRECT_EXPENSES = 'DIRECT_EXPENSES',
  INDIRECT_EXPENSES = 'INDIRECT_EXPENSES',
}

export interface LedgerAccountDto {
  id: string;
  code: string;
  name: string;
  group: AccountGroup;
  subGroup: string; // e.g. "Bank Accounts", "Sundry Debtors", "Duties & Taxes"
  openingBalance: number;
  currentBalance: number;
  balanceType: 'DR' | 'CR';
}

export interface VoucherEntryLineDto {
  ledgerId: string;
  ledgerName: string;
  type: 'DR' | 'CR';
  amount: number;
  particulars?: string;
}

export interface VoucherDto {
  id: string;
  voucherNumber: string; // e.g. "SL/26-27/0042", "RCT/26-27/0018", "PMT/26-27/0025"
  voucherType: VoucherType;
  voucherDate: string;
  referenceNo?: string;
  narration: string;
  totalAmount: number;
  lines: VoucherEntryLineDto[];
  linkedInvoiceId?: string;
  linkedPoId?: string;
  createdAt: string;
}

export interface TrialBalanceItemDto {
  groupName: string;
  ledgerName: string;
  debit: number;
  credit: number;
}

export interface ProfitLossStatementDto {
  period: string;
  salesRevenue: number;
  serviceRevenue: number;
  totalRevenue: number;
  costOfMaterialsConsumed: number;
  directExpenses: number;
  grossProfit: number;
  grossProfitPct: number;
  indirectExpenses: number;
  netProfit: number;
  netProfitPct: number;
}

export interface BalanceSheetDto {
  asOnDate: string;
  liabilities: Array<{ name: string; amount: number }>;
  totalLiabilities: number;
  assets: Array<{ name: string; amount: number }>;
  totalAssets: number;
  difference: number;
}

export interface GstTaxSummaryDto {
  period: string;
  outputCgst: number;
  outputSgst: number;
  outputIgst: number;
  totalOutputLiability: number;
  inputCgst: number;
  inputSgst: number;
  inputIgst: number;
  totalInputCredit: number;
  netCgstPayable: number;
  netSgstPayable: number;
  netIgstPayable: number;
  netTotalGstPayable: number;
}

// -------------------------------------------------------------
// STRICT ROLE-BASED ACCESS CONTROL (RBAC)
// -------------------------------------------------------------

export type AppModuleId =
  | 'dashboard'
  | 'tasks'
  | 'crm'
  | 'sales'
  | 'purchase'
  | 'inventory'
  | 'manufacturing'
  | 'service'
  | 'accounts'
  | 'print-formats'
  | 'settings';

export const ROLE_PERMISSIONS: Record<Role, AppModuleId[]> = {
  [Role.MD]: [
    'dashboard',
    'tasks',
    'crm',
    'sales',
    'purchase',
    'inventory',
    'manufacturing',
    'service',
    'accounts',
    'print-formats',
    'settings',
  ],
  [Role.SALES_USER]: ['dashboard', 'tasks', 'crm', 'sales', 'print-formats'],
  [Role.SALES_MANAGER]: ['dashboard', 'tasks', 'crm', 'sales', 'print-formats'],
  [Role.SALES_COORDINATOR]: ['dashboard', 'tasks', 'sales', 'service', 'print-formats'],
  [Role.SERVICE_COORDINATOR]: ['dashboard', 'tasks', 'service', 'print-formats'],
  [Role.SERVICE_MANAGER]: ['dashboard', 'tasks', 'service', 'print-formats'],
  [Role.MAINTENANCE_USER]: ['dashboard', 'tasks', 'service', 'print-formats'],
  [Role.SERVICE_CENTER_USER]: ['dashboard', 'tasks', 'service', 'inventory'],
  [Role.PURCHASE_USER]: ['dashboard', 'tasks', 'purchase', 'inventory', 'print-formats'],
  [Role.PURCHASE_MANAGER]: ['dashboard', 'tasks', 'purchase', 'inventory', 'print-formats'],
  [Role.INVENTORY_USER]: ['dashboard', 'tasks', 'inventory', 'print-formats'],
  [Role.ACCOUNTS_USER]: ['dashboard', 'tasks', 'accounts', 'service', 'print-formats'],
  [Role.FINANCE_USER]: ['dashboard', 'tasks', 'accounts', 'crm', 'print-formats'],
  [Role.LOGISTICS_USER]: ['dashboard', 'tasks', 'inventory', 'print-formats'],
  [Role.CLIENT]: ['print-formats'],
};

export function isModuleAllowed(role: Role, moduleId: AppModuleId): boolean {
  const allowed = ROLE_PERMISSIONS[role];
  return allowed ? allowed.includes(moduleId) : false;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  timestamp: string;
}

export * from './validations';

