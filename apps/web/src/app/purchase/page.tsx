'use client';

import React, { useState } from 'react';
import {
  ShoppingCart,
  Plus,
  CheckCircle2,
  Clock,
  Printer,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Building,
  TrendingDown,
  FileText,
  AlertCircle,
  Truck,
  CreditCard,
  UserCheck,
} from 'lucide-react';
import { Role, validateMobile, validateGSTIN, validateIFSC } from '@electcare/shared-types';
import { sanitizeDigitsOnly, sanitizeUppercaseAlphanumeric } from '@/lib/validations';
import { PurchaseOrderDocument } from '@/components/purchase/purchase-order-document';
import { RoleGuard } from '@/components/auth/role-guard';

export default function PurchasePage() {
  const [activeTab, setActiveTab] = useState<'REQUESTS' | 'ANALYSIS' | 'ORDERS' | 'SUPPLIERS'>('ANALYSIS');
  const [activeRole, setActiveRole] = useState<Role>(Role.PURCHASE_USER);

  // Modals
  const [showRaiseMrModal, setShowRaiseMrModal] = useState(false);
  const [showSupplierModal, setShowSupplierModal] = useState(false);
  const [showPoPreviewModal, setShowPoPreviewModal] = useState(false);
  const [selectedPoForPreview, setSelectedPoForPreview] = useState<any>(null);

  // Material Requests State (Step 1-3)
  const [materialRequests, setMaterialRequests] = useState([
    {
      id: 'mr-001',
      mrNumber: 'ELC-MR-2026-0001',
      raisedByRole: Role.SERVICE_COORDINATOR,
      raisedByName: 'Anitha Sekar (Service Coordinator)',
      reason: 'Urgent breakdown requirement for Davangere Sugar Mill (VFD Control Card & Fan)',
      requiredDate: '2026-07-28',
      status: 'QUOTATION_ANALYSIS_PREPARED',
      itemsCount: 2,
    },
    {
      id: 'mr-002',
      mrNumber: 'ELC-MR-2026-0002',
      raisedByRole: Role.INVENTORY_USER,
      raisedByName: 'Ramesh Chandran (Inventory User)',
      reason: 'Low stock threshold alert for 400A MCCB 50kA Switchgear units',
      requiredDate: '2026-08-05',
      status: 'PENDING_SUPPLIER_QUOTES',
      itemsCount: 4,
    },
  ]);

  // Quotation Analysis State (Step 7-9: L1, L2, L3)
  const [analyses, setAnalyses] = useState([
    {
      id: 'qa-001',
      qaNumber: 'ELC-QA-2026-0001',
      mrNumber: 'ELC-MR-2026-0001',
      materialDescription: 'Control Motherboard Card for 90kW VFD Drive (ATV630) & Cooling Fans',
      status: 'SUBMITTED_FOR_MD_APPROVAL',
      submittedBy: 'Muthusamy P (Purchase Manager)',
      quotes: [
        {
          rank: 'L1',
          vendorName: 'Schneider Electric India Private Limited',
          quotedTotal: 48500.00,
          leadTime: '5 Working Days',
          paymentTerms: '30% Advance, 70% against PI',
          remarks: 'Authorized distributor stock in Chennai. Immediate dispatch.',
        },
        {
          rank: 'L2',
          vendorName: 'Larsen & Toubro Limited (L&T Switchgear)',
          quotedTotal: 52000.00,
          leadTime: '8 Working Days',
          paymentTerms: '30 Days Net Credit',
          remarks: 'Standard factory dispatch.',
        },
        {
          rank: 'L3',
          vendorName: 'ABB India Limited (Drive Automation)',
          quotedTotal: 58500.00,
          leadTime: '14 Working Days',
          paymentTerms: '20% Advance',
          remarks: 'Dispatched from Peenya, Bengaluru.',
        },
      ],
      mdApproved: false,
      mdRemarks: null,
      poGenerated: false,
    },
  ]);

  // Purchase Orders State (Step 10-14)
  const [purchaseOrders, setPurchaseOrders] = useState([
    {
      id: 'po-001',
      poNumber: 'ELC/PO/2026-27/0089',
      poDate: '2026-07-22',
      vendorName: 'Schneider Electric India Private Limited',
      vendorGstin: '33AAACS1234F1Z4',
      vendorAddress: 'Industrial Corridor, Sriperumbudur, Tamil Nadu - 602105',
      supplierQuoteRef: 'SCH-QTN-2026-9921',
      supplierQuoteDate: '2026-07-22',
      subject: 'Supply of VFD Spares (Control Card & Cooling Fan)',
      priceBasis: 'F.O.R. Barur Destination / Inclusive of Freight',
      paymentTerms: '30% Advance against PI, 70% against GRN Inward',
      deliverySchedule: 'Within 5 working days from PO confirmation',
      items: [
        {
          itemNo: 1,
          description: 'Control Motherboard Card for 90kW VFD Drive (ATV630)',
          partCode: 'ELC-VFD-CARD-09',
          quantity: 1,
          uom: 'Nos',
          unitRate: 35000.00,
          amount: 35000.00,
        },
        {
          itemNo: 2,
          description: 'Internal Cooling Fan Assembly 230V AC (Frame 4)',
          partCode: 'ELC-FAN-415',
          quantity: 2,
          uom: 'Nos',
          unitRate: 6750.00,
          amount: 13500.00,
        },
      ],
      subtotal: 48500.00,
      taxAmount: 8730.00, // 18% GST
      grandTotal: 57230.00,
      advanceRequested: false,
      grnCompleted: false,
      finalPaymentRequested: false,
    },
  ]);

  // Suppliers Directory State
  const [suppliers, setSuppliers] = useState([
    {
      id: 'vend-001',
      vendorCode: 'VEND-0001',
      name: 'Schneider Electric India Private Limited',
      contactPerson: 'Mr. Vivek Sharma',
      phone: '9840112233',
      email: 'orders.south@se.com',
      gstin: '33AAACS1234F1Z4',
      pan: 'AAACS1234F',
      bankName: 'HDFC Bank',
      bankAccountNo: '50200012345678',
      bankIfsc: 'HDFC0000123',
      address: 'Industrial Corridor, Sriperumbudur, Tamil Nadu',
    },
    {
      id: 'vend-002',
      vendorCode: 'VEND-0002',
      name: 'Larsen & Toubro Limited (L&T Switchgear)',
      contactPerson: 'Mr. R. Sundar',
      phone: '9841099881',
      email: 'switchgear.sales@ltts.com',
      gstin: '33AAACL1234F1Z8',
      pan: 'AAACL1234F',
      bankName: 'State Bank of India',
      bankAccountNo: '109922334455',
      bankIfsc: 'SBIN0001234',
      address: 'Mount Poonamallee Road, Manapakkam, Chennai',
    },
  ]);

  // Raise MR Form State
  const [mrForm, setMrForm] = useState({
    raisedByRole: Role.INVENTORY_USER,
    raisedByName: 'Ramesh Chandran (Inventory User)',
    reason: 'Monthly stock replenishment for copper busbars and ACB terminals',
    requiredDate: '2026-08-10',
    itemDescription: 'EC Grade Electrolytic Copper Flat Busbar 50x10mm',
    quantity: 150,
    uom: 'Kg',
  });

  // Supplier Form State with Validation
  const [supplierForm, setSupplierForm] = useState({
    name: '',
    contactPerson: '',
    phone: '',
    email: '',
    gstin: '',
    pan: '',
    bankName: '',
    bankAccountNo: '',
    bankIfsc: '',
    address: '',
  });
  const [supplierErrors, setSupplierErrors] = useState<{ phone?: string; gstin?: string; ifsc?: string }>({});

  // MD Approves Quotation Analysis (Workflow Step 9)
  const handleMdApproveAnalysis = (qaId: string) => {
    setAnalyses(
      analyses.map((a) =>
        a.id === qaId
          ? {
              ...a,
              status: 'MD_APPROVED',
              mdApproved: true,
              mdRemarks: 'Approved L1 Supplier. Proceed with formal PO issuance.',
            }
          : a,
      ),
    );
    alert('✓ MD Approval Recorded! Purchase User has been instructed to generate PO for L1 Supplier.');
  };

  // Purchase User Raises PO for Approved Analysis (Workflow Step 10)
  const handleRaisePoFromAnalysis = (qa: any) => {
    const l1 = qa.quotes[0];
    const subtotal = l1.quotedTotal;
    const taxAmount = subtotal * 0.18;
    const grandTotal = subtotal + taxAmount;

    const newPO = {
      id: `po-${Date.now().toString().slice(-4)}`,
      poNumber: `ELC/PO/2026-27/${String(purchaseOrders.length + 90).padStart(4, '0')}`,
      poDate: new Date().toISOString().split('T')[0],
      vendorName: l1.vendorName,
      vendorGstin: '33AAACS1234F1Z4',
      vendorAddress: 'Authorized Industrial Stockist Hub, Tamil Nadu',
      supplierQuoteRef: `QTN-REF-${qa.qaNumber}`,
      supplierQuoteDate: new Date().toISOString().split('T')[0],
      subject: qa.materialDescription,
      priceBasis: 'F.O.R. Barur Destination / Inclusive of Freight',
      paymentTerms: l1.paymentTerms,
      deliverySchedule: l1.leadTime,
      items: [
        {
          itemNo: 1,
          description: qa.materialDescription,
          partCode: 'ELC-PART-01',
          quantity: 1,
          uom: 'Nos',
          unitRate: subtotal,
          amount: subtotal,
        },
      ],
      subtotal,
      taxAmount,
      grandTotal,
      advanceRequested: false,
      grnCompleted: false,
      finalPaymentRequested: false,
    };

    setPurchaseOrders([newPO, ...purchaseOrders]);
    setAnalyses(analyses.map((a) => (a.id === qa.id ? { ...a, poGenerated: true } : a)));
    setActiveTab('ORDERS');
    alert(`✓ Purchase Order ${newPO.poNumber} created and ready to send to ${newPO.vendorName}!`);
  };

  // Step 12: Request Advance Payment from Accounts User
  const handleRequestAdvance = (poId: string) => {
    setPurchaseOrders(
      purchaseOrders.map((po) =>
        po.id === poId ? { ...po, advanceRequested: true } : po,
      ),
    );
    alert('✓ 30% Advance Payment request dispatched to Accounts User (Deepa Sundaram) against Proforma Invoice!');
  };

  // Step 13: Inward GRN with QC Inspection (Inventory User)
  const handleRecordGrn = (poId: string) => {
    setPurchaseOrders(
      purchaseOrders.map((po) =>
        po.id === poId ? { ...po, grnCompleted: true, grnNumber: 'ELC-GRN-2026-0042' } : po,
      ),
    );
    alert('✓ Material Received & Verified by QC! GRN #ELC-GRN-2026-0042 generated and stock updated.');
  };

  // Handle New Supplier Registration with Validations
  const handleSupplierPhoneChange = (val: string) => {
    const clean = sanitizeDigitsOnly(val, 10);
    setSupplierForm({ ...supplierForm, phone: clean });
    if (clean.length > 0 && clean.length < 10) {
      setSupplierErrors((prev) => ({ ...prev, phone: `Must be exactly 10 digits (${clean.length}/10)` }));
    } else {
      setSupplierErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const handleSupplierGstinChange = (val: string) => {
    const clean = sanitizeUppercaseAlphanumeric(val, 15);
    setSupplierForm({ ...supplierForm, gstin: clean });
    if (clean.length > 0) {
      const gstinCheck = validateGSTIN(clean);
      if (!gstinCheck.isValid) {
        setSupplierErrors((prev) => ({ ...prev, gstin: gstinCheck.error }));
      } else {
        setSupplierErrors((prev) => ({ ...prev, gstin: undefined }));
        // Auto-populate derived PAN
        if (gstinCheck.derivedPAN) {
          setSupplierForm((prev) => ({ ...prev, gstin: clean, pan: gstinCheck.derivedPAN || prev.pan }));
        }
      }
    } else {
      setSupplierErrors((prev) => ({ ...prev, gstin: undefined }));
    }
  };

  const handleRegisterSupplierSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneCheck = validateMobile(supplierForm.phone);
    if (!phoneCheck.isValid) {
      alert(`Mobile Error: ${phoneCheck.error}`);
      return;
    }
    const gstinCheck = validateGSTIN(supplierForm.gstin);
    if (!gstinCheck.isValid) {
      alert(`GSTIN Error: ${gstinCheck.error}`);
      return;
    }

    const newSupplier = {
      id: `vend-${Date.now().toString().slice(-4)}`,
      vendorCode: `VEND-${String(suppliers.length + 1).padStart(4, '0')}`,
      name: supplierForm.name,
      contactPerson: supplierForm.contactPerson,
      phone: phoneCheck.cleanValue,
      email: supplierForm.email,
      gstin: gstinCheck.cleanValue,
      pan: gstinCheck.derivedPAN || supplierForm.pan,
      bankName: supplierForm.bankName,
      bankAccountNo: supplierForm.bankAccountNo,
      bankIfsc: supplierForm.bankIfsc.toUpperCase(),
      address: supplierForm.address,
    };

    setSuppliers([...suppliers, newSupplier]);
    setShowSupplierModal(false);
    alert(`✓ Supplier ${newSupplier.name} registered with unique code ${newSupplier.vendorCode}!`);
  };

  return (
    <RoleGuard moduleId="purchase">
      <div className="space-y-6">
      {/* Module Title Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-sky-600 text-xs font-semibold uppercase tracking-wider">
            <span>Module 3: Purchase Process Workflow</span>
            <span>•</span>
            <span>Quotation Analysis (L1/L2/L3) & MD Approval</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            Procurement, Vendor Management & Purchase Orders
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Governs Material Requests, Supplier RFQs, Comparative L1/L2/L3 Quotation Analysis, MD approval, and PURCHASE_ORDER_FORMAT.pdf.
          </p>
        </div>

        {/* Persona Switcher */}
        <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200 text-xs">
          <span className="text-[11px] font-semibold text-slate-500 pl-2">Simulate Role:</span>
          {[
            { role: Role.PURCHASE_USER, label: 'Purchase User' },
            { role: Role.PURCHASE_MANAGER, label: 'Purchase Mgr' },
            { role: Role.MD, label: 'MD (Venugopal S)' },
            { role: Role.INVENTORY_USER, label: 'Inventory User' },
            { role: Role.ACCOUNTS_USER, label: 'Accounts User' },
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

      {/* Visual Workflow Steps (As per attached PDF) */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-xs">
        <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider mb-2.5">
          Purchase Process 14-Stage Execution Pipeline
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          <div className="p-2.5 bg-sky-50 border border-sky-200 rounded-lg">
            <div className="font-bold text-sky-900">1. Raise MR</div>
            <div className="text-[10px] text-sky-700">Store / Coord</div>
          </div>
          <div className="p-2.5 bg-indigo-50 border border-indigo-200 rounded-lg">
            <div className="font-bold text-indigo-900">2-6. Supplier RFQs</div>
            <div className="text-[10px] text-indigo-700">Receive Quotes</div>
          </div>
          <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="font-bold text-amber-900">7. L1/L2/L3 Analysis</div>
            <div className="text-[10px] text-amber-700">Purchase Mgr</div>
          </div>
          <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg">
            <div className="font-bold text-rose-900">8-9. MD Approval</div>
            <div className="text-[10px] text-rose-700">Venugopal S, CEO</div>
          </div>
          <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg">
            <div className="font-bold text-emerald-900">10-12. Issue PO & PI</div>
            <div className="text-[10px] text-emerald-700">Advance to Supplier</div>
          </div>
          <div className="p-2.5 bg-purple-50 border border-purple-200 rounded-lg">
            <div className="font-bold text-purple-900">13-14. GRN & Tax Inv</div>
            <div className="text-[10px] text-purple-700">QC & Final Pay</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveTab('ANALYSIS')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'ANALYSIS'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Quotation Analysis (L1/L2/L3) ({analyses.length})
          </button>
          <button
            onClick={() => setActiveTab('ORDERS')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'ORDERS'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Purchase Orders Register ({purchaseOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('REQUESTS')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'REQUESTS'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Material Requests ({materialRequests.length})
          </button>
          <button
            onClick={() => setActiveTab('SUPPLIERS')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'SUPPLIERS'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Supplier Directory ({suppliers.length})
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowRaiseMrModal(true)}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Raise Material Request</span>
          </button>

          <button
            onClick={() => setShowSupplierModal(true)}
            className="px-3.5 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all"
          >
            <Building className="w-3.5 h-3.5" />
            <span>+ New Supplier Registration</span>
          </button>
        </div>
      </div>

      {/* TAB 1: QUOTATION ANALYSIS (L1, L2, L3) & MD APPROVAL */}
      {activeTab === 'ANALYSIS' && (
        <div className="space-y-4">
          {analyses.map((qa) => {
            const isMdRole = activeRole === Role.MD;
            const isPurchaseUser = activeRole === Role.PURCHASE_USER;

            return (
              <div
                key={qa.id}
                className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold text-slate-500">{qa.qaNumber}</span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        Ref MR: {qa.mrNumber}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                          qa.mdApproved
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : 'bg-amber-100 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {qa.mdApproved ? 'MD Approved' : 'Awaiting MD Approval'}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mt-1">{qa.materialDescription}</h3>
                    <p className="text-xs text-slate-500">Prepared & Submitted by: <strong>{qa.submittedBy}</strong></p>
                  </div>

                  {/* MD Approval Action / Raise PO Action */}
                  <div className="flex items-center space-x-3">
                    {!qa.mdApproved && isMdRole && (
                      <button
                        onClick={() => handleMdApproveAnalysis(qa.id)}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow-sm flex items-center space-x-1.5 transition-all"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>MD: Approve L1 Quotation</span>
                      </button>
                    )}

                    {qa.mdApproved && !qa.poGenerated && (
                      <button
                        onClick={() => handleRaisePoFromAnalysis(qa)}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-sm flex items-center space-x-1.5 transition-all"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>Raise PO for L1 Supplier</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {qa.poGenerated && (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 flex items-center space-x-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Purchase Order Generated</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Comparative Statement Table (L1, L2, L3) */}
                <div>
                  <div className="font-bold text-xs text-slate-800 mb-2 flex items-center space-x-2">
                    <TrendingDown className="w-4 h-4 text-emerald-600" />
                    <span>Commercial Comparison & Landed Cost Matrix</span>
                  </div>

                  <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                          <th className="p-3 w-16 text-center">Rank</th>
                          <th className="p-3">Supplier / Vendor</th>
                          <th className="p-3 text-right">Quoted Total (₹)</th>
                          <th className="p-3">Delivery Lead Time</th>
                          <th className="p-3">Payment Terms</th>
                          <th className="p-3">Evaluation Remarks</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {qa.quotes.map((q, idx) => (
                          <tr
                            key={idx}
                            className={q.rank === 'L1' ? 'bg-emerald-50/50 font-medium' : 'hover:bg-slate-50'}
                          >
                            <td className="p-3 text-center">
                              <span
                                className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                                  q.rank === 'L1'
                                    ? 'bg-emerald-600 text-white shadow-sm'
                                    : 'bg-slate-200 text-slate-700'
                                }`}
                              >
                                {q.rank}
                              </span>
                            </td>
                            <td className="p-3 font-semibold text-slate-900">
                              {q.vendorName}
                              {q.rank === 'L1' && (
                                <span className="ml-2 text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">
                                  Recommended
                                </span>
                              )}
                            </td>
                            <td className="p-3 text-right font-mono font-bold text-slate-900">
                              ₹{q.quotedTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                            </td>
                            <td className="p-3 text-slate-700">{q.leadTime}</td>
                            <td className="p-3 text-slate-700">{q.paymentTerms}</td>
                            <td className="p-3 text-slate-500 text-[11px]">{q.remarks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: PURCHASE ORDERS REGISTER */}
      {activeTab === 'ORDERS' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
          {purchaseOrders.map((po) => (
            <div key={po.id} className="p-5 hover:bg-slate-50 transition-colors space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-slate-600">{po.poNumber}</span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800">
                      Issued to Supplier
                    </span>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      Ref Quote: {po.supplierQuoteRef}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">{po.subject}</h3>
                  <div className="text-xs text-slate-500">
                    Supplier: <strong className="text-slate-800">{po.vendorName}</strong> • Delivery: <strong className="text-slate-700">{po.deliverySchedule}</strong>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Total PO Value (incl. GST)</span>
                  <div className="text-lg font-bold text-slate-900 font-mono">
                    ₹{po.grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </div>
                </div>
              </div>

              {/* Workflow Actions for Purchase, Accounts, and Inventory */}
              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center space-x-3 text-slate-500">
                  <span>Terms: <strong>{po.paymentTerms}</strong></span>
                  {po.advanceRequested && (
                    <span className="text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      Advance Payment Requested
                    </span>
                  )}
                  {po.grnCompleted && (
                    <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      GRN Inward Accepted
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  {/* View Printable Purchase Order Document */}
                  <button
                    onClick={() => {
                      setSelectedPoForPreview(po);
                      setShowPoPreviewModal(true);
                    }}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>View Official PO (PDF)</span>
                  </button>

                  {/* Step 12: Request Advance Payment from Accounts User */}
                  {!po.advanceRequested && (
                    <button
                      onClick={() => handleRequestAdvance(po.id)}
                      className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1 transition-all"
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Request PI Advance (Accounts)</span>
                    </button>
                  )}

                  {/* Step 13: Inward Material & QC Check (Inventory User) */}
                  {!po.grnCompleted && (
                    <button
                      onClick={() => handleRecordGrn(po.id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1 transition-all"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Record Inward & QC (GRN)</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: MATERIAL REQUESTS */}
      {activeTab === 'REQUESTS' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
          {materialRequests.map((mr) => (
            <div key={mr.id} className="p-5 hover:bg-slate-50 transition-colors flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-xs font-bold text-slate-500">{mr.mrNumber}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
                    {mr.status.replace(/_/g, ' ')}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">
                    Required by: <strong>{mr.requiredDate}</strong>
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900">{mr.reason}</h4>
                <p className="text-[11px] text-slate-500">
                  Raised by: <strong>{mr.raisedByName}</strong> ({mr.raisedByRole}) • Items Count: {mr.itemsCount}
                </p>
              </div>

              <button
                onClick={() => setActiveTab('ANALYSIS')}
                className="px-3 py-1.5 bg-slate-900 hover:bg-sky-600 text-white rounded-lg text-xs font-semibold flex items-center space-x-1 transition-all"
              >
                <span>View Quotation Analysis</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: SUPPLIER DIRECTORY */}
      {activeTab === 'SUPPLIERS' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
          {suppliers.map((s) => (
            <div key={s.id} className="p-5 hover:bg-slate-50 transition-colors space-y-2">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-xs font-bold text-slate-500">{s.vendorCode}</span>
                <h4 className="text-sm font-bold text-slate-900">{s.name}</h4>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Verified Supplier
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">Contact Person</span>
                  <strong className="text-slate-800">{s.contactPerson} (+91 {s.phone})</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">GSTIN / PAN</span>
                  <span className="font-mono font-semibold text-slate-800">{s.gstin}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">Bank Details</span>
                  <span className="text-slate-800">{s.bankName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">Account No & IFSC</span>
                  <span className="font-mono text-slate-800">{s.bankAccountNo} ({s.bankIfsc})</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL 1: RAISE MATERIAL REQUEST (Simulate Store, Sales Coord, Service Coord, Service Center) */}
      {showRaiseMrModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-900">Step 1: Raise Material Request</h3>
              <button
                onClick={() => setShowRaiseMrModal(false)}
                className="text-slate-400 hover:text-slate-700 text-lg leading-none"
              >
                &times;
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const newMR = {
                  id: `mr-${Date.now().toString().slice(-4)}`,
                  mrNumber: `ELC-MR-2026-${String(materialRequests.length + 1).padStart(4, '0')}`,
                  raisedByRole: mrForm.raisedByRole,
                  raisedByName: mrForm.raisedByName,
                  reason: mrForm.reason,
                  requiredDate: mrForm.requiredDate,
                  status: 'PENDING_PURCHASE_REVIEW',
                  itemsCount: 1,
                };
                setMaterialRequests([newMR, ...materialRequests]);
                setShowRaiseMrModal(false);
                alert(`✓ Material Request ${newMR.mrNumber} raised! Purchase User notified on dashboard.`);
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Requester Role (Step 1 Initiator)</label>
                <select
                  value={mrForm.raisedByRole}
                  onChange={(e) => setMrForm({ ...mrForm, raisedByRole: e.target.value as Role })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg bg-white"
                >
                  <option value={Role.INVENTORY_USER}>Inventory / Store User</option>
                  <option value={Role.SALES_COORDINATOR}>Sales Coordinator</option>
                  <option value={Role.SERVICE_COORDINATOR}>Service Coordinator</option>
                  <option value={Role.SERVICE_CENTER_USER}>Service Center User</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Reason / Project Reference</label>
                <textarea
                  rows={2}
                  value={mrForm.reason}
                  onChange={(e) => setMrForm({ ...mrForm, reason: e.target.value })}
                  required
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Required By Date</label>
                  <input
                    type="date"
                    value={mrForm.requiredDate}
                    onChange={(e) => setMrForm({ ...mrForm, requiredDate: e.target.value })}
                    required
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Quantity & UOM</label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      value={mrForm.quantity}
                      onChange={(e) => setMrForm({ ...mrForm, quantity: Number(e.target.value) })}
                      min={1}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                    />
                    <input
                      value={mrForm.uom}
                      onChange={(e) => setMrForm({ ...mrForm, uom: e.target.value })}
                      className="w-20 px-3 py-1.5 border border-slate-200 rounded-lg text-center"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Item Description & Rating</label>
                <input
                  value={mrForm.itemDescription}
                  onChange={(e) => setMrForm({ ...mrForm, itemDescription: e.target.value })}
                  required
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowRaiseMrModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-semibold shadow-sm"
                >
                  Raise Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: NEW SUPPLIER REGISTRATION WITH STRICT FIELD NATURE RULES */}
      {showSupplierModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Step 4: New Supplier Registration</h3>
                <p className="text-[11px] text-slate-500">Enforces 10-digit mobile, 15-char GSTIN & IFSC rules</p>
              </div>
              <button
                onClick={() => setShowSupplierModal(false)}
                className="text-slate-400 hover:text-slate-700 text-lg leading-none"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleRegisterSupplierSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Supplier Company Name *</label>
                <input
                  value={supplierForm.name}
                  onChange={(e) => setSupplierForm({ ...supplierForm, name: e.target.value })}
                  required
                  placeholder="e.g. Havells India Ltd"
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Contact Person *</label>
                  <input
                    value={supplierForm.contactPerson}
                    onChange={(e) => setSupplierForm({ ...supplierForm, contactPerson: e.target.value })}
                    required
                    placeholder="e.g. Mr. K. Sharma"
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 flex items-center justify-between mb-1">
                    <span>Mobile (10 Digits Only) *</span>
                    <span className="text-[10px] text-slate-400 font-mono">{supplierForm.phone.length}/10</span>
                  </label>
                  <input
                    value={supplierForm.phone}
                    onChange={(e) => handleSupplierPhoneChange(e.target.value)}
                    required
                    maxLength={10}
                    placeholder="9840112233"
                    className={`w-full px-3 py-1.5 border rounded-lg font-mono ${
                      supplierErrors.phone ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'
                    }`}
                  />
                  {supplierErrors.phone && (
                    <span className="text-[10px] text-rose-600 block mt-0.5">{supplierErrors.phone}</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 flex items-center justify-between mb-1">
                    <span>GSTIN (Exact 15 Chars) *</span>
                    <span className="text-[10px] text-slate-400 font-mono">{supplierForm.gstin.length}/15</span>
                  </label>
                  <input
                    value={supplierForm.gstin}
                    onChange={(e) => handleSupplierGstinChange(e.target.value)}
                    required
                    maxLength={15}
                    placeholder="33AAACS1234F1Z4"
                    className={`w-full px-3 py-1.5 border rounded-lg font-mono uppercase ${
                      supplierErrors.gstin ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'
                    }`}
                  />
                  {supplierErrors.gstin && (
                    <span className="text-[10px] text-rose-600 block mt-0.5">{supplierErrors.gstin}</span>
                  )}
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">PAN (Auto-Derived)</label>
                  <input
                    value={supplierForm.pan}
                    readOnly
                    placeholder="Auto-derived from GST"
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg bg-slate-50 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Bank Name</label>
                  <input
                    value={supplierForm.bankName}
                    onChange={(e) => setSupplierForm({ ...supplierForm, bankName: e.target.value })}
                    placeholder="HDFC Bank"
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Account No.</label>
                  <input
                    value={supplierForm.bankAccountNo}
                    onChange={(e) => setSupplierForm({ ...supplierForm, bankAccountNo: sanitizeDigitsOnly(e.target.value, 18) })}
                    placeholder="502000..."
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">IFSC Code</label>
                  <input
                    value={supplierForm.bankIfsc}
                    onChange={(e) => setSupplierForm({ ...supplierForm, bankIfsc: sanitizeUppercaseAlphanumeric(e.target.value, 11) })}
                    placeholder="HDFC0000123"
                    maxLength={11}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg font-mono uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Factory / Office Address</label>
                <input
                  value={supplierForm.address}
                  onChange={(e) => setSupplierForm({ ...supplierForm, address: e.target.value })}
                  placeholder="Street, City, State, Pincode"
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowSupplierModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-semibold shadow-sm"
                >
                  Register Supplier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DOCUMENT PREVIEW MODAL (PURCHASE_ORDER_FORMAT.pdf from Google Drive) */}
      {showPoPreviewModal && selectedPoForPreview && (
        <PurchaseOrderDocument
          data={selectedPoForPreview}
          onClose={() => setShowPoPreviewModal(false)}
        />
      )}
      </div>
    </RoleGuard>
  );
}
