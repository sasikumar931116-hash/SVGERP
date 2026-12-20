'use client';

import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Plus,
  CheckCircle2,
  Clock,
  Printer,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  Send,
  Wrench,
  FileText,
  UserCheck,
} from 'lucide-react';
import {
  Role,
  EnquiryType,
  validateMobile,
  validateGSTIN,
} from '@electcare/shared-types';
import { sanitizeDigitsOnly, sanitizeUppercaseAlphanumeric } from '@/lib/validations';
import { QuotationDocument } from '@/components/sales/quotation-document';
import { RoleGuard } from '@/components/auth/role-guard';

export default function SalesPage() {
  const [activeRole, setActiveRole] = useState<Role>(Role.SALES_USER);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedQuotationForPreview, setSelectedQuotationForPreview] = useState<any>(null);
  const [showIwoModal, setShowIwoModal] = useState(false);
  const [selectedQuotationForIwo, setSelectedQuotationForIwo] = useState<any>(null);

  // Validation Error State
  const [validationErrors, setValidationErrors] = useState<{ phone?: string; gstin?: string }>({});

  // Quotations List State
  const [quotations, setQuotations] = useState([
    {
      id: 'qt-001',
      quotationNumber: 'ELC/QTN/2026-27/0042',
      status: 'PENDING_SERVICE_MANAGER_APPROVAL',
      enquiryType: EnquiryType.MAINTENANCE_AND_SERVICE,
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
      cgstAmount: 6483.05,
      sgstAmount: 6483.05,
      igstAmount: 0,
      grandTotal: 85000.00,
      approvedBy: null,
      internalWorkOrderCreated: false,
    },
  ]);

  // Form State for New Quotation
  const [quoteForm, setQuoteForm] = useState({
    customerName: 'Apex Steels & Forgings',
    contactPerson: 'Mr. N. Mohan',
    clientPhone: '9844099881',
    clientEmail: 'mohan@apexsteels.in',
    clientGstin: '33AABCA1234F1Z2',
    siteAddress: 'Industrial Estate, Salem - 636004, Tamil Nadu',
    subject: 'Supply and Installation of PCC 1600A Industrial Control Panel',
    enquiryType: EnquiryType.NEW_PANEL_MANUFACTURING,
    validityDays: 30,
    deliveryPeriod: '4 to 6 Weeks from Drawing Approval',
    paymentTerms: '30% Advance, 70% against Proforma Invoice before dispatch',
    scopeOfSupply: 'Complete fabrication, busbar assembly, Schneider ACB switchgear mounting, routine testing, and dispatch to Salem.',
    itemDescription: 'Power Control Center (PCC) 1600A 50kA with Schneider EasyPact MVS ACB Incomer & 6 Outgoing Feeders',
    hsnCode: '8537',
    quantity: 1,
    unitRate: 381355.93,
    isInterstate: false,
  });

  // IWO Form State
  const [iwoForm, setIwoForm] = useState({
    invoiceFlow: 'TAX_INVOICE' as 'TAX_INVOICE' | 'PROFORMA_INVOICE',
    expectedDate: '',
    notes: '',
  });

  // Handle Form Change with Validation Rules
  const handlePhoneChange = (val: string) => {
    const clean = sanitizeDigitsOnly(val, 10);
    setQuoteForm({ ...quoteForm, clientPhone: clean });
    if (clean.length > 0 && clean.length < 10) {
      setValidationErrors((prev) => ({ ...prev, phone: `Must be exactly 10 numerical digits (${clean.length}/10)` }));
    } else {
      setValidationErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const handleGstinChange = (val: string) => {
    const clean = sanitizeUppercaseAlphanumeric(val, 15);
    setQuoteForm({ ...quoteForm, clientGstin: clean });
    if (clean.length > 0) {
      const gstinCheck = validateGSTIN(clean);
      if (!gstinCheck.isValid) {
        setValidationErrors((prev) => ({ ...prev, gstin: gstinCheck.error }));
      } else {
        setValidationErrors((prev) => ({ ...prev, gstin: undefined }));
      }
    } else {
      setValidationErrors((prev) => ({ ...prev, gstin: undefined }));
    }
  };

  // Submit New Quotation
  const handleCreateQuotation = (e: React.FormEvent) => {
    e.preventDefault();

    // Enforce Field Nature Rules
    const phoneCheck = validateMobile(quoteForm.clientPhone);
    if (!phoneCheck.isValid) {
      alert(`Mobile Rule Error: ${phoneCheck.error}`);
      return;
    }

    if (quoteForm.clientGstin) {
      const gstinCheck = validateGSTIN(quoteForm.clientGstin);
      if (!gstinCheck.isValid) {
        alert(`GST Rule Error: ${gstinCheck.error}`);
        return;
      }
    }

    const subtotal = Number(quoteForm.unitRate) * Number(quoteForm.quantity);
    const cgstAmount = quoteForm.isInterstate ? 0 : subtotal * 0.09;
    const sgstAmount = quoteForm.isInterstate ? 0 : subtotal * 0.09;
    const igstAmount = quoteForm.isInterstate ? subtotal * 0.18 : 0;
    const grandTotal = subtotal + cgstAmount + sgstAmount + igstAmount;

    const newQ = {
      id: `qt-${Date.now().toString().slice(-4)}`,
      quotationNumber: `ELC/QTN/2026-27/${String(quotations.length + 43).padStart(4, '0')}`,
      status: quoteForm.enquiryType === EnquiryType.MAINTENANCE_AND_SERVICE
        ? 'PENDING_SERVICE_MANAGER_APPROVAL'
        : 'PENDING_SALES_MANAGER_APPROVAL',
      enquiryType: quoteForm.enquiryType,
      customerName: quoteForm.customerName,
      contactPerson: quoteForm.contactPerson,
      clientEmail: quoteForm.clientEmail,
      clientPhone: phoneCheck.cleanValue,
      clientGstin: quoteForm.clientGstin,
      siteAddress: quoteForm.siteAddress,
      subject: quoteForm.subject,
      date: new Date().toISOString().split('T')[0],
      validityDays: quoteForm.validityDays,
      deliveryPeriod: quoteForm.deliveryPeriod,
      paymentTerms: quoteForm.paymentTerms,
      scopeOfSupply: quoteForm.scopeOfSupply,
      items: [
        {
          itemNo: 1,
          description: quoteForm.itemDescription,
          hsnCode: quoteForm.hsnCode,
          quantity: quoteForm.quantity,
          uom: 'Nos',
          unitRate: Number(quoteForm.unitRate),
          amount: subtotal,
        },
      ],
      subtotal,
      cgstAmount,
      sgstAmount,
      igstAmount,
      grandTotal,
      approvedBy: null,
      internalWorkOrderCreated: false,
    };

    setQuotations([newQ, ...quotations]);
    setShowCreateModal(false);
  };

  // Manager Approves Quotation
  const handleManagerApprove = (id: string) => {
    setQuotations(
      quotations.map((q) =>
        q.id === id
          ? {
              ...q,
              status: 'APPROVED',
              approvedBy:
                q.enquiryType === EnquiryType.MAINTENANCE_AND_SERVICE
                  ? 'Karthikeyan M (Service Manager)'
                  : 'Rajesh Nathan (Sales Manager)',
            }
          : q,
      ),
    );
  };

  // Client Approves Quotation
  const handleClientApprove = (id: string) => {
    setQuotations(
      quotations.map((q) => (q.id === id ? { ...q, status: 'CLIENT_APPROVED' } : q)),
    );
  };

  // Create Internal Work Order
  const handleCreateIWO = () => {
    if (!selectedQuotationForIwo) return;
    setQuotations(
      quotations.map((q) =>
        q.id === selectedQuotationForIwo.id
          ? { ...q, internalWorkOrderCreated: true, iwoFlow: iwoForm.invoiceFlow }
          : q,
      ),
    );
    setShowIwoModal(false);
    alert(
      `✓ Internal Work Order created successfully under [${iwoForm.invoiceFlow.replace('_', ' ')} Path] and routed to Service Coordinator!`,
    );
  };

  return (
    <RoleGuard moduleId="sales">
      <div className="space-y-6">
      {/* Module Title Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-sky-600 text-xs font-semibold uppercase tracking-wider">
            <span>Module 2: Sales & Quotations</span>
            <span>•</span>
            <span>Aligned with QUOTATION_FORMAT.pdf</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            Quotation Management & Manager Approval Workflow
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Generates standard PDF quotations matching the ElectCare official submittal with strict field validation rules.
          </p>
        </div>

        {/* Persona Switcher */}
        <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200 text-xs">
          <span className="text-[11px] font-semibold text-slate-500 pl-2">Role:</span>
          {[
            { role: Role.SALES_USER, label: 'Sales User' },
            { role: Role.SALES_MANAGER, label: 'Sales Manager' },
            { role: Role.SERVICE_MANAGER, label: 'Service Manager' },
          ].map((r) => (
            <button
              key={r.role}
              onClick={() => setActiveRole(r.role)}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                activeRole === r.role
                  ? 'bg-sky-600 text-white shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between">
        <div className="text-xs font-bold text-slate-700">
          Quotations Register ({quotations.length})
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>+ Create Quotation</span>
        </button>
      </div>

      {/* Quotation List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
        {quotations.map((q) => {
          const isServiceManager = activeRole === Role.SERVICE_MANAGER;
          const isSalesManager = activeRole === Role.SALES_MANAGER;
          const canApprove =
            (q.status === 'PENDING_SERVICE_MANAGER_APPROVAL' && isServiceManager) ||
            (q.status === 'PENDING_SALES_MANAGER_APPROVAL' && isSalesManager);

          return (
            <div key={q.id} className="p-5 hover:bg-slate-50 transition-colors space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-slate-600">
                      {q.quotationNumber}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        q.status === 'APPROVED' || q.status === 'CLIENT_APPROVED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {q.status.replace(/_/g, ' ')}
                    </span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {q.enquiryType.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">{q.subject}</h3>
                  <div className="text-xs text-slate-500">
                    Client: <strong className="text-slate-800">{q.customerName}</strong> ({q.contactPerson}) • Phone: <strong className="font-mono">{q.clientPhone}</strong>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider">
                    Total Value (incl. GST)
                  </span>
                  <div className="text-lg font-bold text-slate-900 font-mono">
                    ₹{q.grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </div>
                </div>
              </div>

              {/* Status and Action Ribbon */}
              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                {/* Status Indicator */}
                <div className="flex items-center space-x-2 text-slate-500">
                  {q.approvedBy ? (
                    <div className="flex items-center space-x-1.5 text-emerald-700 font-semibold">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Approved by: {q.approvedBy}</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-1.5 text-amber-700">
                      <Clock className="w-4 h-4 text-amber-600" />
                      <span>
                        Awaiting{' '}
                        {q.enquiryType === EnquiryType.MAINTENANCE_AND_SERVICE
                          ? 'Service Manager Approval'
                          : 'Sales Manager Approval'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Workflow Buttons */}
                <div className="flex items-center space-x-2">
                  {/* View Printable Document */}
                  <button
                    onClick={() => {
                      setSelectedQuotationForPreview(q);
                      setShowPreviewModal(true);
                    }}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>View Official PDF</span>
                  </button>

                  {/* Manager Approval Action */}
                  {canApprove && (
                    <button
                      onClick={() => handleManagerApprove(q.id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1 transition-all"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Review & Approve</span>
                    </button>
                  )}

                  {/* Client Approval Action */}
                  {q.status === 'APPROVED' && (
                    <button
                      onClick={() => handleClientApprove(q.id)}
                      className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1 transition-all"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Record Client Approval</span>
                    </button>
                  )}

                  {/* Create Internal Work Order Action */}
                  {q.status === 'CLIENT_APPROVED' && !q.internalWorkOrderCreated && (
                    <button
                      onClick={() => {
                        setSelectedQuotationForIwo(q);
                        setShowIwoModal(true);
                      }}
                      className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all"
                    >
                      <span>Create Internal Work Order</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {q.internalWorkOrderCreated && (
                    <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200 flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Internal Work Order Dispatched</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL 1: CREATE QUOTATION WITH STRICT FIELD RULES */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Create New Quotation</h3>
                <p className="text-[11px] text-slate-500">Strict field validation rules enforced</p>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-slate-700 text-lg leading-none"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateQuotation} className="space-y-4 text-xs">
              {/* Customer & Contact Info */}
              <div className="space-y-2">
                <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider">
                  Client & Contact Information
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Customer / Company Name</label>
                    <input
                      value={quoteForm.customerName}
                      onChange={(e) => setQuoteForm({ ...quoteForm, customerName: e.target.value })}
                      required
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Kind Attention (Contact Person)</label>
                    <input
                      value={quoteForm.contactPerson}
                      onChange={(e) => setQuoteForm({ ...quoteForm, contactPerson: e.target.value })}
                      required
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Strict Rule: Mobile No. 10 Numerical Digits Only */}
                  <div>
                    <label className="font-semibold text-slate-700 flex items-center justify-between mb-1">
                      <span>Mobile Number (10 Digits Only) *</span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {quoteForm.clientPhone.length}/10
                      </span>
                    </label>
                    <input
                      value={quoteForm.clientPhone}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      placeholder="e.g. 9845012345"
                      required
                      maxLength={10}
                      className={`w-full px-3 py-1.5 border rounded-lg font-mono ${
                        validationErrors.phone ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'
                      }`}
                    />
                    {validationErrors.phone && (
                      <span className="text-[10px] text-rose-600 block mt-0.5">{validationErrors.phone}</span>
                    )}
                  </div>

                  {/* Strict Rule: GSTIN 15 Characters Exact Format */}
                  <div>
                    <label className="font-semibold text-slate-700 flex items-center justify-between mb-1">
                      <span>GSTIN (Exact 15 Chars)</span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {quoteForm.clientGstin.length}/15
                      </span>
                    </label>
                    <input
                      value={quoteForm.clientGstin}
                      onChange={(e) => handleGstinChange(e.target.value)}
                      placeholder="e.g. 29AAACD1234F1Z9"
                      maxLength={15}
                      className={`w-full px-3 py-1.5 border rounded-lg font-mono uppercase ${
                        validationErrors.gstin ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'
                      }`}
                    />
                    {validationErrors.gstin && (
                      <span className="text-[10px] text-rose-600 block mt-0.5">{validationErrors.gstin}</span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Email</label>
                    <input
                      value={quoteForm.clientEmail}
                      onChange={(e) => setQuoteForm({ ...quoteForm, clientEmail: e.target.value })}
                      type="email"
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Enquiry Type</label>
                    <select
                      value={quoteForm.enquiryType}
                      onChange={(e) => setQuoteForm({ ...quoteForm, enquiryType: e.target.value as EnquiryType })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg bg-white"
                    >
                      <option value={EnquiryType.MAINTENANCE_AND_SERVICE}>Maintenance & Service (Service Mgr Approval)</option>
                      <option value={EnquiryType.NEW_PANEL_MANUFACTURING}>New Panel Manufacturing (Sales Mgr Approval)</option>
                      <option value={EnquiryType.SPARES_SUPPLY}>Spares Supply (Sales Mgr Approval)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Site / Billing Address</label>
                  <input
                    value={quoteForm.siteAddress}
                    onChange={(e) => setQuoteForm({ ...quoteForm, siteAddress: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              {/* Price Schedule Line Item */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider">
                  Product / Service Price Schedule
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Subject / Title</label>
                  <input
                    value={quoteForm.subject}
                    onChange={(e) => setQuoteForm({ ...quoteForm, subject: e.target.value })}
                    required
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Item Description & Specification</label>
                  <textarea
                    value={quoteForm.itemDescription}
                    onChange={(e) => setQuoteForm({ ...quoteForm, itemDescription: e.target.value })}
                    rows={2}
                    required
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">HSN/SAC Code</label>
                    <input
                      value={quoteForm.hsnCode}
                      onChange={(e) => setQuoteForm({ ...quoteForm, hsnCode: e.target.value })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Quantity</label>
                    <input
                      type="number"
                      value={quoteForm.quantity}
                      onChange={(e) => setQuoteForm({ ...quoteForm, quantity: Number(e.target.value) })}
                      min={1}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Unit Rate (₹ Excl. GST)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={quoteForm.unitRate}
                      onChange={(e) => setQuoteForm({ ...quoteForm, unitRate: Number(e.target.value) })}
                      required
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg font-mono"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-1">
                  <input
                    type="checkbox"
                    id="isInterstate"
                    checked={quoteForm.isInterstate}
                    onChange={(e) => setQuoteForm({ ...quoteForm, isInterstate: e.target.checked })}
                    className="rounded text-sky-600 focus:ring-sky-500"
                  />
                  <label htmlFor="isInterstate" className="text-slate-700 text-xs font-medium cursor-pointer">
                    Interstate Supply (Charge 18% IGST instead of 9% CGST + 9% SGST)
                  </label>
                </div>
              </div>

              {/* Terms and Scope */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Delivery Period</label>
                    <input
                      value={quoteForm.deliveryPeriod}
                      onChange={(e) => setQuoteForm({ ...quoteForm, deliveryPeriod: e.target.value })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Payment Terms</label>
                    <input
                      value={quoteForm.paymentTerms}
                      onChange={(e) => setQuoteForm({ ...quoteForm, paymentTerms: e.target.value })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* Form Buttons */}
              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-semibold shadow-sm"
                >
                  Create Quotation & Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: INTERNAL WORK ORDER (TAX INVOICE FLOW VS PROFORMA INVOICE FLOW) */}
      {showIwoModal && selectedQuotationForIwo && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Create Internal Work Order (IWO)</h3>
                <p className="text-[11px] text-slate-500">
                  Customer: {selectedQuotationForIwo.customerName}
                </p>
              </div>
              <button
                onClick={() => setShowIwoModal(false)}
                className="text-slate-400 hover:text-slate-700 text-lg leading-none"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Select Flow: Tax Invoice (Page 2) or Proforma Invoice (Page 3) */}
              <div>
                <label className="font-bold text-slate-800 block mb-1.5">
                  Select Workflow Routing Path (As per attached workflow)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setIwoForm({ ...iwoForm, invoiceFlow: 'TAX_INVOICE' })}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      iwoForm.invoiceFlow === 'TAX_INVOICE'
                        ? 'border-sky-600 bg-sky-50 text-sky-950 ring-2 ring-sky-600/20'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-bold text-xs text-sky-900">2. Tax Invoice Path</div>
                    <div className="text-[10px] text-slate-500 mt-1">
                      Maintenance Visit first → Service Report → Tax Invoice → Client
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIwoForm({ ...iwoForm, invoiceFlow: 'PROFORMA_INVOICE' })}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      iwoForm.invoiceFlow === 'PROFORMA_INVOICE'
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-600/20'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-bold text-xs text-indigo-900">3. Proforma Invoice Path</div>
                    <div className="text-[10px] text-slate-500 mt-1">
                      Proforma Invoice first → Payment Entry → Maintenance Visit → Service Report
                    </div>
                  </button>
                </div>
              </div>

              {/* Flexible Non-Mandatory Inputs per user guidance */}
              <div className="space-y-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-700">
                  Optional Planning Details (Non-mandatory)
                </div>

                <div>
                  <label className="text-[11px] text-slate-600 block mb-1">Target Site Visit Date</label>
                  <input
                    type="date"
                    value={iwoForm.expectedDate}
                    onChange={(e) => setIwoForm({ ...iwoForm, expectedDate: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg bg-white"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-600 block mb-1">Special Coordination Instructions</label>
                  <textarea
                    rows={2}
                    value={iwoForm.notes}
                    onChange={(e) => setIwoForm({ ...iwoForm, notes: e.target.value })}
                    placeholder="e.g. Ensure service engineer carries harmonic analyzer..."
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg bg-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowIwoModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateIWO}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold shadow-sm flex items-center space-x-1.5"
                >
                  <span>Dispatch IWO to Service Coordinator</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DOCUMENT PREVIEW MODAL (QUOTATION_FORMAT.pdf from Google Drive) */}
      {showPreviewModal && selectedQuotationForPreview && (
        <QuotationDocument
          data={selectedQuotationForPreview}
          onClose={() => setShowPreviewModal(false)}
        />
      )}
      </div>
    </RoleGuard>
  );
}
