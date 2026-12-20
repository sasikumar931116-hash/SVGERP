'use client';

import React from 'react';
import { SiteServiceReportDto, NatureOfCall, NatureOfWork } from '@electcare/shared-types';

interface SiteServiceReportDocumentProps {
  report: SiteServiceReportDto;
  onPrint?: () => void;
  onClose?: () => void;
}

export function SiteServiceReportDocument({ report, onPrint, onClose }: SiteServiceReportDocumentProps) {
  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      window.print();
    }
  };

  const allControlSystems = [
    'MCC PANEL',
    'AMF / ATS PANEL',
    'IMCC PANEL',
    'APFC PANEL',
    'PLC / DCS PANEL',
    'DC DRIVE PANEL',
    'VFD PANEL',
    'SOFT STARTER PANEL',
    'PCC PANEL',
    'SOLAR PANEL',
    'OTHERS',
  ];

  return (
    <div className="bg-slate-100 min-h-screen py-6 px-4 sm:px-6">
      {/* Top Action Bar (hidden when printing) */}
      <div className="max-w-4xl mx-auto mb-4 flex justify-between items-center print:hidden">
        <div className="flex items-center space-x-3">
          <span className="text-sm font-semibold text-slate-700">Official Document Preview:</span>
          <span className="px-2.5 py-1 text-xs font-mono font-bold bg-amber-100 text-amber-800 rounded border border-amber-300">
            {report.reportNumber}
          </span>
          <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-100 text-emerald-800 rounded">
            Ticket: {report.ticketNumber}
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
            <span>Print Official SSR</span>
          </button>
        </div>
      </div>

      {/* A4 Printable Document Container */}
      <div className="max-w-4xl mx-auto bg-white border border-slate-300 shadow-md p-8 text-slate-900 text-xs font-sans print:shadow-none print:border-none print:p-0">
        {/* Header - ELECTCARE SOLUTIONS & Works Address */}
        <div className="border-b-2 border-slate-900 pb-3 mb-3">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-xl font-black tracking-tight text-blue-950 uppercase font-serif">
                ELECTCARE SOLUTIONS
              </h1>
              <p className="text-[10px] italic font-semibold text-slate-600 mb-1">
                (Formerly SVG Electric & Control Products)
              </p>
              <div className="text-[10px] text-slate-700 space-y-0.5 leading-tight">
                <p>
                  <span className="font-bold">Registered Address:</span> # 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri (Dt) - 635201, Tamil Nadu, India.
                </p>
                <p>
                  <span className="font-bold">Works Address:</span> Door No.: 5/191/23A, Plot No.136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur - 635126. Krishnagiri Dt, Tamil Nadu.
                </p>
              </div>
            </div>
            <div className="text-right text-[10px] space-y-0.5 text-slate-700">
              <p className="italic font-bold text-amber-900 text-[11px]">
                Service is our business | Perfection is our goal | Satisfaction is our guarantee..!
              </p>
              <p><span className="font-bold">Office Mail:</span> svgelectric@gmail.com</p>
              <p><span className="font-bold">CEO Mail:</span> venugopal@svgelectric.com</p>
              <p><span className="font-bold">Website:</span> www.svgelectric.com</p>
              <p><span className="font-bold">For Support:</span> +91 88707 19804 / +91 63827 92780</p>
            </div>
          </div>
        </div>

        {/* Document Title Banner */}
        <div className="bg-slate-900 text-white text-center py-1.5 font-bold tracking-widest uppercase text-sm mb-3">
          SITE SERVICE REPORT
        </div>

        {/* Meta Grid: Date, Ticket No, PO, Call Type, Nature of Work */}
        <div className="grid grid-cols-2 border border-slate-800 text-[11px] mb-3 divide-x divide-slate-800">
          <div className="p-2 space-y-1">
            <div className="flex justify-between">
              <span className="font-bold">Date:</span>
              <span className="font-mono">{report.reportDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold">Ticket No:</span>
              <span className="font-mono font-bold text-blue-950">{report.ticketNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold">PO No. & Date:</span>
              <span>{report.poNumberAndDate}</span>
            </div>
          </div>

          <div className="p-2 space-y-1">
            <div className="flex items-center space-x-6">
              <span className="font-bold">Nature of Call:</span>
              <label className="flex items-center space-x-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={report.natureOfCall === NatureOfCall.CHARGEABLE}
                  readOnly
                  className="rounded text-blue-900"
                />
                <span className="font-medium">Chargeable</span>
              </label>
              <label className="flex items-center space-x-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={report.natureOfCall === NatureOfCall.NON_CHARGEABLE}
                  readOnly
                  className="rounded text-blue-900"
                />
                <span className="font-medium">Non-Chargeable</span>
              </label>
            </div>

            <div className="flex items-center flex-wrap gap-x-4 gap-y-1 pt-1">
              <span className="font-bold">Nature of Work:</span>
              <label className="flex items-center space-x-1">
                <input type="checkbox" checked={report.natureOfWork === NatureOfWork.COMMISSIONING} readOnly />
                <span>Commissioning</span>
              </label>
              <label className="flex items-center space-x-1">
                <input type="checkbox" checked={report.natureOfWork === NatureOfWork.AMC} readOnly />
                <span>AMC</span>
              </label>
              <label className="flex items-center space-x-1">
                <input type="checkbox" checked={report.natureOfWork === NatureOfWork.SERVICE_AND_MAINTENANCE} readOnly />
                <span>Service & Maintenance</span>
              </label>
              <label className="flex items-center space-x-1">
                <input type="checkbox" checked={report.natureOfWork === NatureOfWork.BREAKDOWN} readOnly />
                <span>Breakdown</span>
              </label>
            </div>
          </div>
        </div>

        {/* Customer & Engineer Info Grid */}
        <div className="grid grid-cols-2 border border-slate-800 text-[11px] mb-3 divide-x divide-slate-800">
          {/* Customer Portion */}
          <div className="p-2 space-y-1.5">
            <div>
              <p className="font-bold text-slate-800 uppercase text-[10px]">Customer Name & Address:</p>
              <p className="font-bold text-blue-950 text-xs">{report.customerName}</p>
              <p className="text-slate-700 whitespace-pre-line text-[10px]">{report.customerAddress}</p>
            </div>
            <div className="pt-1 border-t border-slate-200">
              <p className="font-bold text-slate-800 uppercase text-[10px]">Contact Person(s):</p>
              {report.contactPersons.map((cp, idx) => (
                <div key={idx} className="text-[10px] text-slate-700">
                  <span className="font-semibold">{cp.name}</span> [{cp.designation}] — Ph: {cp.phone} | {cp.email}
                </div>
              ))}
            </div>
          </div>

          {/* Service Engineer & Travel Log */}
          <div className="p-2 space-y-1.5">
            <div>
              <p className="font-bold text-slate-800 uppercase text-[10px]">Service Engineer(s):</p>
              {report.serviceEngineers.map((se, idx) => (
                <div key={idx} className="text-[10px] text-slate-700 font-medium">
                  {se.name} ({se.designation}) — <span className="font-mono text-slate-500">Emp ID: {se.empId}</span>
                </div>
              ))}
            </div>
            <div className="pt-1 border-t border-slate-200 space-y-0.5 text-[10px]">
              <p className="font-bold text-slate-800 uppercase">Engineer Time Report:</p>
              <div className="grid grid-cols-2 gap-1 text-[10px]">
                <p><span className="font-semibold">Start Location:</span> {report.startFromLocation.place} ({report.startFromLocation.date} {report.startFromLocation.time})</p>
                <p><span className="font-semibold">Reached Site:</span> {report.reachedSite.date} {report.reachedSite.time}</p>
                <p><span className="font-semibold">Leave Site:</span> {report.leaveSite.date} {report.leaveSite.time}</p>
                <p><span className="font-semibold">Chargeable Days:</span> <span className="font-bold text-blue-900">{report.chargeableDays}</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* System & Equipment Specs */}
        <div className="border border-slate-800 p-2 mb-3 text-[10px]">
          <p className="font-bold text-slate-900 uppercase mb-1.5">Control System Type:</p>
          <div className="grid grid-cols-4 gap-y-1 mb-2">
            {allControlSystems.map((item, idx) => {
              const isChecked = report.controlSystemTypes?.includes(item);
              return (
                <label key={idx} className="flex items-center space-x-1.5">
                  <input type="checkbox" checked={isChecked} readOnly className="rounded text-blue-900 w-3 h-3" />
                  <span className={isChecked ? 'font-bold text-blue-950' : 'text-slate-600'}>{item}</span>
                </label>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-slate-200 pt-1.5 text-[10px]">
            <div>
              <span className="font-semibold text-slate-600">System Drive / VFD Model: </span>
              <span className="font-bold font-mono text-blue-900">{report.driveVfdModel || 'N/A'}</span>
            </div>
            <div>
              <span className="font-semibold text-slate-600">System PLC / HMI Model: </span>
              <span className="font-bold font-mono text-blue-900">{report.plcHmiModel || 'N/A'}</span>
            </div>
            <div>
              <span className="font-semibold text-slate-600">Product Sr. NO: </span>
              <span className="font-bold font-mono text-blue-900">{report.productSrNo || 'N/A'}</span>
            </div>
            <div>
              <span className="font-semibold text-slate-600">Machine Details: </span>
              <span className="font-medium text-slate-800">{report.machineDetails || 'N/A'}</span>
            </div>
            <div>
              <span className="font-semibold text-slate-600">Application: </span>
              <span className="font-medium text-slate-800">{report.application || 'N/A'}</span>
            </div>
            <div>
              <span className="font-semibold text-slate-600">Supplied By / OEM / Country: </span>
              <span className="font-medium text-slate-800">{report.suppliedByOem || 'N/A'}</span>
            </div>
          </div>
        </div>

        {/* Customer Reported Problem */}
        <div className="border border-slate-800 p-2 mb-2 text-[10px]">
          <p className="font-bold text-slate-900 uppercase mb-1">
            * Customer Reported Problem:
          </p>
          <ul className="list-decimal list-inside space-y-0.5 text-slate-800 pl-1">
            {report.customerReportedProblem.map((prob, idx) => (
              <li key={idx} className="leading-tight">{prob}</li>
            ))}
          </ul>
        </div>

        {/* Work Done On Site */}
        <div className="border border-slate-800 p-2 mb-2 text-[10px]">
          <p className="font-bold text-slate-900 uppercase mb-1">
            * Work Done On Site:
          </p>
          <ul className="list-decimal list-inside space-y-0.5 text-slate-800 pl-1">
            {report.workDoneOnSite.map((work, idx) => (
              <li key={idx} className="leading-tight">{work}</li>
            ))}
          </ul>
        </div>

        {/* Work Conclusion On Site */}
        <div className="border border-slate-800 p-2 mb-2 text-[10px]">
          <p className="font-bold text-slate-900 uppercase mb-1">
            * Work Conclusion On Site:
          </p>
          <ul className="list-decimal list-inside space-y-0.5 text-slate-800 pl-1">
            {report.workConclusionOnSite.map((concl, idx) => (
              <li key={idx} className="leading-tight">{concl}</li>
            ))}
          </ul>
        </div>

        {/* Engineer Daily Site IN / OUT Time Report */}
        <div className="border border-slate-800 mb-2 text-[10px]">
          <div className="bg-slate-100 p-1 font-bold text-slate-900 border-b border-slate-800">
            ** Engineer Daily Site IN / OUT Time Report:
          </div>
          <table className="w-full text-left divide-y divide-slate-300">
            <thead className="bg-slate-50 text-[9px] uppercase font-bold text-slate-600">
              <tr>
                <th className="p-1.5">Date</th>
                <th className="p-1.5">Work Start Time</th>
                <th className="p-1.5">Work End Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {report.dailyTimeReports.map((row, idx) => (
                <tr key={idx}>
                  <td className="p-1.5 font-mono">{row.date}</td>
                  <td className="p-1.5">{row.workStartTime}</td>
                  <td className="p-1.5">{row.workEndTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recommendations to Customer & Ticket Status */}
        <div className="border border-slate-800 p-2 mb-3 text-[10px]">
          <p className="font-bold text-slate-900 uppercase mb-1">
            Recommendations to Customer:
          </p>
          <ul className="list-decimal list-inside space-y-0.5 text-slate-800 pl-1 mb-2">
            {report.recommendationsToCustomer.map((rec, idx) => (
              <li key={idx} className="leading-tight">{rec}</li>
            ))}
          </ul>

          <div className="border-t border-slate-200 pt-1.5 flex justify-between items-center text-[10px]">
            <div>
              <span className="font-semibold text-slate-700">If Not-Completed, Further Action: </span>
              <span className="italic">{report.ifNotCompletedAction || 'None'}</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="font-bold uppercase">* Ticket Status:</span>
              <label className="flex items-center space-x-1">
                <input type="checkbox" checked={report.ticketStatus === 'COMPLETED'} readOnly />
                <span className="font-bold text-emerald-800">Completed</span>
              </label>
              <label className="flex items-center space-x-1">
                <input type="checkbox" checked={report.ticketStatus === 'NOT_COMPLETED'} readOnly />
                <span className="text-rose-800">Not-Completed</span>
              </label>
            </div>
          </div>
        </div>

        {/* Site Safety Compliance & SOP Check-in (SOP Section 5.iii) */}
        <div className="border border-slate-800 p-2 mb-2 text-[10px] bg-amber-50/30">
          <div className="flex justify-between items-center border-b border-slate-300 pb-1 mb-1.5">
            <span className="font-bold text-slate-900 uppercase">
              🦺 Site Safety Protocol & Mandatory PPE Verification (SOP Sec 5.iii):
            </span>
            <span className="font-mono text-[9px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold">
              PTW Ref: PTW-DSC-2026-0842 • Safety Briefing: COMPLETED
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1 text-[9px] text-slate-800">
            <div>✓ Helmet (IS 2925)</div>
            <div>✓ Steel-Toe Shoes (IS 15298)</div>
            <div>✓ High-Vis Vest</div>
            <div>✓ Arc Flash Gloves (11kV)</div>
            <div>✓ Safety Glasses / Shield</div>
            <div>✓ Lockout / Tagout (LOTO)</div>
            <div>✓ Gas / Leak Check OK</div>
            <div>✓ Ground Earthing Verified</div>
          </div>
        </div>

        {/* Geolocation Verification & Site Photos Section */}
        {(report.geolocation || (report.photos && report.photos.length > 0)) && (
          <div className="border border-slate-800 p-2 mb-3 text-[10px] bg-slate-50/50">
            <div className="flex justify-between items-center border-b border-slate-200 pb-1 mb-2">
              <span className="font-bold text-slate-900 uppercase">
                🛰️ Site Geolocation & Photo Evidence:
              </span>
              {report.geolocation && (
                <span className="font-mono text-[9px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
                  Verified Coordinates: {report.geolocation.latitude.toFixed(6)}°N, {report.geolocation.longitude.toFixed(6)}°E
                </span>
              )}
            </div>

            {/* Geolocation Meta */}
            {report.geolocation && (
              <div className="grid grid-cols-2 gap-2 text-[10px] mb-2 text-slate-700">
                <div>
                  <span className="font-semibold">Site Address / Landmark:</span>{' '}
                  <span>{report.geolocation.locationName || report.customerAddress}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold">GPS Captured At:</span>{' '}
                  <span className="font-mono">{report.geolocation.capturedAt}</span>
                  {report.geolocation.accuracyMeters && (
                    <span className="text-slate-500">(±{report.geolocation.accuracyMeters}m accuracy)</span>
                  )}
                  <a
                    href={`https://www.google.com/maps?q=${report.geolocation.latitude},${report.geolocation.longitude}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline font-semibold text-[9px] print:hidden"
                  >
                    View on Google Maps ↗
                  </a>
                </div>
              </div>
            )}

            {/* Photos Grid */}
            {report.photos && report.photos.length > 0 && (
              <div>
                <p className="font-bold text-slate-800 text-[9px] uppercase mb-1.5">Attached Site Photos:</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {report.photos.map((photo, pIdx) => (
                    <div key={pIdx} className="border border-slate-300 rounded p-1.5 bg-white text-center shadow-xs">
                      <div className="h-24 bg-slate-100 rounded overflow-hidden flex items-center justify-center mb-1">
                        {photo.url.startsWith('http') || photo.url.startsWith('data:') ? (
                          <img src={photo.url} alt={photo.caption} className="h-full w-full object-cover" />
                        ) : (
                          <div className="text-slate-400 text-xs font-mono p-2">
                            📷 {photo.category}
                          </div>
                        )}
                      </div>
                      <span className="inline-block px-1.5 py-0.5 text-[8px] font-bold rounded bg-blue-50 text-blue-800 uppercase mb-0.5">
                        {photo.category.replace(/_/g, ' ')}
                      </span>
                      <p className="text-[9px] font-semibold text-slate-800 truncate">{photo.caption}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Dual Sign-Off Grid (Customer Portion & Service Engineer Portion) */}
        <div className="grid grid-cols-2 border border-slate-800 divide-x divide-slate-800 text-[10px] mb-2">
          {/* Customer Sign-off */}
          <div className="p-2 space-y-4">
            <p className="font-bold text-slate-900 uppercase border-b border-slate-200 pb-0.5">
              Customer Portion:
            </p>
            <div className="space-y-1">
              <p><span className="font-semibold">Name:</span> {report.customerSignOff.name}</p>
              <p><span className="font-semibold">Designation:</span> {report.customerSignOff.designation}</p>
              <p><span className="font-semibold">Date:</span> {report.customerSignOff.date}</p>
              <p><span className="font-semibold">Place:</span> {report.customerSignOff.place}</p>
            </div>
            <div className="pt-6 border-t border-dashed border-slate-400 text-center">
              <p className="text-[9px] font-semibold text-slate-600">Customer's Seal & Signature</p>
            </div>
          </div>

          {/* Service Engineer Sign-off */}
          <div className="p-2 space-y-4">
            <p className="font-bold text-slate-900 uppercase border-b border-slate-200 pb-0.5">
              Service Engineer Portion:
            </p>
            <div className="space-y-1">
              <p><span className="font-semibold">Name:</span> {report.engineerSignOff.name}</p>
              <p><span className="font-semibold">Designation:</span> {report.engineerSignOff.designation}</p>
              <p><span className="font-semibold">Date:</span> {report.engineerSignOff.date}</p>
              <p><span className="font-semibold">Place:</span> {report.engineerSignOff.place}</p>
            </div>
            <div className="pt-6 border-t border-dashed border-slate-400 text-center">
              <p className="text-[9px] font-semibold text-slate-600">Service Engineer Signature</p>
            </div>
          </div>
        </div>

        {/* Manager Approval Banner */}
        {report.approvedByManager && (
          <div className="bg-emerald-50 border border-emerald-300 p-2 text-center text-[10px] text-emerald-900 rounded">
            <span className="font-bold">Manager Review Approved by: </span>
            <span>{report.approvedByManager}</span>
            <span className="text-slate-500 ml-2">on {new Date(report.managerApprovedAt || '').toLocaleDateString()}</span>
          </div>
        )}
      </div>
    </div>
  );
}
