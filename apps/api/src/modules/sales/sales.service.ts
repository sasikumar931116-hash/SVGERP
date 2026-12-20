import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import {
  Role,
  QuotationStatus,
  TaskPriority,
  TaskSourceType,
  EnquiryType,
  FinanceVerificationStatus,
  validateMobile,
  validateGSTIN,
} from '@electcare/shared-types';
import { TasksService } from '../tasks/tasks.service';

@Injectable()
export class SalesService {
  private readonly logger = new Logger(SalesService.name);

  // In-memory mock store for quotations and internal work orders
  private quotations: Map<string, any> = new Map();
  private internalWorkOrders: Map<string, any> = new Map();

  constructor(private readonly tasksService: TasksService) {
    this.seedInitialQuotations();
  }

  private seedInitialQuotations() {
    const q1 = {
      id: 'qt-001',
      quotationNumber: 'ELC/QTN/2026-27/0042',
      revisionNumber: 0,
      status: 'PENDING_SERVICE_MANAGER_APPROVAL',
      opportunityId: 'opp-001',
      enquiryType: EnquiryType.MAINTENANCE_AND_SERVICE,
      customerId: 'cust-001',
      customerName: 'Davangere Sugar Company Limited',
      contactPerson: 'Mr. Srinivassolapuri [DGM]',
      clientEmail: 'elect@davangeresugar.com',
      clientPhone: '9845012345',
      clientGstin: '29AAACD1234F1Z9',
      siteAddress: 'Kukkuwada - 577525, Davangere Taluk & District, Karnataka',
      subject: 'Quotation for Centrifugal Cane Carrier VFD Drive Parameter Tuning & Preventive Maintenance',
      date: '2026-07-17',
      validityDays: 30,
      deliveryPeriod: 'Within 1 to 2 Weeks from Work Order',
      paymentTerms: '100% against Tax Invoice within 30 days of Service completion',
      scopeOfSupply: 'Complete diagnosis, parameter optimization, harmonic filter check, and routine maintenance of Schneider ATV630 90kW VFD drive at Davangere plant.',
      items: [
        {
          itemNo: 1,
          description: 'Comprehensive On-Site Service & Preventive Maintenance of 90kW VFD Drive with Control Card Calibration',
          hsnCode: '9987',
          quantity: 1,
          uom: 'Lumpsum',
          unitRate: 72033.90,
          amount: 72033.90,
        },
      ],
      subtotal: 72033.90,
      cgstPct: 9,
      cgstAmount: 6483.05,
      sgstPct: 9,
      sgstAmount: 6483.05,
      igstPct: 0,
      igstAmount: 0,
      grandTotal: 85000.00,
      salesEngineerId: 'usr-sales-01',
      salesEngineerName: 'Suresh Kumar (Sales User)',
      serviceManagerApprover: 'Karthikeyan M (Service Manager)',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.quotations.set(q1.id, q1);
  }

  async getQuotations() {
    return Array.from(this.quotations.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }

  async getQuotationById(id: string) {
    const q = this.quotations.get(id);
    if (!q) throw new NotFoundException(`Quotation ${id} not found`);
    return q;
  }

  async createQuotation(dto: any) {
    // Validate Phone rule (10 digits)
    if (dto.clientPhone) {
      const phoneCheck = validateMobile(dto.clientPhone);
      if (!phoneCheck.isValid) {
        throw new BadRequestException(`Validation error: ${phoneCheck.error}`);
      }
      dto.clientPhone = phoneCheck.cleanValue;
    }

    // Validate GSTIN rule if provided
    if (dto.clientGstin) {
      const gstinCheck = validateGSTIN(dto.clientGstin);
      if (!gstinCheck.isValid) {
        throw new BadRequestException(`Validation error: ${gstinCheck.error}`);
      }
      dto.clientGstin = gstinCheck.cleanValue;
    }

    const id = `qt-${Date.now().toString().slice(-4)}`;
    const quotationNumber = `ELC/QTN/2026-27/${String(this.quotations.size + 42).padStart(4, '0')}`;

    // Calculate totals
    const items = dto.items || [];
    let subtotal = 0;
    items.forEach((item: any, idx: number) => {
      item.itemNo = idx + 1;
      item.amount = (Number(item.quantity) || 1) * (Number(item.unitRate) || 0);
      subtotal += item.amount;
    });

    const isInterstate = dto.isInterstate || false;
    let cgstAmount = 0;
    let sgstAmount = 0;
    let igstAmount = 0;

    if (isInterstate) {
      igstAmount = subtotal * 0.18;
    } else {
      cgstAmount = subtotal * 0.09;
      sgstAmount = subtotal * 0.09;
    }
    const grandTotal = subtotal + cgstAmount + sgstAmount + igstAmount;

    const newQuotation = {
      id,
      quotationNumber,
      revisionNumber: 0,
      status: 'DRAFT',
      opportunityId: dto.opportunityId || null,
      enquiryType: dto.enquiryType || EnquiryType.MAINTENANCE_AND_SERVICE,
      customerId: dto.customerId || null,
      customerName: dto.customerName || 'Davangere Sugar Company Limited',
      contactPerson: dto.contactPerson || 'Mr. Srinivassolapuri',
      clientEmail: dto.clientEmail || 'elect@davangeresugar.com',
      clientPhone: dto.clientPhone || '9845012345',
      clientGstin: dto.clientGstin || '29AAACD1234F1Z9',
      siteAddress: dto.siteAddress || '',
      subject: dto.subject || 'Supply of Spares & Technical Services',
      date: new Date().toISOString().split('T')[0],
      validityDays: Number(dto.validityDays) || 30,
      deliveryPeriod: dto.deliveryPeriod || 'Within 2 to 3 Weeks',
      paymentTerms: dto.paymentTerms || '30% Advance, 70% against Proforma Invoice before dispatch',
      scopeOfSupply: dto.scopeOfSupply || 'As per mutually agreed technical specifications.',
      items,
      subtotal,
      cgstPct: isInterstate ? 0 : 9,
      cgstAmount,
      sgstPct: isInterstate ? 0 : 9,
      sgstAmount,
      igstPct: isInterstate ? 18 : 0,
      igstAmount,
      grandTotal,
      salesEngineerId: dto.salesEngineerId || 'usr-sales-01',
      salesEngineerName: dto.salesEngineerName || 'Suresh Kumar (Sales User)',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.quotations.set(id, newQuotation);
    return newQuotation;
  }

  // -------------------------------------------------------------
  // WORKFLOW STEP 5: SUBMIT QUOTATION FOR APPROVAL
  // (Service Manager for Maintenance, Sales Manager for Sales)
  // -------------------------------------------------------------

  async submitForApproval(quotationId: string) {
    const q = this.quotations.get(quotationId);
    if (!q) throw new NotFoundException(`Quotation ${quotationId} not found`);

    if (q.enquiryType === EnquiryType.MAINTENANCE_AND_SERVICE) {
      q.status = 'PENDING_SERVICE_MANAGER_APPROVAL';
      // Auto-trigger Dashboard To-Do for Service Manager (Workflow Step 5)
      await this.tasksService.createTask({
        title: `Review & Approve Service Quotation: ${q.quotationNumber}`,
        description: `Customer: ${q.customerName} (₹${q.grandTotal.toLocaleString('en-IN')}). Verify technical scope and rate schedule.`,
        priority: TaskPriority.CRITICAL,
        sourceType: TaskSourceType.QUOTATION_SERVICE_APPROVAL,
        sourceId: q.id,
        actionUrl: `/sales/quotations/${q.id}`,
        dueDate: new Date(Date.now() + 28800000).toISOString(),
        assignedToId: 'usr-service-mgr-01', // Service Manager
      });
    } else {
      q.status = 'PENDING_SALES_MANAGER_APPROVAL';
      // Auto-trigger Dashboard To-Do for Sales Manager
      await this.tasksService.createTask({
        title: `Review & Approve Sales Panel Quotation: ${q.quotationNumber}`,
        description: `Customer: ${q.customerName} (₹${q.grandTotal.toLocaleString('en-IN')}). Review commercial margins and component makes.`,
        priority: TaskPriority.HIGH,
        sourceType: TaskSourceType.QUOTATION_SALES_APPROVAL,
        sourceId: q.id,
        actionUrl: `/sales/quotations/${q.id}`,
        dueDate: new Date(Date.now() + 43200000).toISOString(),
        assignedToId: 'usr-sales-mgr-01', // Sales Manager
      });
    }

    q.updatedAt = new Date().toISOString();
    this.quotations.set(quotationId, q);
    return q;
  }

  // -------------------------------------------------------------
  // WORKFLOW STEP 5: MANAGER REVIEWS & APPROVES
  // -------------------------------------------------------------

  async approveQuotation(quotationId: string, approverName: string) {
    const q = this.quotations.get(quotationId);
    if (!q) throw new NotFoundException(`Quotation ${quotationId} not found`);

    q.status = 'APPROVED';
    q.approvedBy = approverName;
    q.approvedAt = new Date().toISOString();
    q.updatedAt = new Date().toISOString();
    this.quotations.set(quotationId, q);

    // Auto-trigger To-Do for Sales User: Send to Client (Workflow Step 6)
    await this.tasksService.createTask({
      title: `Send Approved Quotation ${q.quotationNumber} to Client`,
      description: `Quotation approved by ${approverName}. Email PDF submittal to ${q.clientEmail} (${q.customerName}).`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.CLIENT_QUOTATION_FOLLOWUP,
      sourceId: q.id,
      actionUrl: `/sales/quotations/${q.id}?action=send_client`,
      dueDate: new Date(Date.now() + 43200000).toISOString(),
      assignedToId: q.salesEngineerId,
    });

    return q;
  }

  // -------------------------------------------------------------
  // WORKFLOW STEP 7 & 8: CLIENT APPROVES -> CHECK FINANCE VERIFICATION
  // -------------------------------------------------------------

  async markClientApproved(quotationId: string) {
    const q = this.quotations.get(quotationId);
    if (!q) throw new NotFoundException(`Quotation ${quotationId} not found`);

    q.status = 'CLIENT_APPROVED';
    q.clientApprovedAt = new Date().toISOString();
    q.updatedAt = new Date().toISOString();
    this.quotations.set(quotationId, q);

    // Workflow Rule: "Sales User must notify Finance User before Internal Work Order creation"
    // Auto-dispatch notification task to Finance User if bank/GST details need verification
    await this.tasksService.createTask({
      title: `Verify Customer Details for ${q.customerName} before Internal Work Order`,
      description: `Client approved Quotation ${q.quotationNumber}. Verify GSTIN ${q.clientGstin} & bank records before IWO dispatch.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.FINANCE_CUSTOMER_VERIFICATION,
      sourceId: q.customerId || q.id,
      actionUrl: `/crm/customers`,
      dueDate: new Date(Date.now() + 43200000).toISOString(),
      assignedToId: 'usr-fin-01',
    });

    return q;
  }

  // -------------------------------------------------------------
  // WORKFLOW PAGE 2 & PAGE 3: CREATE INTERNAL WORK ORDER (IWO)
  // Options: Tax Invoice Flow OR Proforma Invoice Flow
  // -------------------------------------------------------------

  async createInternalWorkOrder(quotationId: string, dto: {
    invoiceFlow: 'TAX_INVOICE' | 'PROFORMA_INVOICE';
    notes?: string;
    expectedDate?: string;
  }) {
    const q = this.quotations.get(quotationId);
    if (!q) throw new NotFoundException(`Quotation ${quotationId} not found`);

    const iwoId = `iwo-${Date.now().toString().slice(-4)}`;
    const iwoNumber = `ELC-IWO-2026-${String(this.internalWorkOrders.size + 1).padStart(4, '0')}`;

    const newIWO = {
      id: iwoId,
      iwoNumber,
      quotationId,
      quotationNumber: q.quotationNumber,
      customerName: q.customerName,
      invoiceFlow: dto.invoiceFlow, // TAX_INVOICE (Page 2) or PROFORMA_INVOICE (Page 3)
      expectedDate: dto.expectedDate || null,
      notes: dto.notes || '',
      status: 'SENT_TO_SERVICE_COORDINATOR',
      createdAt: new Date().toISOString(),
    };

    this.internalWorkOrders.set(iwoId, newIWO);

    // Route based on Selected Invoice Flow (Page 2 vs Page 3):
    if (dto.invoiceFlow === 'TAX_INVOICE') {
      // Flow 2: Tax Invoice Path:
      // Internal Work Order sent to Service Coordinator -> Request Service Manager to arrange/create Maintenance Visit
      await this.tasksService.createTask({
        title: `[Tax Invoice Flow] Arrange Maintenance Visit for IWO #${iwoNumber}`,
        description: `Customer: ${q.customerName}. Internal Work Order received. Request Service Manager to allocate site visit to Maintenance User.`,
        priority: TaskPriority.HIGH,
        sourceType: TaskSourceType.INTERNAL_WORK_ORDER_ROUTING,
        sourceId: iwoId,
        actionUrl: `/service/work-orders/${iwoId}`,
        dueDate: new Date(Date.now() + 43200000).toISOString(),
        assignedToId: 'usr-service-coord-01', // Service Coordinator
      });
    } else {
      // Flow 3: Proforma Invoice Path:
      // Internal Work Order sent to Service Coordinator -> Request Accounts User to prepare Proforma Invoice
      await this.tasksService.createTask({
        title: `[Proforma Invoice Flow] Request Proforma Invoice for IWO #${iwoNumber}`,
        description: `Customer: ${q.customerName}. Request Accounts User to issue Proforma Invoice before maintenance visit.`,
        priority: TaskPriority.HIGH,
        sourceType: TaskSourceType.PROFORMA_INVOICE_PREPARATION,
        sourceId: iwoId,
        actionUrl: `/service/work-orders/${iwoId}`,
        dueDate: new Date(Date.now() + 28800000).toISOString(),
        assignedToId: 'usr-service-coord-01', // Service Coordinator
      });
    }

    return newIWO;
  }
}
