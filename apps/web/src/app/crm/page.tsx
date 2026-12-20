'use client';

import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  ArrowRight,
  CheckCircle2,
  Clock,
  Building,
  ShieldCheck,
  AlertCircle,
  FileText,
  Wrench,
  Cpu,
  Layers,
  ChevronRight,
  Filter,
} from 'lucide-react';
import {
  Role,
  LeadStage,
  EnquiryType,
  OpportunityStage,
  FinanceVerificationStatus,
  validateMobile,
  validateGSTIN,
  validatePAN,
  validateBankAccount,
  validateIFSC,
} from '@electcare/shared-types';
import { sanitizeDigitsOnly, sanitizeUppercaseAlphanumeric } from '@/lib/validations';
import { RoleGuard } from '@/components/auth/role-guard';

export default function CrmPage() {
  const [activeTab, setActiveTab] = useState<'LEADS' | 'OPPORTUNITIES' | 'CUSTOMERS'>('LEADS');
  const [activeRole, setActiveRole] = useState<Role>(Role.SALES_USER);

  // Leads State
  const [leads, setLeads] = useState([
    {
      id: 'lead-001',
      leadNumber: 'ELC-LD-2026-0001',
      clientName: 'K. Rajendran (Plant Head)',
      companyName: 'Shri Ram Mills & Spinning Ltd',
      phone: '+91 98765 11223',
      email: 'plant@shriramtextiles.com',
      locationCity: 'Coimbatore',
      source: 'Direct Phone Inquiry',
      stage: LeadStage.CONTACTED,
      estimatedValue: 145000,
      notes: 'Customer urgently needs 75kW VFD annual maintenance service and breakdown inspection.',
    },
    {
      id: 'lead-002',
      leadNumber: 'ELC-LD-2026-0002',
      clientName: 'N. Mohan (Chief Engineer)',
      companyName: 'Apex Steels & Forgings',
      phone: '+91 98440 99881',
      email: 'mohan@apexsteels.in',
      locationCity: 'Salem',
      source: 'Website Intake Form',
      stage: LeadStage.NEW_LEAD,
      estimatedValue: 450000,
      notes: 'Requested enquiry for PCC 1600A Panel with Schneider ACB incomer.',
    },
  ]);

  // Opportunities State
  const [opportunities, setOpportunities] = useState([
    {
      id: 'opp-001',
      opportunityNumber: 'ELC-OPP-2026-0001',
      title: 'Annual Service & VFD Drive Tuning for Davangere Sugar Mill',
      enquiryType: EnquiryType.MAINTENANCE_AND_SERVICE,
      stage: OpportunityStage.ENQUIRY_SPEC_CAPTURED,
      estimatedValue: 85000,
      customerName: 'Davangere Sugar Company Limited',
      natureOfWork: 'Service & Maintenance',
      vfdModel: 'Schneider ATV630 90kW / ABB ACS880',
      siteLocation: 'Davangere Plant Site',
      assignedUser: 'Suresh Kumar (Sales User)',
    },
  ]);

  // Customers State with Finance Verification
  const [customers, setCustomers] = useState([
    {
      id: 'cust-001',
      customerCode: 'CUST-0001',
      companyName: 'Davangere Sugar Company Limited',
      contactPerson: 'Mr. Srinivassolapuri [DGM] / Mr. S.B. Dhananjaya',
      phone: '+91 98450 12345',
      gstin: '29AAACD1234F1Z9',
      pan: 'AAACD1234F',
      bankName: 'State Bank of India',
      bankAccountNo: '30998877665',
      bankIfsc: 'SBIN0004123',
      bankBranch: 'Davangere Main',
      financeVerificationStatus: FinanceVerificationStatus.VERIFIED,
      verifiedBy: 'Srinivasan R (Finance User)',
    },
    {
      id: 'cust-002',
      customerCode: 'CUST-0002',
      companyName: 'Shri Ram Mills & Spinning Ltd',
      contactPerson: 'K. Rajendran',
      phone: '+91 98765 11223',
      gstin: '33AAECS5544K1Z1',
      pan: 'AAECS5544K',
      bankName: 'Canara Bank',
      bankAccountNo: '112233445566',
      bankIfsc: 'CNRB0001234',
      bankBranch: 'Coimbatore Town',
      financeVerificationStatus: FinanceVerificationStatus.PENDING_VERIFICATION,
      verifiedBy: null,
    },
  ]);

  // Modals
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const [showConvertModal, setShowConvertModal] = useState(false);
  const [selectedLeadForConvert, setSelectedLeadForConvert] = useState<any>(null);

  // Conversion Form State
  const [convertForm, setConvertForm] = useState({
    enquiryType: EnquiryType.MAINTENANCE_AND_SERVICE,
    title: '',
    vfdModel: 'Schneider ATV630 90kW',
    natureOfWork: 'Service & Maintenance',
    estimatedValue: 120000,
  });

  // Handle Create Lead
  const handleCreateLead = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newLead = {
      id: `lead-${Date.now().toString().slice(-4)}`,
      leadNumber: `ELC-LD-2026-${String(leads.length + 1).padStart(4, '0')}`,
      clientName: formData.get('clientName') as string,
      companyName: formData.get('companyName') as string,
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      locationCity: formData.get('locationCity') as string,
      source: formData.get('source') as string,
      stage: LeadStage.NEW_LEAD,
      estimatedValue: Number(formData.get('estimatedValue')) || 0,
      notes: formData.get('notes') as string,
    };
    setLeads([newLead, ...leads]);
    setShowAddLeadModal(false);
  };

  // Handle Convert Lead -> Opportunity (Workflow Step 2 & 3)
  const handleConvertLead = () => {
    if (!selectedLeadForConvert) return;

    // Advance Lead
    setLeads(
      leads.map((l) =>
        l.id === selectedLeadForConvert.id
          ? { ...l, stage: LeadStage.CONVERTED_TO_OPPORTUNITY }
          : l,
      ),
    );

    // Create Opportunity
    const newOpp = {
      id: `opp-${Date.now().toString().slice(-4)}`,
      opportunityNumber: `ELC-OPP-2026-${String(opportunities.length + 1).padStart(4, '0')}`,
      title: convertForm.title || `Opportunity for ${selectedLeadForConvert.companyName || selectedLeadForConvert.clientName}`,
      enquiryType: convertForm.enquiryType,
      stage: OpportunityStage.ENQUIRY_SPEC_CAPTURED,
      estimatedValue: convertForm.estimatedValue,
      customerName: selectedLeadForConvert.companyName || selectedLeadForConvert.clientName,
      natureOfWork: convertForm.natureOfWork,
      vfdModel: convertForm.vfdModel,
      siteLocation: selectedLeadForConvert.locationCity || 'Coimbatore Site',
      assignedUser: 'Suresh Kumar (Sales User)',
    };

    setOpportunities([newOpp, ...opportunities]);
    setShowConvertModal(false);
    setActiveTab('OPPORTUNITIES');
  };

  // Handle Finance Verification
  const handleVerifyCustomer = (customerId: string) => {
    setCustomers(
      customers.map((c) =>
        c.id === customerId
          ? {
              ...c,
              financeVerificationStatus: FinanceVerificationStatus.VERIFIED,
              verifiedBy: 'Srinivasan R (Finance User)',
            }
          : c,
      ),
    );
  };

  return (
    <RoleGuard moduleId="crm">
      <div className="space-y-6">
      {/* Workflow Navigation Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center space-x-2 text-sky-600 text-xs font-semibold uppercase tracking-wider">
              <span>Standard CRM Module</span>
              <span>•</span>
              <span>Common Sales & Service Approval Flow</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
              Lead Intake & Technical Opportunity Management
            </h1>
          </div>

          {/* Persona Switcher for Testing */}
          <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200 text-xs">
            <span className="text-[11px] font-semibold text-slate-500 pl-2">Simulate Role:</span>
            {[
              { role: Role.SALES_USER, label: 'Sales User' },
              { role: Role.FINANCE_USER, label: 'Finance User' },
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

        {/* Visual Workflow Steps (As per attached PDF) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 pt-2 border-t border-slate-100 text-xs">
          <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl flex items-center space-x-2.5">
            <div className="w-6 h-6 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-[11px]">
              1
            </div>
            <div>
              <div className="font-bold text-sky-900">Create Lead</div>
              <div className="text-[10px] text-sky-700">Sales User</div>
            </div>
          </div>

          <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl flex items-center space-x-2.5">
            <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-[11px]">
              2
            </div>
            <div>
              <div className="font-bold text-indigo-900">Convert Lead</div>
              <div className="text-[10px] text-indigo-700">Lead → Opportunity</div>
            </div>
          </div>

          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center space-x-2.5">
            <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[11px]">
              3
            </div>
            <div>
              <div className="font-bold text-emerald-900">Select Enquiry Type</div>
              <div className="text-[10px] text-emerald-700">Maintenance & Service</div>
            </div>
          </div>

          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center space-x-2.5">
            <div className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-[11px]">
              4
            </div>
            <div>
              <div className="font-bold text-amber-900">Create Quotation</div>
              <div className="text-[10px] text-amber-700">Service Mgr Approval</div>
            </div>
          </div>

          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center space-x-2.5">
            <div className="w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-[11px]">
              5
            </div>
            <div>
              <div className="font-bold text-rose-900">Finance Verification</div>
              <div className="text-[10px] text-rose-700">Verify Bank & GST</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Bar & Action Button */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveTab('LEADS')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'LEADS'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Leads Management ({leads.length})
          </button>
          <button
            onClick={() => setActiveTab('OPPORTUNITIES')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'OPPORTUNITIES'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Opportunities & Enquiries ({opportunities.length})
          </button>
          <button
            onClick={() => setActiveTab('CUSTOMERS')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'CUSTOMERS'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Customer Directory & Finance Verification ({customers.length})
          </button>
        </div>

        {activeTab === 'LEADS' && activeRole === Role.SALES_USER && (
          <button
            onClick={() => setShowAddLeadModal(true)}
            className="px-3.5 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Create New Lead</span>
          </button>
        )}
      </div>

      {/* TAB 1: LEADS MANAGEMENT */}
      {activeTab === 'LEADS' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="divide-y divide-slate-100">
            {leads.map((lead) => (
              <div
                key={lead.id}
                className="p-5 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-xs font-bold text-slate-500">
                      {lead.leadNumber}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        lead.stage === LeadStage.CONVERTED_TO_OPPORTUNITY
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-sky-100 text-sky-800'
                      }`}
                    >
                      {lead.stage.replace(/_/g, ' ')}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">
                      Source: {lead.source}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">
                    {lead.companyName || lead.clientName}
                  </h3>
                  <p className="text-xs text-slate-600">{lead.notes}</p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                    <span>Contact: <strong>{lead.clientName}</strong></span>
                    <span>Phone: <strong>{lead.phone}</strong></span>
                    <span>Location: <strong>{lead.locationCity}</strong></span>
                    <span>Est. Value: <strong className="text-emerald-700">₹{lead.estimatedValue.toLocaleString('en-IN')}</strong></span>
                  </div>
                </div>

                {/* Convert Lead -> Opportunity Action (Workflow Step 2) */}
                <div className="flex items-center space-x-3">
                  {lead.stage !== LeadStage.CONVERTED_TO_OPPORTUNITY ? (
                    <button
                      onClick={() => {
                        setSelectedLeadForConvert(lead);
                        setConvertForm({
                          ...convertForm,
                          title: `Service Inquiry for ${lead.companyName || lead.clientName}`,
                          estimatedValue: lead.estimatedValue,
                        });
                        setShowConvertModal(true);
                      }}
                      className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-sm flex items-center space-x-1.5 transition-all"
                    >
                      <span>Convert Lead → Opportunity</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-600 flex items-center space-x-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Opportunity Generated</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: OPPORTUNITIES & ENQUIRIES */}
      {activeTab === 'OPPORTUNITIES' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="text-xs font-bold text-slate-700">
              Active Opportunities & Technical Enquiries
            </div>
            <div className="text-xs text-slate-500">
              Filtered by Enquiry Type: <strong className="text-slate-800">Maintenance & Service</strong>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {opportunities.map((opp) => (
              <div key={opp.id} className="p-5 hover:bg-slate-50 transition-colors space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold text-slate-500">
                        {opp.opportunityNumber}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center space-x-1">
                        <Wrench className="w-3 h-3" />
                        <span>Enquiry Type: {opp.enquiryType.replace(/_/g, ' ')}</span>
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        Stage: {opp.stage.replace(/_/g, ' ')}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{opp.title}</h3>
                    <p className="text-xs text-slate-500">Customer: <strong className="text-slate-800">{opp.customerName}</strong></p>
                  </div>

                  {/* Workflow Action: Create Quotation */}
                  <div className="flex items-center space-x-3">
                    <a
                      href={`/sales?opportunityId=${opp.id}`}
                      className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Create Quotation (Workflow Step 4)</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Technical Specifications Card (Matches Site Service Report Layout) */}
                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-[11px] text-slate-400 block">Nature of Work</span>
                    <strong className="text-slate-800">{opp.natureOfWork}</strong>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block">System Drive / VFD Model</span>
                    <strong className="text-slate-800">{opp.vfdModel}</strong>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block">Site Location</span>
                    <strong className="text-slate-800">{opp.siteLocation}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOMER DIRECTORY & FINANCE VERIFICATION */}
      {activeTab === 'CUSTOMERS' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-800">
                Customer Master & Bank Details Verification
              </h3>
              <p className="text-[11px] text-slate-500">
                Finance User must verify Bank & GST details before Internal Work Order or Sales Order creation.
              </p>
            </div>
            {activeRole !== Role.FINANCE_USER && (
              <span className="text-[11px] bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-md font-medium">
                Switch to <strong>Finance User</strong> role above to execute verification
              </span>
            )}
          </div>

          <div className="divide-y divide-slate-100">
            {customers.map((c) => {
              const isVerified = c.financeVerificationStatus === FinanceVerificationStatus.VERIFIED;
              return (
                <div
                  key={c.id}
                  className="p-5 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center space-x-3">
                      <span className="font-mono text-xs font-bold text-slate-500">
                        {c.customerCode}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900">{c.companyName}</h4>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center space-x-1 ${
                          isVerified
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : 'bg-amber-100 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {isVerified ? (
                          <>
                            <ShieldCheck className="w-3 h-3" />
                            <span>Verified by Finance</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-3 h-3" />
                            <span>Pending Finance Verification</span>
                          </>
                        )}
                      </span>
                    </div>

                    {/* Tax & Banking Details */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-50/70 p-3 rounded-lg border border-slate-200">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase">GSTIN</span>
                        <div className="font-mono font-semibold text-slate-800">{c.gstin}</div>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase">PAN</span>
                        <div className="font-mono font-semibold text-slate-800">{c.pan}</div>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase">Bank Name</span>
                        <div className="font-semibold text-slate-800">{c.bankName}</div>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase">A/C No & IFSC</span>
                        <div className="font-mono font-semibold text-slate-800">
                          {c.bankAccountNo} ({c.bankIfsc})
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Finance Action Button */}
                  <div className="flex flex-col items-end justify-center">
                    {!isVerified ? (
                      activeRole === Role.FINANCE_USER ? (
                        <button
                          onClick={() => handleVerifyCustomer(c.id)}
                          className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg shadow-sm flex items-center space-x-1.5 transition-all"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>Verify Customer Details</span>
                        </button>
                      ) : (
                        <span className="text-[11px] text-amber-700 font-medium">
                          Awaiting Finance Approval
                        </span>
                      )
                    ) : (
                      <span className="text-xs text-slate-500 flex items-center space-x-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Ready for Work Order</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL 1: CREATE LEAD */}
      {showAddLeadModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-900">Create New Sales Lead</h3>
              <button
                onClick={() => setShowAddLeadModal(false)}
                className="text-slate-400 hover:text-slate-700 text-lg leading-none"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Company Name</label>
                <input
                  name="companyName"
                  required
                  placeholder="e.g. Textool Technologies Ltd"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Contact Person</label>
                  <input
                    name="clientName"
                    required
                    placeholder="e.g. Mr. R. Anand"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Phone Number</label>
                  <input
                    name="phone"
                    required
                    placeholder="+91 98..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Email</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="contact@company.com"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">City / Location</label>
                  <input
                    name="locationCity"
                    placeholder="e.g. Coimbatore"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Inquiry Source</label>
                  <select
                    name="source"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/20 bg-white"
                  >
                    <option value="Direct Call">Direct Phone Call</option>
                    <option value="Website Form">Website Form</option>
                    <option value="Indiamart">Indiamart</option>
                    <option value="Referral">Client Referral</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Estimated Value (₹)</label>
                  <input
                    name="estimatedValue"
                    type="number"
                    placeholder="e.g. 150000"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Requirement Notes</label>
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="Customer requirements, panel type, drive breakdown details..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                ></textarea>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddLeadModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-semibold shadow-sm"
                >
                  Create Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: CONVERT LEAD TO OPPORTUNITY (Steps 2 & 3: Select Enquiry Type) */}
      {showConvertModal && selectedLeadForConvert && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-sm text-slate-900">
                  Convert Lead to Opportunity (Workflow Steps 2 & 3)
                </h3>
                <p className="text-[11px] text-slate-500">
                  Select Enquiry Type & capture technical parameters for {selectedLeadForConvert.companyName || selectedLeadForConvert.clientName}
                </p>
              </div>
              <button
                onClick={() => setShowConvertModal(false)}
                className="text-slate-400 hover:text-slate-700 text-lg leading-none"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* ENQUIRY TYPE SELECTION (As mandated by Workflow Step 3) */}
              <div>
                <label className="font-bold text-slate-800 block mb-1.5">
                  Select Enquiry Type (Workflow Step 3)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    {
                      type: EnquiryType.MAINTENANCE_AND_SERVICE,
                      label: 'Maintenance & Service',
                      desc: 'Service, breakdown, AMC',
                      icon: Wrench,
                    },
                    {
                      type: EnquiryType.NEW_PANEL_MANUFACTURING,
                      label: 'New Panel Supply',
                      desc: 'PCC, MCC, APFC, VFD',
                      icon: Layers,
                    },
                    {
                      type: EnquiryType.SPARES_SUPPLY,
                      label: 'Spares Supply',
                      desc: 'Switchgear & VFD cards',
                      icon: Cpu,
                    },
                  ].map((item) => {
                    const isSelected = convertForm.enquiryType === item.type;
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.type}
                        type="button"
                        onClick={() => setConvertForm({ ...convertForm, enquiryType: item.type })}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'border-sky-600 bg-sky-50/70 text-sky-900 ring-2 ring-sky-600/20'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className={`w-4 h-4 mb-1.5 ${isSelected ? 'text-sky-600' : 'text-slate-400'}`} />
                        <div className="font-bold text-[11px]">{item.label}</div>
                        <div className="text-[10px] text-slate-500">{item.desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Specifics for Maintenance & Service */}
              {convertForm.enquiryType === EnquiryType.MAINTENANCE_AND_SERVICE && (
                <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div className="font-bold text-slate-800 text-xs">
                    Maintenance & Service Specifications (Site Service Report Alignment)
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold text-slate-600 block mb-1">Nature of Work</label>
                      <select
                        value={convertForm.natureOfWork}
                        onChange={(e) => setConvertForm({ ...convertForm, natureOfWork: e.target.value })}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg bg-white"
                      >
                        <option value="Service & Maintenance">Service & Maintenance</option>
                        <option value="Commissioning">Commissioning</option>
                        <option value="AMC">Annual Maintenance Contract (AMC)</option>
                        <option value="Emergency Breakdown">Emergency Breakdown</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-semibold text-slate-600 block mb-1">System Drive / VFD Model</label>
                      <input
                        value={convertForm.vfdModel}
                        onChange={(e) => setConvertForm({ ...convertForm, vfdModel: e.target.value })}
                        placeholder="e.g. Schneider ATV630 90kW"
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold text-slate-600 block mb-1">Estimated Service Value (₹)</label>
                    <input
                      type="number"
                      value={convertForm.estimatedValue}
                      onChange={(e) => setConvertForm({ ...convertForm, estimatedValue: Number(e.target.value) })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowConvertModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConvertLead}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold shadow-sm flex items-center space-x-1.5"
                >
                  <span>Create Opportunity & Dispatch To-Do</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </RoleGuard>
  );
}
