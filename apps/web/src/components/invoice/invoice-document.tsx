'use client';

import React from 'react';
import { InvoiceDto, InvoiceType, PaymentStatus } from '@electcare/shared-types';

interface InvoiceDocumentProps {
  invoice: InvoiceDto;
  onPrint?: () => void;
  onClose?: () => void;
}

export function InvoiceDocument({ invoice, onPrint, onClose }: InvoiceDocumentProps) {
  const isTaxInvoice = invoice.invoiceType === InvoiceType.TAX_INVOICE;
  const docTitle = isTaxInvoice ? 'TAX INVOICE' : 'PROFORMA INVOICE';

  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      window.print();
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen py-6 px-4 sm:px-6">
      {/* Top Action Bar (hidden on print) */}
      <div className="max-w-4xl mx-auto mb-4 flex justify-between items-center print:hidden">
        <div className="flex items-center space-x-3">
          <span className="text-sm font-semibold text-slate-700">Official Document Preview:</span>
          <span className="px-2.5 py-1 text-xs font-mono font-bold bg-blue-100 text-blue-900 rounded border border-blue-300">
            {invoice.invoiceNumber}
          </span>
          <span
            className={`px-2 py-0.5 text-xs font-semibold rounded ${
              invoice.paymentStatus === PaymentStatus.PAID
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {invoice.paymentStatus}
          </span>
        </div>
        <div className="flex items-center space-x-3">
          {onClose && (
            <button
              onClick={onClose}
              className="px-4 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50 shadow-sm"
            >
              Back to Console
            </button>
          )}
          <button
            onClick={handlePrint}
            className="px-5 py-1.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded shadow flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>Print {docTitle}</span>
          </button>
        </div>
      </div>

      {/* A4 Printable Document Container */}
      <div className="max-w-4xl mx-auto bg-white border border-slate-400 shadow-md p-6 text-slate-900 text-xs font-sans print:shadow-none print:border-none print:p-0">
        {/* Recipient banner */}
        <div className="flex justify-between items-center text-[10px] text-slate-600 border-b border-slate-300 pb-1 mb-2">
          <span className="italic font-semibold">(ORIGINAL FOR RECIPIENT)</span>
          <span className="font-mono">This is a Computer Generated Document</span>
        </div>

        {/* Company Header */}
        <div className="text-center mb-2">
          <h1 className="text-lg font-black tracking-wider text-blue-950 uppercase font-serif">
            {invoice.companyName}
          </h1>
          <p className="text-[10px] text-slate-700">
            {invoice.companyAddress}
          </p>
          <div className="flex justify-center space-x-6 text-[10px] font-semibold text-slate-800 pt-0.5">
            <span>GSTIN: <strong className="font-mono">{invoice.companyGstin}</strong></span>
            <span>PAN: <strong className="font-mono">{invoice.companyPan}</strong></span>
            <span>CIN: <strong className="font-mono">{invoice.companyCin || 'U31909TZ2024PTC033481'}</strong></span>
            <span>STATE: {invoice.companyState} ({invoice.companyStateCode})</span>
          </div>
          <div className="flex justify-center space-x-4 text-[9px] text-slate-600">
            <span>Phone: +91 88707 19804 / +91 63827 92780</span>
            <span>Email: venugopal@svgelectric.com / svgelectric@gmail.com</span>
          </div>
        </div>

        {/* Title Bar */}
        <div className="bg-slate-900 text-white text-center py-1 font-bold tracking-widest uppercase text-sm mb-2">
          {docTitle}
        </div>

        {/* Top 4-Block Meta Information Grid */}
        <div className="border border-slate-800 grid grid-cols-2 text-[10px] divide-x divide-slate-800 mb-2">
          {/* Left Block 1: Invoice Numbers & Transport */}
          <div className="p-2 space-y-1">
            <div className="grid grid-cols-2">
              <span className="font-bold">Invoice No:</span>
              <span className="font-mono font-bold text-blue-900">{invoice.invoiceNumber}</span>
            </div>
            <div className="grid grid-cols-2">
              <span className="font-bold">Invoice Date:</span>
              <span className="font-mono">{invoice.invoiceDate}</span>
            </div>
            {invoice.proformaInvoiceNo && (
              <>
                <div className="grid grid-cols-2">
                  <span className="font-bold">Proforma Inv No:</span>
                  <span className="font-mono">{invoice.proformaInvoiceNo}</span>
                </div>
                <div className="grid grid-cols-2">
                  <span className="font-bold">Proforma Date:</span>
                  <span className="font-mono">{invoice.proformaInvoiceDate || '-'}</span>
                </div>
              </>
            )}
            <div className="grid grid-cols-2 pt-1 border-t border-slate-200">
              <span className="font-bold">Transport LR No:</span>
              <span>{invoice.transportLrNo || '-'}</span>
            </div>
            <div className="grid grid-cols-2">
              <span className="font-bold">Vehicle No:</span>
              <span className="font-mono uppercase">{invoice.vehicleNo || '-'}</span>
            </div>
            <div className="grid grid-cols-2">
              <span className="font-bold">E-Way Bill No & Date:</span>
              <span>{invoice.eWayBillNo ? `${invoice.eWayBillNo} (${invoice.eWayBillDate})` : 'N/A'}</span>
            </div>
          </div>

          {/* Right Block 2: Orders & Terms */}
          <div className="p-2 space-y-1">
            <div className="grid grid-cols-2">
              <span className="font-bold">Buyer's Order No:</span>
              <span className="font-semibold text-slate-900">{invoice.buyersOrderNo || '-'}</span>
            </div>
            <div className="grid grid-cols-2">
              <span className="font-bold">Order Dated:</span>
              <span>{invoice.buyersOrderDate || '-'}</span>
            </div>
            <div className="grid grid-cols-2">
              <span className="font-bold">Delivery Note & Date:</span>
              <span>{invoice.deliveryNoteNo || '-'} ({invoice.deliveryNoteDate || '-'})</span>
            </div>
            <div className="grid grid-cols-2 pt-1 border-t border-slate-200">
              <span className="font-bold">Mode / Terms of Payment:</span>
              <span className="font-semibold text-blue-950">{invoice.modeOfPayment}</span>
            </div>
            <div className="grid grid-cols-2">
              <span className="font-bold">Freight Charges Type:</span>
              <span>{invoice.freightChargesType || 'To Pay'}</span>
            </div>
            <div className="grid grid-cols-2">
              <span className="font-bold">Terms of Delivery:</span>
              <span>{invoice.termsOfDelivery || 'Door Delivery'}</span>
            </div>
            <div className="grid grid-cols-2">
              <span className="font-bold">Despatch Through & Dest:</span>
              <span>{invoice.despatchThrough || 'Road'} / {invoice.destination || 'Site'}</span>
            </div>
          </div>
        </div>

        {/* Consignee (Ship To) vs Buyer (Bill To) Grid */}
        <div className="border border-slate-800 grid grid-cols-2 text-[10px] divide-x divide-slate-800 mb-2">
          {/* Consignee (Ship To) */}
          <div className="p-2 space-y-0.5">
            <p className="font-bold text-slate-800 uppercase text-[9px] border-b border-slate-200 pb-0.5">
              Consignee (Ship To):
            </p>
            <p className="font-bold text-blue-950 text-xs">{invoice.consigneeName}</p>
            <p className="text-slate-700 whitespace-pre-line text-[9px]">{invoice.consigneeAddress}</p>
            <div className="pt-1 text-[9px] text-slate-800 space-y-0.5">
              <p><span className="font-semibold">GSTIN:</span> <span className="font-mono">{invoice.consigneeGstin || 'URP'}</span></p>
              <p><span className="font-semibold">PAN:</span> <span className="font-mono">{invoice.consigneePan || '-'}</span></p>
              <p><span className="font-semibold">State / Code:</span> {invoice.consigneeState} ({invoice.consigneeStateCode})</p>
            </div>
          </div>

          {/* Buyer (Bill To) */}
          <div className="p-2 space-y-0.5">
            <p className="font-bold text-slate-800 uppercase text-[9px] border-b border-slate-200 pb-0.5">
              Buyer (Bill To / If other than consignee):
            </p>
            <p className="font-bold text-blue-950 text-xs">{invoice.buyerName}</p>
            <p className="text-slate-700 whitespace-pre-line text-[9px]">{invoice.buyerAddress}</p>
            <div className="pt-1 text-[9px] text-slate-800 space-y-0.5">
              <p><span className="font-semibold">GSTIN:</span> <span className="font-mono">{invoice.buyerGstin || 'URP'}</span></p>
              <p><span className="font-semibold">PAN:</span> <span className="font-mono">{invoice.buyerPan || '-'}</span></p>
              <p><span className="font-semibold">State / Code:</span> {invoice.buyerState} ({invoice.buyerStateCode})</p>
            </div>
          </div>
        </div>

        {/* Line Items Table */}
        <table className="w-full border border-slate-800 text-[10px] mb-2 divide-y divide-slate-800">
          <thead className="bg-slate-100 text-slate-800 font-bold uppercase text-[9px]">
            <tr className="divide-x divide-slate-800">
              <th className="p-1 text-center w-10">Sl.No</th>
              <th className="p-1 text-left">Description of Goods / Services</th>
              <th className="p-1 text-center w-20">HSN/SAC</th>
              <th className="p-1 text-center w-12">GST (%)</th>
              <th className="p-1 text-right w-12">Qty</th>
              <th className="p-1 text-center w-12">Unit</th>
              <th className="p-1 text-right w-24">Rate (₹)</th>
              <th className="p-1 text-right w-28">Amount (₹)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {invoice.items.map((row, idx) => (
              <tr key={idx} className="divide-x divide-slate-200">
                <td className="p-1.5 text-center font-mono">{row.itemNo || idx + 1}</td>
                <td className="p-1.5 font-medium text-slate-900">{row.description}</td>
                <td className="p-1.5 text-center font-mono">{row.hsnCode}</td>
                <td className="p-1.5 text-center">{row.gstPct}%</td>
                <td className="p-1.5 text-right font-mono font-bold">{row.quantity}</td>
                <td className="p-1.5 text-center">{row.uom}</td>
                <td className="p-1.5 text-right font-mono">{row.unitRate.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                <td className="p-1.5 text-right font-mono font-bold text-slate-900">{row.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-slate-800 bg-slate-50 font-bold">
            <tr className="divide-x divide-slate-800">
              <td colSpan={7} className="p-1.5 text-right uppercase text-[9px]">Taxable Value (Subtotal):</td>
              <td className="p-1.5 text-right font-mono text-slate-900">
                ₹{invoice.taxableAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </td>
            </tr>
            {invoice.totalCgst > 0 && (
              <tr className="divide-x divide-slate-800 text-[9px]">
                <td colSpan={7} className="p-1 text-right">CGST (Central Tax @ 9%):</td>
                <td className="p-1 text-right font-mono">₹{invoice.totalCgst.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
              </tr>
            )}
            {invoice.totalSgst > 0 && (
              <tr className="divide-x divide-slate-800 text-[9px]">
                <td colSpan={7} className="p-1 text-right">SGST (State Tax @ 9%):</td>
                <td className="p-1 text-right font-mono">₹{invoice.totalSgst.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
              </tr>
            )}
            {invoice.totalIgst > 0 && (
              <tr className="divide-x divide-slate-800 text-[9px]">
                <td colSpan={7} className="p-1 text-right">IGST (Integrated Tax @ 18%):</td>
                <td className="p-1 text-right font-mono">₹{invoice.totalIgst.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
              </tr>
            )}
            <tr className="divide-x divide-slate-800 bg-slate-200 text-xs">
              <td colSpan={7} className="p-1.5 text-right uppercase tracking-wider text-blue-950 font-black">
                Grand Total:
              </td>
              <td className="p-1.5 text-right font-mono font-black text-blue-950 text-sm">
                ₹{invoice.grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </td>
            </tr>
          </tfoot>
        </table>

        {/* HSN / SAC Summary Breakdown */}
        <div className="border border-slate-800 mb-2">
          <div className="bg-slate-100 p-1 font-bold uppercase text-[9px] text-slate-700 border-b border-slate-800">
            HSN / SAC Tax Summary:
          </div>
          <table className="w-full text-[9px] divide-y divide-slate-200">
            <thead className="bg-slate-50 font-semibold text-slate-600">
              <tr className="divide-x divide-slate-200">
                <th className="p-1 text-left">HSN/SAC</th>
                <th className="p-1 text-right">Taxable Value</th>
                <th className="p-1 text-right">Central Tax (CGST)</th>
                <th className="p-1 text-right">State Tax (SGST)</th>
                <th className="p-1 text-right">Integrated Tax (IGST)</th>
                <th className="p-1 text-right">Total Tax Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono">
              {invoice.hsnSummary.map((hsn, idx) => (
                <tr key={idx} className="divide-x divide-slate-200">
                  <td className="p-1 text-left font-bold">{hsn.hsnCode}</td>
                  <td className="p-1 text-right">₹{hsn.taxableValue.toFixed(2)}</td>
                  <td className="p-1 text-right">{hsn.cgstPct}% (₹{hsn.cgstAmount.toFixed(2)})</td>
                  <td className="p-1 text-right">{hsn.sgstPct}% (₹{hsn.sgstAmount.toFixed(2)})</td>
                  <td className="p-1 text-right">{hsn.igstPct}% (₹{hsn.igstAmount.toFixed(2)})</td>
                  <td className="p-1 text-right font-bold">₹{hsn.totalTax.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Amounts in Words */}
        <div className="border border-slate-800 p-2 text-[10px] space-y-1 mb-2">
          <p>
            <span className="font-bold">Tax Amount (In Words): </span>
            <span className="italic text-slate-800">{invoice.taxAmountInWords}</span>
          </p>
          <p>
            <span className="font-bold">Invoice Total (In Words): </span>
            <span className="italic font-bold text-blue-950">{invoice.grandTotalInWords}</span>
          </p>
        </div>

        {/* Company Bank Details & Declaration */}
        <div className="border border-slate-800 grid grid-cols-2 text-[10px] divide-x divide-slate-800 mb-2">
          <div className="p-2 space-y-1">
            <p className="font-bold text-slate-800 uppercase text-[9px] border-b border-slate-200 pb-0.5">
              Company's Bank Details:
            </p>
            <div className="space-y-0.5 font-mono text-[10px]">
              <p><span className="font-sans font-semibold text-slate-700">Bank Name:</span> {invoice.bankDetails.bankName}</p>
              <p><span className="font-sans font-semibold text-slate-700">A/C. No.:</span> <strong className="text-blue-900">{invoice.bankDetails.accountNo}</strong></p>
              <p><span className="font-sans font-semibold text-slate-700">Branch & IFSC:</span> {invoice.bankDetails.branch} & <strong className="text-blue-900">{invoice.bankDetails.ifscCode}</strong></p>
            </div>
          </div>

          <div className="p-2 space-y-1">
            <p className="font-bold text-slate-800 uppercase text-[9px] border-b border-slate-200 pb-0.5">
              Declaration:
            </p>
            <p className="text-[9px] italic text-slate-700 leading-tight">
              We declare that this invoice shows the actual price of the goods / services described and that all particulars are true and correct.
            </p>
          </div>
        </div>

        {/* Signatures Grid */}
        <div className="border border-slate-800 grid grid-cols-4 text-[9px] divide-x divide-slate-800 text-center py-6">
          <div className="p-2 flex flex-col justify-end">
            <p className="border-t border-slate-400 pt-1 font-semibold text-slate-700">Prepared By</p>
          </div>
          <div className="p-2 flex flex-col justify-end">
            <p className="border-t border-slate-400 pt-1 font-semibold text-slate-700">Verified By</p>
          </div>
          <div className="p-2 flex flex-col justify-end">
            <p className="border-t border-slate-400 pt-1 font-semibold text-slate-700">Customer's Seal & Signature</p>
          </div>
          <div className="p-2 flex flex-col justify-end">
            <p className="text-[8px] font-bold text-slate-600 mb-1">for {invoice.companyName}</p>
            <p className="border-t border-slate-400 pt-1 font-bold text-slate-900">Authorised Signatory</p>
          </div>
        </div>
      </div>
    </div>
  );
}
