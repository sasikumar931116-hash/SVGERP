'use client';

import React from 'react';
import { Printer } from 'lucide-react';

interface PurchaseOrderDocumentProps {
  data: any;
  onClose?: () => void;
}

export function PurchaseOrderDocument({ data, onClose }: PurchaseOrderDocumentProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-900/60 fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col">
        {/* Top Control Bar */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between sticky top-0 z-10 print:hidden">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-xs tracking-wider uppercase text-sky-400">
              Purchase Order Document
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-xs text-slate-300 font-mono">{data.poNumber}</span>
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

        {/* Printable PO (Conforms exactly to Drive's PURCHASE_ORDER_FORMAT.pdf) */}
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
              <p className="text-[10px] text-slate-500 mt-1 max-w-md">
                # 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Dharmapuri District / Krishnagiri region, Tamil Nadu, India
              </p>
            </div>
            <div className="text-right">
              <span className="inline-block bg-slate-900 text-white px-3 py-1 font-bold text-xs uppercase tracking-wider rounded">
                PURCHASE ORDER
              </span>
              <div className="text-[11px] font-mono font-bold text-slate-700 mt-2">
                PO No: {data.poNumber}
              </div>
              <div className="text-[10px] text-slate-500">Date: {data.poDate || data.createdAt?.split('T')[0]}</div>
            </div>
          </div>

          {/* Vendor Details & Shipping Details Box */}
          <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Vendor / Supplier
              </span>
              <strong className="text-xs text-slate-900 block mt-0.5">{data.vendorName}</strong>
              <div className="text-[11px] text-slate-600 mt-0.5 whitespace-pre-line">
                {data.vendorAddress || 'Schneider Electric India Pvt Ltd, Industrial Hub, Chennai'}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                GSTIN: <span className="font-mono font-semibold text-slate-800">{data.vendorGstin}</span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Quotation Reference
              </span>
              <div className="text-xs font-semibold text-slate-900 mt-0.5">
                Ref No: <span className="font-mono">{data.supplierQuoteRef || 'SCH-QTN-2026-9921'}</span>
              </div>
              <div className="text-[11px] text-slate-500">Quote Date: {data.supplierQuoteDate || '2026-07-22'}</div>
              <div className="text-[11px] text-slate-700 font-semibold mt-2">
                Dispatch / Delivery To:
              </div>
              <div className="text-[10px] text-slate-500">
                Electcare Works, # 1/22 Perumal Kovil Street, Barur, Tamil Nadu
              </div>
            </div>
          </div>

          {/* PO Introductory Greeting (Word for Word from Drive's PO Format) */}
          <div className="space-y-2 text-[11px] text-slate-700 leading-relaxed">
            <p><strong>Dear Sir/Madam,</strong></p>
            <p>
              Greetings from <strong>FQ Electcare Global Solutions Private Limited</strong>.
            </p>
            <p>
              With reference to your quotation/proposal dated <strong>{data.supplierQuoteDate || '22.07.2026'}</strong> regarding the supply of <strong>{data.subject || 'Switchgear & VFD Materials'}</strong>, we are pleased to issue our Purchase Order for the required materials as per the mutually agreed specifications, terms, and conditions.
            </p>
            <p className="font-semibold text-slate-800">
              The purchase order includes the following:
            </p>
            <ul className="list-disc pl-5 space-y-0.5 text-slate-600">
              <li>Product Description and Quantity</li>
              <li>Price and Commercial Terms</li>
              <li>Terms and Conditions of Purchase</li>
              <li>Delivery Schedule</li>
              <li>Scope of Supply</li>
            </ul>
          </div>

          {/* Products & Quantity Table */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1">
              Product Description & Price Schedule
            </div>

            <table className="w-full text-left border-collapse border border-slate-300 text-[11px]">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-300">
                  <th className="p-2 border-r border-slate-300 w-12 text-center">S.No</th>
                  <th className="p-2 border-r border-slate-300">Item Description & Specifications</th>
                  <th className="p-2 border-r border-slate-300 w-16 text-center">Part Code</th>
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
                    <td className="p-2 border-r border-slate-200 text-center font-mono">{item.partCode || 'ELC-ACB-01'}</td>
                    <td className="p-2 border-r border-slate-200 text-center font-semibold">{item.quantity}</td>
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
                  <span>Subtotal:</span>
                  <span className="font-mono font-semibold">
                    ₹{Number(data.subtotal).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                {data.taxAmount > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>GST (18%):</span>
                    <span className="font-mono">
                      ₹{Number(data.taxAmount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-slate-900 font-extrabold text-sm border-t-2 border-slate-900 pt-1.5">
                  <span>Total PO Value (INR):</span>
                  <span className="font-mono text-sky-800">
                    ₹{Number(data.grandTotal).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Terms & Conditions of Purchase */}
          <div className="space-y-1.5 pt-2">
            <div className="font-bold text-xs text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1">
              Terms & Conditions of Purchase
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-[11px] text-slate-700">
              <div>• <strong>Price Basis:</strong> {data.priceBasis || 'F.O.R. Barur Destination / Inclusive of Freight'}</div>
              <div>• <strong>Payment Terms:</strong> {data.paymentTerms || '30% Advance against PI, 70% against GRN Inward'}</div>
              <div>• <strong>Delivery Schedule:</strong> {data.deliverySchedule || 'Within 10 working days from PO confirmation'}</div>
              <div>• <strong>Inward Inspection:</strong> Materials subject to QC verification at factory premises</div>
              <div>• <strong>Warranty:</strong> Manufacturer standard replacement warranty against defects</div>
              <div>• <strong>Documentation:</strong> Test Certificates, Warranty Cards & Tax Invoice with E-Way Bill mandatory</div>
            </div>
          </div>

          {/* Acknowledgment & Signatory Block (Word for Word from Drive's Format) */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <p className="text-[10px] text-slate-500">
              Kindly acknowledge receipt of this Purchase Order and confirm the delivery schedule at the earliest for our records and further coordination. We look forward to your continued support and assure you of a long-term mutually beneficial business relationship.
            </p>

            <div className="flex justify-between items-end pt-2">
              <div className="border border-slate-200 p-2.5 rounded-lg text-[10px] text-slate-500 w-64">
                <strong>Supplier Acknowledgment:</strong><br />
                Signature & Company Seal: _______________<br />
                Confirmed Delivery Date: _______________
              </div>

              <div className="text-right space-y-1">
                <div className="text-[11px] text-slate-700">Yours Sincerely,</div>
                <div className="text-xs font-bold text-slate-900">
                  For FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED
                </div>
                <div className="pt-6">
                  <div className="font-extrabold text-xs text-slate-900">Venugopal S, CEO</div>
                  <div className="text-[10px] text-slate-500">Mobile: +91 88707 19804 / +91 63827 92780</div>
                  <div className="text-[10px] text-slate-500">Email: venugopal@svgelectric.com / svgelectric@gmail.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
