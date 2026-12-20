import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import {
  Role,
  TaskPriority,
  TaskSourceType,
  ServiceFlowPath,
  ServiceStatus,
  NatureOfCall,
  NatureOfWork,
  SiteServiceReportDto,
  InvoiceDto,
  InvoiceType,
  PaymentStatus,
  TravelBookingRequestDto,
  TravelScope,
  SchedulePriority,
  TravelMode,
  AccommodationType,
  TravelBookingStatus,
  SiteSafetyCheckDto,
  SiteArrivalProtocolDto,
  ServiceExpenseClaimDto,
  ExpenseCategory,
  ExpenseApprovalStatus,
  ServiceBudgetLimitDto,
  validateMobile,
  validateGSTIN,
} from '@electcare/shared-types';
import { TasksService } from '../tasks/tasks.service';

@Injectable()
export class ServiceService {
  private readonly logger = new Logger(ServiceService.name);

  // In-memory data store for Service Tickets, Reports, Invoices, and SOP Workflows
  private serviceTickets: Map<string, any> = new Map();
  private serviceReports: Map<string, SiteServiceReportDto> = new Map();
  private invoices: Map<string, InvoiceDto> = new Map();

  // SOP Section 4 & 5: Travel, Safety, Protocol & Expenses
  private travelRequests: Map<string, TravelBookingRequestDto> = new Map();
  private safetyArrivalProtocols: Map<string, { safetyCheck: SiteSafetyCheckDto; arrivalProtocol: SiteArrivalProtocolDto }> = new Map();
  private expenseClaims: Map<string, ServiceExpenseClaimDto> = new Map();
  private budgetLimits: Map<string, ServiceBudgetLimitDto> = new Map();

  constructor(private readonly tasksService: TasksService) {
    this.seedInitialServiceData();
  }

  private seedInitialServiceData() {
    // Seed Sample Ticket 1 matching the official Google Drive Service Report (Davangere Sugar Company Limited)
    const report1: SiteServiceReportDto = {
      id: 'ssr-001',
      reportNumber: 'SSR/2026/001',
      ticketNumber: 'SVG-SRV-2026-0001',
      reportDate: '29.05.2025',
      poNumberAndDate: 'PO: IPI/25-26/019 Dt: 20.06.2025',
      natureOfCall: NatureOfCall.CHARGEABLE,
      natureOfWork: NatureOfWork.SERVICE_AND_MAINTENANCE,
      customerName: 'Davangere Sugar Company Limited',
      customerAddress: 'Kukkuwada - 577525, Davangere Taluk & District, Karnataka.',
      contactPersons: [
        {
          name: 'Mr. Srinivassolapuri',
          designation: 'DGM',
          phone: '9845012345',
          email: 'srinivas@davangeresugar.com',
        },
        {
          name: 'Mr. S.B. Dhananjaya',
          designation: 'AM-Elect',
          phone: '9845067890',
          email: 'dhananjaya@davangeresugar.com',
        },
      ],
      serviceEngineers: [
        {
          name: 'Mr. T. Shanmugam',
          designation: 'Sr. Service Engineer',
          empId: 'SVG-0001',
        },
        {
          name: 'Mr. R. Someshwaran',
          designation: 'Service Engineer',
          empId: 'SVG-0004',
        },
      ],
      startFromLocation: {
        date: '19.08.2024',
        time: '10.00 PM',
        place: 'Hosur Plant',
      },
      reachedSite: {
        date: '20.08.2024',
        time: '10.30 AM',
      },
      leaveSite: {
        date: '21.08.2024',
        time: '05.00 PM',
      },
      chargeableDays: 'Lumsum',
      controlSystemTypes: ['DC DRIVE PANEL', 'PLC / DCS PANEL', 'MCC PANEL'],
      driveVfdModel: 'DCS800-S02-680A-5',
      plcHmiModel: 'N5K & CP405',
      productSrNo: 'KCP-2512',
      machineDetails: 'DC Centrifuge Control System',
      suppliedByOem: 'KCP / India',
      application: 'DC Centrifuge Control System',
      customerReportedProblem: [
        'Need to do the PLC & HMI reprogramming in CFL control system panel.',
        'Frequent nuisance tripping during acceleration curve of centrifuge basket.',
      ],
      workDoneOnSite: [
        'Programmed panel no.3 PLC & the corresponding HMI found ok.',
        'Then changed the communication cable configuration as per new system requirement found ok. Checked communication between PLC & HMI.',
        'Then checked the parameters in drive and PLC as per process sequence requirement, found ok.',
        'Then checked the control wirings as per new program requirement, found ok.',
        'Then charged the panel and started the machine from remote HMI station for full process trial found ok in both auto and manual mode.',
        'Checked all interlocks as per program sequence found ok.',
      ],
      workConclusionOnSite: [
        'Panel No.3 CFL machines are taken trial from remote HMI station for full process trial found ok.',
        'Speed regulation and field current feedback verified within ± 0.5% tolerance.',
      ],
      dailyTimeReports: [
        {
          date: '20.08.2024',
          workStartTime: '10.30 AM',
          workEndTime: '05.00 PM',
        },
        {
          date: '21.08.2024',
          workStartTime: '09.30 AM',
          workEndTime: '12.30 PM',
        },
      ],
      recommendationsToCustomer: [
        'For all three machines, we suggested to maintain 1 spare HMI for emergency breakdown purpose.',
        'The existing PLC module is obsolete one, the spare will not be available for that model, so we recommend customer to go for new upgraded version PLC for trouble-free operations.',
        'Maintain the room temperature at below 25°C to get efficient performance from panels.',
        'Maintain the room atmosphere as dust free.',
      ],
      ifNotCompletedAction: 'N/A - Work successfully completed.',
      ticketStatus: 'COMPLETED',
      customerSignOff: {
        name: 'Mr. Srinivassolapuri',
        designation: 'DGM',
        date: '29.05.2025',
        place: 'Davangere, Karnataka.',
      },
      engineerSignOff: {
        name: 'Mr. T. Shanmugam',
        designation: 'Sr. Service Engineer',
        date: '29.05.2025',
        place: 'Davangere, Karnataka.',
      },
      approvedByManager: 'Karthikeyan M (Service Manager)',
      managerApprovedAt: '2026-05-30T10:00:00.000Z',
    };

    this.serviceReports.set(report1.id, report1);

    // Seed Sample Ticket 1
    const ticket1 = {
      id: 'srv-001',
      ticketNumber: 'SVG-SRV-2026-0001',
      iwoNumber: 'ELC-IWO-2026-0001',
      quotationNumber: 'ELC/QTN/2026-27/0042',
      customerName: 'Davangere Sugar Company Limited',
      siteAddress: 'Kukkuwada - 577525, Davangere Taluk & District, Karnataka.',
      flowPath: ServiceFlowPath.TAX_INVOICE,
      status: ServiceStatus.REPORT_APPROVED,
      enquiryType: 'MAINTENANCE_AND_SERVICE',
      natureOfWork: NatureOfWork.SERVICE_AND_MAINTENANCE,
      scopeSummary: 'Centrifuge CFL Control Panel VFD & PLC Optimization',
      assignedEngineerId: 'usr-maint-01',
      assignedEngineerName: 'Mr. T. Shanmugam (Sr. Service Engineer)',
      serviceReportId: report1.id,
      invoiceId: null,
      notes: 'Flow 2 Tax Invoice Path. Report approved by Service Manager. Ready for Tax Invoice preparation by Accounts User.',
      createdAt: '2026-05-20T09:00:00.000Z',
      updatedAt: '2026-05-30T10:00:00.000Z',
    };
    this.serviceTickets.set(ticket1.id, ticket1);

    // Seed Sample Ticket 2: Proforma Invoice Flow (Advance Required)
    const ticket2 = {
      id: 'srv-002',
      ticketNumber: 'SVG-SRV-2026-0002',
      iwoNumber: 'ELC-IWO-2026-0002',
      quotationNumber: 'ELC/QTN/2026-27/0045',
      customerName: 'Ishaa Solution Industries',
      siteAddress: 'S.F. 102/3C, Shoolagiri Village & Post, Hosur (Tk), Krishnagiri Dt, Tamil Nadu - 635117',
      flowPath: ServiceFlowPath.PROFORMA_INVOICE,
      status: ServiceStatus.PROFORMA_REQUESTED,
      enquiryType: 'SPARES_SUPPLY',
      natureOfWork: NatureOfWork.BREAKDOWN,
      scopeSummary: 'Supply of ABB ACS560 12A VFD & Urgent Commissioning Support',
      assignedEngineerId: null,
      assignedEngineerName: null,
      serviceReportId: null,
      invoiceId: null,
      notes: 'Flow 3 Proforma Invoice Path. 100% advance required before dispatch and service visit.',
      createdAt: '2026-06-01T11:00:00.000Z',
      updatedAt: '2026-06-01T11:00:00.000Z',
    };
    this.serviceTickets.set(ticket2.id, ticket2);

    // Seed Sample Tax Invoice 1 matching INVOICE_FORMAT.pdf
    const inv1: InvoiceDto = {
      id: 'inv-001',
      invoiceNumber: 'FQSL2526-01',
      invoiceType: InvoiceType.TAX_INVOICE,
      invoiceDate: '21.06.2025',
      proformaInvoiceNo: 'FQPI2526-01',
      proformaInvoiceDate: '15.06.2025',
      eWayBillNo: 'FQSL2526-01',
      eWayBillDate: '21.06.2025',
      buyersOrderNo: 'PO: IPI/25-26/019',
      buyersOrderDate: '20.06.2025',
      deliveryNoteNo: 'FQDL2526-01',
      deliveryNoteDate: '21.06.2025',
      transportLrNo: 'MSS123456',
      vehicleNo: 'TN-70-AB-1234',
      modeOfPayment: '100% After Receipt',
      freightChargesType: 'Paid',
      termsOfDelivery: 'Door Delivery',
      despatchThrough: 'By Hand / Courier',
      destination: 'Hosur / Shoolagiri',

      companyName: 'FQ ELECTCARE GLOBAL SOLUTIONS PVT. LTD.',
      companyAddress: '# 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri - 635201, Tamil Nadu, India.',
      companyCin: 'U31909TZ2024PTC033481',
      companyGstin: '33AAGCF3971J1ZH',
      companyPan: 'AAGCF3971J',
      companyState: 'Tamil Nadu',
      companyStateCode: '33',

      consigneeName: 'ISHAA SOLUTION INDUSTRIES',
      consigneeAddress: 'S.F. 102/3C, Shoolagiri Village & Post, Hosur (Tk), Krishnagiri Dt, Tamil Nadu - 635117',
      consigneeGstin: '33AAIFI5432K1ZP',
      consigneePan: 'AAIFI5432K',
      consigneeState: 'Tamil Nadu',
      consigneeStateCode: '33',

      buyerName: 'ISHAA SOLUTION INDUSTRIES',
      buyerAddress: 'S.F. 102/3C, Shoolagiri Village & Post, Hosur (Tk), Krishnagiri Dt, Tamil Nadu - 635117',
      buyerGstin: '33AAIFI5432K1ZP',
      buyerPan: 'AAIFI5432K',
      buyerState: 'Tamil Nadu',
      buyerStateCode: '33',

      items: [
        {
          itemNo: 1,
          description: 'VFD_ABB_ACS560-01-12A6-4 with ACS-BP-S Display unit',
          hsnCode: '85044010',
          gstPct: 18,
          quantity: 1,
          uom: 'No',
          unitRate: 3400.00,
          amount: 3400.00,
        },
        {
          itemNo: 2,
          description: 'Freight & Express Handling Charges',
          hsnCode: '87055010',
          gstPct: 18,
          quantity: 1,
          uom: 'Lumpsum',
          unitRate: 500.00,
          amount: 500.00,
        },
      ],
      hsnSummary: [
        {
          hsnCode: '85044010',
          taxableValue: 3400.00,
          cgstPct: 9,
          cgstAmount: 306.00,
          sgstPct: 9,
          sgstAmount: 306.00,
          igstPct: 0,
          igstAmount: 0,
          totalTax: 612.00,
        },
        {
          hsnCode: '87055010',
          taxableValue: 500.00,
          cgstPct: 9,
          cgstAmount: 45.00,
          sgstPct: 9,
          sgstAmount: 45.00,
          igstPct: 0,
          igstAmount: 0,
          totalTax: 90.00,
        },
      ],
      taxableAmount: 3900.00,
      totalCgst: 351.00,
      totalSgst: 351.00,
      totalIgst: 0,
      grandTotal: 4602.00,
      taxAmountInWords: 'Seven Hundred and Two Rupees Only.',
      grandTotalInWords: 'Four Thousand Six Hundred and Two Rupees Only.',

      bankDetails: {
        bankName: 'Indian Bank',
        accountNo: '6662833298',
        ifscCode: 'IDIB000B012',
        branch: 'Barur Branch',
      },

      paymentStatus: PaymentStatus.PAID,
      amountPaid: 4602.00,
      balanceDue: 0.00,
      paidAt: '2026-06-25T14:30:00.000Z',
      transactionRef: 'NEFT/IB/20260625/88921',
    };

    this.invoices.set(inv1.id, inv1);

    // -------------------------------------------------------------
    // SOP SECTION 4 & 5 INITIAL SEED DATA
    // -------------------------------------------------------------
    // 1. Travel Booking Requests (Domestic & International with Priority)
    const trv1: TravelBookingRequestDto = {
      id: 'trv-001',
      requestNo: 'ELC-TRV-2026-0012',
      ticketId: 'ticket-001',
      ticketNumber: 'SVG-SRV-2026-0001',
      customerName: 'Davangere Sugar Company Limited',
      destinationCity: 'Davangere',
      destinationStateOrCountry: 'Karnataka',
      travelScope: TravelScope.DOMESTIC,
      priority: SchedulePriority.STANDARD,
      departureDate: '2026-08-19',
      returnDate: '2026-08-22',
      travelMode: TravelMode.TRAIN,
      accommodationType: AccommodationType.HOTEL,
      passengerNames: ['Mr. T. Shanmugam (Sr. Engineer)', 'Mr. R. Someshwaran (Engineer)'],
      hotelDetails: 'Hotel Srigandha Residency, PB Road, Davangere (Confirmed Booking #SRG-8812)',
      specialInstructions: 'Carry PLC programming adapter cables and thermal camera.',
      status: TravelBookingStatus.TICKETS_ISSUED,
      ticketAttachments: ['https://electcare.internal/tickets/IRCTC-PNR-4521896231.pdf'],
      requestedBy: 'Mr. T. Shanmugam',
      requestedAt: '2026-08-16 11:30 AM',
      bookedBy: 'HR & Admin Logistics Desk',
      bookedAt: '2026-08-17 04:00 PM',
    };

    const trv2: TravelBookingRequestDto = {
      id: 'trv-002',
      requestNo: 'ELC-TRV-2026-0015',
      ticketId: 'ticket-002',
      ticketNumber: 'SVG-SRV-2026-0004',
      customerName: 'Al-Marai Dairy & Beverages Co.',
      destinationCity: 'Riyadh',
      destinationStateOrCountry: 'Kingdom of Saudi Arabia',
      travelScope: TravelScope.INTERNATIONAL,
      priority: SchedulePriority.TOP_PRIORITY,
      departureDate: '2026-09-05',
      returnDate: '2026-09-15',
      travelMode: TravelMode.FLIGHT,
      accommodationType: AccommodationType.CLIENT_QUARTERS,
      passengerNames: ['Mr. T. Shanmugam (Sr. Service Engineer)'],
      visaRequired: true,
      visaStatus: 'VISA_APPROVED',
      visaDocumentUrl: 'https://electcare.internal/visas/KSA-EVISA-991204.pdf',
      specialInstructions: 'Top Priority immediate deployment for 12-Bay APFC & Harmonic Filter Commissioning.',
      status: TravelBookingStatus.BOOKED,
      ticketAttachments: ['https://electcare.internal/tickets/SV-AIR-E-TKT-77821.pdf'],
      requestedBy: 'Karthikeyan M (Service Coordinator)',
      requestedAt: '2026-08-25 09:15 AM',
      bookedBy: 'Admin Director & Travel Desk',
      bookedAt: '2026-08-26 02:30 PM',
    };

    this.travelRequests.set(trv1.id, trv1);
    this.travelRequests.set(trv2.id, trv2);

    // 2. Site Safety Check & Arrival Protocol
    this.safetyArrivalProtocols.set('ticket-001', {
      safetyCheck: {
        hasSafetyHelmet: true,
        hasSafetyShoes: true,
        hasHighVisVest: true,
        hasSafetyGlasses: true,
        hasArcFlashSuitOrGloves: true,
        hasLockoutTagoutKit: true,
        safetyBriefingCompleted: true,
        sitePermitToWorkNumber: 'PTW-DSC-2026-0842',
        checkedAt: '2026-08-20 10:45 AM',
        safetyPhotoUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80',
      },
      arrivalProtocol: {
        customerDiscussionCompleted: true,
        customerDiscussionNotes: 'Held technical meeting with DGM Srinivassolapuri & AM Dhananjaya regarding CFL panel vibration & nuisance trips.',
        problemIdentified: true,
        problemDataAndValues: 'Tripping at 850 RPM due to communication bus timeouts and improper ramp timings.',
        sparesAssessment: 'SPARES_AVAILABLE',
        solutionExecuted: true,
        solutionParametersAndValues: 'Rewired RS485 communication line, replaced terminating resistors, adjusted acceleration time from 30s to 42s.',
        reportSignedByClient: true,
        customerFeedbackScore: 5,
        customerFeedbackComments: 'Outstanding technical diagnosis and prompt resolution. CFL machine trial ran successfully for 4 hours without tripping.',
        financeClearanceApproved: true,
      },
    });

    // 3. Engineer Daily Expenses & Daily Allowance (DA) Claims
    const exp1: ServiceExpenseClaimDto = {
      id: 'exp-001',
      claimNumber: 'ELC-EXP-2026-0042',
      ticketId: 'ticket-001',
      ticketNumber: 'SVG-SRV-2026-0001',
      engineerName: 'Mr. T. Shanmugam',
      engineerEmpId: 'SVG-0001',
      periodStart: '2026-08-19',
      periodEnd: '2026-08-21',
      totalDays: 3,
      dailyAllowanceRate: 600,
      totalDaAmount: 1800,
      totalBillableExpenses: 4850,
      grandTotalClaimed: 6650,
      items: [
        {
          id: 'item-1',
          date: '2026-08-19',
          category: ExpenseCategory.TRAVEL_CONVEYANCE,
          description: 'Hosur to Davangere Train 2nd AC (PNR #4521896231)',
          amount: 1650,
          billNumber: 'IRCTC-45218',
          receiptAttachmentUrl: 'https://electcare.internal/receipts/train-ticket.pdf',
        },
        {
          id: 'item-2',
          date: '2026-08-20',
          category: ExpenseCategory.LODGING_HOTEL,
          description: 'Hotel Srigandha Residency (2 Nights lodging)',
          amount: 2400,
          billNumber: 'SRG-8812',
          receiptAttachmentUrl: 'https://electcare.internal/receipts/hotel-srigandha.pdf',
        },
        {
          id: 'item-3',
          date: '2026-08-21',
          category: ExpenseCategory.TRAVEL_CONVEYANCE,
          description: 'Station to Plant Cab and Local Auto Conveyance',
          amount: 800,
          billNumber: 'CAB-9921',
        },
      ],
      status: ExpenseApprovalStatus.COORDINATOR_APPROVED,
      submittedAt: '2026-08-22 10:00 AM',
      coordinatorApprovedBy: 'Karthikeyan M (Service Coordinator)',
      coordinatorApprovedAt: '2026-08-22 04:30 PM',
      coordinatorRemarks: 'All travel bills and hotel stay verified against approved work order schedule.',
    };

    this.expenseClaims.set(exp1.id, exp1);

    // 4. Budget & Man-Days Limit
    this.budgetLimits.set('ticket-001', {
      allowedManDays: 2,
      actualManDays: 2,
      fixedLumpsumBudget: 15000,
      actualCostIncurred: 6650,
      isOverLimit: false,
      salesEngineerNotified: false,
    });

  // -------------------------------------------------------------
  // SERVICE OVERVIEW & TICKETS
  // -------------------------------------------------------------

  async getServiceOverview() {
    const tickets = Array.from(this.serviceTickets.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    const reports = Array.from(this.serviceReports.values());
    const invoices = Array.from(this.invoices.values());

    return {
      totalTickets: tickets.length,
      activeTickets: tickets.filter(t => t.status !== ServiceStatus.COMPLETED).length,
      pendingAllocations: tickets.filter(t => t.status === ServiceStatus.VISIT_REQUESTED).length,
      reportsAwaitingReview: tickets.filter(t => t.status === ServiceStatus.REPORT_SUBMITTED).length,
      pendingInvoices: tickets.filter(
        t => t.status === ServiceStatus.TAX_INVOICE_REQUESTED || t.status === ServiceStatus.PROFORMA_REQUESTED,
      ).length,
      tickets,
      reports,
      invoices,
    };
  }

  async getTicketById(id: string) {
    const ticket = this.serviceTickets.get(id);
    if (!ticket) throw new NotFoundException(`Service ticket ${id} not found`);
    return ticket;
  }

  // -------------------------------------------------------------
  // FLOW 2: TAX INVOICE FLOW (STANDARD / DIRECT SERVICE)
  // Step 1: Service Coordinator requests Service Manager to arrange visit
  // -------------------------------------------------------------

  async requestVisitAllocation(ticketId: string, notes?: string) {
    const ticket = this.serviceTickets.get(ticketId);
    if (!ticket) throw new NotFoundException(`Service ticket ${ticketId} not found`);

    ticket.status = ServiceStatus.VISIT_REQUESTED;
    ticket.notes = notes || 'Service Coordinator requested visit allocation from Service Manager';
    ticket.updatedAt = new Date().toISOString();
    this.serviceTickets.set(ticketId, ticket);

    // Dispatches task to SERVICE_MANAGER (usr-srv-mgr-01)
    await this.tasksService.createTask({
      title: `Allocate Maintenance Engineer for Ticket #${ticket.ticketNumber}`,
      description: `Customer: ${ticket.customerName}. Scope: ${ticket.scopeSummary}. Site: ${ticket.siteAddress}. Allocate Maintenance User.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.MAINTENANCE_VISIT_ALLOCATION,
      sourceId: ticket.id,
      actionUrl: `/service`,
      dueDate: new Date(Date.now() + 43200000).toISOString(),
      assignedToId: 'usr-srv-mgr-01',
    });

    return ticket;
  }

  // Step 2: Service Manager allocates Maintenance User (Field Engineer)
  async allocateEngineer(
    ticketId: string,
    dto: { engineerId: string; engineerName: string; plannedDate: string; remarks?: string },
  ) {
    const ticket = this.serviceTickets.get(ticketId);
    if (!ticket) throw new NotFoundException(`Service ticket ${ticketId} not found`);

    ticket.assignedEngineerId = dto.engineerId;
    ticket.assignedEngineerName = dto.engineerName;
    ticket.plannedVisitDate = dto.plannedDate;
    ticket.status = ServiceStatus.ENGINEER_ALLOCATED;
    ticket.updatedAt = new Date().toISOString();
    this.serviceTickets.set(ticketId, ticket);

    // Dispatches task to MAINTENANCE_USER (Field Service Engineer)
    await this.tasksService.createTask({
      title: `Conduct Site Visit & Submit SSR for Ticket #${ticket.ticketNumber}`,
      description: `Customer: ${ticket.customerName}. Location: ${ticket.siteAddress}. Planned date: ${dto.plannedDate}. Execute visit and submit Site Service Report.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.MAINTENANCE_VISIT_EXECUTION,
      sourceId: ticket.id,
      actionUrl: `/service`,
      dueDate: new Date(Date.now() + 86400000).toISOString(),
      assignedToId: dto.engineerId || 'usr-maint-01',
    });

    return ticket;
  }

  // Step 3: Maintenance User logs site travel & arrivals
  async logSiteTravel(
    ticketId: string,
    dto: { startLocation?: string; startDate?: string; startTime?: string; reachedDate?: string; reachedTime?: string },
  ) {
    const ticket = this.serviceTickets.get(ticketId);
    if (!ticket) throw new NotFoundException(`Service ticket ${ticketId} not found`);

    ticket.status = ServiceStatus.ENGINEER_ON_SITE;
    ticket.travelLog = { ...ticket.travelLog, ...dto };
    ticket.updatedAt = new Date().toISOString();
    this.serviceTickets.set(ticketId, ticket);

    return ticket;
  }

  // Step 4: Maintenance User submits Site Service Report / MOM
  async submitServiceReport(ticketId: string, reportDto: Partial<SiteServiceReportDto>) {
    const ticket = this.serviceTickets.get(ticketId);
    if (!ticket) throw new NotFoundException(`Service ticket ${ticketId} not found`);

    const reportId = `ssr-${Date.now().toString().slice(-4)}`;
    const reportNumber = `SSR/2026/${String(this.serviceReports.size + 1).padStart(3, '0')}`;

    const newReport: SiteServiceReportDto = {
      id: reportId,
      reportNumber,
      ticketNumber: ticket.ticketNumber,
      reportDate: reportDto.reportDate || new Date().toISOString().split('T')[0],
      poNumberAndDate: reportDto.poNumberAndDate || 'PO: Ref Pending',
      natureOfCall: reportDto.natureOfCall || NatureOfCall.CHARGEABLE,
      natureOfWork: reportDto.natureOfWork || NatureOfWork.SERVICE_AND_MAINTENANCE,
      customerName: reportDto.customerName || ticket.customerName,
      customerAddress: reportDto.customerAddress || ticket.siteAddress,
      contactPersons: reportDto.contactPersons || [
        { name: 'Site In-charge', designation: 'Plant Head', phone: '9876543210', email: 'plant@client.com' },
      ],
      serviceEngineers: reportDto.serviceEngineers || [
        { name: ticket.assignedEngineerName || 'Mr. T. Shanmugam', designation: 'Sr. Service Engineer', empId: 'SVG-0001' },
      ],
      startFromLocation: reportDto.startFromLocation || { date: '2026-06-01', time: '08:00 AM', place: 'Hosur Works' },
      reachedSite: reportDto.reachedSite || { date: '2026-06-01', time: '11:00 AM' },
      leaveSite: reportDto.leaveSite || { date: '2026-06-01', time: '06:00 PM' },
      chargeableDays: reportDto.chargeableDays || '1 Day',
      controlSystemTypes: reportDto.controlSystemTypes || ['VFD PANEL', 'PLC / DCS PANEL'],
      driveVfdModel: reportDto.driveVfdModel || 'ABB ACS560',
      plcHmiModel: reportDto.plcHmiModel || 'CP405',
      productSrNo: reportDto.productSrNo || 'ELC-2026-042',
      machineDetails: reportDto.machineDetails || 'Process Feeder Conveyor',
      suppliedByOem: reportDto.suppliedByOem || 'Electcare Solutions',
      application: reportDto.application || 'VFD Speed Control',
      customerReportedProblem: reportDto.customerReportedProblem || ['Motor hunting at high load'],
      workDoneOnSite: reportDto.workDoneOnSite || ['Checked motor parameter tuning and encoder cable earthing. Found loose shielding.'],
      workConclusionOnSite: reportDto.workConclusionOnSite || ['Panel tested on full load for 2 hours. Hunting completely eliminated.'],
      dailyTimeReports: reportDto.dailyTimeReports || [
        { date: '2026-06-01', workStartTime: '11:00 AM', workEndTime: '06:00 PM' },
      ],
      recommendationsToCustomer: reportDto.recommendationsToCustomer || [
        'Keep control panel filter pads clean every week.',
        'Maintain ambient temperature below 28°C.',
      ],
      ifNotCompletedAction: reportDto.ifNotCompletedAction || 'Work complete',
      ticketStatus: reportDto.ticketStatus || 'COMPLETED',
      customerSignOff: reportDto.customerSignOff || {
        name: 'Client Representative',
        designation: 'Engineer',
        date: '2026-06-01',
        place: 'Client Site',
      },
      engineerSignOff: reportDto.engineerSignOff || {
        name: ticket.assignedEngineerName || 'T. Shanmugam',
        designation: 'Sr. Service Engineer',
        date: '2026-06-01',
        place: 'Client Site',
      },
    };

    this.serviceReports.set(reportId, newReport);

    ticket.serviceReportId = reportId;
    ticket.status = ServiceStatus.REPORT_SUBMITTED;
    ticket.updatedAt = new Date().toISOString();
    this.serviceTickets.set(ticketId, ticket);

    // Dispatches task to SERVICE_MANAGER (usr-srv-mgr-01) for report approval
    await this.tasksService.createTask({
      title: `Review & Sign-Off Service Report #${reportNumber} (${ticket.customerName})`,
      description: `Maintenance Engineer submitted SSR for ${ticket.ticketNumber}. Review findings, recommendations, and sign off.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.SERVICE_REPORT_REVIEW,
      sourceId: reportId,
      actionUrl: `/service`,
      dueDate: new Date(Date.now() + 43200000).toISOString(),
      assignedToId: 'usr-srv-mgr-01',
    });

    return { ticket, report: newReport };
  }

  // Step 5: Service Manager approves Service Report
  async approveServiceReport(reportId: string, approverName: string) {
    const report = this.serviceReports.get(reportId);
    if (!report) throw new NotFoundException(`Service report ${reportId} not found`);

    report.approvedByManager = approverName || 'Karthikeyan M (Service Manager)';
    report.managerApprovedAt = new Date().toISOString();
    this.serviceReports.set(reportId, report);

    // Find associated ticket
    const ticket = Array.from(this.serviceTickets.values()).find(t => t.serviceReportId === reportId);
    if (ticket) {
      ticket.status = ServiceStatus.REPORT_APPROVED;
      ticket.updatedAt = new Date().toISOString();
      this.serviceTickets.set(ticket.id, ticket);

      // Dispatches task to SERVICE_COORDINATOR (usr-service-coord-01) to request Tax Invoice from Accounts
      await this.tasksService.createTask({
        title: `Service Report Approved: Request Tax Invoice for ${ticket.customerName}`,
        description: `SSR #${report.reportNumber} approved. Request Accounts User to prepare and issue the Tax Invoice.`,
        priority: TaskPriority.HIGH,
        sourceType: TaskSourceType.TAX_INVOICE_PREPARATION,
        sourceId: ticket.id,
        actionUrl: `/service`,
        dueDate: new Date(Date.now() + 43200000).toISOString(),
        assignedToId: 'usr-service-coord-01',
      });
    }

    return report;
  }

  // Step 6: Service Coordinator requests Tax Invoice from Accounts User
  async requestTaxInvoice(ticketId: string, notes?: string) {
    const ticket = this.serviceTickets.get(ticketId);
    if (!ticket) throw new NotFoundException(`Service ticket ${ticketId} not found`);

    ticket.status = ServiceStatus.TAX_INVOICE_REQUESTED;
    ticket.notes = notes || 'Service Coordinator requested Tax Invoice preparation from Accounts User';
    ticket.updatedAt = new Date().toISOString();
    this.serviceTickets.set(ticketId, ticket);

    // Dispatches task to ACCOUNTS_USER (usr-acc-01)
    await this.tasksService.createTask({
      title: `Prepare Tax Invoice for ${ticket.customerName} (Ticket #${ticket.ticketNumber})`,
      description: `Service completed and SSR approved. Issue Tax Invoice with 18% GST and send for client payment.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.TAX_INVOICE_PREPARATION,
      sourceId: ticket.id,
      actionUrl: `/service`,
      dueDate: new Date(Date.now() + 43200000).toISOString(),
      assignedToId: 'usr-acc-01',
    });

    return ticket;
  }

  // -------------------------------------------------------------
  // FLOW 3: PROFORMA INVOICE FLOW (ADVANCE PAYMENT SERVICE)
  // Step 1: Service Coordinator requests Accounts User to create Proforma Invoice
  // -------------------------------------------------------------

  async requestProformaInvoice(ticketId: string, notes?: string) {
    const ticket = this.serviceTickets.get(ticketId);
    if (!ticket) throw new NotFoundException(`Service ticket ${ticketId} not found`);

    ticket.status = ServiceStatus.PROFORMA_REQUESTED;
    ticket.notes = notes || 'Service Coordinator requested Proforma Invoice for advance payment';
    ticket.updatedAt = new Date().toISOString();
    this.serviceTickets.set(ticketId, ticket);

    // Dispatches task to ACCOUNTS_USER (usr-acc-01)
    await this.tasksService.createTask({
      title: `Prepare Proforma Invoice for ${ticket.customerName} (Advance Required)`,
      description: `Flow 3 Proforma Path: Customer requires advance Proforma Invoice before service engineer dispatch.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.PROFORMA_INVOICE_PREPARATION,
      sourceId: ticket.id,
      actionUrl: `/service`,
      dueDate: new Date(Date.now() + 28800000).toISOString(),
      assignedToId: 'usr-acc-01',
    });

    return ticket;
  }

  // -------------------------------------------------------------
  // INVOICE CREATION & PAYMENT LOGIC (ACCOUNTS USER)
  // Matches Drive INVOICE_FORMAT.pdf and PROFORMA_INVOICE_FORMAT.pdf
  // -------------------------------------------------------------

  async createInvoice(ticketId: string, dto: {
    invoiceType: InvoiceType;
    items?: any[];
    buyersOrderNo?: string;
    buyersOrderDate?: string;
    modeOfPayment?: string;
    consigneeAddress?: string;
    consigneeGstin?: string;
  }) {
    const ticket = this.serviceTickets.get(ticketId);
    if (!ticket) throw new NotFoundException(`Service ticket ${ticketId} not found`);

    const invId = `inv-${Date.now().toString().slice(-4)}`;
    const prefix = dto.invoiceType === InvoiceType.PROFORMA_INVOICE ? 'FQPI2526' : 'FQSL2526';
    const invoiceNumber = `${prefix}-${String(this.invoices.size + 1).padStart(2, '0')}`;

    const items = dto.items || [
      {
        itemNo: 1,
        description: ticket.scopeSummary || 'On-site Field Service & Engineering Consultation',
        hsnCode: '9987',
        gstPct: 18,
        quantity: 1,
        uom: 'Lumpsum',
        unitRate: 15000.00,
        amount: 15000.00,
      },
    ];

    let taxableAmount = 0;
    items.forEach(it => {
      taxableAmount += Number(it.amount || 0);
    });

    const isTamilNadu = true; // In-state standard: CGST 9% + SGST 9%
    const totalCgst = isTamilNadu ? Number((taxableAmount * 0.09).toFixed(2)) : 0;
    const totalSgst = isTamilNadu ? Number((taxableAmount * 0.09).toFixed(2)) : 0;
    const totalIgst = !isTamilNadu ? Number((taxableAmount * 0.18).toFixed(2)) : 0;
    const grandTotal = Number((taxableAmount + totalCgst + totalSgst + totalIgst).toFixed(2));

    const hsnSummary = [
      {
        hsnCode: '9987',
        taxableValue: taxableAmount,
        cgstPct: isTamilNadu ? 9 : 0,
        cgstAmount: totalCgst,
        sgstPct: isTamilNadu ? 9 : 0,
        sgstAmount: totalSgst,
        igstPct: !isTamilNadu ? 18 : 0,
        igstAmount: totalIgst,
        totalTax: totalCgst + totalSgst + totalIgst,
      },
    ];

    const newInvoice: InvoiceDto = {
      id: invId,
      invoiceNumber,
      invoiceType: dto.invoiceType,
      invoiceDate: new Date().toLocaleDateString('en-GB').replace(/\//g, '.'),
      buyersOrderNo: dto.buyersOrderNo || 'PO: IPI/25-26/019',
      buyersOrderDate: dto.buyersOrderDate || '20.06.2025',
      deliveryNoteNo: `FQDL2526-${String(this.invoices.size + 1).padStart(2, '0')}`,
      deliveryNoteDate: new Date().toLocaleDateString('en-GB').replace(/\//g, '.'),
      transportLrNo: 'MSS-99882',
      vehicleNo: 'TN-70-AB-5678',
      modeOfPayment: dto.modeOfPayment || '100% Advance Payment',
      freightChargesType: 'To Pay / Customer Scope',
      termsOfDelivery: 'At Customer Site',
      despatchThrough: 'By Hand / Field Engineer',
      destination: ticket.siteAddress,

      companyName: 'FQ ELECTCARE GLOBAL SOLUTIONS PVT. LTD.',
      companyAddress: '# 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri - 635201, Tamil Nadu, India.',
      companyCin: 'U31909TZ2024PTC033481',
      companyGstin: '33AAGCF3971J1ZH',
      companyPan: 'AAGCF3971J',
      companyState: 'Tamil Nadu',
      companyStateCode: '33',

      consigneeName: ticket.customerName,
      consigneeAddress: dto.consigneeAddress || ticket.siteAddress,
      consigneeGstin: dto.consigneeGstin || '33AAACD9999P1Z8',
      consigneePan: 'AAACD9999P',
      consigneeState: 'Tamil Nadu',
      consigneeStateCode: '33',

      buyerName: ticket.customerName,
      buyerAddress: dto.consigneeAddress || ticket.siteAddress,
      buyerGstin: dto.consigneeGstin || '33AAACD9999P1Z8',
      buyerPan: 'AAACD9999P',
      buyerState: 'Tamil Nadu',
      buyerStateCode: '33',

      items,
      hsnSummary,
      taxableAmount,
      totalCgst,
      totalSgst,
      totalIgst,
      grandTotal,
      taxAmountInWords: 'Two Thousand Seven Hundred Rupees Only.',
      grandTotalInWords: 'Seventeen Thousand Seven Hundred Rupees Only.',

      bankDetails: {
        bankName: 'Indian Bank',
        accountNo: '6662833298',
        ifscCode: 'IDIB000B012',
        branch: 'Barur Branch',
      },

      paymentStatus: PaymentStatus.PENDING,
      amountPaid: 0,
      balanceDue: grandTotal,
    };

    this.invoices.set(invId, newInvoice);

    ticket.invoiceId = invId;
    if (dto.invoiceType === InvoiceType.PROFORMA_INVOICE) {
      ticket.status = ServiceStatus.PROFORMA_ISSUED;
      // Proforma issued: notify Service Coordinator to await / follow up on advance payment
      await this.tasksService.createTask({
        title: `Follow Up Advance Payment on Proforma #${invoiceNumber} (${ticket.customerName})`,
        description: `Proforma Invoice #${invoiceNumber} issued for ₹${grandTotal.toLocaleString('en-IN')}. Awaiting client remittance before visit.`,
        priority: TaskPriority.MEDIUM,
        sourceType: TaskSourceType.PAYMENT_FOLLOWUP,
        sourceId: invId,
        actionUrl: `/service`,
        dueDate: new Date(Date.now() + 86400000).toISOString(),
        assignedToId: 'usr-service-coord-01',
      });
    } else {
      ticket.status = ServiceStatus.TAX_INVOICE_ISSUED;
      // Tax Invoice issued: notify Service Coordinator to dispatch documents to client
      await this.tasksService.createTask({
        title: `Send SSR + Tax Invoice #${invoiceNumber} to ${ticket.customerName}`,
        description: `Tax Invoice ready. Send signed Site Service Report and Tax Invoice to Client email.`,
        priority: TaskPriority.HIGH,
        sourceType: TaskSourceType.CLIENT_QUOTATION_FOLLOWUP,
        sourceId: invId,
        actionUrl: `/service`,
        dueDate: new Date(Date.now() + 43200000).toISOString(),
        assignedToId: 'usr-service-coord-01',
      });
    }

    ticket.updatedAt = new Date().toISOString();
    this.serviceTickets.set(ticketId, ticket);

    return { ticket, invoice: newInvoice };
  }

  // Step 7: Record Client Payment (Accounts User)
  async recordClientPayment(invoiceId: string, dto: {
    amountPaid: number;
    paymentMode: string;
    transactionRef: string;
    paymentDate?: string;
  }) {
    const inv = this.invoices.get(invoiceId);
    if (!inv) throw new NotFoundException(`Invoice ${invoiceId} not found`);

    inv.amountPaid = Number(dto.amountPaid);
    inv.balanceDue = Number((inv.grandTotal - inv.amountPaid).toFixed(2));
    inv.paymentStatus = inv.balanceDue <= 0 ? PaymentStatus.PAID : PaymentStatus.PARTIALLY_PAID;
    inv.transactionRef = dto.transactionRef;
    inv.paidAt = dto.paymentDate || new Date().toISOString();
    this.invoices.set(invoiceId, inv);

    // Find ticket
    const ticket = Array.from(this.serviceTickets.values()).find(t => t.invoiceId === invoiceId);
    if (ticket) {
      if (inv.invoiceType === InvoiceType.PROFORMA_INVOICE) {
        // In Proforma Flow: Payment confirms visit scheduling!
        ticket.status = ServiceStatus.ADVANCE_PAYMENT_CONFIRMED;
        ticket.notes = `Advance payment of ₹${inv.amountPaid.toLocaleString('en-IN')} confirmed via ${dto.transactionRef}. Maintenance visit unlocked.`;

        // Notify Service Coordinator to request visit allocation now!
        await this.tasksService.createTask({
          title: `Advance Received: Request Maintenance Visit for ${ticket.customerName}`,
          description: `Advance payment verified for Ticket #${ticket.ticketNumber}. Request Service Manager to allocate Maintenance User immediately.`,
          priority: TaskPriority.URGENT,
          sourceType: TaskSourceType.MAINTENANCE_VISIT_ALLOCATION,
          sourceId: ticket.id,
          actionUrl: `/service`,
          dueDate: new Date(Date.now() + 28800000).toISOString(),
          assignedToId: 'usr-service-coord-01',
        });
      } else {
        // In Tax Invoice Flow: Payment completes the ticket!
        ticket.status = ServiceStatus.COMPLETED;
        ticket.notes = `Final payment of ₹${inv.amountPaid.toLocaleString('en-IN')} received. Service cycle closed successfully.`;
      }
      ticket.updatedAt = new Date().toISOString();
      this.serviceTickets.set(ticket.id, ticket);
    }

    return inv;
  }

  // Step 8: Service Coordinator dispatches Report + Invoice to Client
  async sendDocumentsToClient(ticketId: string, dto: { clientEmail: string; message?: string }) {
    const ticket = this.serviceTickets.get(ticketId);
    if (!ticket) throw new NotFoundException(`Service ticket ${ticketId} not found`);

    ticket.status = ServiceStatus.DOCUMENTS_SENT_TO_CLIENT;
    ticket.notes = `Documents dispatched to ${dto.clientEmail}. Awaiting final payment receipt.`;
    ticket.updatedAt = new Date().toISOString();
    this.serviceTickets.set(ticketId, ticket);

    // Dispatches task to ACCOUNTS_USER for payment tracking
    await this.tasksService.createTask({
      title: `Track Payment Receipt for ${ticket.customerName} (${ticket.ticketNumber})`,
      description: `Service Report & Tax Invoice sent to ${dto.clientEmail}. Follow up on payment clearance.`,
      priority: TaskPriority.MEDIUM,
      sourceType: TaskSourceType.PAYMENT_FOLLOWUP,
      sourceId: ticket.id,
      actionUrl: `/service`,
      dueDate: new Date(Date.now() + 604800000).toISOString(), // 7 days
      assignedToId: 'usr-acc-01',
    });

    return ticket;
  }

  // Get specific report
  async getReportById(reportId: string) {
    const r = this.serviceReports.get(reportId);
    if (!r) throw new NotFoundException(`Service report ${reportId} not found`);
    return r;
  }

  // Get specific invoice
  async getInvoiceById(invoiceId: string) {
    const inv = this.invoices.get(invoiceId);
    if (!inv) throw new NotFoundException(`Invoice ${invoiceId} not found`);
    return inv;
  }

  // Get all invoices
  async getInvoices() {
    return Array.from(this.invoices.values()).sort(
      (a, b) => new Date(b.invoiceDate).getTime() - new Date(a.invoiceDate).getTime(),
    );
  }

  // -------------------------------------------------------------
  // SOP SECTION 4 & 5: TRAVEL & ACCOMMODATION MANAGEMENT
  // -------------------------------------------------------------

  async getTravelBookingRequests() {
    return Array.from(this.travelRequests.values()).sort(
      (a, b) => new Date(b.departureDate).getTime() - new Date(a.departureDate).getTime(),
    );
  }

  async createTravelBookingRequest(dto: Partial<TravelBookingRequestDto>) {
    const id = `trv-${Date.now()}`;
    const requestNo = `ELC-TRV-${new Date().getFullYear()}-${String(this.travelRequests.size + 1).padStart(4, '0')}`;

    const newReq: TravelBookingRequestDto = {
      id,
      requestNo,
      ticketId: dto.ticketId || 'ticket-001',
      ticketNumber: dto.ticketNumber || 'SVG-SRV-2026-0001',
      customerName: dto.customerName || 'Customer Site',
      destinationCity: dto.destinationCity || 'Site City',
      destinationStateOrCountry: dto.destinationStateOrCountry || 'Tamil Nadu',
      travelScope: dto.travelScope || TravelScope.DOMESTIC,
      priority: dto.priority || SchedulePriority.STANDARD,
      departureDate: dto.departureDate || new Date().toISOString().split('T')[0],
      returnDate: dto.returnDate || new Date(Date.now() + 259200000).toISOString().split('T')[0],
      travelMode: dto.travelMode || TravelMode.TRAIN,
      accommodationType: dto.accommodationType || AccommodationType.HOTEL,
      passengerNames: dto.passengerNames || ['Service Engineer'],
      visaRequired: dto.visaRequired || false,
      visaStatus: dto.visaStatus || 'NOT_APPLICABLE',
      visaDocumentUrl: dto.visaDocumentUrl,
      ticketAttachments: dto.ticketAttachments || [],
      hotelDetails: dto.hotelDetails,
      specialInstructions: dto.specialInstructions,
      status: TravelBookingStatus.REQUESTED,
      requestedBy: dto.requestedBy || 'Service Coordinator',
      requestedAt: new Date().toLocaleString('en-GB'),
    };

    this.travelRequests.set(id, newReq);

    // Notify HR & Admin desk
    await this.tasksService.createTask({
      title: `Book Travel & Stay for ${newReq.passengerNames.join(', ')} (${newReq.destinationCity})`,
      description: `Travel request #${requestNo} raised for Ticket #${newReq.ticketNumber}. Priority: ${newReq.priority}. Mode: ${newReq.travelMode}.`,
      priority: newReq.priority === SchedulePriority.TOP_PRIORITY ? TaskPriority.URGENT : TaskPriority.HIGH,
      sourceType: TaskSourceType.MANUAL_TODO,
      sourceId: id,
      actionUrl: `/service`,
      dueDate: newReq.departureDate,
      assignedToId: 'usr-admin-01',
    });

    return newReq;
  }

  async updateTravelBookingStatus(
    id: string,
    status: TravelBookingStatus,
    bookingDetails?: { bookedBy: string; hotelDetails?: string; ticketAttachments?: string[] },
  ) {
    const req = this.travelRequests.get(id);
    if (!req) throw new NotFoundException(`Travel request ${id} not found`);

    req.status = status;
    if (bookingDetails?.bookedBy) req.bookedBy = bookingDetails.bookedBy;
    if (bookingDetails?.hotelDetails) req.hotelDetails = bookingDetails.hotelDetails;
    if (bookingDetails?.ticketAttachments) req.ticketAttachments = bookingDetails.ticketAttachments;
    req.bookedAt = new Date().toLocaleString('en-GB');

    this.travelRequests.set(id, req);
    return req;
  }

  // -------------------------------------------------------------
  // SOP SECTION 5: SITE SAFETY CHECK-IN & ARRIVAL PROTOCOL
  // -------------------------------------------------------------

  async getSiteSafetyAndArrival(ticketId: string) {
    return this.safetyArrivalProtocols.get(ticketId) || null;
  }

  async recordSiteSafetyAndArrival(
    ticketId: string,
    payload: { safetyCheck: SiteSafetyCheckDto; arrivalProtocol: SiteArrivalProtocolDto },
  ) {
    this.safetyArrivalProtocols.set(ticketId, payload);
    const ticket = this.serviceTickets.get(ticketId);
    if (ticket) {
      ticket.notes = `Site safety check completed (PTW: ${payload.safetyCheck.sitePermitToWorkNumber || 'Verified'}). Arrival protocol recorded.`;
      ticket.updatedAt = new Date().toISOString();
      this.serviceTickets.set(ticketId, ticket);
    }
    return payload;
  }

  // -------------------------------------------------------------
  // SOP SECTION 4 & 5: DAILY EXPENSES & DAILY ALLOWANCE (DA) CLAIMS
  // -------------------------------------------------------------

  async getExpenseClaims(ticketId?: string) {
    const all = Array.from(this.expenseClaims.values());
    if (ticketId) {
      return all.filter((c) => c.ticketId === ticketId);
    }
    return all.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  }

  async submitExpenseClaim(dto: Partial<ServiceExpenseClaimDto>) {
    const id = `exp-${Date.now()}`;
    const claimNumber = `ELC-EXP-${new Date().getFullYear()}-${String(this.expenseClaims.size + 1).padStart(4, '0')}`;

    const totalDaAmount = (dto.totalDays || 1) * (dto.dailyAllowanceRate || 600);
    let totalBillable = 0;
    (dto.items || []).forEach((it) => {
      totalBillable += Number(it.amount || 0);
    });
    const grandTotalClaimed = totalDaAmount + totalBillable;

    const claim: ServiceExpenseClaimDto = {
      id,
      claimNumber,
      ticketId: dto.ticketId || 'ticket-001',
      ticketNumber: dto.ticketNumber || 'SVG-SRV-2026-0001',
      engineerName: dto.engineerName || 'Service Engineer',
      engineerEmpId: dto.engineerEmpId || 'SVG-0001',
      periodStart: dto.periodStart || new Date().toISOString().split('T')[0],
      periodEnd: dto.periodEnd || new Date().toISOString().split('T')[0],
      totalDays: dto.totalDays || 1,
      dailyAllowanceRate: dto.dailyAllowanceRate || 600,
      totalDaAmount,
      totalBillableExpenses: totalBillable,
      grandTotalClaimed,
      items: dto.items || [],
      status: ExpenseApprovalStatus.SUBMITTED,
      submittedAt: new Date().toLocaleString('en-GB'),
    };

    this.expenseClaims.set(id, claim);

    // Notify Service Coordinator for Step 2 Approval
    await this.tasksService.createTask({
      title: `Approve Service Expense Claim #${claimNumber} (${claim.engineerName})`,
      description: `Expense claim of ₹${grandTotalClaimed.toLocaleString('en-IN')} submitted for Ticket #${claim.ticketNumber}. Review bills & daily allowances.`,
      priority: TaskPriority.MEDIUM,
      sourceType: TaskSourceType.MANUAL_TODO,
      sourceId: id,
      actionUrl: `/service`,
      dueDate: new Date(Date.now() + 86400000).toISOString(),
      assignedToId: 'usr-service-coord-01',
    });

    return claim;
  }

  // Step 2 Approval: Service Coordinator
  async approveExpenseByCoordinator(claimId: string, approvedBy: string, remarks?: string) {
    const claim = this.expenseClaims.get(claimId);
    if (!claim) throw new NotFoundException(`Expense claim ${claimId} not found`);

    claim.status = ExpenseApprovalStatus.COORDINATOR_APPROVED;
    claim.coordinatorApprovedBy = approvedBy;
    claim.coordinatorApprovedAt = new Date().toLocaleString('en-GB');
    claim.coordinatorRemarks = remarks || 'Verified against site visit duration & travel policy.';
    this.expenseClaims.set(claimId, claim);

    // Dispatches task to MD (Managing Director) for Step 3 Approval
    await this.tasksService.createTask({
      title: `MD Approval: Expense Claim #${claim.claimNumber} (₹${claim.grandTotalClaimed.toLocaleString('en-IN')})`,
      description: `Service Coordinator approved expense claim for ${claim.engineerName} (${claim.ticketNumber}). Awaiting MD final sanction.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.MANUAL_TODO,
      sourceId: claimId,
      actionUrl: `/service`,
      dueDate: new Date(Date.now() + 43200000).toISOString(),
      assignedToId: 'usr-md-01',
    });

    return claim;
  }

  // Step 3 Approval: MD
  async approveExpenseByMd(claimId: string, approvedBy: string, remarks?: string) {
    const claim = this.expenseClaims.get(claimId);
    if (!claim) throw new NotFoundException(`Expense claim ${claimId} not found`);

    claim.status = ExpenseApprovalStatus.MD_APPROVED;
    claim.mdApprovedBy = approvedBy;
    claim.mdApprovedAt = new Date().toLocaleString('en-GB');
    claim.mdRemarks = remarks || 'Approved for month-end payroll settlement.';
    this.expenseClaims.set(claimId, claim);

    // Dispatches task to FINANCE_USER for month-end release
    await this.tasksService.createTask({
      title: `Month-End Payment Release: Expense Claim #${claim.claimNumber} (${claim.engineerName})`,
      description: `MD approved claim for ₹${claim.grandTotalClaimed.toLocaleString('en-IN')}. Release funds to engineer bank account.`,
      priority: TaskPriority.MEDIUM,
      sourceType: TaskSourceType.PAYMENT_FOLLOWUP,
      sourceId: claimId,
      actionUrl: `/service`,
      dueDate: new Date(Date.now() + 172800000).toISOString(),
      assignedToId: 'usr-fin-01',
    });

    return claim;
  }

  // Step 4: Finance Month-End Payment Release
  async releaseExpenseByFinance(claimId: string, releasedBy: string, paymentRef: string) {
    const claim = this.expenseClaims.get(claimId);
    if (!claim) throw new NotFoundException(`Expense claim ${claimId} not found`);

    claim.status = ExpenseApprovalStatus.FINANCE_PAID;
    claim.financeReleasedBy = releasedBy;
    claim.financeReleasedAt = new Date().toLocaleString('en-GB');
    claim.financePaymentRef = paymentRef;
    this.expenseClaims.set(claimId, claim);

    return claim;
  }

  // -------------------------------------------------------------
  // SOP SECTION 4.vi: BUDGET & MAN-DAYS LIMIT GOVERNANCE
  // -------------------------------------------------------------

  async getBudgetLimit(ticketId: string) {
    return this.budgetLimits.get(ticketId) || {
      allowedManDays: 2,
      actualManDays: 2,
      fixedLumpsumBudget: 15000,
      actualCostIncurred: 6650,
      isOverLimit: false,
      salesEngineerNotified: false,
    };
  }

  async recordBudgetOverrun(ticketId: string, supplementaryWorkOrderNo: string, clientApprovalDate: string) {
    const budget = await this.getBudgetLimit(ticketId);
    budget.isOverLimit = true;
    budget.supplementaryWorkOrderNo = supplementaryWorkOrderNo;
    budget.clientApprovalDate = clientApprovalDate;
    budget.salesEngineerNotified = true;
    this.budgetLimits.set(ticketId, budget);
    return budget;
  }
}
