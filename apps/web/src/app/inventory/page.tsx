'use client';

import React, { useState } from 'react';
import {
  Boxes,
  PackageCheck,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  Truck,
  FileText,
  Search,
  Plus,
  RefreshCw,
  TrendingDown,
  TrendingUp,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { Role } from '@electcare/shared-types';
import { RoleGuard } from '@/components/auth/role-guard';

export default function InventoryPage() {
  const [activeTab, setActiveTab] = useState<'REQUIREMENTS' | 'STOCK' | 'GRN' | 'CATALOG' | 'LEDGER'>('REQUIREMENTS');
  const [activeRole, setActiveRole] = useState<Role>(Role.INVENTORY_USER);
  const [showGrnModal, setShowGrnModal] = useState(false);

  // Material Requirements State (Step 1-2 in Workflow)
  const [requirements, setRequirements] = useState([
    {
      id: 'mreq-001',
      reqNumber: 'ELC-MREQ-2026-0001',
      sourceReference: 'Sales Order ELC-SO-0042 / IWO-0012',
      customerName: 'Davangere Sugar Company Limited',
      status: 'STOCK_CHECKED',
      isStockAvailable: false,
      items: [
        {
          itemId: 'itm-005',
          itemCode: 'ELC-VFD-CARD-09',
          description: 'VFD Control Motherboard Card 90kW (ATV630)',
          requiredQty: 1,
          availableStock: 0,
          allocatedQty: 0,
          missingQty: 1, // Requires purchase!
          uom: 'Nos',
        },
        {
          itemId: 'itm-006',
          itemCode: 'ELC-FAN-415',
          description: 'Cooling Fan Assembly 230V AC (Frame 4)',
          requiredQty: 2,
          availableStock: 4,
          allocatedQty: 2,
          missingQty: 0, // In stock!
          uom: 'Nos',
        },
      ],
      allocated: false,
      purchaseRequestSent: false,
    },
    {
      id: 'mreq-002',
      reqNumber: 'ELC-MREQ-2026-0002',
      sourceReference: 'Work Order ELC-WO-2026-0018 (PCC Panel)',
      customerName: 'Apex Steels & Forgings',
      status: 'RECEIVED',
      isStockAvailable: true,
      items: [
        {
          itemId: 'itm-003',
          itemCode: 'ELC-BUS-CU50',
          description: 'EC Grade Copper Busbar 50x10mm',
          requiredQty: 80,
          availableStock: 240,
          allocatedQty: 80,
          missingQty: 0,
          uom: 'Kg',
        },
        {
          itemId: 'itm-004',
          itemCode: 'ELC-CRCA-2MM',
          description: 'CRCA Cold Rolled Steel Sheet 2.0mm',
          requiredQty: 12,
          availableStock: 45,
          allocatedQty: 12,
          missingQty: 0,
          uom: 'Sheets',
        },
      ],
      allocated: false,
      purchaseRequestSent: false,
    },
  ]);

  // Live Warehouse Stocks State
  const [stocks, setStocks] = useState([
    {
      id: 'stk-001',
      itemCode: 'ELC-ACB-1600',
      materialType: 'Air Circuit Breaker (ACB) 4P Drawout',
      make: 'Schneider Electric',
      warehouseCode: 'WH-RM',
      quantity: 2,
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 165750.00,
      isLowStock: false,
    },
    {
      id: 'stk-002',
      itemCode: 'ELC-MCCB-400',
      materialType: 'MCCB 4P 50kA Microprocessor Release',
      make: 'L&T Switchgear',
      warehouseCode: 'WH-RM',
      quantity: 1, // Low stock warning!
      reorderLevel: 3,
      uom: 'Nos',
      unitRate: 33600.00,
      isLowStock: true,
    },
    {
      id: 'stk-003',
      itemCode: 'ELC-BUS-CU50',
      materialType: 'EC Grade Electrolytic Copper Flat 50x10mm',
      make: 'Hindalco / Sterlite',
      warehouseCode: 'WH-RM',
      quantity: 240,
      reorderLevel: 100,
      uom: 'Kg',
      unitRate: 931.00,
      isLowStock: false,
    },
    {
      id: 'stk-004',
      itemCode: 'ELC-CRCA-2MM',
      materialType: 'CRCA Cold Rolled Steel Sheet 2.0mm',
      make: 'Tata Steel / JSW',
      warehouseCode: 'WH-RM',
      quantity: 45,
      reorderLevel: 20,
      uom: 'Sheets',
      unitRate: 3864.00,
      isLowStock: false,
    },
    {
      id: 'stk-005',
      itemCode: 'ELC-VFD-CARD-09',
      materialType: 'VFD Control Motherboard Card 90kW',
      make: 'Schneider Electric',
      warehouseCode: 'WH-RM',
      quantity: 0, // OUT OF STOCK!
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 34200.00,
      isLowStock: true,
    },
    {
      id: 'stk-006',
      itemCode: 'ELC-FAN-415',
      materialType: 'Cooling Fan Assembly 230V AC (Frame 4)',
      make: 'Ebm-Papst',
      warehouseCode: 'WH-RM',
      quantity: 4,
      reorderLevel: 2,
      uom: 'Nos',
      unitRate: 6750.00,
      isLowStock: false,
    },
    // --- 16 Real Industry Sample Items (Automation, Drives, PLCs, Cards) ---
    {
      id: 'stk-hmi-01',
      itemCode: 'ELC-HMI-INO-10',
      materialType: 'HMI 10" LED Display, 24VDC, 300mA',
      make: 'Inovance',
      warehouseCode: 'WH-RM',
      quantity: 4,
      reorderLevel: 2,
      uom: 'Nos',
      unitRate: 24225.00,
      isLowStock: false,
    },
    {
      id: 'stk-hmi-02',
      itemCode: 'ELC-HMI-WEI-7',
      materialType: 'HMI 7" Display (Model MT2078X)',
      make: 'Weintek',
      warehouseCode: 'WH-RM',
      quantity: 3,
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 17160.00,
      isLowStock: false,
    },
    {
      id: 'stk-hmi-03',
      itemCode: 'ELC-HMI-DEL-7',
      materialType: 'HMI 7" Display (Model DOP-107WV)',
      make: 'Delta',
      warehouseCode: 'WH-RM',
      quantity: 5,
      reorderLevel: 2,
      uom: 'Nos',
      unitRate: 15470.00,
      isLowStock: false,
    },
    {
      id: 'stk-hmi-04',
      itemCode: 'ELC-HMI-SIE-KP700',
      materialType: 'SIMATIC HMI KP700 (6AV2124-1GC01-0AX0)',
      make: 'Siemens',
      warehouseCode: 'WH-RM',
      quantity: 2,
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 76500.00,
      isLowStock: false,
    },
    {
      id: 'stk-plc-05',
      itemCode: 'ELC-PLC-MIT-64MR',
      materialType: 'PLC 32-In / 32-Out Relay, 3xAnalog, Eth, RS-485 (FX5U-64MR/ES)',
      make: 'Mitsubishi',
      warehouseCode: 'WH-RM',
      quantity: 3,
      reorderLevel: 2,
      uom: 'Nos',
      unitRate: 34440.00,
      isLowStock: false,
    },
    {
      id: 'stk-plc-06',
      itemCode: 'ELC-PLC-MIT-64MT',
      materialType: 'PLC 32-In / 32-Out Transistor, 3xAnalog, Eth, RS-485 (FX5U-64MT/ES)',
      make: 'Mitsubishi',
      warehouseCode: 'WH-RM',
      quantity: 2,
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 36490.00,
      isLowStock: false,
    },
    {
      id: 'stk-plc-07',
      itemCode: 'ELC-PLC-ABB-1SAP',
      materialType: 'PLC 6DI/6DO, 24VDC, Ethernet, RS485 (1SAP120900R0071)',
      make: 'ABB',
      warehouseCode: 'WH-RM',
      quantity: 4,
      reorderLevel: 2,
      uom: 'Nos',
      unitRate: 18700.00,
      isLowStock: false,
    },
    {
      id: 'stk-plc-08',
      itemCode: 'ELC-PLC-SIE-LOGO',
      materialType: 'LOGO PLC (6ED105211MD080BA2)',
      make: 'Siemens',
      warehouseCode: 'WH-RM',
      quantity: 6,
      reorderLevel: 3,
      uom: 'Nos',
      unitRate: 12760.00,
      isLowStock: false,
    },
    {
      id: 'stk-dcd-09',
      itemCode: 'ELC-DCD-ABB-520A',
      materialType: 'DC Drive 520A (DCS 880-S02-0520-05)',
      make: 'ABB',
      warehouseCode: 'WH-RM',
      quantity: 1,
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 308000.00,
      isLowStock: false,
    },
    {
      id: 'stk-dcd-10',
      itemCode: 'ELC-DCD-ABB-680A',
      materialType: 'DC Drive 680A (DCS 880-S02-0680-05)',
      make: 'ABB',
      warehouseCode: 'WH-RM',
      quantity: 1,
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 380000.00,
      isLowStock: false,
    },
    {
      id: 'stk-dcd-11',
      itemCode: 'ELC-DCD-ABB-075A',
      materialType: 'DC Drive 75A (DCS800-S02-0075-05)',
      make: 'ABB',
      warehouseCode: 'WH-RM',
      quantity: 2,
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 118900.00,
      isLowStock: false,
    },
    {
      id: 'stk-vfd-12',
      itemCode: 'ELC-VFD-ABB-088A',
      materialType: 'VFD Drive 88A (ACS560-01-088A-4)',
      make: 'ABB',
      warehouseCode: 'WH-RM',
      quantity: 2,
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 144300.00,
      isLowStock: false,
    },
    {
      id: 'stk-vfd-13',
      itemCode: 'ELC-VFD-ABB-106A',
      materialType: 'VFD Drive 106A (ACS560-01-106A-4)',
      make: 'ABB',
      warehouseCode: 'WH-RM',
      quantity: 2,
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 171600.00,
      isLowStock: false,
    },
    {
      id: 'stk-vfd-14',
      itemCode: 'ELC-VFD-ABB-145A',
      materialType: 'VFD Drive 145A (ACS580-01-145A-4)',
      make: 'ABB',
      warehouseCode: 'WH-RM',
      quantity: 1,
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 236000.00,
      isLowStock: false,
    },
    {
      id: 'stk-crd-15',
      itemCode: 'ELC-CRD-ABB-PIN-H01',
      materialType: 'Power Card For DCS880 (SDCS-PIN-H01)',
      make: 'ABB',
      warehouseCode: 'WH-RM',
      quantity: 3,
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 52700.00,
      isLowStock: false,
    },
    {
      id: 'stk-crd-16',
      itemCode: 'ELC-CRD-ABB-CON-H01',
      materialType: 'Control Card For DCS880 (SDCS-CON-H01)',
      make: 'ABB',
      warehouseCode: 'WH-RM',
      quantity: 2,
      reorderLevel: 1,
      uom: 'Nos',
      unitRate: 66300.00,
      isLowStock: false,
    },
  ]);

  // Stock Movement Ledger State
  const [ledgers, setLedgers] = useState([
    {
      id: 'led-001',
      date: '2026-07-27',
      itemCode: 'ELC-BUS-CU50',
      materialType: 'EC Grade Copper Busbar 50x10mm',
      transactionType: 'INWARD_GRN',
      referenceNo: 'ELC-GRN-2026-0038',
      qtyChange: '+100',
      balanceQty: 240,
      warehouseCode: 'WH-RM',
      remarks: 'Vendor DC #5512 - Tested & Accepted',
    },
    {
      id: 'led-002',
      date: '2026-07-26',
      itemCode: 'ELC-ACB-1600',
      materialType: 'Air Circuit Breaker 1600A Drawout',
      transactionType: 'OUTWARD_JOB_ALLOCATION',
      referenceNo: 'ELC-WO-2026-0014',
      qtyChange: '-1',
      balanceQty: 2,
      warehouseCode: 'WH-RM',
      remarks: 'Issued to Bay 2 for Main Incomer assembly',
    },
  ]);

  // GRN Form State
  const [grnForm, setGrnForm] = useState({
    grnNumber: `ELC-GRN-2026-0043`,
    itemCode: 'ELC-VFD-CARD-09',
    receivedQty: 1,
    vendorChallanNo: 'SE-CH-8841',
    warehouseCode: 'WH-RM',
    qcPass: true,
    remarks: 'Control card visual inspection & serial verified',
  });

  // Workflow Step: Stock Available -> Allocate / Prepare Material
  const handleAllocateMaterial = (reqId: string) => {
    setRequirements(
      requirements.map((r) =>
        r.id === reqId
          ? { ...r, allocated: true, status: 'ALLOCATED_AND_PREPARED' }
          : r,
      ),
    );
    alert(
      '✓ Materials Allocated and Prepared! Sales Coordinator notified on dashboard that materials are ready for dispatch preparation.',
    );
  };

  // Workflow Step: Stock Not Available -> Create Material Purchase Request
  const handleCreatePurchaseRequest = (reqId: string) => {
    setRequirements(
      requirements.map((r) =>
        r.id === reqId
          ? { ...r, purchaseRequestSent: true, status: 'PURCHASE_REQUEST_SENT' }
          : r,
      ),
    );
    alert(
      '✓ Material Purchase Request created and dispatched to Purchase User (Selvam K) to issue RFQs and prepare Quotation Analysis!',
    );
  };

  // Workflow Step: Material Inward / GRN Entry -> Update Stock
  const handleGrnSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Update stock quantity
    setStocks(
      stocks.map((s) =>
        s.itemCode === grnForm.itemCode
          ? { ...s, quantity: s.quantity + Number(grnForm.receivedQty), isLowStock: false }
          : s,
      ),
    );

    // Add entry to ledger
    const newEntry = {
      id: `led-${Date.now().toString().slice(-4)}`,
      date: new Date().toISOString().split('T')[0],
      itemCode: grnForm.itemCode,
      materialType: stocks.find((s) => s.itemCode === grnForm.itemCode)?.materialType || grnForm.itemCode,
      transactionType: 'INWARD_GRN',
      referenceNo: grnForm.grnNumber,
      qtyChange: `+${grnForm.receivedQty}`,
      balanceQty:
        (stocks.find((s) => s.itemCode === grnForm.itemCode)?.quantity || 0) +
        Number(grnForm.receivedQty),
      warehouseCode: grnForm.warehouseCode,
      remarks: `Vendor Challan: ${grnForm.vendorChallanNo}. QC Status: ${grnForm.qcPass ? 'PASSED' : 'REJECTED'}. ${grnForm.remarks}`,
    };
    setLedgers([newEntry, ...ledgers]);

    // Update requirement if related
    setRequirements(
      requirements.map((r) => ({
        ...r,
        items: r.items.map((it) =>
          it.itemCode === grnForm.itemCode
            ? { ...it, availableStock: it.availableStock + Number(grnForm.receivedQty), missingQty: 0 }
            : it,
        ),
      })),
    );

    setShowGrnModal(false);
    alert(
      `✓ GRN ${grnForm.grnNumber} Inward completed! Stock updated and Sales Coordinator notified of material availability.`,
    );
  };

  return (
    <RoleGuard moduleId="inventory">
      <div className="space-y-6">
      {/* Module Title Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-sky-600 text-xs font-semibold uppercase tracking-wider">
            <span>Module 4: Inventory & Warehouse Management</span>
            <span>•</span>
            <span>Material Allocation & GRN Pipeline</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            Stores, Multi-Warehouse Inventory & Inward Quality Control
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Governs Material Requirements, Stock Allocation, Purchase Requisitions, GRN Inward Inspection, and Double-Entry Stock Ledgers.
          </p>
        </div>

        {/* Persona Switcher */}
        <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200 text-xs">
          <span className="text-[11px] font-semibold text-slate-500 pl-2">Simulate Role:</span>
          {[
            { role: Role.INVENTORY_USER, label: 'Inventory User' },
            { role: Role.SALES_COORDINATOR, label: 'Sales Coord' },
            { role: Role.PURCHASE_USER, label: 'Purchase User' },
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

      {/* Visual Workflow Tracker (Strictly from INVENTORY USER diagram) */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-xs">
        <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider mb-2.5">
          Inventory User Workflow Execution Cycle
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          <div className="p-2.5 bg-sky-50 border border-sky-200 rounded-lg">
            <div className="font-bold text-sky-900">1. Material Req</div>
            <div className="text-[10px] text-sky-700">Receive from Sales/SO</div>
          </div>
          <div className="p-2.5 bg-indigo-50 border border-indigo-200 rounded-lg">
            <div className="font-bold text-indigo-900">2. Check Stock</div>
            <div className="text-[10px] text-indigo-700">Available vs Missing</div>
          </div>
          <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg">
            <div className="font-bold text-emerald-900">3A. Allocate Stock</div>
            <div className="text-[10px] text-emerald-700">If Stock Available</div>
          </div>
          <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg">
            <div className="font-bold text-rose-900">3B. Create Purchase Req</div>
            <div className="text-[10px] text-rose-700">If Stock Not Available</div>
          </div>
          <div className="p-2.5 bg-purple-50 border border-purple-200 rounded-lg">
            <div className="font-bold text-purple-900">4. GRN Inward & QC</div>
            <div className="text-[10px] text-purple-700">Receive & Verify Materials</div>
          </div>
          <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="font-bold text-amber-900">5. Update Sales Coord</div>
            <div className="text-[10px] text-amber-700">Support Dispatch</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveTab('REQUIREMENTS')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'REQUIREMENTS'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Material Requirements ({requirements.length})
          </button>
          <button
            onClick={() => setActiveTab('STOCK')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'STOCK'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Live Warehouse Stocks ({stocks.length})
          </button>
          <button
            onClick={() => setActiveTab('LEDGER')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'LEDGER'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Stock Movement Ledger ({ledgers.length})
          </button>
          <button
            onClick={() => setActiveTab('CATALOG')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'CATALOG'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            10-Field Component Master
          </button>
        </div>

        <button
          onClick={() => setShowGrnModal(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all"
        >
          <PackageCheck className="w-4 h-4" />
          <span>+ Inward GRN Entry</span>
        </button>
      </div>

      {/* TAB 1: MATERIAL REQUIREMENTS & STOCK ALLOCATION */}
      {activeTab === 'REQUIREMENTS' && (
        <div className="space-y-4">
          {requirements.map((req) => (
            <div
              key={req.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-slate-500">{req.reqNumber}</span>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        req.allocated
                          ? 'bg-emerald-100 text-emerald-800'
                          : req.purchaseRequestSent
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {req.status.replace(/_/g, ' ')}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      Ref: {req.sourceReference}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">Customer: {req.customerName}</h3>
                </div>

                {/* Workflow Buttons: Stock Available (Allocate) vs Stock Not Available (Purchase) */}
                <div className="flex items-center space-x-2">
                  {/* Stock Available Action */}
                  <button
                    onClick={() => handleAllocateMaterial(req.id)}
                    disabled={req.allocated}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                      req.allocated
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-not-allowed'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{req.allocated ? 'Allocated & Ready' : 'Allocate Available Material'}</span>
                  </button>

                  {/* Stock Not Available Action: Auto-triggers Purchase Requisition! */}
                  {!req.isStockAvailable && !req.purchaseRequestSent && (
                    <button
                      onClick={() => handleCreatePurchaseRequest(req.id)}
                      className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Stock Missing → Create Purchase Request</span>
                    </button>
                  )}

                  {req.purchaseRequestSent && (
                    <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-3 py-1.5 rounded-lg border border-rose-200 flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-rose-600" />
                      <span>Purchase Request Dispatched to Purchase User</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Items Breakdown Table */}
              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                      <th className="p-3 w-16 text-center">S.No</th>
                      <th className="p-3 w-36">Item Code</th>
                      <th className="p-3">Material Description</th>
                      <th className="p-3 text-center w-28">Required Qty</th>
                      <th className="p-3 text-center w-28">Available Stock</th>
                      <th className="p-3 text-center w-32">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {req.items.map((it, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="p-3 text-center font-mono text-slate-500">{idx + 1}</td>
                        <td className="p-3 font-mono font-bold text-slate-800">{it.itemCode}</td>
                        <td className="p-3 font-medium text-slate-900">{it.description}</td>
                        <td className="p-3 text-center font-semibold">
                          {it.requiredQty} {it.uom}
                        </td>
                        <td className="p-3 text-center font-mono font-semibold">
                          <span
                            className={it.availableStock === 0 ? 'text-rose-600 font-bold' : 'text-slate-800'}
                          >
                            {it.availableStock} {it.uom}
                          </span>
                        </td>
                        <td className="p-3 text-center">
                          {it.missingQty > 0 ? (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
                              Missing ({it.missingQty} {it.uom})
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                              Available in Stock
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: LIVE WAREHOUSE STOCKS */}
      {activeTab === 'STOCK' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-800">
                Multi-Warehouse Stock Ledger (WH-RM: Barur Works)
              </h3>
              <p className="text-[11px] text-slate-500">
                Live inventory tracking with automatic Minimum Threshold Reorder alerts.
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-md">
                2 Items Below Reorder Level
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                  <th className="p-3">Item Code</th>
                  <th className="p-3">Material Type</th>
                  <th className="p-3">Make / Brand</th>
                  <th className="p-3 text-center">Warehouse</th>
                  <th className="p-3 text-center">Balance Stock</th>
                  <th className="p-3 text-center">Reorder Level</th>
                  <th className="p-3 text-right">Standard Rate (₹)</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {stocks.map((stk) => (
                  <tr key={stk.id} className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-sky-800">{stk.itemCode}</td>
                    <td className="p-3 font-medium text-slate-900">{stk.materialType}</td>
                    <td className="p-3 text-slate-700">{stk.make}</td>
                    <td className="p-3 text-center font-mono text-slate-600">{stk.warehouseCode}</td>
                    <td className="p-3 text-center font-bold text-sm">
                      <span className={stk.isLowStock ? 'text-rose-600' : 'text-slate-900'}>
                        {stk.quantity} {stk.uom}
                      </span>
                    </td>
                    <td className="p-3 text-center font-mono text-slate-500">
                      {stk.reorderLevel} {stk.uom}
                    </td>
                    <td className="p-3 text-right font-mono text-slate-800">
                      ₹{stk.unitRate.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-3 text-center">
                      {stk.isLowStock ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-200 flex items-center justify-center space-x-1">
                          <AlertTriangle className="w-3 h-3" />
                          <span>Low Stock Alert</span>
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                          Sufficient Stock
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: STOCK MOVEMENT LEDGER */}
      {activeTab === 'LEDGER' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-800">Double-Entry Stock Audit Trail</h3>
            <span className="text-[11px] text-slate-500">Chronological transaction logging</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                  <th className="p-3">Date</th>
                  <th className="p-3">Item Code</th>
                  <th className="p-3">Description</th>
                  <th className="p-3 text-center">Type</th>
                  <th className="p-3">Ref No.</th>
                  <th className="p-3 text-center">Qty Change</th>
                  <th className="p-3 text-center">Balance After</th>
                  <th className="p-3">Audit Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ledgers.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50">
                    <td className="p-3 font-mono text-slate-500">{l.date}</td>
                    <td className="p-3 font-mono font-bold text-sky-800">{l.itemCode}</td>
                    <td className="p-3 text-slate-900">{l.materialType}</td>
                    <td className="p-3 text-center font-bold text-[10px]">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                        {l.transactionType}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-slate-700">{l.referenceNo}</td>
                    <td className="p-3 text-center font-mono font-bold">
                      <span className={l.qtyChange.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}>
                        {l.qtyChange}
                      </span>
                    </td>
                    <td className="p-3 text-center font-mono font-bold text-slate-900">{l.balanceQty}</td>
                    <td className="p-3 text-slate-500 text-[11px]">{l.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: 10-FIELD COMPONENT MASTER */}
      {activeTab === 'CATALOG' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">10-Field Industrial Component Master Standard</h3>
            <p className="text-xs text-slate-500">
              Ordered fields: 1. Category Group • 2. Material Type • 3. Make • 4. Item Code • 5. Model Code • 6. Rating/Spec • 7. UOM • 8. List Price • 9. Discount % • 10. Final Purchase Price
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {stocks.map((s) => (
              <div key={s.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-sky-800">{s.itemCode}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-800">
                    {s.make}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900">{s.materialType}</h4>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 text-[11px]">
                  <div>
                    <span className="text-slate-400 block text-[10px]">UOM</span>
                    <strong className="text-slate-800">{s.uom}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Unit Rate</span>
                    <strong className="text-slate-800 font-mono">₹{s.unitRate.toLocaleString('en-IN')}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Stock Location</span>
                    <strong className="text-slate-800 font-mono">{s.warehouseCode}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: INWARD GRN ENTRY (Step 4 & 5 in Workflow) */}
      {showGrnModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Step 4 & 5: Material Inward / GRN Entry</h3>
                <p className="text-[11px] text-slate-500">Record physical count, QC verification, and update warehouse stock</p>
              </div>
              <button
                onClick={() => setShowGrnModal(false)}
                className="text-slate-400 hover:text-slate-700 text-lg leading-none"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleGrnSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">GRN Number</label>
                  <input
                    value={grnForm.grnNumber}
                    readOnly
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg bg-slate-50 font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Vendor DC / Challan No. *</label>
                  <input
                    value={grnForm.vendorChallanNo}
                    onChange={(e) => setGrnForm({ ...grnForm, vendorChallanNo: e.target.value })}
                    required
                    placeholder="e.g. SE-CH-8841"
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Select Inward Item *</label>
                <select
                  value={grnForm.itemCode}
                  onChange={(e) => setGrnForm({ ...grnForm, itemCode: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg bg-white"
                >
                  {stocks.map((s) => (
                    <option key={s.id} value={s.itemCode}>
                      {s.itemCode} – {s.materialType} ({s.make})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Received Quantity *</label>
                  <input
                    type="number"
                    value={grnForm.receivedQty}
                    onChange={(e) => setGrnForm({ ...grnForm, receivedQty: Number(e.target.value) })}
                    min={1}
                    required
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Target Warehouse *</label>
                  <select
                    value={grnForm.warehouseCode}
                    onChange={(e) => setGrnForm({ ...grnForm, warehouseCode: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg bg-white font-mono"
                  >
                    <option value="WH-RM">WH-RM (Raw Material Store)</option>
                    <option value="WH-WIP">WH-WIP (Assembly Hall)</option>
                    <option value="WH-FG">WH-FG (Finished Goods Yard)</option>
                  </select>
                </div>
              </div>

              {/* QC Verification Toggle */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-800">Quality Control (QC) Physical Inspection</div>
                  <div className="text-[10px] text-slate-500">Damage check, rating test, and serial verification</div>
                </div>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={grnForm.qcPass}
                    onChange={(e) => setGrnForm({ ...grnForm, qcPass: e.target.checked })}
                    className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                  />
                  <span className="font-bold text-emerald-700 text-xs">QC PASSED</span>
                </label>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Inward Notes / Storage Bin Location</label>
                <textarea
                  rows={2}
                  value={grnForm.remarks}
                  onChange={(e) => setGrnForm({ ...grnForm, remarks: e.target.value })}
                  placeholder="e.g. Bin Location: Bay 1, Rack 04..."
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowGrnModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-semibold shadow-sm flex items-center space-x-1.5"
                >
                  <PackageCheck className="w-4 h-4" />
                  <span>Confirm Inward & Update Stock</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      </div>
    </RoleGuard>
  );
}
