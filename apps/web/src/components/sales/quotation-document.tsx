'use client';

import React from 'react';
import { Printer, Download, CheckCircle2, ShieldCheck } from 'lucide-react';

interface QuotationDocumentProps {
  data: any;
  onClose?: () => void;
}

export function QuotationDocument({ data, onClose }: QuotationDocumentProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-900/60 fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col">
        {/* Top Control Bar (Non-printable) */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between sticky top-0 z-10 print:hidden">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-xs tracking-wider uppercase text-sky-400">
              Document Preview
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-xs text-slate-300 font-mono">{data.quotationNumber}</span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium transition-all"
              >
                Close
              </button>
            )}
          </div>
        </div>

        {/* Printable Area (Conforms exactly to Drive's QUOTATION_FORMAT.pdf) */}
        <div className="p-8 md:p-12 text-slate-900 font-sans text-xs space-y-6 print:p-0 print:text-black">
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-start">
            <div>
              <h1 className="text-lg font-extrabold tracking-wide text-slate-900 uppercase">
                FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED
              </h1>
              <p className="text-[11px] text-sky-700 font-semibold italic mt-0.5">
                Excellent Solution & Service Provider for Electrical & Automation Systems
              </p>
              <p className="text-[10px] text-slate-500 mt-1">
                # 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Dharmapuri District / Krishnagiri region, Tamil Nadu, India
              </p>
            </div>
            <div className="text-right">
              <span className="inline-block bg-slate-900 text-white px-3 py-1 font-bold text-xs uppercase tracking-wider rounded">
                QUOTATION
              </span>
              <div className="text-[11px] font-mono font-bold text-slate-700 mt-2">
                Ref: {data.quotationNumber}
              </div>
              <div className="text-[10px] text-slate-500">Date: {data.date}</div>
            </div>
          </div>

          {/* Customer Details Box */}
          <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                To / Customer Details
              </span>
              <strong className="text-xs text-slate-900 block mt-0.5">{data.customerName}</strong>
              <div className="text-[11px] text-slate-600 mt-0.5 whitespace-pre-line">
                {data.siteAddress || 'Davangere Plant Site, Karnataka'}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                GSTIN: <span className="font-mono font-semibold text-slate-800">{data.clientGstin}</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Kind Attention
              </span>
              <strong className="text-xs text-slate-900 block mt-0.5">{data.contactPerson}</strong>
              <div className="text-[11px] text-slate-600">Mobile: +91 {data.clientPhone}</div>
              <div className="text-[11px] text-slate-600">Email: {data.clientEmail}</div>
            </div>
          </div>

          {/* Cover Letter Body (Word for Word from Drive's Quotation Format) */}
          <div className="space-y-2 text-[11px] text-slate-700 leading-relaxed">
            <p><strong>Dear Sir/Madam,</strong></p>
            <p>
              Greetings from <strong>FQ Electcare Global Solutions Private Limited</strong>.
            </p>
            <p>
              We sincerely appreciate your enquiry regarding the subject matter: <strong>{data.subject}</strong>.
              With reference to the same, we are pleased to submit our lowest offer for the proposed
              materials / service for your kind review and consideration.
            </p>
            <p className="font-semibold text-slate-800">
              Our offer has been structured as per the following:
            </p>
            <ul className="list-disc pl-5 space-y-0.5 text-slate-600">
              <li>Product Technical Description with Price Schedule</li>
              <li>Terms and Conditions of Contract</li>
              <li>Scope of Supply</li>
            </ul>
          </div>

          {/* Section 1: Price Schedule Table */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1">
              1. Product Technical Description with Price Schedule
            </div>

            <table className="w-full text-left border-collapse border border-slate-300 text-[11px]">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-300">
                  <th className="p-2 border-r border-slate-300 w-12 text-center">S.No</th>
                  <th className="p-2 border-r border-slate-300">Description of Materials / Service Scope</th>
                  <th className="p-2 border-r border-slate-300 w-16 text-center">HSN/SAC</th>
                  <th className="p-2 border-r border-slate-300 w-14 text-center">Qty</th>
                  <th className="p-2 border-r border-slate-300 w-16 text-center">UOM</th>
                  <th className="p-2 border-r border-slate-300 w-24 text-right">Unit Rate (₹)</th>
                  <th className="p-2 w-28 text-right">Total Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {data.items && data.items.map((item: any, idx: number) => (
                  <tr key={idx} className="border-b border-slate-200">
                    <td className="p-2 border-r border-slate-200 text-center font-mono">{idx + 1}</td>
                    <td className="p-2 border-r border-slate-200 font-medium text-slate-900">
                      {item.description}
                    </td>
                    <td className="p-2 border-r border-slate-200 text-center font-mono">{item.hsnCode || '9987'}</td>
                    <td className="p-2 border-r border-slate-200 text-center">{item.quantity}</td>
                    <td className="p-2 border-r border-slate-200 text-center">{item.uom || 'Nos'}</td>
                    <td className="p-2 border-r border-slate-200 text-right font-mono">
                      {Number(item.unitRate).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-2 text-right font-mono font-semibold">
                      {Number(item.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Calculations Summary */}
            <div className="flex justify-end pt-2">
              <div className="w-72 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal Amount:</span>
                  <span className="font-mono font-semibold">
                    ₹{Number(data.subtotal).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                {data.cgstAmount > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>CGST (9%):</span>
                    <span className="font-mono">
                      ₹{Number(data.cgstAmount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                )}
                {data.sgstAmount > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>SGST (9%):</span>
                    <span className="font-mono">
                      ₹{Number(data.sgstAmount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                )}
                {data.igstAmount > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>IGST (18%):</span>
                    <span className="font-mono">
                      ₹{Number(data.igstAmount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-slate-900 font-extrabold text-sm border-t-2 border-slate-900 pt-1.5">
                  <span>Grand Total (INR):</span>
                  <span className="font-mono text-sky-800">
                    ₹{Number(data.grandTotal).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Terms and Conditions */}
          <div className="space-y-1.5 pt-2">
            <div className="font-bold text-xs text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1">
              2. Terms and Conditions of Contract
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-[11px] text-slate-700">
              <div>• <strong>Price Basis:</strong> Ex-works Coimbatore / Freight extra as applicable</div>
              <div>• <strong>GST:</strong> 18% extra as applicable at time of invoicing</div>
              <div>• <strong>Payment Terms:</strong> {data.paymentTerms}</div>
              <div>• <strong>Delivery Schedule:</strong> {data.deliveryPeriod}</div>
              <div>• <strong>Offer Validity:</strong> {data.validityDays} Days from date of offer</div>
              <div>• <strong>Warranty:</strong> 12 Months against manufacturing defects</div>
            </div>
          </div>

          {/* Section 3: Scope of Supply */}
          <div className="space-y-1.5">
            <div className="font-bold text-xs text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1">
              3. Scope of Supply
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {data.scopeOfSupply}
            </p>
          </div>

          {/* Signatory Block (Word for Word from Drive's Format) */}
          <div className="pt-6 border-t border-slate-200 flex justify-between items-end">
            <div className="text-[10px] text-slate-500 max-w-sm">
              We look forward to establishing a long-term business association and assure you of our commitment to quality and timely support always.
            </div>

            <div className="text-right space-y-1">
              <div className="text-[11px] text-slate-700">Yours Sincerely,</div>
              <div className="text-xs font-bold text-slate-900">
                For FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED
              </div>
              <div className="pt-6">
                <div className="font-extrabold text-xs text-slate-900">Venugopal S, CEO</div>
                <div className="text-[10px] text-slate-500">Mobile: +91 88707 19804 / +91 63827 92780 | Email: venugopal@svgelectric.com / svgelectric@gmail.com</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
