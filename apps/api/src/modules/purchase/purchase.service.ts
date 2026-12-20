import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import {
  Role,
  TaskPriority,
  TaskSourceType,
  validateMobile,
  validateGSTIN,
  validatePAN,
  validateIFSC,
} from '@electcare/shared-types';
import { TasksService } from '../tasks/tasks.service';

@Injectable()
export class PurchaseService {
  private readonly logger = new Logger(PurchaseService.name);

  // In-memory data structures for workflow execution
  private materialRequests: Map<string, any> = new Map();
  private suppliers: Map<string, any> = new Map();
  private quotationAnalyses: Map<string, any> = new Map();
  private purchaseOrders: Map<string, any> = new Map();
  private grns: Map<string, any> = new Map();

  constructor(private readonly tasksService: TasksService) {
    this.seedInitialPurchaseData();
  }

  private seedInitialPurchaseData() {
    // 1. Seed Suppliers
    const s1 = {
      id: 'vend-001',
      vendorCode: 'VEND-0001',
      name: 'Schneider Electric India Private Limited',
      contactPerson: 'Mr. Vivek Sharma (Regional Distribution)',
      phone: '9840112233',
      email: 'orders.south@se.com',
      gstin: '33AAACS1234F1Z4',
      pan: 'AAACS1234F',
      bankName: 'HDFC Bank',
      bankAccountNo: '50200012345678',
      bankIfsc: 'HDFC0000123',
      address: 'Industrial Corridor, Sriperumbudur, Tamil Nadu - 602105',
      paymentTerms: '30% Advance, Balance against Proforma before dispatch',
      createdAt: new Date().toISOString(),
    };
    this.suppliers.set(s1.id, s1);

    const s2 = {
      id: 'vend-002',
      vendorCode: 'VEND-0002',
      name: 'Larsen & Toubro Limited (L&T Switchgear)',
      contactPerson: 'Mr. R. Sundar (Key Accounts)',
      phone: '9841099881',
      email: 'switchgear.sales@ltts.com',
      gstin: '33AAACL1234F1Z8',
      pan: 'AAACL1234F',
      bankName: 'State Bank of India',
      bankAccountNo: '109922334455',
      bankIfsc: 'SBIN0001234',
      address: 'Mount Poonamallee Road, Manapakkam, Chennai - 600089',
      paymentTerms: '100% against GRN Inward within 30 days',
      createdAt: new Date().toISOString(),
    };
    this.suppliers.set(s2.id, s2);

    const s3 = {
      id: 'vend-003',
      vendorCode: 'VEND-0003',
      name: 'ABB India Limited (Drive Automation)',
      contactPerson: 'Mr. Arvind Swamy',
      phone: '9880144556',
      email: 'drives.enquiry@in.abb.com',
      gstin: '29AAACA1234F1Z1',
      pan: 'AAACA1234F',
      bankName: 'Citibank N.A.',
      bankAccountNo: '0011223344',
      bankIfsc: 'CITI0000001',
      address: 'Peenya Industrial Area, Bengaluru, Karnataka - 560058',
      paymentTerms: '20% Advance, 80% against Tax Invoice',
      createdAt: new Date().toISOString(),
    };
    this.suppliers.set(s3.id, s3);

    // 2. Seed Material Request (Workflow Step 1)
    const mr1 = {
      id: 'mr-001',
      mrNumber: 'ELC-MR-2026-0001',
      raisedByRole: Role.SERVICE_COORDINATOR,
      raisedByName: 'Anitha Sekar (Service Coordinator)',
      reason: 'Urgent breakdown requirement for Davangere Sugar Mill (VFD Control Card & Fan)',
      status: 'QUOTATION_ANALYSIS_PREPARED',
      requiredDate: '2026-07-28',
      items: [
        {
          itemNo: 1,
          partCode: 'ELC-VFD-CARD-09',
          description: 'Control Motherboard Card for 90kW VFD Drive (ATV630)',
          quantity: 1,
          uom: 'Nos',
        },
        {
          itemNo: 2,
          partCode: 'ELC-FAN-415',
          description: 'Internal Cooling Fan Assembly 230V AC (Frame 4)',
          quantity: 2,
          uom: 'Nos',
        },
      ],
      createdAt: new Date().toISOString(),
    };
    this.materialRequests.set(mr1.id, mr1);

    // 3. Seed Quotation Analysis with L1, L2, L3 (Workflow Step 7 & 8)
    const qa1 = {
      id: 'qa-001',
      qaNumber: 'ELC-QA-2026-0001',
      materialRequestId: mr1.id,
      mrNumber: mr1.mrNumber,
      status: 'SUBMITTED_FOR_MD_APPROVAL',
      submittedBy: 'Muthusamy P (Purchase Manager)',
      quotes: [
        {
          rank: 'L1', // Lowest Price
          vendorId: s1.id,
          vendorName: s1.name,
          quotedTotal: 48500.00,
          leadTime: '5 Days',
          paymentTerms: '30% Advance',
          remarks: 'Official distributor stock ready for immediate dispatch',
        },
        {
          rank: 'L2', // Second Lowest
          vendorId: s2.id,
          vendorName: s2.name,
          quotedTotal: 52000.00,
          leadTime: '8 Days',
          paymentTerms: '30 Days Credit',
          remarks: 'Equivalent rating proposed',
        },
        {
          rank: 'L3', // Third Lowest
          vendorId: s3.id,
          vendorName: s3.name,
          quotedTotal: 58500.00,
          leadTime: '14 Days',
          paymentTerms: '20% Advance',
          remarks: 'Factory dispatch from Bengaluru unit',
        },
      ],
      recommendedVendorId: s1.id,
      recommendedVendorName: s1.name,
      mdApproved: false,
      mdRemarks: null,
      createdAt: new Date().toISOString(),
    };
    this.quotationAnalyses.set(qa1.id, qa1);
  }

  // -------------------------------------------------------------
  // STEP 1: RAISE MATERIAL REQUEST
  // (Inventory User, Sales Coordinator, Service Coordinator, Service Center)
  // -------------------------------------------------------------

  async getMaterialRequests() {
    return Array.from(this.materialRequests.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }

  async createMaterialRequest(dto: {
    raisedByRole: Role;
    raisedByName: string;
    reason: string;
    requiredDate: string;
    items: Array<{ description: string; partCode?: string; quantity: number; uom?: string }>;
  }) {
    const id = `mr-${Date.now().toString().slice(-4)}`;
    const mrNumber = `ELC-MR-2026-${String(this.materialRequests.size + 1).padStart(4, '0')}`;

    const newMR = {
      id,
      mrNumber,
      raisedByRole: dto.raisedByRole,
      raisedByName: dto.raisedByName,
      reason: dto.reason,
      requiredDate: dto.requiredDate,
      status: 'PENDING_PURCHASE_REVIEW',
      items: dto.items.map((it, idx) => ({
        itemNo: idx + 1,
        partCode: it.partCode || `ELC-ITM-${idx + 1}`,
        description: it.description,
        quantity: Number(it.quantity) || 1,
        uom: it.uom || 'Nos',
      })),
      createdAt: new Date().toISOString(),
    };

    this.materialRequests.set(id, newMR);

    // Auto-trigger To-Do for Purchase User (Workflow Step 2: Receive Material Request Notification)
    await this.tasksService.createTask({
      title: `Review New Material Request: ${newMR.mrNumber}`,
      description: `Raised by ${newMR.raisedByName} (${newMR.raisedByRole}). Reason: ${newMR.reason}. Identify suppliers and send RFQs.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.MATERIAL_PURCHASE_REQUEST,
      sourceId: newMR.id,
      actionUrl: `/purchase?tab=requests&id=${newMR.id}`,
      dueDate: new Date(Date.now() + 43200000).toISOString(),
      assignedToId: 'usr-purchase-01', // Purchase User
    });

    return newMR;
  }

  // -------------------------------------------------------------
  // STEP 4: NEW SUPPLIER REGISTRATION
  // Strictly enforces: 10-digit Phone, 15-char GSTIN, PAN, Bank IFSC
  // -------------------------------------------------------------

  async getSuppliers() {
    return Array.from(this.suppliers.values());
  }

  async registerSupplier(dto: any) {
    // 1. Enforce Mobile rule
    const phoneCheck = validateMobile(dto.phone);
    if (!phoneCheck.isValid) {
      throw new BadRequestException(`Supplier Phone Error: ${phoneCheck.error}`);
    }

    // 2. Enforce GSTIN rule
    const gstinCheck = validateGSTIN(dto.gstin);
    if (!gstinCheck.isValid) {
      throw new BadRequestException(`Supplier GSTIN Error: ${gstinCheck.error}`);
    }

    // 3. Enforce IFSC rule if provided
    if (dto.bankIfsc) {
      const ifscCheck = validateIFSC(dto.bankIfsc);
      if (!ifscCheck.isValid) {
        throw new BadRequestException(`Supplier Bank IFSC Error: ${ifscCheck.error}`);
      }
      dto.bankIfsc = ifscCheck.cleanValue;
    }

    const id = `vend-${Date.now().toString().slice(-4)}`;
    const vendorCode = `VEND-${String(this.suppliers.size + 1).padStart(4, '0')}`;

    const newSupplier = {
      id,
      vendorCode,
      name: dto.name,
      contactPerson: dto.contactPerson,
      phone: phoneCheck.cleanValue,
      email: dto.email,
      gstin: gstinCheck.cleanValue,
      pan: gstinCheck.derivedPAN || dto.pan,
      bankName: dto.bankName || '',
      bankAccountNo: dto.bankAccountNo || '',
      bankIfsc: dto.bankIfsc || '',
      address: dto.address,
      paymentTerms: dto.paymentTerms || '30 Days Net',
      createdAt: new Date().toISOString(),
    };

    this.suppliers.set(id, newSupplier);
    return newSupplier;
  }

  // -------------------------------------------------------------
  // STEP 7 & 8: PREPARE QUOTATION ANALYSIS (L1, L2, L3) & MD APPROVAL
  // -------------------------------------------------------------

  async getQuotationAnalyses() {
    return Array.from(this.quotationAnalyses.values());
  }

  async createQuotationAnalysis(mrId: string, supplierQuotes: Array<{
    vendorId: string;
    quotedTotal: number;
    leadTime: string;
    paymentTerms: string;
    remarks?: string;
  }>) {
    const mr = this.materialRequests.get(mrId);
    if (!mr) throw new NotFoundException(`Material Request ${mrId} not found`);

    // Sort by Quoted Total in ascending order to establish L1, L2, L3
    const sorted = [...supplierQuotes].sort((a, b) => a.quotedTotal - b.quotedTotal);
    const rankedQuotes = sorted.map((q, idx) => {
      const vendor = this.suppliers.get(q.vendorId);
      return {
        rank: `L${idx + 1}`, // L1, L2, L3...
        vendorId: q.vendorId,
        vendorName: vendor ? vendor.name : 'Unknown Supplier',
        quotedTotal: Number(q.quotedTotal),
        leadTime: q.leadTime,
        paymentTerms: q.paymentTerms,
        remarks: q.remarks || '',
      };
    });

    const qaId = `qa-${Date.now().toString().slice(-4)}`;
    const qaNumber = `ELC-QA-2026-${String(this.quotationAnalyses.size + 1).padStart(4, '0')}`;

    const newQA = {
      id: qaId,
      qaNumber,
      materialRequestId: mrId,
      mrNumber: mr.mrNumber,
      status: 'SUBMITTED_FOR_MD_APPROVAL',
      submittedBy: 'Muthusamy P (Purchase Manager)',
      quotes: rankedQuotes,
      recommendedVendorId: rankedQuotes[0]?.vendorId,
      recommendedVendorName: rankedQuotes[0]?.vendorName,
      mdApproved: false,
      mdRemarks: null,
      createdAt: new Date().toISOString(),
    };

    this.quotationAnalyses.set(qaId, newQA);

    // Auto-trigger To-Do for MD (Workflow Step 8: Quotation Analysis & MD Approval)
    await this.tasksService.createTask({
      title: `Approve Quotation Analysis: ${newQA.qaNumber} (L1: ${rankedQuotes[0]?.vendorName})`,
      description: `Analysis for ${mr.mrNumber}. L1 Quote: ₹${rankedQuotes[0]?.quotedTotal.toLocaleString('en-IN')}. MD Approval required to raise PO.`,
      priority: TaskPriority.CRITICAL,
      sourceType: TaskSourceType.QUOTATION_ANALYSIS_APPROVAL,
      sourceId: qaId,
      actionUrl: `/purchase?tab=analysis&id=${qaId}`,
      dueDate: new Date(Date.now() + 28800000).toISOString(),
      assignedToId: 'usr-md-01', // MD: Venugopal S
    });

    return newQA;
  }

  // -------------------------------------------------------------
  // STEP 9: MD APPROVAL
  // -------------------------------------------------------------

  async approveQuotationAnalysisByMD(qaId: string, mdRemarks?: string) {
    const qa = this.quotationAnalyses.get(qaId);
    if (!qa) throw new NotFoundException(`Quotation Analysis ${qaId} not found`);

    qa.mdApproved = true;
    qa.status = 'MD_APPROVED';
    qa.mdRemarks = mdRemarks || 'Approved. Proceed with PO to L1 supplier.';
    qa.approvedAt = new Date().toISOString();
    this.quotationAnalyses.set(qaId, qa);

    // Auto-trigger To-Do for Purchase User (Workflow Step 9 & 10: Instruct to raise PO)
    await this.tasksService.createTask({
      title: `MD Approved: Raise PO for ${qa.recommendedVendorName} (${qa.qaNumber})`,
      description: `MD approved quotation analysis. Issue official Purchase Order for Material Request ${qa.mrNumber}.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.PURCHASE_ORDER_ISSUANCE,
      sourceId: qa.id,
      actionUrl: `/purchase?tab=create-po&qaId=${qa.id}`,
      dueDate: new Date(Date.now() + 43200000).toISOString(),
      assignedToId: 'usr-purchase-01', // Purchase User
    });

    return qa;
  }

  // -------------------------------------------------------------
  // STEP 10: CREATE PURCHASE ORDER (PO)
  // Strictly matches PURCHASE_ORDER_FORMAT.pdf from Google Drive
  // -------------------------------------------------------------

  async getPurchaseOrders() {
    return Array.from(this.purchaseOrders.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }

  async createPurchaseOrder(dto: {
    vendorId: string;
    materialRequestId?: string;
    supplierQuoteRef?: string;
    supplierQuoteDate?: string;
    subject?: string;
    priceBasis?: string;
    paymentTerms?: string;
    deliverySchedule?: string;
    items: Array<{ description: string; partCode?: string; quantity: number; uom?: string; unitRate: number }>;
  }) {
    const vendor = this.suppliers.get(dto.vendorId);
    if (!vendor) throw new NotFoundException(`Supplier ${dto.vendorId} not found`);

    const poId = `po-${Date.now().toString().slice(-4)}`;
    const poNumber = `ELC/PO/2026-27/${String(this.purchaseOrders.size + 89).padStart(4, '0')}`;

    let subtotal = 0;
    const items = dto.items.map((it, idx) => {
      const amount = (Number(it.quantity) || 1) * (Number(it.unitRate) || 0);
      subtotal += amount;
      return {
        itemNo: idx + 1,
        description: it.description,
        partCode: it.partCode || `ELC-PART-${idx + 1}`,
        quantity: it.quantity,
        uom: it.uom || 'Nos',
        unitRate: it.unitRate,
        amount,
      };
    });

    const taxAmount = subtotal * 0.18; // 18% GST standard
    const grandTotal = subtotal + taxAmount;

    const newPO = {
      id: poId,
      poNumber,
      poDate: new Date().toISOString().split('T')[0],
      vendorId: vendor.id,
      vendorName: vendor.name,
      vendorGstin: vendor.gstin,
      vendorAddress: vendor.address,
      supplierQuoteRef: dto.supplierQuoteRef || 'SCH-QTN-2026-9921',
      supplierQuoteDate: dto.supplierQuoteDate || new Date().toISOString().split('T')[0],
      subject: dto.subject || 'Supply of Electrical Switchgear & Spares',
      priceBasis: dto.priceBasis || 'F.O.R. Barur Destination / Inclusive of Freight',
      paymentTerms: dto.paymentTerms || vendor.paymentTerms,
      deliverySchedule: dto.deliverySchedule || 'Within 7 to 10 Working Days',
      status: 'ISSUED_TO_SUPPLIER',
      items,
      subtotal,
      taxAmount,
      grandTotal,
      advanceRequested: false,
      materialInwardCompleted: false,
      finalPaymentProcessed: false,
      createdAt: new Date().toISOString(),
    };

    this.purchaseOrders.set(poId, newPO);
    return newPO;
  }

  // -------------------------------------------------------------
  // STEP 12: PROFORMA INVOICE - ADVANCE PAYMENT REQUEST
  // (Sent to Accounts User to process required advance)
  // -------------------------------------------------------------

  async requestAdvancePayment(poId: string, advancePercentage: number) {
    const po = this.purchaseOrders.get(poId);
    if (!po) throw new NotFoundException(`PO ${poId} not found`);

    const advanceAmount = (po.grandTotal * (advancePercentage || 30)) / 100;
    po.advanceRequested = true;
    po.advanceAmount = advanceAmount;
    this.purchaseOrders.set(poId, po);

    // Auto-trigger To-Do for Accounts User (Workflow Step 12)
    await this.tasksService.createTask({
      title: `Process ${advancePercentage}% Advance Payment for PO #${po.poNumber}`,
      description: `Supplier: ${po.vendorName}. Advance Amount: ₹${advanceAmount.toLocaleString('en-IN')}. Pay advance to initiate material dispatch.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.PROFORMA_INVOICE_PREPARATION,
      sourceId: po.id,
      actionUrl: `/accounts/payments?poId=${po.id}`,
      dueDate: new Date(Date.now() + 43200000).toISOString(),
      assignedToId: 'usr-accounts-01', // Accounts User
    });

    return { success: true, advanceAmount, po };
  }

  // -------------------------------------------------------------
  // STEP 13: MATERIAL INWARD & QC (INVENTORY USER) -> CREATE GRN
  // -------------------------------------------------------------

  async recordMaterialInward(poId: string, grnData: {
    vendorChallanNo: string;
    qcInspector: string;
    remarks?: string;
  }) {
    const po = this.purchaseOrders.get(poId);
    if (!po) throw new NotFoundException(`PO ${poId} not found`);

    const grnId = `grn-${Date.now().toString().slice(-4)}`;
    const grnNumber = `ELC-GRN-2026-${String(this.grns.size + 1).padStart(4, '0')}`;

    const newGRN = {
      id: grnId,
      grnNumber,
      poId,
      poNumber: po.poNumber,
      vendorName: po.vendorName,
      vendorChallanNo: grnData.vendorChallanNo,
      receivedDate: new Date().toISOString().split('T')[0],
      qcStatus: 'QC_VERIFIED_AND_ACCEPTED',
      qcInspector: grnData.qcInspector || 'Ramesh Chandran (Inventory User)',
      remarks: grnData.remarks || 'Physical verification & serial numbers verified.',
      createdAt: new Date().toISOString(),
    };

    this.grns.set(grnId, newGRN);
    po.materialInwardCompleted = true;
    po.grnNumber = grnNumber;
    this.purchaseOrders.set(poId, po);

    // Workflow Step 14: Once Material Inward -> Purchase User sends Payment Request to Accounts User
    await this.tasksService.createTask({
      title: `Process Final Tax Invoice Payment for PO #${po.poNumber} (GRN Inward Complete)`,
      description: `Material inwarded against ${grnNumber} with QC inspection. Release balance payment of ₹${(po.grandTotal - (po.advanceAmount || 0)).toLocaleString('en-IN')}.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.TAX_INVOICE_PREPARATION,
      sourceId: po.id,
      actionUrl: `/accounts/payments?poId=${po.id}`,
      dueDate: new Date(Date.now() + 86400000).toISOString(),
      assignedToId: 'usr-accounts-01', // Accounts User
    });

    return newGRN;
  }
}
