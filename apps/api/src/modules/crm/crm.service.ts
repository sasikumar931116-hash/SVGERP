import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import {
  Role,
  LeadStage,
  EnquiryType,
  OpportunityStage,
  FinanceVerificationStatus,
  TaskPriority,
  TaskSourceType,
} from '@electcare/shared-types';
import { TasksService } from '../tasks/tasks.service';

@Injectable()
export class CrmService {
  private readonly logger = new Logger(CrmService.name);

  // In-memory mock storage for rapid development & verification before Postgres live connection
  private leads: Map<string, any> = new Map();
  private opportunities: Map<string, any> = new Map();
  private customers: Map<string, any> = new Map();

  constructor(private readonly tasksService: TasksService) {
    this.seedInitialCrmData();
  }

  private seedInitialCrmData() {
    // Seed Customer
    const cust1 = {
      id: 'cust-001',
      customerCode: 'CUST-0001',
      companyName: 'Davangere Sugar Company Limited',
      contactPerson: 'Mr. Srinivassolapuri [DGM] / Mr. S.B. Dhananjaya',
      email: 'elect@davangeresugar.com',
      phone: '+91 98450 12345',
      gstin: '29AAACD1234F1Z9',
      pan: 'AAACD1234F',
      billingAddress: 'Kukkuwada - 577525, Davangere Taluk & District, Karnataka',
      shippingAddress: 'Plant No. 2, Kukkuwada - 577525, Davangere, Karnataka',
      bankName: 'State Bank of India',
      bankAccountNo: '30998877665',
      bankIfsc: 'SBIN0004123',
      bankBranch: 'Davangere Main',
      financeVerificationStatus: FinanceVerificationStatus.VERIFIED,
      financeVerifiedBy: 'Srinivasan R (Finance User)',
      financeVerifiedAt: new Date().toISOString(),
      financeRemarks: 'Verified against GST Portal and Bank Cancelled Cheque.',
      createdAt: new Date().toISOString(),
    };
    this.customers.set(cust1.id, cust1);

    const cust2 = {
      id: 'cust-002',
      customerCode: 'CUST-0002',
      companyName: 'Shri Ram Mills & Spinning Ltd',
      contactPerson: 'K. Rajendran (Plant Head)',
      email: 'plant@shriramtextiles.com',
      phone: '+91 98765 11223',
      gstin: '33AAECS5544K1Z1',
      pan: 'AAECS5544K',
      billingAddress: 'Trichy Road, Singanallur, Coimbatore - 641005',
      shippingAddress: 'Weaving Unit 4, Palladam, Tamil Nadu',
      bankName: 'Canara Bank',
      bankAccountNo: '112233445566',
      bankIfsc: 'CNRB0001234',
      bankBranch: 'Coimbatore Town',
      financeVerificationStatus: FinanceVerificationStatus.PENDING_VERIFICATION,
      financeVerifiedBy: null,
      financeVerifiedAt: null,
      financeRemarks: null,
      createdAt: new Date().toISOString(),
    };
    this.customers.set(cust2.id, cust2);

    // Seed Leads
    const lead1 = {
      id: 'lead-001',
      leadNumber: 'ELC-LD-2026-0001',
      clientName: 'K. Rajendran',
      companyName: 'Shri Ram Mills & Spinning Ltd',
      email: 'plant@shriramtextiles.com',
      phone: '+91 98765 11223',
      locationCity: 'Coimbatore',
      source: 'Direct Call Enquiry',
      stage: LeadStage.CONTACTED,
      estimatedValue: 145000,
      notes: 'Customer urgently needs 75kW VFD annual maintenance service and breakdown inspection.',
      assignedToId: 'usr-sales-01',
      assignedToName: 'Suresh Kumar (Sales User)',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.leads.set(lead1.id, lead1);

    const lead2 = {
      id: 'lead-002',
      leadNumber: 'ELC-LD-2026-0002',
      clientName: 'N. Mohan (Chief Engineer)',
      companyName: 'Apex Steels & Forgings',
      email: 'mohan@apexsteels.in',
      phone: '+91 98440 99881',
      locationCity: 'Salem',
      source: 'Website Intake Form',
      stage: LeadStage.NEW_LEAD,
      estimatedValue: 450000,
      notes: 'Customer requested inquiry for PCC 1600A Panel with Schneider ACB incomer.',
      assignedToId: 'usr-sales-01',
      assignedToName: 'Suresh Kumar (Sales User)',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.leads.set(lead2.id, lead2);

    // Seed Converted Opportunity (Maintenance & Service)
    const opp1 = {
      id: 'opp-001',
      opportunityNumber: 'ELC-OPP-2026-0001',
      title: 'Annual Service & VFD Drive Tuning for Davangere Sugar Mill',
      enquiryType: EnquiryType.MAINTENANCE_AND_SERVICE,
      stage: OpportunityStage.ENQUIRY_SPEC_CAPTURED,
      estimatedValue: 85000,
      leadId: null,
      customerId: cust1.id,
      customerName: cust1.companyName,
      assignedToId: 'usr-sales-01',
      assignedToName: 'Suresh Kumar (Sales User)',
      serviceDetails: {
        natureOfWork: 'Service & Maintenance',
        controlSystemType: 'Centrifugal Cane Carrier VFD Drive',
        vfdModel: 'Schneider ATV630 90kW / ABB ACS880',
        plcModel: 'Siemens S7-1200 / HMI KTP700',
        serialNo: 'DRV-2024-8841',
        siteLocation: 'Davangere Plant Site',
        chargeableType: 'Chargeable',
        natureOfCall: 'Preventive Maintenance & Parameter Backup',
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.opportunities.set(opp1.id, opp1);
  }

  // -------------------------------------------------------------
  // LEADS
  // -------------------------------------------------------------

  async getLeads(stage?: LeadStage) {
    const list = Array.from(this.leads.values());
    if (stage) {
      return list.filter((l) => l.stage === stage);
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createLead(dto: any) {
    const id = `lead-${Date.now().toString().slice(-4)}`;
    const leadNumber = `ELC-LD-2026-${String(this.leads.size + 1).padStart(4, '0')}`;
    const newLead = {
      id,
      leadNumber,
      clientName: dto.clientName,
      companyName: dto.companyName || null,
      email: dto.email || null,
      phone: dto.phone,
      locationCity: dto.locationCity || null,
      source: dto.source || 'Direct',
      stage: LeadStage.NEW_LEAD,
      estimatedValue: dto.estimatedValue || 0,
      notes: dto.notes || '',
      assignedToId: dto.assignedToId || 'usr-sales-01',
      assignedToName: dto.assignedToName || 'Suresh Kumar (Sales User)',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.leads.set(id, newLead);

    // Auto-trigger Dashboard To-Do for Sales User
    await this.tasksService.createTask({
      title: `Follow up with new Lead: ${newLead.clientName} (${newLead.companyName || 'Individual'})`,
      description: `Inquiry source: ${newLead.source}. Call client at ${newLead.phone} and qualify requirement.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.LEAD_FOLLOW_UP,
      sourceId: newLead.id,
      actionUrl: `/crm/leads/${newLead.id}`,
      dueDate: new Date(Date.now() + 86400000).toISOString(),
      assignedToId: newLead.assignedToId,
    });

    return newLead;
  }

  // -------------------------------------------------------------
  // CONVERT LEAD -> OPPORTUNITY (Step 2 & 3 in Workflow)
  // -------------------------------------------------------------

  async convertLeadToOpportunity(leadId: string, dto: {
    title: string;
    enquiryType: EnquiryType;
    customerId?: string;
    customerData?: any;
    serviceDetails?: any;
    panelSpecs?: any;
    estimatedValue?: number;
  }) {
    const lead = this.leads.get(leadId);
    if (!lead) {
      throw new NotFoundException(`Lead ${leadId} not found`);
    }

    // Determine / Create Customer
    let customerId = dto.customerId;
    let customerName = '';

    if (customerId && this.customers.has(customerId)) {
      const c = this.customers.get(customerId);
      customerName = c.companyName;
    } else if (dto.customerData) {
      // New Customer creation flow
      const newCustId = `cust-${Date.now().toString().slice(-4)}`;
      const newCustCode = `CUST-${String(this.customers.size + 1).padStart(4, '0')}`;
      const newCust = {
        id: newCustId,
        customerCode: newCustCode,
        companyName: dto.customerData.companyName || lead.companyName || lead.clientName,
        contactPerson: dto.customerData.contactPerson || lead.clientName,
        email: dto.customerData.email || lead.email,
        phone: dto.customerData.phone || lead.phone,
        gstin: dto.customerData.gstin || '',
        pan: dto.customerData.pan || '',
        billingAddress: dto.customerData.billingAddress || lead.locationCity || '',
        shippingAddress: dto.customerData.shippingAddress || '',
        bankName: dto.customerData.bankName || '',
        bankAccountNo: dto.customerData.bankAccountNo || '',
        bankIfsc: dto.customerData.bankIfsc || '',
        bankBranch: dto.customerData.bankBranch || '',
        financeVerificationStatus: FinanceVerificationStatus.PENDING_VERIFICATION,
        financeVerifiedBy: null,
        financeVerifiedAt: null,
        financeRemarks: null,
        creditDays: 30,
        createdAt: new Date().toISOString(),
      };
      this.customers.set(newCustId, newCust);
      customerId = newCustId;
      customerName = newCust.companyName;

      // Auto-trigger Dashboard To-Do for Finance User as mandated by Workflow!
      await this.tasksService.createTask({
        title: `Verify Bank & GST Details for New Customer: ${newCust.companyName}`,
        description: `New customer added via Opportunity. Verify GSTIN (${newCust.gstin || 'Pending'}) & Bank details before Internal Work Order / Sales Order.`,
        priority: TaskPriority.HIGH,
        sourceType: TaskSourceType.FINANCE_CUSTOMER_VERIFICATION,
        sourceId: newCust.id,
        actionUrl: `/crm/customers/${newCust.id}/verify`,
        dueDate: new Date(Date.now() + 172800000).toISOString(),
        assignedToId: 'usr-fin-01', // Finance User
      });
    }

    // Update Lead Stage
    lead.stage = LeadStage.CONVERTED_TO_OPPORTUNITY;
    lead.updatedAt = new Date().toISOString();
    this.leads.set(leadId, lead);

    // Create Opportunity
    const oppId = `opp-${Date.now().toString().slice(-4)}`;
    const oppNumber = `ELC-OPP-2026-${String(this.opportunities.size + 1).padStart(4, '0')}`;

    const newOpp = {
      id: oppId,
      opportunityNumber: oppNumber,
      title: dto.title || `Opportunity for ${lead.companyName || lead.clientName}`,
      enquiryType: dto.enquiryType || EnquiryType.MAINTENANCE_AND_SERVICE,
      stage: OpportunityStage.ENQUIRY_SPEC_CAPTURED,
      estimatedValue: dto.estimatedValue || lead.estimatedValue || 0,
      leadId,
      customerId,
      customerName,
      assignedToId: lead.assignedToId,
      assignedToName: lead.assignedToName,
      serviceDetails: dto.serviceDetails || null,
      panelSpecs: dto.panelSpecs || null,
      notes: `Converted from Lead ${lead.leadNumber}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.opportunities.set(oppId, newOpp);

    // Trigger To-Do for Sales User: Create Quotation (Workflow Step 4)
    await this.tasksService.createTask({
      title: `Create Quotation for ${newOpp.enquiryType.replace(/_/g, ' ')} (${newOpp.opportunityNumber})`,
      description: `Client: ${customerName}. Specifications captured. Draft quotation and submit for Manager approval.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.CLIENT_QUOTATION_FOLLOWUP,
      sourceId: newOpp.id,
      actionUrl: `/sales/quotations/new?opportunityId=${newOpp.id}`,
      dueDate: new Date(Date.now() + 86400000).toISOString(),
      assignedToId: newOpp.assignedToId,
    });

    return newOpp;
  }

  // -------------------------------------------------------------
  // OPPORTUNITIES
  // -------------------------------------------------------------

  async getOpportunities(enquiryType?: EnquiryType) {
    const list = Array.from(this.opportunities.values());
    if (enquiryType) {
      return list.filter((o) => o.enquiryType === enquiryType);
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getOpportunityById(id: string) {
    const opp = this.opportunities.get(id);
    if (!opp) throw new NotFoundException(`Opportunity ${id} not found`);
    return opp;
  }

  // -------------------------------------------------------------
  // CUSTOMERS & FINANCE VERIFICATION (Workflow Requirement)
  // -------------------------------------------------------------

  async getCustomers() {
    return Array.from(this.customers.values()).sort((a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }

  async verifyCustomerDetails(customerId: string, dto: {
    status: FinanceVerificationStatus;
    remarks: string;
    verifiedBy: string;
  }) {
    const customer = this.customers.get(customerId);
    if (!customer) throw new NotFoundException(`Customer ${customerId} not found`);

    customer.financeVerificationStatus = dto.status;
    customer.financeRemarks = dto.remarks;
    customer.financeVerifiedBy = dto.verifiedBy;
    customer.financeVerifiedAt = new Date().toISOString();
    this.customers.set(customerId, customer);

    this.logger.log(
      `Customer ${customer.companyName} verification updated to ${dto.status} by ${dto.verifiedBy}`,
    );

    return customer;
  }
}
