'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  NatureOfCall,
  NatureOfWork,
  InvoiceType,
  PaymentStatus,
  SiteServiceReportDto,
  InvoiceDto,
} from '@electcare/shared-types';
import { QuotationDocument } from '../../components/sales/quotation-document';
import { PurchaseOrderDocument } from '../../components/purchase/purchase-order-document';
import { SiteServiceReportDocument } from '../../components/service/site-service-report-document';
import { InvoiceDocument } from '../../components/invoice/invoice-document';

export default function PrintFormatsShowroomPage() {
  const [selectedFormat, setSelectedFormat] = useState<
    'quotation' | 'purchase_order' | 'service_report' | 'proforma_invoice' | 'tax_invoice'
  >('quotation');

  // Sample data for Quotation matching QUOTATION FORMAT.pdf
  const mockQuotation = {
    id: 'qt-demo',
    quotationNumber: 'ELC/QTN/2026-27/0042',
    revisionNumber: 0,
    status: 'APPROVED',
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
    salesEngineerName: 'Suresh Kumar (Sales User)',
    serviceManagerApprover: 'Karthikeyan M (Service Manager)',
  };

  // Sample data for PO matching PURCHASE ORDER FORMAT.pdf
  const mockPO = {
    id: 'po-demo',
    poNumber: 'ELC/PO/2026-27/0014',
    date: '2026-06-02',
    supplierName: 'Schneider Electric India Private Limited',
    supplierAddress: 'Attibele Industrial Area, Bangalore - 562107, Karnataka.',
    supplierContactPerson: 'Mr. Ramesh Babu [Sales Head]',
    supplierPhone: '9845099887',
    supplierEmail: 'ramesh.babu@se.com',
    supplierGstin: '29AAACS1234B1Z2',
    vendorQuotationRef: 'SE/QTN/2026/9941 Dt: 28.05.2026',
    deliveryDate: '2026-06-16',
    paymentTerms: '30 Days Net from date of GRN receipt and inspection acceptance',
    deliveryTerms: 'Door Delivery to Barur Works / Freight Included',
    items: [
      {
        itemNo: 1,
        itemCode: 'ELC-ACB-1600',
        description: 'Air Circuit Breaker (ACB) 4P Drawout 1600A 50kA MicroLogic 2.0 (Schneider EasyPact MVS)',
        hsnCode: '85372000',
        quantity: 2,
        uom: 'Nos',
        unitRate: 165750.00,
        amount: 331500.00,
      },
      {
        itemNo: 2,
        itemCode: 'ELC-MCCB-400',
        description: 'MCCB 4P 400A 50kA Microprocessor Trip (Schneider Compact NSX400F)',
        hsnCode: '85362030',
        quantity: 4,
        uom: 'Nos',
        unitRate: 46750.00,
        amount: 187000.00,
      },
    ],
    subtotal: 518500.00,
    cgstPct: 0,
    cgstAmount: 0,
    sgstPct: 0,
    sgstAmount: 0,
    igstPct: 18,
    igstAmount: 93330.00,
    grandTotal: 611830.00,
    buyerName: 'Prakash S (Purchase User)',
    purchaseManagerApprover: 'Venkatesh R (Purchase Manager)',
    mdApprover: 'Venugopal S (Managing Director)',
  };

  // Sample data for SSR matching SERVICE REPORT FORMAT.pdf
  const mockSSR: SiteServiceReportDto = {
    id: 'ssr-demo',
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
    approvedByManager: 'Karthikeyan M (Service Manager)',
    managerApprovedAt: '2026-05-30T10:00:00.000Z',
  };

  // Sample data for Proforma Invoice matching PROFORMA INVOICE FORMAT.pdf
  const mockProformaInvoice: InvoiceDto = {
    id: 'pi-demo',
    invoiceNumber: 'FQPI2526-01',
    invoiceType: InvoiceType.PROFORMA_INVOICE,
    invoiceDate: '21.06.2025',
    eWayBillNo: 'FQPI2526-01',
    eWayBillDate: '21.06.2025',
    buyersOrderNo: 'PO: IPI/25-26/019',
    buyersOrderDate: '20.06.2025',
    deliveryNoteNo: 'FQDL2526-01',
    deliveryNoteDate: '21.06.2025',
    transportLrNo: 'MSS123456',
    vehicleNo: 'TN-70-AB-1234',
    modeOfPayment: '100% Advance Payment',
    freightChargesType: 'Paid',
    termsOfDelivery: 'Door Delivery',
    despatchThrough: 'By Hand',
    destination: 'Hosur',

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
        description: 'Freight Charges',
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

    paymentStatus: PaymentStatus.PENDING,
    amountPaid: 0,
    balanceDue: 4602.0,
  };

  // Sample data for Tax Invoice matching INVOICE FORMAT.pdf
  const mockTaxInvoice: InvoiceDto = {
    ...mockProformaInvoice,
    id: 'ti-demo',
    invoiceNumber: 'FQSL2526-01',
    invoiceType: InvoiceType.TAX_INVOICE,
    proformaInvoiceNo: 'FQPI2526-01',
    proformaInvoiceDate: '21.06.2025',
    modeOfPayment: '100% After Receipt',
    paymentStatus: PaymentStatus.PAID,
    amountPaid: 4602.0,
    balanceDue: 0,
    paidAt: '2026-06-25T14:30:00.000Z',
    transactionRef: 'NEFT/IB/20260625/88921',
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      {/* Top Navbar & Selector (hidden when printing) */}
      <div className="max-w-6xl mx-auto mb-6 print:hidden">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800 rounded">
                  Google Drive Print Formats Engine
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  FQ ELECTCARE GLOBAL SOLUTIONS PVT. LTD.
                </span>
              </div>
              <h1 className="text-xl font-black text-slate-900 mt-1">
                Official Enterprise Document Gallery
              </h1>
              <p className="text-xs text-slate-600 mt-0.5">
                Exact pixel-perfect replicas of company documents retrieved from Google Drive.
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <Link
                href="/service"
                className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-300"
              >
                ← Back to Service
              </Link>
              <Link
                href="/"
                className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-300"
              >
                Dashboard
              </Link>
            </div>
          </div>

          {/* Document Format Selector Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-6 pt-6 border-t border-slate-100">
            {[
              { id: 'quotation', label: '1. Quotation Format', file: 'QUOTATION FORMAT.pdf', color: 'blue' },
              { id: 'purchase_order', label: '2. Purchase Order', file: 'PURCHASE ORDER FORMAT.pdf', color: 'amber' },
              { id: 'service_report', label: '3. Service Report (MOM)', file: 'SERVICE REPORT FORMAT.pdf', color: 'emerald' },
              { id: 'proforma_invoice', label: '4. Proforma Invoice', file: 'PROFORMA INVOICE FORMAT.pdf', color: 'purple' },
              { id: 'tax_invoice', label: '5. Tax Invoice', file: 'INVOICE FORMAT.pdf', color: 'rose' },
            ].map(doc => (
              <button
                key={doc.id}
                onClick={() => setSelectedFormat(doc.id as any)}
                className={`p-3 text-left rounded-lg border transition-all ${
                  selectedFormat === doc.id
                    ? 'border-blue-600 bg-blue-50/70 shadow-sm ring-1 ring-blue-600'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <p className="text-xs font-bold text-slate-900">{doc.label}</p>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5 truncate">{doc.file}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Render selected printable document */}
      <div>
        {selectedFormat === 'quotation' && (
          <QuotationDocument quotation={mockQuotation} />
        )}

        {selectedFormat === 'purchase_order' && (
          <PurchaseOrderDocument po={mockPO} />
        )}

        {selectedFormat === 'service_report' && (
          <SiteServiceReportDocument report={mockSSR} />
        )}

        {selectedFormat === 'proforma_invoice' && (
          <InvoiceDocument invoice={mockProformaInvoice} />
        )}

        {selectedFormat === 'tax_invoice' && (
          <InvoiceDocument invoice={mockTaxInvoice} />
        )}
      </div>
    </div>
  );
}
