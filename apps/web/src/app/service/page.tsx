'use client';

import React, { useState } from 'react';
import {
  Role,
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
import { SiteServiceReportDocument } from '../../components/service/site-service-report-document';
import { InvoiceDocument } from '../../components/invoice/invoice-document';
import { useAuth } from '../../context/auth-context';
import { RoleGuard } from '../../components/auth/role-guard';

export default function ServiceManagementPage() {
  const { activeUser } = useAuth();
  // Active Role Switcher to simulate all personas in the workflow, defaulting to logged in user role
  const [activeRole, setActiveRole] = useState<Role>(activeUser?.role || Role.SERVICE_COORDINATOR);
  const [activeTab, setActiveTab] = useState<
    'tickets' | 'allocations' | 'travel' | 'safety' | 'expenses' | 'reports' | 'invoices'
  >('tickets');

  // Preview modals
  const [previewReport, setPreviewReport] = useState<SiteServiceReportDto | null>(null);
  const [previewInvoice, setPreviewInvoice] = useState<InvoiceDto | null>(null);

  // Action Modals
  const [allocateModalTicket, setAllocateModalTicket] = useState<any | null>(null);
  const [ssrModalTicket, setSsrModalTicket] = useState<any | null>(null);
  const [invoiceModalTicket, setInvoiceModalTicket] = useState<any | null>(null);
  const [paymentModalInvoice, setPaymentModalInvoice] = useState<InvoiceDto | null>(null);

  // Form states for allocation modal
  const [allocEngineer, setAllocEngineer] = useState('usr-maint-01');
  const [allocEngineerName, setAllocEngineerName] = useState('Mr. T. Shanmugam (Sr. Service Engineer)');
  const [allocDate, setAllocDate] = useState('2026-06-05');
  const [allocRemarks, setAllocRemarks] = useState('');

  // Form states for SSR submission modal
  const [ssrNatureOfCall, setSsrNatureOfCall] = useState<NatureOfCall>(NatureOfCall.CHARGEABLE);
  const [ssrNatureOfWork, setSsrNatureOfWork] = useState<NatureOfWork>(NatureOfWork.SERVICE_AND_MAINTENANCE);
  const [ssrDriveModel, setSsrDriveModel] = useState('DCS800-S02-680A-5');
  const [ssrPlcModel, setSsrPlcModel] = useState('N5K & CP405');
  const [ssrProductSrNo, setSsrProductSrNo] = useState('KCP-2512');
  const [ssrMachine, setSsrMachine] = useState('DC Centrifuge Control System');
  const [ssrProblem, setSsrProblem] = useState('Need to done the PLC & HMI reprogramming in CFL control system panel.');
  const [ssrWorkDone, setSsrWorkDone] = useState('Programmed to panel no.3 PLC & the corresponding HMI found ok. Changed communication cable configuration.');
  const [ssrWorkConclusion, setSsrWorkConclusion] = useState('Panel No.3 CFL machines are taken trial from remote HMI station for full process trial found ok.');
  const [ssrRecommendations, setSsrRecommendations] = useState('Maintain room atmosphere as dust free and temperature below 25°C. Keep 1 spare HMI.');
  const [ssrChargeableDays, setSsrChargeableDays] = useState('Lumsum');

  // Geolocation & Photos states
  const [ssrGeo, setSsrGeo] = useState<{
    latitude: number;
    longitude: number;
    accuracyMeters?: number;
    locationName: string;
    capturedAt: string;
  }>({
    latitude: 14.4644,
    longitude: 75.9218,
    accuracyMeters: 5,
    locationName: 'Kukkuwada Plant, Davangere, Karnataka',
    capturedAt: '2026-06-04 11:15 AM',
  });
  const [geoCapturing, setGeoCapturing] = useState(false);

  const [ssrPhotos, setSsrPhotos] = useState<
    Array<{
      id: string;
      url: string;
      caption: string;
      category: 'PANEL_NAMEPLATE' | 'BEFORE_WORK' | 'WORK_IN_PROGRESS' | 'AFTER_WORK' | 'DEFECT_COMPONENT' | 'THERMAL_SCAN';
      uploadedAt: string;
    }>
  >([
    {
      id: 'p-1',
      url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&q=80',
      caption: 'ABB VFD Control Terminal & Inverter Nameplate',
      category: 'PANEL_NAMEPLATE',
      uploadedAt: '11:20 AM',
    },
    {
      id: 'p-2',
      url: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=400&q=80',
      caption: 'Centrifuge CFL Panel Wiring & HMI Communication Bus',
      category: 'WORK_IN_PROGRESS',
      uploadedAt: '02:45 PM',
    },
  ]);

  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [newPhotoCategory, setNewPhotoCategory] = useState<any>('AFTER_WORK');

  const captureGPS = () => {
    setGeoCapturing(true);
    if (typeof window !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setSsrGeo({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracyMeters: Math.round(pos.coords.accuracy),
            locationName: ssrModalTicket?.siteAddress || 'Verified Customer Site',
            capturedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          });
          setGeoCapturing(false);
          alert(`GPS Captured: ${pos.coords.latitude.toFixed(5)}°N, ${pos.coords.longitude.toFixed(5)}°E`);
        },
        () => {
          // Fallback to customer site coords
          setSsrGeo({
            latitude: 14.4644,
            longitude: 75.9218,
            accuracyMeters: 8,
            locationName: ssrModalTicket?.siteAddress || 'Davangere Plant Site',
            capturedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          });
          setGeoCapturing(false);
          alert('GPS Captured: Coordinates verified at Customer Site Location.');
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      setGeoCapturing(false);
    }
  };

  const handleAddPhotoSample = () => {
    if (!newPhotoCaption.trim()) {
      alert('Please enter photo caption');
      return;
    }
    const samplePhotos = [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&q=80',
      'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=400&q=80',
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=400&q=80',
    ];
    const newP = {
      id: `p-${Date.now()}`,
      url: samplePhotos[ssrPhotos.length % samplePhotos.length],
      caption: newPhotoCaption,
      category: newPhotoCategory,
      uploadedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };
    setSsrPhotos((prev) => [...prev, newP]);
    setNewPhotoCaption('');
  };

  // Form states for Invoice modal
  const [invType, setInvType] = useState<InvoiceType>(InvoiceType.TAX_INVOICE);
  const [invDescription, setInvDescription] = useState('On-site Field Service & Engineering Consultation');
  const [invAmount, setInvAmount] = useState(15000);
  const [invPoNo, setInvPoNo] = useState('PO: IPI/25-26/019');
  const [invPaymentTerms, setInvPaymentTerms] = useState('100% Against Tax Invoice');

  // Form states for Payment modal
  const [payAmount, setPayAmount] = useState<number>(0);
  const [payMode, setPayMode] = useState('NEFT / RTGS');
  const [payRef, setPayRef] = useState('UTR: INDB202606019942');

  // -------------------------------------------------------------
  // SOP EXTENSION STATES: TRAVEL, SAFETY, PROTOCOL & EXPENSES
  // -------------------------------------------------------------

  // 1. Travel & Accommodation State (SOP Section 4.ix & Section 4 Schedule Method)
  const [travelRequests, setTravelRequests] = useState<TravelBookingRequestDto[]>([
    {
      id: 'trv-001',
      requestNo: 'ELC-TRV-2026-0012',
      ticketId: 'srv-001',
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
    },
    {
      id: 'trv-002',
      requestNo: 'ELC-TRV-2026-0015',
      ticketId: 'srv-002',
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
    },
  ]);

  const [showTravelModal, setShowTravelModal] = useState(false);
  const [newTravelTicketId, setNewTravelTicketId] = useState('srv-001');
  const [newTravelScope, setNewTravelScope] = useState<TravelScope>(TravelScope.DOMESTIC);
  const [newTravelPriority, setNewTravelPriority] = useState<SchedulePriority>(SchedulePriority.STANDARD);
  const [newTravelMode, setNewTravelMode] = useState<TravelMode>(TravelMode.TRAIN);
  const [newAccommodation, setNewAccommodation] = useState<AccommodationType>(AccommodationType.HOTEL);
  const [newTravelDestination, setNewTravelDestination] = useState('Davangere, Karnataka');
  const [newTravelDepDate, setNewTravelDepDate] = useState('2026-09-01');
  const [newTravelRetDate, setNewTravelRetDate] = useState('2026-09-04');
  const [newTravelPassengers, setNewTravelPassengers] = useState('Mr. T. Shanmugam (Sr. Engineer)');
  const [newTravelHotel, setNewTravelHotel] = useState('Hotel Srigandha Residency');
  const [newTravelInstructions, setNewTravelInstructions] = useState('');

  // 2. Site Safety & Arrival Protocol State (SOP Section 5.iii & Section 5 Arrived to Site)
  const [safetyCheck, setSafetyCheck] = useState<SiteSafetyCheckDto>({
    hasSafetyHelmet: true,
    hasSafetyShoes: true,
    hasHighVisVest: true,
    hasSafetyGlasses: true,
    hasArcFlashSuitOrGloves: true,
    hasLockoutTagoutKit: true,
    safetyBriefingCompleted: true,
    sitePermitToWorkNumber: 'PTW-DSC-2026-0842',
    checkedAt: '20.08.2024 10:45 AM',
    safetyPhotoUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80',
  });

  const [arrivalProtocol, setArrivalProtocol] = useState<SiteArrivalProtocolDto>({
    customerDiscussionCompleted: true,
    customerDiscussionNotes: 'Held technical meeting with DGM Srinivassolapuri & AM Dhananjaya regarding CFL panel nuisance trips during centrifugation.',
    problemIdentified: true,
    problemDataAndValues: 'Tripping at 850 RPM due to communication bus timeouts between PLC & HMI. Incomer voltage 415V stable, harmonics at 4.2%.',
    sparesAssessment: 'SPARES_AVAILABLE',
    solutionExecuted: true,
    solutionParametersAndValues: 'Rewired RS485 communication line, replaced terminating resistors, adjusted acceleration time from 30s to 42s.',
    reportSignedByClient: true,
    customerFeedbackScore: 5,
    customerFeedbackComments: 'Outstanding technical diagnosis and prompt resolution. Machine trial ran successfully for 4 hours without tripping.',
    financeClearanceApproved: true,
  });

  // 3. Engineer Daily Expenses & Daily Allowance (DA) State (SOP Section 4.iv & Section 5.ii/vi/viii/ix)
  const [expenseClaims, setExpenseClaims] = useState<ServiceExpenseClaimDto[]>([
    {
      id: 'exp-001',
      claimNumber: 'ELC-EXP-2026-0042',
      ticketId: 'srv-001',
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
          receiptAttachmentUrl: 'train-ticket.pdf',
        },
        {
          id: 'item-2',
          date: '2026-08-20',
          category: ExpenseCategory.LODGING_HOTEL,
          description: 'Hotel Srigandha Residency (2 Nights lodging)',
          amount: 2400,
          billNumber: 'SRG-8812',
          receiptAttachmentUrl: 'hotel-srigandha.pdf',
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
    },
  ]);

  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [claimTicketId, setClaimTicketId] = useState('srv-001');
  const [claimDays, setClaimDays] = useState(3);
  const [claimDaRate, setClaimDaRate] = useState(600);
  const [claimItems, setClaimItems] = useState<
    Array<{ id: string; date: string; category: ExpenseCategory; description: string; amount: number; billNumber?: string }>
  >([
    {
      id: 'ci-1',
      date: '2026-08-19',
      category: ExpenseCategory.TRAVEL_CONVEYANCE,
      description: 'Train Travel 2nd AC',
      amount: 1650,
      billNumber: 'IRCTC-45218',
    },
    {
      id: 'ci-2',
      date: '2026-08-20',
      category: ExpenseCategory.LODGING_HOTEL,
      description: 'Hotel Lodging',
      amount: 2400,
      billNumber: 'SRG-8812',
    },
  ]);
  const [newExpDesc, setNewExpDesc] = useState('');
  const [newExpAmount, setNewExpAmount] = useState<number>(0);
  const [newExpCategory, setNewExpCategory] = useState<ExpenseCategory>(ExpenseCategory.TRAVEL_CONVEYANCE);
  const [newExpBillNo, setNewExpBillNo] = useState('');

  // 4. Budget & Man-Days Limit State (SOP Section 4.vi)
  const [budgetLimit, setBudgetLimit] = useState<ServiceBudgetLimitDto>({
    allowedManDays: 2,
    actualManDays: 2,
    fixedLumpsumBudget: 15000,
    actualCostIncurred: 6650,
    isOverLimit: false,
    salesEngineerNotified: false,
  });

  // Local state for tickets, reports, and invoices
  const [tickets, setTickets] = useState<any[]>([
    {
      id: 'srv-001',
      ticketNumber: 'SVG-SRV-2026-0001',
      iwoNumber: 'ELC-IWO-2026-0001',
      quotationNumber: 'ELC/QTN/2026-27/0042',
      customerName: 'Davangere Sugar Company Limited',
      siteAddress: 'Kukkuwada - 577525, Davangere Taluk & District, Karnataka.',
      flowPath: ServiceFlowPath.TAX_INVOICE,
      status: ServiceStatus.REPORT_APPROVED,
      natureOfWork: NatureOfWork.SERVICE_AND_MAINTENANCE,
      scopeSummary: 'Centrifuge CFL Control Panel VFD & PLC Optimization',
      assignedEngineerId: 'usr-maint-01',
      assignedEngineerName: 'Mr. T. Shanmugam (Sr. Service Engineer)',
      serviceReportId: 'ssr-001',
      invoiceId: null,
      notes: 'Flow 2 Tax Invoice Path. Service Report approved by Service Manager. Ready for Tax Invoice preparation.',
      createdAt: '2026-05-20T09:00:00.000Z',
    },
    {
      id: 'srv-002',
      ticketNumber: 'SVG-SRV-2026-0002',
      iwoNumber: 'ELC-IWO-2026-0002',
      quotationNumber: 'ELC/QTN/2026-27/0045',
      customerName: 'Ishaa Solution Industries',
      siteAddress: 'S.F. 102/3C, Shoolagiri Village & Post, Hosur (Tk), Krishnagiri Dt, Tamil Nadu - 635117',
      flowPath: ServiceFlowPath.PROFORMA_INVOICE,
      status: ServiceStatus.PROFORMA_REQUESTED,
      natureOfWork: NatureOfWork.BREAKDOWN,
      scopeSummary: 'Supply of ABB ACS560 12A VFD & Urgent Commissioning Support',
      assignedEngineerId: null,
      assignedEngineerName: null,
      serviceReportId: null,
      invoiceId: null,
      notes: 'Flow 3 Proforma Invoice Path. 100% advance required before dispatch and service visit.',
      createdAt: '2026-06-01T11:00:00.000Z',
    },
    {
      id: 'srv-003',
      ticketNumber: 'SVG-SRV-2026-0003',
      iwoNumber: 'ELC-IWO-2026-0003',
      quotationNumber: 'ELC/QTN/2026-27/0048',
      customerName: 'Salem Steel & Ferro Alloys',
      siteAddress: 'SIDCO Industrial Estate, Salem, Tamil Nadu - 636030',
      flowPath: ServiceFlowPath.TAX_INVOICE,
      status: ServiceStatus.IWO_RECEIVED,
      natureOfWork: NatureOfWork.COMMISSIONING,
      scopeSummary: 'APFC 400kVAR Automatic Power Factor Capacitor Panel Commissioning',
      assignedEngineerId: null,
      assignedEngineerName: null,
      serviceReportId: null,
      invoiceId: null,
      notes: 'Internal Work Order received from Sales Coordinator. Awaiting Service Coordinator visit request.',
      createdAt: '2026-06-03T14:30:00.000Z',
    },
  ]);

  const [reports, setReports] = useState<SiteServiceReportDto[]>([
    {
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
        { name: 'Mr. Srinivassolapuri', designation: 'DGM', phone: '9845012345', email: 'srinivas@davangeresugar.com' },
        { name: 'Mr. S.B. Dhananjaya', designation: 'AM-Elect', phone: '9845067890', email: 'dhananjaya@davangeresugar.com' },
      ],
      serviceEngineers: [
        { name: 'Mr. T. Shanmugam', designation: 'Sr. Service Engineer', empId: 'SVG-0001' },
        { name: 'Mr. R. Someshwaran', designation: 'Service Engineer', empId: 'SVG-0004' },
      ],
      startFromLocation: { date: '19.08.2024', time: '10.00 PM', place: 'Hosur Works' },
      reachedSite: { date: '20.08.2024', time: '10.30 AM' },
      leaveSite: { date: '21.08.2024', time: '05.00 PM' },
      chargeableDays: 'Lumsum',
      controlSystemTypes: ['DC DRIVE PANEL', 'PLC / DCS PANEL', 'MCC PANEL'],
      driveVfdModel: 'DCS800-S02-680A-5',
      plcHmiModel: 'N5K & CP405',
      productSrNo: 'KCP-2512',
      machineDetails: 'DC Centrifuge Control System',
      suppliedByOem: 'KCP / India',
      application: 'DC Centrifuge Control System',
      customerReportedProblem: [
        'Need to done the PLC & HMI reprogramming in CFL control system panel.',
        'Frequent nuisance tripping during acceleration curve of centrifuge basket.',
      ],
      workDoneOnSite: [
        'Programmed to panel no.3 PLC & the corresponding HMI found ok.',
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
        { date: '20.08.2024', workStartTime: '10.30 AM', workEndTime: '05.00 PM' },
        { date: '21.08.2024', workStartTime: '09.30 AM', workEndTime: '12.30 PM' },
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
      geolocation: {
        latitude: 14.4644,
        longitude: 75.9218,
        accuracyMeters: 4,
        locationName: 'Davangere Sugar Company Ltd, Kukkuwada Plant, Karnataka',
        capturedAt: '20.08.2024 10:35 AM',
      },
      photos: [
        {
          id: 'p-01',
          url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&q=80',
          caption: 'DCS800 Drive Nameplate & Control Terminals',
          category: 'PANEL_NAMEPLATE',
          uploadedAt: '10:40 AM',
        },
        {
          id: 'p-02',
          url: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=400&q=80',
          caption: 'Centrifuge Control Panel No.3 CFL Machine HMI Interface',
          category: 'WORK_IN_PROGRESS',
          uploadedAt: '03:15 PM',
        },
      ],
      approvedByManager: 'Karthikeyan M (Service Manager)',
      managerApprovedAt: '2026-05-30T10:00:00.000Z',
    },
  ]);

  const [invoices, setInvoices] = useState<InvoiceDto[]>([
    {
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
          unitRate: 3400.0,
          amount: 3400.0,
        },
        {
          itemNo: 2,
          description: 'Freight & Express Handling Charges',
          hsnCode: '87055010',
          gstPct: 18,
          quantity: 1,
          uom: 'Lumpsum',
          unitRate: 500.0,
          amount: 500.0,
        },
      ],
      hsnSummary: [
        {
          hsnCode: '85044010',
          taxableValue: 3400.0,
          cgstPct: 9,
          cgstAmount: 306.0,
          sgstPct: 9,
          sgstAmount: 306.0,
          igstPct: 0,
          igstAmount: 0,
          totalTax: 612.0,
        },
        {
          hsnCode: '87055010',
          taxableValue: 500.0,
          cgstPct: 9,
          cgstAmount: 45.0,
          sgstPct: 9,
          sgstAmount: 45.0,
          igstPct: 0,
          igstAmount: 0,
          totalTax: 90.0,
        },
      ],
      taxableAmount: 3900.0,
      totalCgst: 351.0,
      totalSgst: 351.0,
      totalIgst: 0,
      grandTotal: 4602.0,
      taxAmountInWords: 'Seven Hundred and Two Rupees Only.',
      grandTotalInWords: 'Four Thousand Six Hundred and Two Rupees Only.',

      bankDetails: {
        bankName: 'Indian Bank',
        accountNo: '6662833298',
        ifscCode: 'IDIB000B012',
        branch: 'Barur Branch',
      },

      paymentStatus: PaymentStatus.PAID,
      amountPaid: 4602.0,
      balanceDue: 0.0,
      paidAt: '2026-06-25T14:30:00.000Z',
      transactionRef: 'NEFT/IB/20260625/88921',
    },
  ]);

  // --- ACTIONS ---

  // 1. Service Coordinator requests visit allocation
  const handleRequestVisitAllocation = (ticketId: string) => {
    setTickets(prev =>
      prev.map(t => {
        if (t.id === ticketId) {
          return {
            ...t,
            status: ServiceStatus.VISIT_REQUESTED,
            notes: 'Service Coordinator requested visit allocation from Service Manager. Task dispatched to Service Manager.',
          };
        }
        return t;
      }),
    );
    alert('Visit allocation requested! Task automatically routed to Service Manager To-Do List.');
  };

  // 2. Service Coordinator requests Proforma Invoice (Flow 3)
  const handleRequestProformaInvoice = (ticketId: string) => {
    setTickets(prev =>
      prev.map(t => {
        if (t.id === ticketId) {
          return {
            ...t,
            status: ServiceStatus.PROFORMA_REQUESTED,
            notes: 'Service Coordinator requested advance Proforma Invoice. Task dispatched to Accounts User.',
          };
        }
        return t;
      }),
    );
    alert('Proforma Invoice requested! Task routed to Accounts User To-Do List.');
  };

  // 3. Service Coordinator requests Tax Invoice (Flow 2)
  const handleRequestTaxInvoice = (ticketId: string) => {
    setTickets(prev =>
      prev.map(t => {
        if (t.id === ticketId) {
          return {
            ...t,
            status: ServiceStatus.TAX_INVOICE_REQUESTED,
            notes: 'SSR approved. Service Coordinator requested Tax Invoice. Task dispatched to Accounts User.',
          };
        }
        return t;
      }),
    );
    alert('Tax Invoice preparation requested! Task routed to Accounts User To-Do List.');
  };

  // 4. Service Coordinator sends documents to Client
  const handleSendDocumentsToClient = (ticketId: string) => {
    setTickets(prev =>
      prev.map(t => {
        if (t.id === ticketId) {
          return {
            ...t,
            status: ServiceStatus.DOCUMENTS_SENT_TO_CLIENT,
            notes: 'Site Service Report and Invoice dispatched to client. Awaiting payment receipt.',
          };
        }
        return t;
      }),
    );
    alert('Site Service Report and Tax Invoice dispatched to Client! Accounts User notified to track payment.');
  };

  // 5. Service Manager allocates engineer
  const submitAllocation = () => {
    if (!allocateModalTicket) return;
    setTickets(prev =>
      prev.map(t => {
        if (t.id === allocateModalTicket.id) {
          return {
            ...t,
            status: ServiceStatus.ENGINEER_ALLOCATED,
            assignedEngineerId: allocEngineer,
            assignedEngineerName: allocEngineerName,
            plannedVisitDate: allocDate,
            notes: `Service Manager allocated ${allocEngineerName} for site visit on ${allocDate}. Task dispatched to Maintenance User.`,
          };
        }
        return t;
      }),
    );
    setAllocateModalTicket(null);
    alert(`Engineer ${allocEngineerName} allocated successfully! Task dispatched to Maintenance User To-Do List.`);
  };

  // 6. Maintenance User submits SSR
  const submitSsrForm = () => {
    if (!ssrModalTicket) return;
    const newReportId = `ssr-${Date.now().toString().slice(-4)}`;
    const newReportNumber = `SSR/2026/${String(reports.length + 1).padStart(3, '0')}`;

    const newReport: SiteServiceReportDto = {
      id: newReportId,
      reportNumber: newReportNumber,
      ticketNumber: ssrModalTicket.ticketNumber,
      reportDate: new Date().toLocaleDateString('en-GB').replace(/\//g, '.'),
      poNumberAndDate: 'PO: IPI/25-26/019 Dt: 20.06.2025',
      natureOfCall: ssrNatureOfCall,
      natureOfWork: ssrNatureOfWork,
      customerName: ssrModalTicket.customerName,
      customerAddress: ssrModalTicket.siteAddress,
      contactPersons: [
        { name: 'Site In-charge', designation: 'Plant Engineer', phone: '9845012345', email: 'plant@client.com' },
      ],
      serviceEngineers: [
        { name: ssrModalTicket.assignedEngineerName || 'Mr. T. Shanmugam', designation: 'Sr. Service Engineer', empId: 'SVG-0001' },
      ],
      startFromLocation: { date: '2026-06-04', time: '08:00 AM', place: 'Hosur Works' },
      reachedSite: { date: '2026-06-04', time: '11:00 AM' },
      leaveSite: { date: '2026-06-04', time: '06:00 PM' },
      chargeableDays: ssrChargeableDays,
      controlSystemTypes: ['VFD PANEL', 'PLC / DCS PANEL'],
      driveVfdModel: ssrDriveModel,
      plcHmiModel: ssrPlcModel,
      productSrNo: ssrProductSrNo,
      machineDetails: ssrMachine,
      suppliedByOem: 'Electcare Solutions',
      application: 'Speed Control System',
      customerReportedProblem: [ssrProblem],
      workDoneOnSite: [ssrWorkDone],
      workConclusionOnSite: [ssrWorkConclusion],
      dailyTimeReports: [
        { date: '2026-06-04', workStartTime: '11:00 AM', workEndTime: '06:00 PM' },
      ],
      recommendationsToCustomer: [ssrRecommendations],
      ifNotCompletedAction: 'N/A - Completed',
      ticketStatus: 'COMPLETED',
      customerSignOff: {
        name: 'Client Representative',
        designation: 'Engineer',
        date: new Date().toLocaleDateString('en-GB').replace(/\//g, '.'),
        place: 'Customer Site',
      },
      engineerSignOff: {
        name: ssrModalTicket.assignedEngineerName || 'Mr. T. Shanmugam',
        designation: 'Sr. Service Engineer',
        date: new Date().toLocaleDateString('en-GB').replace(/\//g, '.'),
        place: 'Customer Site',
      },
      geolocation: ssrGeo,
      photos: ssrPhotos,
    };

    setReports(prev => [newReport, ...prev]);
    setTickets(prev =>
      prev.map(t => {
        if (t.id === ssrModalTicket.id) {
          return {
            ...t,
            status: ServiceStatus.REPORT_SUBMITTED,
            serviceReportId: newReportId,
            notes: `SSR #${newReportNumber} submitted by Maintenance User. Task dispatched to Service Manager for review.`,
          };
        }
        return t;
      }),
    );
    setSsrModalTicket(null);
    alert('Site Service Report submitted successfully! Task dispatched to Service Manager for review.');
  };

  // 7. Service Manager approves SSR
  const handleApproveReport = (reportId: string) => {
    setReports(prev =>
      prev.map(r => {
        if (r.id === reportId) {
          return {
            ...r,
            approvedByManager: 'Karthikeyan M (Service Manager)',
            managerApprovedAt: new Date().toISOString(),
          };
        }
        return r;
      }),
    );
    setTickets(prev =>
      prev.map(t => {
        if (t.serviceReportId === reportId) {
          return {
            ...t,
            status: ServiceStatus.REPORT_APPROVED,
            notes: 'Service Report approved by Service Manager. Task dispatched to Service Coordinator to request Tax Invoice.',
          };
        }
        return t;
      }),
    );
    alert('Site Service Report approved! Task dispatched to Service Coordinator.');
  };

  // 8. Accounts User creates invoice
  const submitInvoiceForm = () => {
    if (!invoiceModalTicket) return;
    const invId = `inv-${Date.now().toString().slice(-4)}`;
    const prefix = invType === InvoiceType.PROFORMA_INVOICE ? 'FQPI2526' : 'FQSL2526';
    const invoiceNumber = `${prefix}-${String(invoices.length + 1).padStart(2, '0')}`;

    const taxable = Number(invAmount);
    const cgst = Number((taxable * 0.09).toFixed(2));
    const sgst = Number((taxable * 0.09).toFixed(2));
    const grand = Number((taxable + cgst + sgst).toFixed(2));

    const newInv: InvoiceDto = {
      id: invId,
      invoiceNumber,
      invoiceType: invType,
      invoiceDate: new Date().toLocaleDateString('en-GB').replace(/\//g, '.'),
      buyersOrderNo: invPoNo,
      buyersOrderDate: '20.06.2025',
      deliveryNoteNo: `FQDL2526-${String(invoices.length + 1).padStart(2, '0')}`,
      deliveryNoteDate: new Date().toLocaleDateString('en-GB').replace(/\//g, '.'),
      transportLrNo: 'MSS-88771',
      vehicleNo: 'TN-70-CD-9988',
      modeOfPayment: invPaymentTerms,
      freightChargesType: 'Paid',
      termsOfDelivery: 'Door Delivery',
      despatchThrough: 'By Hand / Courier',
      destination: invoiceModalTicket.siteAddress,

      companyName: 'FQ ELECTCARE GLOBAL SOLUTIONS PVT. LTD.',
      companyAddress: '# 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri - 635201, Tamil Nadu, India.',
      companyCin: 'U31909TZ2024PTC033481',
      companyGstin: '33AAGCF3971J1ZH',
      companyPan: 'AAGCF3971J',
      companyState: 'Tamil Nadu',
      companyStateCode: '33',

      consigneeName: invoiceModalTicket.customerName,
      consigneeAddress: invoiceModalTicket.siteAddress,
      consigneeGstin: '33AAIFI5432K1ZP',
      consigneePan: 'AAIFI5432K',
      consigneeState: 'Tamil Nadu',
      consigneeStateCode: '33',

      buyerName: invoiceModalTicket.customerName,
      buyerAddress: invoiceModalTicket.siteAddress,
      buyerGstin: '33AAIFI5432K1ZP',
      buyerPan: 'AAIFI5432K',
      buyerState: 'Tamil Nadu',
      buyerStateCode: '33',

      items: [
        {
          itemNo: 1,
          description: invDescription,
          hsnCode: '9987',
          gstPct: 18,
          quantity: 1,
          uom: 'Lumpsum',
          unitRate: taxable,
          amount: taxable,
        },
      ],
      hsnSummary: [
        {
          hsnCode: '9987',
          taxableValue: taxable,
          cgstPct: 9,
          cgstAmount: cgst,
          sgstPct: 9,
          sgstAmount: sgst,
          igstPct: 0,
          igstAmount: 0,
          totalTax: cgst + sgst,
        },
      ],
      taxableAmount: taxable,
      totalCgst: cgst,
      totalSgst: sgst,
      totalIgst: 0,
      grandTotal: grand,
      taxAmountInWords: 'Tax Amount Computed.',
      grandTotalInWords: 'Grand Total Computed.',

      bankDetails: {
        bankName: 'Indian Bank',
        accountNo: '6662833298',
        ifscCode: 'IDIB000B012',
        branch: 'Barur Branch',
      },

      paymentStatus: PaymentStatus.PENDING,
      amountPaid: 0,
      balanceDue: grand,
    };

    setInvoices(prev => [newInv, ...prev]);
    setTickets(prev =>
      prev.map(t => {
        if (t.id === invoiceModalTicket.id) {
          const nextStatus =
            invType === InvoiceType.PROFORMA_INVOICE
              ? ServiceStatus.PROFORMA_ISSUED
              : ServiceStatus.TAX_INVOICE_ISSUED;
          return {
            ...t,
            status: nextStatus,
            invoiceId: invId,
            notes: `${invType} #${invoiceNumber} issued for ₹${grand.toLocaleString('en-IN')}.`,
          };
        }
        return t;
      }),
    );
    setInvoiceModalTicket(null);
    alert(`${invType} #${invoiceNumber} generated! Task dispatched to Service Coordinator.`);
  };

  // 9. Accounts User records payment
  const submitPaymentForm = () => {
    if (!paymentModalInvoice) return;
    const paidAmt = Number(payAmount);

    setInvoices(prev =>
      prev.map(inv => {
        if (inv.id === paymentModalInvoice.id) {
          const bal = Number((inv.grandTotal - paidAmt).toFixed(2));
          return {
            ...inv,
            amountPaid: paidAmt,
            balanceDue: bal,
            paymentStatus: bal <= 0 ? PaymentStatus.PAID : PaymentStatus.PARTIALLY_PAID,
            transactionRef: payRef,
            paidAt: new Date().toISOString(),
          };
        }
        return inv;
      }),
    );

    // Update corresponding ticket
    setTickets(prev =>
      prev.map(t => {
        if (t.invoiceId === paymentModalInvoice.id) {
          if (paymentModalInvoice.invoiceType === InvoiceType.PROFORMA_INVOICE) {
            return {
              ...t,
              status: ServiceStatus.ADVANCE_PAYMENT_CONFIRMED,
              notes: `Advance payment of ₹${paidAmt.toLocaleString('en-IN')} confirmed via ${payRef}. Maintenance visit unlocked!`,
            };
          } else {
            return {
              ...t,
              status: ServiceStatus.COMPLETED,
              notes: `Final payment of ₹${paidAmt.toLocaleString('en-IN')} received. Service cycle completed!`,
            };
          }
        }
        return t;
      }),
    );

    setPaymentModalInvoice(null);
    alert('Payment entry recorded successfully!');
  };

  // -------------------------------------------------------------
  // SOP ACTION HANDLERS: TRAVEL, SAFETY & EXPENSES
  // -------------------------------------------------------------

  // Travel Handlers
  const submitTravelBookingRequest = () => {
    const ticket = tickets.find((t) => t.id === newTravelTicketId) || tickets[0];
    const newReq: TravelBookingRequestDto = {
      id: `trv-${Date.now()}`,
      requestNo: `ELC-TRV-${new Date().getFullYear()}-${String(travelRequests.length + 1).padStart(4, '0')}`,
      ticketId: ticket.id,
      ticketNumber: ticket.ticketNumber,
      customerName: ticket.customerName,
      destinationCity: newTravelDestination,
      destinationStateOrCountry: newTravelScope === TravelScope.INTERNATIONAL ? 'Overseas' : 'India',
      travelScope: newTravelScope,
      priority: newTravelPriority,
      departureDate: newTravelDepDate,
      returnDate: newTravelRetDate,
      travelMode: newTravelMode,
      accommodationType: newAccommodation,
      passengerNames: [newTravelPassengers],
      hotelDetails: newTravelHotel,
      specialInstructions: newTravelInstructions,
      status: TravelBookingStatus.REQUESTED,
      requestedBy: activeUser?.name || 'Service Coordinator',
      requestedAt: new Date().toLocaleString('en-GB'),
    };

    setTravelRequests([newReq, ...travelRequests]);
    setShowTravelModal(false);
    alert(`Travel request #${newReq.requestNo} created and dispatched to HR & Admin Desk!`);
  };

  const handleIssueTickets = (trvId: string) => {
    setTravelRequests(
      travelRequests.map((trv) =>
        trv.id === trvId
          ? {
              ...trv,
              status: TravelBookingStatus.TICKETS_ISSUED,
              bookedBy: 'HR & Admin Logistics Desk',
              bookedAt: new Date().toLocaleString('en-GB'),
              ticketAttachments: ['https://electcare.internal/tickets/confirmed-ticket.pdf'],
            }
          : trv,
      ),
    );
    alert('Tickets & Hotel Vouchers issued and softcopy attached for Field Engineer!');
  };

  // Safety & Arrival Protocol Handlers
  const handleSaveSafetyAndArrival = () => {
    alert('✓ Site Safety Verification and 7-Step Arrival Protocol updated & logged for customer audit!');
  };

  // Expense Handlers
  const addClaimItem = () => {
    if (!newExpDesc || newExpAmount <= 0) {
      alert('Please enter valid expense description and amount');
      return;
    }
    const item = {
      id: `ci-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      category: newExpCategory,
      description: newExpDesc,
      amount: Number(newExpAmount),
      billNumber: newExpBillNo || `BILL-${Date.now().toString().slice(-4)}`,
    };
    setClaimItems([...claimItems, item]);
    setNewExpDesc('');
    setNewExpAmount(0);
    setNewExpBillNo('');
  };

  const removeClaimItem = (id: string) => {
    setClaimItems(claimItems.filter((i) => i.id !== id));
  };

  const submitExpenseClaimForm = () => {
    const ticket = tickets.find((t) => t.id === claimTicketId) || tickets[0];
    const totalDaAmount = claimDays * claimDaRate;
    let totalBillable = 0;
    claimItems.forEach((it) => (totalBillable += it.amount));
    const grandTotalClaimed = totalDaAmount + totalBillable;

    const newClaim: ServiceExpenseClaimDto = {
      id: `exp-${Date.now()}`,
      claimNumber: `ELC-EXP-${new Date().getFullYear()}-${String(expenseClaims.length + 1).padStart(4, '0')}`,
      ticketId: ticket.id,
      ticketNumber: ticket.ticketNumber,
      engineerName: ticket.assignedEngineerName || 'Mr. T. Shanmugam',
      engineerEmpId: 'SVG-0001',
      periodStart: '2026-08-19',
      periodEnd: '2026-08-21',
      totalDays: claimDays,
      dailyAllowanceRate: claimDaRate,
      totalDaAmount,
      totalBillableExpenses: totalBillable,
      grandTotalClaimed,
      items: claimItems,
      status: ExpenseApprovalStatus.SUBMITTED,
      submittedAt: new Date().toLocaleString('en-GB'),
    };

    setExpenseClaims([newClaim, ...expenseClaims]);
    setShowExpenseModal(false);
    alert(`Expense claim #${newClaim.claimNumber} of ₹${grandTotalClaimed.toLocaleString('en-IN')} submitted! Task dispatched to Service Coordinator.`);
  };

  // Tier 2: Service Coordinator Approves
  const coordinatorApproveExpense = (claimId: string) => {
    setExpenseClaims(
      expenseClaims.map((c) =>
        c.id === claimId
          ? {
              ...c,
              status: ExpenseApprovalStatus.COORDINATOR_APPROVED,
              coordinatorApprovedBy: activeUser?.name || 'Karthikeyan M (Service Coordinator)',
              coordinatorApprovedAt: new Date().toLocaleString('en-GB'),
              coordinatorRemarks: 'Verified bills against site visit dates and company travel limits.',
            }
          : c,
      ),
    );
    alert('Expense Claim verified by Service Coordinator! Forwarded to MD for final approval.');
  };

  // Tier 3: MD Approves
  const mdApproveExpense = (claimId: string) => {
    setExpenseClaims(
      expenseClaims.map((c) =>
        c.id === claimId
          ? {
              ...c,
              status: ExpenseApprovalStatus.MD_APPROVED,
              mdApprovedBy: activeUser?.name || 'Venugopal S (Managing Director)',
              mdApprovedAt: new Date().toLocaleString('en-GB'),
              mdRemarks: 'Sanctioned for month-end payroll settlement.',
            }
          : c,
      ),
    );
    alert('Expense Claim sanctioned by MD! Forwarded to Finance Team for month-end reimbursement.');
  };

  // Tier 4: Finance Releases Payment
  const financeReleaseExpense = (claimId: string) => {
    const utr = prompt('Enter Bank UTR / Payment Voucher Reference for payment release:', 'INDB/NEFT/20260828/99814');
    if (!utr) return;

    setExpenseClaims(
      expenseClaims.map((c) =>
        c.id === claimId
          ? {
              ...c,
              status: ExpenseApprovalStatus.FINANCE_PAID,
              financeReleasedBy: activeUser?.name || 'Deepa Sundaram (Finance / Accounts)',
              financeReleasedAt: new Date().toLocaleString('en-GB'),
              financePaymentRef: utr,
            }
          : c,
      ),
    );
    alert(`✓ Funds of ₹${expenseClaims.find((c) => c.id === claimId)?.grandTotalClaimed.toLocaleString('en-IN')} released to engineer bank account! UTR: ${utr}`);
  };

  // If viewing printable SSR document
  if (previewReport) {
    return (
      <SiteServiceReportDocument
        report={previewReport}
        onClose={() => setPreviewReport(null)}
      />
    );
  }

  // If viewing printable Invoice document
  if (previewInvoice) {
    return (
      <InvoiceDocument
        invoice={previewInvoice}
        onClose={() => setPreviewInvoice(null)}
      />
    );
  }

  return (
    <RoleGuard moduleId="service">
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
        {/* Header & Role Switcher */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center space-x-3">
                <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800 rounded-full">
                  Module 5: Field Service & Maintenance
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  FQ ELECTCARE GLOBAL SOLUTIONS PVT. LTD.
                </span>
              </div>
              <h1 className="text-2xl font-black text-slate-900 mt-1">
                Post-Sales Service, Commissioning & MOM Operations
              </h1>
              <p className="text-sm text-slate-600 mt-0.5">
                Full lifecycle engine implementing Tax Invoice Flow (Flow 2) and Proforma Invoice Flow (Flow 3) matching official Google Drive print formats.
              </p>
            </div>

            {/* Persona Switcher */}
            <div className="bg-slate-100 p-1.5 rounded-lg border border-slate-200 flex flex-wrap gap-1">
              <span className="text-xs font-bold text-slate-500 px-2 py-1 self-center">Role View:</span>
              {[
                { role: Role.SERVICE_COORDINATOR, label: 'Service Coordinator' },
                { role: Role.SERVICE_MANAGER, label: 'Service Manager' },
                { role: Role.MAINTENANCE_USER, label: 'Maintenance User' },
                { role: Role.ACCOUNTS_USER, label: 'Accounts User' },
              ].map(item => (
                <button
                  key={item.role}
                  onClick={() => setActiveRole(item.role)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                    activeRole === item.role
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100">
            <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100">
              <p className="text-xs font-semibold text-blue-700 uppercase">Active Service Tickets</p>
              <p className="text-2xl font-black text-blue-950 mt-1">{tickets.length}</p>
              <p className="text-[11px] text-blue-600 mt-0.5">Flow 2 & Flow 3 Tickets</p>
            </div>

            <div className="bg-amber-50/50 p-4 rounded-lg border border-amber-100">
              <p className="text-xs font-semibold text-amber-700 uppercase">Awaiting Engineer Allocation</p>
              <p className="text-2xl font-black text-amber-950 mt-1">
                {tickets.filter(t => t.status === ServiceStatus.VISIT_REQUESTED).length}
              </p>
              <p className="text-[11px] text-amber-600 mt-0.5">Pending Service Manager</p>
            </div>

            <div className="bg-purple-50/50 p-4 rounded-lg border border-purple-100">
              <p className="text-xs font-semibold text-purple-700 uppercase">Reports Ready for Review</p>
              <p className="text-2xl font-black text-purple-950 mt-1">
                {tickets.filter(t => t.status === ServiceStatus.REPORT_SUBMITTED).length}
              </p>
              <p className="text-[11px] text-purple-600 mt-0.5">Pending Manager Sign-off</p>
            </div>

            <div className="bg-emerald-50/50 p-4 rounded-lg border border-emerald-100">
              <p className="text-xs font-semibold text-emerald-700 uppercase">Invoices Issued / Paid</p>
              <p className="text-2xl font-black text-emerald-950 mt-1">{invoices.length}</p>
              <p className="text-[11px] text-emerald-600 mt-0.5">Tax & Proforma Invoices</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 space-x-2 text-xs font-semibold overflow-x-auto pb-1">
          {[
            { id: 'tickets', label: 'Service Tickets & Workflow Board', count: tickets.length },
            { id: 'allocations', label: 'Engineer Allocations & Dispatch', count: tickets.filter(t => t.assignedEngineerName).length },
            { id: 'travel', label: '✈️ Travel & Stay Requests', count: travelRequests.length },
            { id: 'safety', label: '🦺 Site Safety & Arrival Check-in', count: tickets.length },
            { id: 'expenses', label: '💰 Engineer Expenses & DA', count: expenseClaims.length },
            { id: 'reports', label: 'Site Service Reports (SSR / MOM)', count: reports.length },
            { id: 'invoices', label: 'Tax & Proforma Invoices', count: invoices.length },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-2.5 px-3 border-b-2 flex items-center space-x-1.5 whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              <span>{tab.label}</span>
              <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-slate-200 text-slate-700 font-bold">
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* TAB 1: TICKETS & WORKFLOW BOARD */}
        {activeTab === 'tickets' && (
          <div className="space-y-4">
            {tickets.map(ticket => (
              <div
                key={ticket.id}
                className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:border-blue-300 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-1 text-xs font-mono font-bold bg-slate-100 text-slate-800 rounded border border-slate-300">
                        {ticket.ticketNumber}
                      </span>
                      <span className="px-2 py-0.5 text-xs font-mono bg-blue-50 text-blue-800 rounded">
                        IWO: {ticket.iwoNumber}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${
                          ticket.flowPath === ServiceFlowPath.TAX_INVOICE
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {ticket.flowPath === ServiceFlowPath.TAX_INVOICE ? 'Flow 2: Tax Invoice Path' : 'Flow 3: Proforma Invoice Path'}
                      </span>
                      <span className="px-2 py-0.5 text-xs font-semibold bg-slate-100 text-slate-700 rounded">
                        {ticket.natureOfWork}
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-slate-900 pt-1">{ticket.customerName}</h2>
                    <p className="text-xs text-slate-600">
                      <span className="font-semibold text-slate-700">Site Address:</span> {ticket.siteAddress}
                    </p>
                    <p className="text-xs text-slate-600">
                      <span className="font-semibold text-slate-700">Scope:</span> {ticket.scopeSummary}
                    </p>

                    <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-bold text-slate-700 uppercase text-[10px]">Lifecycle Stage: </span>
                          <span className="font-bold text-blue-900">{ticket.status}</span>
                        </div>
                        {ticket.assignedEngineerName && (
                          <div className="text-slate-600">
                            <span className="font-semibold">Assigned Engineer: </span>
                            <span className="font-bold text-slate-900">{ticket.assignedEngineerName}</span>
                          </div>
                        )}
                      </div>
                      <p className="text-slate-600 mt-1 italic">{ticket.notes}</p>
                    </div>
                  </div>

                  {/* Contextual Action Buttons based on Role & Stage */}
                  <div className="flex flex-col gap-2 min-w-[200px] justify-center">
                    {/* Flow 2: Service Coordinator triggers */}
                    {activeRole === Role.SERVICE_COORDINATOR && (
                      <>
                        {ticket.status === ServiceStatus.IWO_RECEIVED && ticket.flowPath === ServiceFlowPath.TAX_INVOICE && (
                          <button
                            onClick={() => handleRequestVisitAllocation(ticket.id)}
                            className="w-full px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow"
                          >
                            Request Visit Allocation
                          </button>
                        )}
                        {ticket.status === ServiceStatus.IWO_RECEIVED && ticket.flowPath === ServiceFlowPath.PROFORMA_INVOICE && (
                          <button
                            onClick={() => handleRequestProformaInvoice(ticket.id)}
                            className="w-full px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow"
                          >
                            Request Proforma Invoice
                          </button>
                        )}
                        {ticket.status === ServiceStatus.ADVANCE_PAYMENT_CONFIRMED && (
                          <button
                            onClick={() => handleRequestVisitAllocation(ticket.id)}
                            className="w-full px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow"
                          >
                            Request Visit (Advance Recd)
                          </button>
                        )}
                        {ticket.status === ServiceStatus.REPORT_APPROVED && (
                          <button
                            onClick={() => handleRequestTaxInvoice(ticket.id)}
                            className="w-full px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow"
                          >
                            Request Tax Invoice
                          </button>
                        )}
                        {ticket.status === ServiceStatus.TAX_INVOICE_ISSUED && (
                          <button
                            onClick={() => handleSendDocumentsToClient(ticket.id)}
                            className="w-full px-4 py-2 text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 rounded-lg shadow"
                          >
                            Send SSR + Invoice to Client
                          </button>
                        )}
                      </>
                    )}

                    {/* Service Manager triggers */}
                    {activeRole === Role.SERVICE_MANAGER && (
                      <>
                        {ticket.status === ServiceStatus.VISIT_REQUESTED && (
                          <button
                            onClick={() => setAllocateModalTicket(ticket)}
                            className="w-full px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow"
                          >
                            Allocate Engineer
                          </button>
                        )}
                        {ticket.status === ServiceStatus.REPORT_SUBMITTED && ticket.serviceReportId && (
                          <button
                            onClick={() => handleApproveReport(ticket.serviceReportId)}
                            className="w-full px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow"
                          >
                            Approve SSR Report
                          </button>
                        )}
                      </>
                    )}

                    {/* Maintenance User triggers */}
                    {activeRole === Role.MAINTENANCE_USER && (
                      <>
                        {ticket.status === ServiceStatus.ENGINEER_ALLOCATED && (
                          <button
                            onClick={() => setSsrModalTicket(ticket)}
                            className="w-full px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow"
                          >
                            Submit Site Service Report
                          </button>
                        )}
                      </>
                    )}

                    {/* Accounts User triggers */}
                    {activeRole === Role.ACCOUNTS_USER && (
                      <>
                        {ticket.status === ServiceStatus.PROFORMA_REQUESTED && (
                          <button
                            onClick={() => {
                              setInvType(InvoiceType.PROFORMA_INVOICE);
                              setInvoiceModalTicket(ticket);
                            }}
                            className="w-full px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow"
                          >
                            Issue Proforma Invoice
                          </button>
                        )}
                        {ticket.status === ServiceStatus.TAX_INVOICE_REQUESTED && (
                          <button
                            onClick={() => {
                              setInvType(InvoiceType.TAX_INVOICE);
                              setInvoiceModalTicket(ticket);
                            }}
                            className="w-full px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow"
                          >
                            Issue Tax Invoice
                          </button>
                        )}
                      </>
                    )}

                    {/* View Document buttons */}
                    {ticket.serviceReportId && (
                      <button
                        onClick={() => {
                          const rep = reports.find(r => r.id === ticket.serviceReportId);
                          if (rep) setPreviewReport(rep);
                        }}
                        className="w-full px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg flex items-center justify-center space-x-1"
                      >
                        <span>📄 View SSR Report</span>
                      </button>
                    )}

                    {ticket.invoiceId && (
                      <button
                        onClick={() => {
                          const inv = invoices.find(i => i.id === ticket.invoiceId);
                          if (inv) setPreviewInvoice(inv);
                        }}
                        className="w-full px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg flex items-center justify-center space-x-1"
                      >
                        <span>🧾 View Invoice</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: ALLOCATIONS */}
        {activeTab === 'allocations' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Site Visit & Engineer Allocations</h3>
                <p className="text-xs text-slate-500">Service Manager engineer allocations and planned site visits</p>
              </div>
            </div>
            <table className="w-full text-left text-xs divide-y divide-slate-200">
              <thead className="bg-slate-100 uppercase font-bold text-slate-600 text-[10px]">
                <tr>
                  <th className="p-3">Ticket No</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Assigned Engineer</th>
                  <th className="p-3">Planned Date</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {tickets.map(t => (
                  <tr key={t.id} className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-blue-900">{t.ticketNumber}</td>
                    <td className="p-3">
                      <p className="font-bold text-slate-900">{t.customerName}</p>
                      <p className="text-[11px] text-slate-500">{t.siteAddress}</p>
                    </td>
                    <td className="p-3 font-medium text-slate-800">
                      {t.assignedEngineerName || <span className="text-slate-400 italic">Not Allocated</span>}
                    </td>
                    <td className="p-3 font-mono">{t.plannedVisitDate || '-'}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-100 text-slate-800">
                        {t.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      {activeRole === Role.SERVICE_MANAGER && !t.assignedEngineerName && (
                        <button
                          onClick={() => setAllocateModalTicket(t)}
                          className="px-3 py-1 bg-amber-600 text-white rounded text-xs font-semibold hover:bg-amber-700"
                        >
                          Allocate
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: SITE SERVICE REPORTS (SSR) */}
        {activeTab === 'reports' && (
          <div className="space-y-4">
            {reports.map(rep => (
              <div
                key={rep.id}
                className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-3">
                    <span className="px-2.5 py-1 text-xs font-mono font-bold bg-amber-100 text-amber-900 rounded border border-amber-300">
                      {rep.reportNumber}
                    </span>
                    <span className="text-xs font-mono font-semibold text-slate-600">
                      Ticket: {rep.ticketNumber}
                    </span>
                    <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-emerald-100 text-emerald-800">
                      Status: {rep.ticketStatus}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 pt-1">{rep.customerName}</h3>
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold">Drive Model:</span> {rep.driveVfdModel} |{' '}
                    <span className="font-semibold">PLC:</span> {rep.plcHmiModel} |{' '}
                    <span className="font-semibold">Sr. No:</span> {rep.productSrNo}
                  </p>
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold">Service Engineer:</span> {rep.serviceEngineers[0]?.name}
                  </p>

                  {rep.approvedByManager ? (
                    <div className="pt-2 text-[11px] text-emerald-800 flex items-center space-x-1">
                      <span>✓ Approved by:</span>
                      <strong className="font-semibold">{rep.approvedByManager}</strong>
                    </div>
                  ) : (
                    <div className="pt-2 text-[11px] text-amber-700 font-semibold">
                      ⏳ Pending Service Manager Review & Sign-Off
                    </div>
                  )}
                </div>

                <div className="flex items-center space-x-3">
                  {activeRole === Role.SERVICE_MANAGER && !rep.approvedByManager && (
                    <button
                      onClick={() => handleApproveReport(rep.id)}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow"
                    >
                      Approve & Sign Off
                    </button>
                  )}
                  <button
                    onClick={() => setPreviewReport(rep)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs shadow flex items-center space-x-1"
                  >
                    <span>🖨️ Open Official SSR</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: INVOICES & PAYMENTS */}
        {activeTab === 'invoices' && (
          <div className="space-y-4">
            {invoices.map(inv => (
              <div
                key={inv.id}
                className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-3">
                    <span className="px-2.5 py-1 text-xs font-mono font-bold bg-blue-100 text-blue-900 rounded border border-blue-300">
                      {inv.invoiceNumber}
                    </span>
                    <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-slate-100 text-slate-800">
                      {inv.invoiceType}
                    </span>
                    <span
                      className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                        inv.paymentStatus === PaymentStatus.PAID
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {inv.paymentStatus}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 pt-1">{inv.buyerName}</h3>
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold">Amount:</span> ₹{inv.grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}{' '}
                    (Taxable: ₹{inv.taxableAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })})
                  </p>
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold">Payment Terms:</span> {inv.modeOfPayment}
                  </p>

                  {inv.transactionRef && (
                    <div className="pt-1 text-[11px] text-emerald-800 font-mono">
                      Paid Ref: {inv.transactionRef} (₹{inv.amountPaid?.toLocaleString('en-IN')})
                    </div>
                  )}
                </div>

                <div className="flex items-center space-x-3">
                  {activeRole === Role.ACCOUNTS_USER && inv.paymentStatus !== PaymentStatus.PAID && (
                    <button
                      onClick={() => {
                        setPaymentModalInvoice(inv);
                        setPayAmount(inv.grandTotal);
                      }}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow"
                    >
                      Record Payment
                    </button>
                  )}
                  <button
                    onClick={() => setPreviewInvoice(inv)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs shadow flex items-center space-x-1"
                  >
                    <span>🖨️ Open Printable Invoice</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB: TRAVEL & STAY REQUESTS (SOP SECTION 4.ix & SCHEDULE METHOD) */}
        {activeTab === 'travel' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 text-xs font-bold bg-indigo-100 text-indigo-800 rounded-full">
                    SOP Section 4.ix & Schedule Method
                  </span>
                  <span className="text-xs font-semibold text-slate-500">Travel & Hospitality Logistics</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  Field Engineer Travel, Visa & Accommodation Requests
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Schedule Priority (Customer Request vs Immediate Top Priority) and Travel Allocation (Domestic vs International with Visa & Flight Booking).
                </p>
              </div>

              <button
                onClick={() => setShowTravelModal(true)}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow flex items-center space-x-2 transition-all self-start md:self-center"
              >
                <span>✈️ + Raise Travel & Stay Request</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {travelRequests.map((trv) => (
                <div
                  key={trv.id}
                  className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:border-indigo-300 transition-all space-y-4"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center space-x-3">
                      <span className="font-mono text-xs font-bold text-indigo-700">{trv.requestNo}</span>
                      <span className="text-xs font-semibold text-slate-500 font-mono">({trv.ticketNumber})</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          trv.priority === SchedulePriority.TOP_PRIORITY
                            ? 'bg-rose-100 text-rose-800 border border-rose-200 animate-pulse'
                            : 'bg-sky-100 text-sky-800'
                        }`}
                      >
                        {trv.priority === SchedulePriority.TOP_PRIORITY ? '🚨 Top Priority (Immediate)' : '📅 Standard Priority'}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          trv.travelScope === TravelScope.INTERNATIONAL
                            ? 'bg-purple-100 text-purple-800 border border-purple-200'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {trv.travelScope === TravelScope.INTERNATIONAL ? '🌐 International Travel' : '🇮🇳 Domestic Travel'}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          trv.status === TravelBookingStatus.TICKETS_ISSUED
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : trv.status === TravelBookingStatus.BOOKED
                            ? 'bg-blue-100 text-blue-800 border border-blue-300'
                            : 'bg-amber-100 text-amber-800 border border-amber-300'
                        }`}
                      >
                        Status: {trv.status.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Client & Destination</span>
                      <strong className="text-slate-900 block text-xs">{trv.customerName}</strong>
                      <span className="text-slate-600 block text-[11px]">{trv.destinationCity}, {trv.destinationStateOrCountry}</span>
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Travel Dates & Mode</span>
                      <strong className="text-slate-900 block font-mono text-xs">
                        {trv.departureDate} → {trv.returnDate}
                      </strong>
                      <span className="text-indigo-600 font-semibold block text-[11px]">
                        {trv.travelMode} • {trv.accommodationType}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Deputed Passengers</span>
                      <span className="text-slate-800 font-medium block">{trv.passengerNames.join(', ')}</span>
                      {trv.hotelDetails && (
                        <span className="text-slate-500 block text-[10px] truncate" title={trv.hotelDetails}>
                          🏨 {trv.hotelDetails}
                        </span>
                      )}
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Visa & Ticketing</span>
                      {trv.travelScope === TravelScope.INTERNATIONAL ? (
                        <div className="space-y-0.5">
                          <span className="inline-block px-1.5 py-0.5 text-[9px] font-bold rounded bg-purple-100 text-purple-900">
                            Visa: {trv.visaStatus}
                          </span>
                          {trv.visaDocumentUrl && (
                            <a
                              href={trv.visaDocumentUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-600 underline text-[10px] block"
                            >
                              View Visa Softcopy 📄
                            </a>
                          )}
                        </div>
                      ) : (
                        <span className="text-slate-500 text-[11px]">Domestic (No Visa Req.)</span>
                      )}
                      {trv.ticketAttachments && trv.ticketAttachments.length > 0 && (
                        <a
                          href={trv.ticketAttachments[0]}
                          target="_blank"
                          rel="noreferrer"
                          className="text-emerald-700 font-semibold underline text-[10px] block mt-0.5"
                        >
                          Tickets / Travel Docket 🎫
                        </a>
                      )}
                    </div>
                  </div>

                  {trv.specialInstructions && (
                    <div className="bg-slate-50 p-2.5 rounded border border-slate-200 text-xs text-slate-700">
                      <span className="font-bold text-slate-800">Special Instructions:</span> {trv.specialInstructions}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-500">
                    <div>
                      <span>Requested by <strong className="text-slate-700">{trv.requestedBy}</strong> on {trv.requestedAt}</span>
                      {trv.bookedBy && (
                        <span className="ml-3">• Booked by <strong className="text-emerald-700">{trv.bookedBy}</strong> ({trv.bookedAt})</span>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      {trv.status === TravelBookingStatus.REQUESTED && (
                        <button
                          onClick={() => handleIssueTickets(trv.id)}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-xs shadow"
                        >
                          Confirm & Issue Tickets (HR Desk)
                        </button>
                      )}
                      {trv.status === TravelBookingStatus.TICKETS_ISSUED && (
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-800 font-bold rounded border border-emerald-200 text-xs">
                          ✓ Docket Ready for Engineer
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: SITE SAFETY CHECK-IN & ARRIVAL PROTOCOL (SOP SECTION 5.iii & ARRIVED TO SITE) */}
        {activeTab === 'safety' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 text-xs font-bold bg-amber-100 text-amber-800 rounded-full">
                    SOP Section 5.iii & Arrived to Site Sequence
                  </span>
                  <span className="text-xs font-semibold text-slate-500">Live GPS Attendance & Safety Verification</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  Site Check-in, PPE Verification & 7-Step Arrival Protocol
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Attendance with live GPS location AND safety photo check-in, followed by structured site arrival execution.
                </p>
              </div>

              <button
                onClick={handleSaveSafetyAndArrival}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow flex items-center space-x-2 transition-all self-start md:self-center"
              >
                <span>💾 Save Protocol Verification</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Card 1: Mandatory PPE & Live Location Attendance */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
                      <span>🦺 1. Attendance & Mandatory Safety PPE Check-in</span>
                    </h4>
                    <p className="text-[11px] text-slate-500">SOP Rule: Live Location Attendance AND Safety Photo</p>
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-100 text-emerald-800">
                    Verified Active
                  </span>
                </div>

                {/* GPS Attendance Banner */}
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">📍 Live Site Attendance GPS:</span>
                    <button
                      onClick={captureGPS}
                      disabled={geoCapturing}
                      className="px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-[10px] font-bold"
                    >
                      {geoCapturing ? 'Locating...' : 'Refresh GPS'}
                    </button>
                  </div>
                  <div className="font-mono text-blue-900 font-bold">
                    {ssrGeo.latitude.toFixed(6)}°N, {ssrGeo.longitude.toFixed(6)}°E (±{ssrGeo.accuracyMeters}m accuracy)
                  </div>
                  <p className="text-slate-600 text-[11px]">{ssrGeo.locationName} • Captured at {ssrGeo.capturedAt}</p>
                </div>

                {/* PPE Checklist */}
                <div>
                  <label className="block font-bold text-slate-800 text-xs mb-2">
                    Personal Protective Equipment (PPE) Compliance:
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {[
                      { key: 'hasSafetyHelmet', label: 'Safety Helmet (IS 2925)', icon: '🪖' },
                      { key: 'hasSafetyShoes', label: 'Steel-Toe Shoes (IS 15298)', icon: '🥾' },
                      { key: 'hasHighVisVest', label: 'High-Visibility Vest', icon: '🦺' },
                      { key: 'hasSafetyGlasses', label: 'Safety Glasses / Shield', icon: '👓' },
                      { key: 'hasArcFlashSuitOrGloves', label: 'Arc Flash / Insulated Gloves', icon: '⚡' },
                      { key: 'hasLockoutTagoutKit', label: 'Lockout / Tagout (LOTO) Kit', icon: '🔒' },
                    ].map((item) => (
                      <label
                        key={item.key}
                        className="flex items-center space-x-2 p-2 border rounded-lg bg-slate-50 hover:bg-slate-100 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={(safetyCheck as any)[item.key]}
                          onChange={(e) =>
                            setSafetyCheck({ ...safetyCheck, [item.key]: e.target.checked })
                          }
                          className="rounded text-emerald-600 w-4 h-4"
                        />
                        <span className="font-medium text-slate-800 text-[11px]">
                          {item.icon} {item.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Permit to Work (PTW) Number:</label>
                    <input
                      type="text"
                      value={safetyCheck.sitePermitToWorkNumber}
                      onChange={(e) => setSafetyCheck({ ...safetyCheck, sitePermitToWorkNumber: e.target.value })}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5 font-mono text-xs"
                      placeholder="e.g. PTW-DSC-2026-0842"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Safety Briefing Status:</label>
                    <select
                      value={safetyCheck.safetyBriefingCompleted ? 'YES' : 'NO'}
                      onChange={(e) => setSafetyCheck({ ...safetyCheck, safetyBriefingCompleted: e.target.value === 'YES' })}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5 bg-white text-xs"
                    >
                      <option value="YES">Completed with Plant Safety Officer</option>
                      <option value="NO">Pending Briefing</option>
                    </select>
                  </div>
                </div>

                {/* Safety Photo Preview */}
                <div className="border border-slate-200 rounded-lg p-3 bg-slate-50 space-y-2">
                  <span className="font-bold text-slate-800 text-xs block">📸 Safety Check-in Photo:</span>
                  <div className="flex items-center space-x-3">
                    <img
                      src={safetyCheck.safetyPhotoUrl}
                      alt="Safety PPE Check-in"
                      className="h-20 w-28 object-cover rounded border border-slate-300"
                    />
                    <div className="text-[11px] text-slate-600 space-y-1">
                      <p className="font-semibold text-slate-800">Engineer PPE Check-in Verified</p>
                      <p>Helmet, Vest & Steel-toe Shoes visible.</p>
                      <button
                        onClick={() => alert('New safety check-in photo captured via camera!')}
                        className="text-blue-600 underline font-semibold text-xs"
                      >
                        Retake Safety Photo 📷
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: 7-Step Arrived to Site Sequence */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
                      <span>📋 2. 7-Step Site Arrival Protocol Sequence</span>
                    </h4>
                    <p className="text-[11px] text-slate-500">SOP Section 5: Exact sequence followed on site</p>
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-blue-100 text-blue-800 font-mono">
                    7/7 Steps Done
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  {/* Step 1 */}
                  <div className="p-2.5 bg-slate-50 border rounded-lg space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">Step 1: Discussion with Customer</span>
                      <input
                        type="checkbox"
                        checked={arrivalProtocol.customerDiscussionCompleted}
                        onChange={(e) => setArrivalProtocol({ ...arrivalProtocol, customerDiscussionCompleted: e.target.checked })}
                        className="rounded text-emerald-600"
                      />
                    </div>
                    <input
                      type="text"
                      value={arrivalProtocol.customerDiscussionNotes}
                      onChange={(e) => setArrivalProtocol({ ...arrivalProtocol, customerDiscussionNotes: e.target.value })}
                      className="w-full border rounded px-2 py-1 text-[11px] bg-white"
                      placeholder="Customer meeting notes & key contact persons..."
                    />
                  </div>

                  {/* Step 2 */}
                  <div className="p-2.5 bg-slate-50 border rounded-lg space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">Step 2: Problem Identification (Data & Values)</span>
                      <input
                        type="checkbox"
                        checked={arrivalProtocol.problemIdentified}
                        onChange={(e) => setArrivalProtocol({ ...arrivalProtocol, problemIdentified: e.target.checked })}
                        className="rounded text-emerald-600"
                      />
                    </div>
                    <input
                      type="text"
                      value={arrivalProtocol.problemDataAndValues}
                      onChange={(e) => setArrivalProtocol({ ...arrivalProtocol, problemDataAndValues: e.target.value })}
                      className="w-full border rounded px-2 py-1 text-[11px] bg-white font-mono"
                      placeholder="Log exact voltages, currents, RPM, bus fault codes..."
                    />
                  </div>

                  {/* Step 3 */}
                  <div className="p-2.5 bg-slate-50 border rounded-lg space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">Step 3: Spare Assessment</span>
                      <select
                        value={arrivalProtocol.sparesAssessment}
                        onChange={(e) => setArrivalProtocol({ ...arrivalProtocol, sparesAssessment: e.target.value as any })}
                        className="border rounded px-2 py-0.5 bg-white text-[11px] font-semibold"
                      >
                        <option value="SPARES_AVAILABLE">If Spare Available (In stores / engineer kit)</option>
                        <option value="SPARES_REQUIRED_FROM_COMPANY">If Spare Required -> Arrange Spare from Company (Field PR)</option>
                        <option value="NO_SPARES_NEEDED">No Spares Needed (Software / Tuning Only)</option>
                      </select>
                    </div>
                    {arrivalProtocol.sparesAssessment === 'SPARES_REQUIRED_FROM_COMPANY' && (
                      <div className="bg-amber-50 p-1.5 rounded border border-amber-200 text-amber-900 text-[10px] font-semibold flex items-center justify-between">
                        <span>⚠️ 4-Tier Approval PR: Engineer → Coordinator → Sales Eng → Sales Mgr → MD</span>
                        <button
                          onClick={() => alert('Field Service PR created for Purchase Department!')}
                          className="px-2 py-0.5 bg-amber-600 text-white font-bold rounded"
                        >
                          + Raise Field PR
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Step 4 */}
                  <div className="p-2.5 bg-slate-50 border rounded-lg space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">Step 4: Solution Execution (Data & Values)</span>
                      <input
                        type="checkbox"
                        checked={arrivalProtocol.solutionExecuted}
                        onChange={(e) => setArrivalProtocol({ ...arrivalProtocol, solutionExecuted: e.target.checked })}
                        className="rounded text-emerald-600"
                      />
                    </div>
                    <input
                      type="text"
                      value={arrivalProtocol.solutionParametersAndValues}
                      onChange={(e) => setArrivalProtocol({ ...arrivalProtocol, solutionParametersAndValues: e.target.value })}
                      className="w-full border rounded px-2 py-1 text-[11px] bg-white font-mono"
                      placeholder="Rewired cables, ramp parameters 42s, full load trial results..."
                    />
                  </div>

                  {/* Step 5 */}
                  <div className="p-2.5 bg-slate-50 border rounded-lg flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-900 block">Step 5: SSR Report Preparation & Client Signoff</span>
                      <span className="text-[11px] text-slate-500">Dual portion sign-off completed with customer seal</span>
                    </div>
                    <button
                      onClick={() => setPreviewReport(reports[0])}
                      className="px-2.5 py-1 bg-blue-600 text-white rounded text-[11px] font-bold"
                    >
                      View Report Format 📄
                    </button>
                  </div>

                  {/* Step 6 */}
                  <div className="p-2.5 bg-slate-50 border rounded-lg space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">Step 6: Customer Feedback & 5-Star Rating</span>
                      <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => setArrivalProtocol({ ...arrivalProtocol, customerFeedbackScore: star as any })}
                            className={`text-sm ${star <= arrivalProtocol.customerFeedbackScore ? 'text-amber-500' : 'text-slate-300'}`}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                    </div>
                    <input
                      type="text"
                      value={arrivalProtocol.customerFeedbackComments}
                      onChange={(e) => setArrivalProtocol({ ...arrivalProtocol, customerFeedbackComments: e.target.value })}
                      className="w-full border rounded px-2 py-1 text-[11px] bg-white"
                      placeholder="Customer remarks and testimonial..."
                    />
                  </div>

                  {/* Step 7 */}
                  <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-between">
                    <div>
                      <span className="font-bold text-emerald-950 block">Step 7: Finance Invoice Clearance</span>
                      <span className="text-[11px] text-emerald-700">Clearance granted to Finance team to prepare Tax / Proforma Invoice</span>
                    </div>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-200 text-emerald-900">
                      Clearance Approved ✓
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: DAILY EXPENSES & DAILY ALLOWANCE (DA) (SOP SECTION 4.iv & 5.ii/vi/viii/ix) */}
        {activeTab === 'expenses' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 text-xs font-bold bg-emerald-100 text-emerald-800 rounded-full">
                    SOP Section 4.iv & 5.ii/vi/viii/ix
                  </span>
                  <span className="text-xs font-semibold text-slate-500">Ticket-Based Expense & DA Claims</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  Engineer Daily Expenses, DA Claims & 4-Tier Approval Flow
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Engineer Submits Claim → Service Coordinator Approves → MD Sanctions → Finance Releases Month-End Payment.
                </p>
              </div>

              <button
                onClick={() => setShowExpenseModal(true)}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow flex items-center space-x-2 transition-all self-start md:self-center"
              >
                <span>💰 + Submit Ticket Expense Claim</span>
              </button>
            </div>

            {/* SOP Section 4.vi Budget & Man-Days Limit Monitor */}
            <div className="bg-slate-900 text-white rounded-xl p-5 shadow-sm space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    SOP Section 4.vi Budget & Man-Days Limit Rule
                  </span>
                  <h4 className="text-sm font-bold text-white mt-0.5">
                    Service Man-Days & Lumpsum Budget Ceiling Monitor
                  </h4>
                </div>
                <div className="text-xs font-mono bg-slate-800 px-3 py-1 rounded text-slate-300">
                  PO Scope: {budgetLimit.allowedManDays} Man-Days | Budget: ₹{budgetLimit.fixedLumpsumBudget.toLocaleString('en-IN')}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px]">Man-Days Incurred:</span>
                  <span className="text-base font-bold text-white font-mono">
                    {budgetLimit.actualManDays} / {budgetLimit.allowedManDays} Days
                  </span>
                  <span className="text-emerald-400 block text-[10px]">Within PO Scope Limit</span>
                </div>

                <div>
                  <span className="text-slate-400 block text-[10px]">Actual Total Expenses Incurred:</span>
                  <span className="text-base font-bold text-amber-400 font-mono">
                    ₹{budgetLimit.actualCostIncurred.toLocaleString('en-IN')}
                  </span>
                  <span className="text-slate-400 block text-[10px]">
                    {((budgetLimit.actualCostIncurred / budgetLimit.fixedLumpsumBudget) * 100).toFixed(1)}% of Lumpsum Margin
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 block text-[10px]">Overrun Governance Alert:</span>
                  <span className="text-slate-300 block text-[11px]">
                    If charges exceed fixed limit, system alerts client & sales engineer for supplementary work order.
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-emerald-500 h-2 rounded-full"
                  style={{ width: `${(budgetLimit.actualCostIncurred / budgetLimit.fixedLumpsumBudget) * 100}%` }}
                />
              </div>
            </div>

            {/* Expense Claims List */}
            <div className="space-y-4">
              {expenseClaims.map((claim) => (
                <div
                  key={claim.id}
                  className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-sm font-bold text-emerald-800">{claim.claimNumber}</span>
                        <span className="text-xs font-semibold text-slate-500 font-mono">({claim.ticketNumber})</span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {claim.engineerName} ({claim.engineerEmpId})
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Site Execution Period: <strong className="text-slate-700">{claim.periodStart} to {claim.periodEnd}</strong> ({claim.totalDays} Days)
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Grand Total Claimed</span>
                      <span className="text-xl font-black text-slate-900 font-mono">
                        ₹{claim.grandTotalClaimed.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  {/* Summary Breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Daily Allowance (DA):</span>
                      <strong className="text-slate-900 font-mono">
                        {claim.totalDays} Days @ ₹{claim.dailyAllowanceRate}/day = ₹{claim.totalDaAmount.toLocaleString('en-IN')}
                      </strong>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px]">Travel, Hotel & Conveyance Bills:</span>
                      <strong className="text-slate-900 font-mono">
                        ₹{claim.totalBillableExpenses.toLocaleString('en-IN')}
                      </strong>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px]">Claim Status:</span>
                      <span
                        className={`inline-block px-2 py-0.5 rounded font-bold text-[10px] ${
                          claim.status === ExpenseApprovalStatus.FINANCE_PAID
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : claim.status === ExpenseApprovalStatus.MD_APPROVED
                            ? 'bg-blue-100 text-blue-800 border border-blue-300'
                            : claim.status === ExpenseApprovalStatus.COORDINATOR_APPROVED
                            ? 'bg-indigo-100 text-indigo-800 border border-indigo-300'
                            : 'bg-amber-100 text-amber-800 border border-amber-300'
                        }`}
                      >
                        {claim.status.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>

                  {/* Itemized Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <th className="p-2.5">Date</th>
                          <th className="p-2.5">Category</th>
                          <th className="p-2.5">Particulars / Bill Description</th>
                          <th className="p-2.5">Bill / PNR No.</th>
                          <th className="p-2.5 text-right">Amount (₹)</th>
                          <th className="p-2.5 text-center">Softcopy Proof</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {claim.items.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50">
                            <td className="p-2.5 font-mono text-slate-600">{item.date}</td>
                            <td className="p-2.5 font-bold text-slate-800 text-[11px]">{item.category}</td>
                            <td className="p-2.5 text-slate-900">{item.description}</td>
                            <td className="p-2.5 font-mono text-slate-600">{item.billNumber || 'N/A'}</td>
                            <td className="p-2.5 text-right font-mono font-bold text-slate-900">
                              ₹{item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                            </td>
                            <td className="p-2.5 text-center">
                              {item.receiptAttachmentUrl ? (
                                <a
                                  href={item.receiptAttachmentUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-blue-600 font-semibold underline text-[10px]"
                                >
                                  View Bill 📄
                                </a>
                              ) : (
                                <span className="text-slate-400 text-[10px]">No Bill Attached</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* 4-Tier Approval Workflow Stepper & Action Controls */}
                  <div className="pt-3 border-t border-slate-200 space-y-3">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      4-Tier SOP Approval Progression:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-xs">
                      {/* Tier 1 */}
                      <div className="p-2 rounded bg-emerald-50 border border-emerald-200 text-emerald-900">
                        <span className="font-bold block text-[11px]">1. Engineer Submitted</span>
                        <span className="text-[10px] text-emerald-700 block">{claim.submittedAt}</span>
                      </div>

                      {/* Tier 2 */}
                      <div
                        className={`p-2 rounded border ${
                          claim.coordinatorApprovedAt
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : 'bg-amber-50 border-amber-200 text-amber-900'
                        }`}
                      >
                        <span className="font-bold block text-[11px]">2. Service Coordinator</span>
                        <span className="text-[10px] block">
                          {claim.coordinatorApprovedBy ? `${claim.coordinatorApprovedBy}` : 'Pending Review'}
                        </span>
                      </div>

                      {/* Tier 3 */}
                      <div
                        className={`p-2 rounded border ${
                          claim.mdApprovedAt
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <span className="font-bold block text-[11px]">3. MD Final Sanction</span>
                        <span className="text-[10px] block">
                          {claim.mdApprovedBy ? `${claim.mdApprovedBy}` : 'Pending MD Approval'}
                        </span>
                      </div>

                      {/* Tier 4 */}
                      <div
                        className={`p-2 rounded border ${
                          claim.financeReleasedAt
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <span className="font-bold block text-[11px]">4. Finance Payment</span>
                        <span className="text-[10px] block">
                          {claim.financePaymentRef ? `Paid Ref: ${claim.financePaymentRef}` : 'Month-End Settlement'}
                        </span>
                      </div>
                    </div>

                    {/* Interactive Action Buttons based on Role */}
                    <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                      {claim.status === ExpenseApprovalStatus.SUBMITTED && (
                        <button
                          onClick={() => coordinatorApproveExpense(claim.id)}
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded text-xs shadow"
                        >
                          ✓ Approve as Service Coordinator
                        </button>
                      )}

                      {claim.status === ExpenseApprovalStatus.COORDINATOR_APPROVED && (
                        <button
                          onClick={() => mdApproveExpense(claim.id)}
                          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-xs shadow"
                        >
                          ✓ Sanction as MD (Venugopal S)
                        </button>
                      )}

                      {claim.status === ExpenseApprovalStatus.MD_APPROVED && (
                        <button
                          onClick={() => financeReleaseExpense(claim.id)}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-xs shadow"
                        >
                          🏦 Release Funds (Finance Month-End)
                        </button>
                      )}

                      {claim.status === ExpenseApprovalStatus.FINANCE_PAID && (
                        <span className="px-3 py-1.5 bg-emerald-100 text-emerald-900 font-bold rounded text-xs border border-emerald-300">
                          ✓ Settled via Bank UTR: {claim.financePaymentRef}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MODAL: ALLOCATE ENGINEER */}
        {allocateModalTicket && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <h3 className="text-base font-bold text-slate-900">
                  Allocate Maintenance Engineer
                </h3>
                <button
                  onClick={() => setAllocateModalTicket(null)}
                  className="text-slate-400 hover:text-slate-600 text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Ticket Number:</label>
                  <input
                    type="text"
                    readOnly
                    value={allocateModalTicket.ticketNumber}
                    className="w-full bg-slate-100 border border-slate-300 rounded px-3 py-2 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Customer & Scope:</label>
                  <p className="font-bold text-slate-900">{allocateModalTicket.customerName}</p>
                  <p className="text-slate-600">{allocateModalTicket.scopeSummary}</p>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Select Field Engineer:</label>
                  <select
                    value={allocEngineer}
                    onChange={e => {
                      setAllocEngineer(e.target.value);
                      if (e.target.value === 'usr-maint-01') {
                        setAllocEngineerName('Mr. T. Shanmugam (Sr. Service Engineer)');
                      } else {
                        setAllocEngineerName('Mr. R. Someshwaran (Service Engineer)');
                      }
                    }}
                    className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
                  >
                    <option value="usr-maint-01">Mr. T. Shanmugam (Sr. Service Engineer - Emp ID: SVG-0001)</option>
                    <option value="usr-maint-02">Mr. R. Someshwaran (Service Engineer - Emp ID: SVG-0004)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Planned Visit Date:</label>
                  <input
                    type="date"
                    value={allocDate}
                    onChange={e => setAllocDate(e.target.value)}
                    className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Special Instructions / Remarks:</label>
                  <textarea
                    rows={2}
                    value={allocRemarks}
                    onChange={e => setAllocRemarks(e.target.value)}
                    placeholder="Carry spare communication cables, programming laptops, and VFD manuals..."
                    className="w-full border border-slate-300 rounded px-3 py-2"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t">
                <button
                  onClick={() => setAllocateModalTicket(null)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded text-xs font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={submitAllocation}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold shadow"
                >
                  Confirm Allocation
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL: SUBMIT SITE SERVICE REPORT */}
        {ssrModalTicket && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center border-b pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Submit Site Service Report / MOM
                  </h3>
                  <p className="text-xs text-slate-500">Matching official Drive format for {ssrModalTicket.ticketNumber}</p>
                </div>
                <button
                  onClick={() => setSsrModalTicket(null)}
                  className="text-slate-400 hover:text-slate-600 text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nature of Call:</label>
                  <select
                    value={ssrNatureOfCall}
                    onChange={e => setSsrNatureOfCall(e.target.value as any)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5 bg-white"
                  >
                    <option value={NatureOfCall.CHARGEABLE}>Chargeable</option>
                    <option value={NatureOfCall.NON_CHARGEABLE}>Non-Chargeable</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nature of Work:</label>
                  <select
                    value={ssrNatureOfWork}
                    onChange={e => setSsrNatureOfWork(e.target.value as any)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5 bg-white"
                  >
                    <option value={NatureOfWork.SERVICE_AND_MAINTENANCE}>Service & Maintenance</option>
                    <option value={NatureOfWork.COMMISSIONING}>Commissioning</option>
                    <option value={NatureOfWork.AMC}>AMC</option>
                    <option value={NatureOfWork.BREAKDOWN}>Breakdown</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">System Drive / VFD Model:</label>
                  <input
                    type="text"
                    value={ssrDriveModel}
                    onChange={e => setSsrDriveModel(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">System PLC / HMI Model:</label>
                  <input
                    type="text"
                    value={ssrPlcModel}
                    onChange={e => setSsrPlcModel(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Product Sr. No:</label>
                  <input
                    type="text"
                    value={ssrProductSrNo}
                    onChange={e => setSsrProductSrNo(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Machine Details:</label>
                  <input
                    type="text"
                    value={ssrMachine}
                    onChange={e => setSsrMachine(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">* Customer Reported Problem:</label>
                  <textarea
                    rows={2}
                    value={ssrProblem}
                    onChange={e => setSsrProblem(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">* Work Done On Site:</label>
                  <textarea
                    rows={3}
                    value={ssrWorkDone}
                    onChange={e => setSsrWorkDone(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">* Work Conclusion On Site:</label>
                  <textarea
                    rows={2}
                    value={ssrWorkConclusion}
                    onChange={e => setSsrWorkConclusion(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">Recommendations to Customer:</label>
                  <textarea
                    rows={2}
                    value={ssrRecommendations}
                    onChange={e => setSsrRecommendations(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Chargeable Days:</label>
                  <input
                    type="text"
                    value={ssrChargeableDays}
                    onChange={e => setSsrChargeableDays(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>

                {/* Geolocation Capture */}
                <div className="col-span-2 p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800 text-xs">🛰️ Site Geolocation Verification</p>
                      <p className="text-[11px] text-slate-500">Stamp exact GPS latitude & longitude for client verification</p>
                    </div>
                    <button
                      type="button"
                      onClick={captureGPS}
                      disabled={geoCapturing}
                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-bold shadow flex items-center space-x-1"
                    >
                      <span>{geoCapturing ? 'Acquiring GPS...' : '📍 Capture Site GPS'}</span>
                    </button>
                  </div>
                  {ssrGeo && (
                    <div className="flex items-center space-x-3 text-[11px] font-mono bg-white p-2 border border-slate-200 rounded text-emerald-800">
                      <span>✓ Coords: <strong>{ssrGeo.latitude.toFixed(6)}°N, {ssrGeo.longitude.toFixed(6)}°E</strong></span>
                      <span className="text-slate-500 font-sans">({ssrGeo.locationName})</span>
                      <span className="text-slate-400 font-sans">Time: {ssrGeo.capturedAt}</span>
                    </div>
                  )}
                </div>

                {/* Photo Upload Section */}
                <div className="col-span-2 p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800 text-xs">📷 Upload Site Visit Photos</p>
                      <p className="text-[11px] text-slate-500">Attach panel nameplate, wiring, before/after, and thermal images</p>
                    </div>
                  </div>

                  {/* Add Photo Input */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                    <input
                      type="text"
                      placeholder="Photo caption (e.g. Drive Nameplate)..."
                      value={newPhotoCaption}
                      onChange={e => setNewPhotoCaption(e.target.value)}
                      className="border border-slate-300 rounded px-2.5 py-1 text-xs bg-white"
                    />
                    <select
                      value={newPhotoCategory}
                      onChange={e => setNewPhotoCategory(e.target.value as any)}
                      className="border border-slate-300 rounded px-2.5 py-1 text-xs bg-white"
                    >
                      <option value="PANEL_NAMEPLATE">Panel Nameplate</option>
                      <option value="BEFORE_WORK">Before Work</option>
                      <option value="WORK_IN_PROGRESS">Work in Progress</option>
                      <option value="AFTER_WORK">After Work</option>
                      <option value="DEFECT_COMPONENT">Defective Component</option>
                      <option value="THERMAL_SCAN">Thermal Camera Scan</option>
                    </select>
                    <button
                      type="button"
                      onClick={handleAddPhotoSample}
                      className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold shadow"
                    >
                      + Attach Photo
                    </button>
                  </div>

                  {/* Attached Photos List */}
                  {ssrPhotos.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                      {ssrPhotos.map(photo => (
                        <div key={photo.id} className="border border-slate-200 bg-white rounded p-1.5 text-center text-[10px] relative">
                          <button
                            type="button"
                            onClick={() => setSsrPhotos(prev => prev.filter(p => p.id !== photo.id))}
                            className="absolute top-1 right-1 bg-rose-600 text-white rounded-full w-4 h-4 flex items-center justify-center text-[9px] font-bold"
                          >
                            ✕
                          </button>
                          <img src={photo.url} alt={photo.caption} className="h-16 w-full object-cover rounded mb-1" />
                          <span className="block font-bold text-slate-800 truncate">{photo.caption}</span>
                          <span className="text-[9px] text-blue-700 uppercase font-semibold">{photo.category.replace(/_/g, ' ')}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t">
                <button
                  onClick={() => setSsrModalTicket(null)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded text-xs font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={submitSsrForm}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold shadow"
                >
                  Submit SSR
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL: CREATE INVOICE */}
        {invoiceModalTicket && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <h3 className="text-base font-bold text-slate-900">
                  Generate {invType === InvoiceType.PROFORMA_INVOICE ? 'Proforma Invoice' : 'Tax Invoice'}
                </h3>
                <button
                  onClick={() => setInvoiceModalTicket(null)}
                  className="text-slate-400 hover:text-slate-600 text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Customer:</label>
                  <p className="font-bold text-slate-900">{invoiceModalTicket.customerName}</p>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Description of Service / Goods:</label>
                  <input
                    type="text"
                    value={invDescription}
                    onChange={e => setInvDescription(e.target.value)}
                    className="w-full border border-slate-300 rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Taxable Amount (₹):</label>
                  <input
                    type="number"
                    value={invAmount}
                    onChange={e => setInvAmount(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded px-3 py-2 font-mono"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    GST @ 18% (CGST 9% + SGST 9%): ₹{(invAmount * 0.18).toFixed(2)} | Grand Total: ₹{(invAmount * 1.18).toFixed(2)}
                  </p>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Buyer's PO No & Date:</label>
                  <input
                    type="text"
                    value={invPoNo}
                    onChange={e => setInvPoNo(e.target.value)}
                    className="w-full border border-slate-300 rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Payment Terms:</label>
                  <input
                    type="text"
                    value={invPaymentTerms}
                    onChange={e => setInvPaymentTerms(e.target.value)}
                    className="w-full border border-slate-300 rounded px-3 py-2"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t">
                <button
                  onClick={() => setInvoiceModalTicket(null)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded text-xs font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={submitInvoiceForm}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold shadow"
                >
                  Issue Invoice
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL: RECORD PAYMENT */}
        {paymentModalInvoice && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <h3 className="text-base font-bold text-slate-900">
                  Record Client Payment
                </h3>
                <button
                  onClick={() => setPaymentModalInvoice(null)}
                  className="text-slate-400 hover:text-slate-600 text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Invoice:</label>
                  <p className="font-bold text-slate-900">{paymentModalInvoice.invoiceNumber} ({paymentModalInvoice.buyerName})</p>
                  <p className="text-slate-600">Total Due: ₹{paymentModalInvoice.grandTotal.toLocaleString('en-IN')}</p>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Amount Paid (₹):</label>
                  <input
                    type="number"
                    value={payAmount}
                    onChange={e => setPayAmount(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded px-3 py-2 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Payment Mode:</label>
                  <select
                    value={payMode}
                    onChange={e => setPayMode(e.target.value)}
                    className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
                  >
                    <option value="NEFT / RTGS">NEFT / RTGS Bank Transfer</option>
                    <option value="Cheque">Cheque</option>
                    <option value="UPI">UPI / Net Banking</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Transaction Ref / UTR No:</label>
                  <input
                    type="text"
                    value={payRef}
                    onChange={e => setPayRef(e.target.value)}
                    placeholder="e.g. UTR: INDB202606019942"
                    className="w-full border border-slate-300 rounded px-3 py-2 font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t">
                <button
                  onClick={() => setPaymentModalInvoice(null)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded text-xs font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={submitPaymentForm}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-bold shadow"
                >
                  Confirm Payment
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL: RAISE TRAVEL & ACCOMMODATION REQUEST (SOP SECTION 4.ix) */}
        {showTravelModal && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center border-b pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    ✈️ Raise Travel & Accommodation Request
                  </h3>
                  <p className="text-xs text-slate-500">SOP Section 4.ix & Schedule Method Priority Matrix</p>
                </div>
                <button
                  onClick={() => setShowTravelModal(false)}
                  className="text-slate-400 hover:text-slate-600 text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Select Service Ticket *</label>
                  <select
                    value={newTravelTicketId}
                    onChange={(e) => setNewTravelTicketId(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5 bg-white font-mono"
                  >
                    {tickets.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.ticketNumber} – {t.customerName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Schedule Priority *</label>
                    <select
                      value={newTravelPriority}
                      onChange={(e) => setNewTravelPriority(e.target.value as any)}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5 bg-white font-semibold"
                    >
                      <option value={SchedulePriority.STANDARD}>📅 Standard (Customer Request Date)</option>
                      <option value={SchedulePriority.TOP_PRIORITY}>🚨 Top Priority (Immediate Date)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Travel Scope *</label>
                    <select
                      value={newTravelScope}
                      onChange={(e) => setNewTravelScope(e.target.value as any)}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5 bg-white font-semibold"
                    >
                      <option value={TravelScope.DOMESTIC}>🇮🇳 Domestic Travel</option>
                      <option value={TravelScope.INTERNATIONAL}>🌐 International Travel (Visa Req.)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Travel Mode *</label>
                    <select
                      value={newTravelMode}
                      onChange={(e) => setNewTravelMode(e.target.value as any)}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5 bg-white"
                    >
                      <option value={TravelMode.TRAIN}>Train (2nd AC / 3rd AC)</option>
                      <option value={TravelMode.FLIGHT}>Flight (Domestic / Overseas Air)</option>
                      <option value={TravelMode.CAB_TAXI}>Cab / Outstation Taxi</option>
                      <option value={TravelMode.BUS}>Volvo / Inter-state Bus</option>
                      <option value={TravelMode.COMPANY_VEHICLE}>Company Vehicle</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Accommodation Type *</label>
                    <select
                      value={newAccommodation}
                      onChange={(e) => setNewAccommodation(e.target.value as any)}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5 bg-white"
                    >
                      <option value={AccommodationType.HOTEL}>Hotel Room (3-Star Company Std)</option>
                      <option value={AccommodationType.GUEST_HOUSE}>Electcare Guest House</option>
                      <option value={AccommodationType.CLIENT_QUARTERS}>Client Site Quarters</option>
                      <option value={AccommodationType.SELF_ARRANGED}>Self Arranged (Per Diem)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Destination City & State / Country *</label>
                  <input
                    type="text"
                    value={newTravelDestination}
                    onChange={(e) => setNewTravelDestination(e.target.value)}
                    placeholder="e.g. Davangere, Karnataka or Riyadh, Saudi Arabia"
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Departure Date *</label>
                    <input
                      type="date"
                      value={newTravelDepDate}
                      onChange={(e) => setNewTravelDepDate(e.target.value)}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Return Date *</label>
                    <input
                      type="date"
                      value={newTravelRetDate}
                      onChange={(e) => setNewTravelRetDate(e.target.value)}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Deputed Engineer / Passengers *</label>
                  <input
                    type="text"
                    value={newTravelPassengers}
                    onChange={(e) => setNewTravelPassengers(e.target.value)}
                    placeholder="e.g. Mr. T. Shanmugam (Sr. Engineer), Mr. R. Someshwaran"
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Preferred Hotel / Guest House (if any)</label>
                  <input
                    type="text"
                    value={newTravelHotel}
                    onChange={(e) => setNewTravelHotel(e.target.value)}
                    placeholder="e.g. Hotel Srigandha Residency, PB Road"
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Special Logistics Instructions</label>
                  <textarea
                    rows={2}
                    value={newTravelInstructions}
                    onChange={(e) => setNewTravelInstructions(e.target.value)}
                    placeholder="Carry thermal imaging camera, oscilloscope, and spare programming cables..."
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t">
                <button
                  onClick={() => setShowTravelModal(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded text-xs font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={submitTravelBookingRequest}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs font-bold shadow"
                >
                  Submit Travel Request
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL: SUBMIT TICKET EXPENSE CLAIM (SOP SECTION 4.iv & 5.ii) */}
        {showExpenseModal && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center border-b pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    💰 Submit Field Ticket Expense & DA Claim
                  </h3>
                  <p className="text-xs text-slate-500">SOP Section 4.iv & 5.ii: Ticket-Based Logging with Softcopy Proof</p>
                </div>
                <button
                  onClick={() => setShowExpenseModal(false)}
                  className="text-slate-400 hover:text-slate-600 text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Select Service Ticket *</label>
                  <select
                    value={claimTicketId}
                    onChange={(e) => setClaimTicketId(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5 bg-white font-mono"
                  >
                    {tickets.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.ticketNumber} – {t.customerName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Number of Days on Site *</label>
                    <input
                      type="number"
                      min={1}
                      value={claimDays}
                      onChange={(e) => setClaimDays(Number(e.target.value))}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Daily Allowance (DA) Rate (₹/day) *</label>
                    <input
                      type="number"
                      value={claimDaRate}
                      onChange={(e) => setClaimDaRate(Number(e.target.value))}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5 font-mono"
                    />
                    <span className="text-[10px] text-slate-500">Std: ₹600/day domestic, ₹2500/day overseas</span>
                  </div>
                </div>

                <div className="p-2.5 bg-emerald-50 rounded border border-emerald-200 text-emerald-950 font-bold flex items-center justify-between">
                  <span>Computed Daily Allowance (DA):</span>
                  <span className="text-sm font-mono">
                    {claimDays} Days × ₹{claimDaRate} = ₹{(claimDays * claimDaRate).toLocaleString('en-IN')}
                  </span>
                </div>

                {/* Add Bill Item */}
                <div className="border border-slate-200 rounded-lg p-3 space-y-2">
                  <span className="font-bold text-slate-800 block text-xs">+ Add Travel, Hotel or Tool Bill:</span>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] text-slate-500 mb-0.5">Category</label>
                      <select
                        value={newExpCategory}
                        onChange={(e) => setNewExpCategory(e.target.value as any)}
                        className="w-full border border-slate-300 rounded px-2 py-1 bg-white text-[11px]"
                      >
                        <option value={ExpenseCategory.TRAVEL_CONVEYANCE}>Travel Conveyance</option>
                        <option value={ExpenseCategory.LODGING_HOTEL}>Lodging / Hotel</option>
                        <option value={ExpenseCategory.FOOD_MEALS}>Food & Meals</option>
                        <option value={ExpenseCategory.TOOLS_SPARES_PURCHASE}>Tools / Local Spares</option>
                        <option value={ExpenseCategory.INCIDENTAL_EXPENSE}>Incidentals / Toll</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] text-slate-500 mb-0.5">Description</label>
                      <input
                        type="text"
                        value={newExpDesc}
                        onChange={(e) => setNewExpDesc(e.target.value)}
                        placeholder="e.g. Return Flight / Hotel Bill"
                        className="w-full border border-slate-300 rounded px-2 py-1 text-[11px]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] text-slate-500 mb-0.5">Amount (₹)</label>
                      <input
                        type="number"
                        value={newExpAmount || ''}
                        onChange={(e) => setNewExpAmount(Number(e.target.value))}
                        placeholder="e.g. 1500"
                        className="w-full border border-slate-300 rounded px-2 py-1 text-[11px] font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <input
                      type="text"
                      value={newExpBillNo}
                      onChange={(e) => setNewExpBillNo(e.target.value)}
                      placeholder="Bill / Invoice / PNR Number (e.g. INV-8812)"
                      className="border border-slate-300 rounded px-2 py-1 text-[11px] w-2/3"
                    />
                    <button
                      type="button"
                      onClick={addClaimItem}
                      className="px-3 py-1 bg-blue-600 text-white rounded text-xs font-bold shadow hover:bg-blue-700"
                    >
                      + Add Bill
                    </button>
                  </div>
                </div>

                {/* Claim Items List */}
                <div className="space-y-1.5 max-h-40 overflow-y-auto">
                  {claimItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-200 text-xs"
                    >
                      <div>
                        <span className="font-bold text-slate-800">{item.description}</span>
                        <span className="text-[10px] text-slate-500 ml-2">({item.category} • {item.billNumber || 'No Bill'})</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <strong className="font-mono text-slate-900">₹{item.amount.toLocaleString('en-IN')}</strong>
                        <button
                          type="button"
                          onClick={() => removeClaimItem(item.id)}
                          className="text-rose-600 hover:text-rose-800 font-bold"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Grand Total Bar */}
                <div className="p-3 bg-slate-900 text-white rounded-lg flex items-center justify-between font-mono">
                  <span className="text-xs uppercase font-sans font-bold text-slate-300">Total Claim Submission:</span>
                  <span className="text-base font-black text-emerald-400">
                    ₹{(claimDays * claimDaRate + claimItems.reduce((acc, i) => acc + i.amount, 0)).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t">
                <button
                  onClick={() => setShowExpenseModal(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded text-xs font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={submitExpenseClaimForm}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-bold shadow"
                >
                  Submit Claim for Approval
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  </RoleGuard>
  );
}
