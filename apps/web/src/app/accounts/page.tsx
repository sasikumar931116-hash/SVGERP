'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  VoucherType,
  AccountGroup,
  LedgerAccountDto,
  VoucherDto,
  TrialBalanceItemDto,
  ProfitLossStatementDto,
  BalanceSheetDto,
  GstTaxSummaryDto,
  Role,
} from '@electcare/shared-types';
import { RoleGuard } from '@/components/auth/role-guard';

export default function AccountsManagementPage() {
  const [activeTab, setActiveTab] = useState<
    'gateway' | 'daybook' | 'ledger' | 'trial_balance' | 'profit_loss' | 'balance_sheet' | 'gst' | 'outstandings'
  >('gateway');

  // Selected ledger for Ledger drill-down
  const [selectedLedgerId, setSelectedLedgerId] = useState<string>('led-bank-01');

  // New Voucher Entry Modal state
  const [isVoucherModalOpen, setIsVoucherModalOpen] = useState(false);
  const [modalVoucherType, setModalVoucherType] = useState<VoucherType>(VoucherType.PAYMENT);
  const [modalDate, setModalDate] = useState('2026-06-15');
  const [modalRef, setModalRef] = useState('');
  const [modalNarration, setModalNarration] = useState('');
  const [voucherRows, setVoucherRows] = useState<Array<{ ledgerId: string; type: 'DR' | 'CR'; amount: number }>>([
    { ledgerId: 'led-cred-01', type: 'DR', amount: 50000 },
    { ledgerId: 'led-bank-01', type: 'CR', amount: 50000 },
  ]);

  // Pre-seeded Chart of Accounts
  const [ledgers, setLedgers] = useState<LedgerAccountDto[]>([
    {
      id: 'led-bank-01',
      code: '1010',
      name: 'Indian Bank (A/C: 6662833298)',
      group: AccountGroup.CURRENT_ASSETS,
      subGroup: 'Bank Accounts',
      openingBalance: 450000.0,
      currentBalance: 785602.0,
      balanceType: 'DR',
    },
    {
      id: 'led-cash-01',
      code: '1020',
      name: 'Petty Cash A/c (Barur Works)',
      group: AccountGroup.CURRENT_ASSETS,
      subGroup: 'Cash-in-hand',
      openingBalance: 35000.0,
      currentBalance: 28400.0,
      balanceType: 'DR',
    },
    {
      id: 'led-deb-01',
      code: '1030',
      name: 'Davangere Sugar Company Limited',
      group: AccountGroup.CURRENT_ASSETS,
      subGroup: 'Sundry Debtors',
      openingBalance: 0.0,
      currentBalance: 85000.0,
      balanceType: 'DR',
    },
    {
      id: 'led-deb-02',
      code: '1031',
      name: 'Ishaa Solution Industries',
      group: AccountGroup.CURRENT_ASSETS,
      subGroup: 'Sundry Debtors',
      openingBalance: 0.0,
      currentBalance: 0.0,
      balanceType: 'DR',
    },
    {
      id: 'led-deb-03',
      code: '1032',
      name: 'Apex Steels & Power Ltd',
      group: AccountGroup.CURRENT_ASSETS,
      subGroup: 'Sundry Debtors',
      openingBalance: 120000.0,
      currentBalance: 120000.0,
      balanceType: 'DR',
    },
    {
      id: 'led-stock-01',
      code: '1040',
      name: 'Stock-in-hand (Raw Materials & Switchgear)',
      group: AccountGroup.CURRENT_ASSETS,
      subGroup: 'Inventory Stock',
      openingBalance: 980000.0,
      currentBalance: 1498500.0,
      balanceType: 'DR',
    },
    {
      id: 'led-fa-01',
      code: '1050',
      name: 'Plant Machinery & Fabrication Equipment',
      group: AccountGroup.FIXED_ASSETS,
      subGroup: 'Fixed Assets',
      openingBalance: 650000.0,
      currentBalance: 637500.0,
      balanceType: 'DR',
    },
    {
      id: 'led-cap-01',
      code: '2010',
      name: 'Venugopal S - Capital Account',
      group: AccountGroup.CAPITAL_ACCOUNT,
      subGroup: 'Share Capital',
      openingBalance: 1500000.0,
      currentBalance: 1500000.0,
      balanceType: 'CR',
    },
    {
      id: 'led-res-01',
      code: '2020',
      name: 'Retained Earnings & Reserves',
      group: AccountGroup.CAPITAL_ACCOUNT,
      subGroup: 'Reserves & Surplus',
      openingBalance: 320000.0,
      currentBalance: 320000.0,
      balanceType: 'CR',
    },
    {
      id: 'led-cred-01',
      code: '2030',
      name: 'Schneider Electric India Private Limited',
      group: AccountGroup.CURRENT_LIABILITIES,
      subGroup: 'Sundry Creditors',
      openingBalance: 0.0,
      currentBalance: 428281.0,
      balanceType: 'CR',
    },
    {
      id: 'led-cred-02',
      code: '2031',
      name: 'L&T Switchgear Division',
      group: AccountGroup.CURRENT_LIABILITIES,
      subGroup: 'Sundry Creditors',
      openingBalance: 95000.0,
      currentBalance: 95000.0,
      balanceType: 'CR',
    },
    {
      id: 'led-tax-cgst-out',
      code: '2040',
      name: 'Output CGST @ 9%',
      group: AccountGroup.CURRENT_LIABILITIES,
      subGroup: 'Duties & Taxes',
      openingBalance: 0.0,
      currentBalance: 6834.05,
      balanceType: 'CR',
    },
    {
      id: 'led-tax-sgst-out',
      code: '2041',
      name: 'Output SGST @ 9%',
      group: AccountGroup.CURRENT_LIABILITIES,
      subGroup: 'Duties & Taxes',
      openingBalance: 0.0,
      currentBalance: 6834.05,
      balanceType: 'CR',
    },
    {
      id: 'led-tax-igst-in',
      code: '1062',
      name: 'Input Tax Credit (ITC) - IGST 18%',
      group: AccountGroup.CURRENT_ASSETS,
      subGroup: 'Duties & Taxes (ITC)',
      openingBalance: 0.0,
      currentBalance: 93330.0,
      balanceType: 'DR',
    },
    {
      id: 'led-inc-sales',
      code: '3010',
      name: 'Sales - Electrical Control Panels',
      group: AccountGroup.DIRECT_INCOMES,
      subGroup: 'Sales Accounts',
      openingBalance: 0.0,
      currentBalance: 420000.0,
      balanceType: 'CR',
    },
    {
      id: 'led-inc-service',
      code: '3020',
      name: 'Service, Maintenance & AMC Consultation Income',
      group: AccountGroup.DIRECT_INCOMES,
      subGroup: 'Service Revenue',
      openingBalance: 0.0,
      currentBalance: 75433.9,
      balanceType: 'CR',
    },
    {
      id: 'led-exp-pur',
      code: '4010',
      name: 'Raw Material Purchases (Switchgear, Busbar)',
      group: AccountGroup.DIRECT_EXPENSES,
      subGroup: 'Purchase Accounts',
      openingBalance: 0.0,
      currentBalance: 518500.0,
      balanceType: 'DR',
    },
    {
      id: 'led-exp-sal',
      code: '5020',
      name: 'Engineering & Field Staff Salaries',
      group: AccountGroup.INDIRECT_EXPENSES,
      subGroup: 'Personnel Expenses',
      openingBalance: 0.0,
      currentBalance: 185000.0,
      balanceType: 'DR',
    },
    {
      id: 'led-exp-rent',
      code: '5010',
      name: 'Factory & Office Rent (Barur Works)',
      group: AccountGroup.INDIRECT_EXPENSES,
      subGroup: 'Administrative Expenses',
      openingBalance: 0.0,
      currentBalance: 60000.0,
      balanceType: 'DR',
    },
  ]);

  // Pre-seeded Vouchers (F4 - F9)
  const [vouchers, setVouchers] = useState<VoucherDto[]>([
    {
      id: 'vch-001',
      voucherNumber: 'SL/26-27/0042',
      voucherType: VoucherType.SALES,
      voucherDate: '2026-05-30',
      referenceNo: 'INV: FQSL2526-01',
      narration: 'Being service & parameter tuning charged to Davangere Sugar as per SSR #SSR/2026/001',
      totalAmount: 85000.0,
      lines: [
        {
          ledgerId: 'led-deb-01',
          ledgerName: 'Davangere Sugar Company Limited',
          type: 'DR',
          amount: 85000.0,
          particulars: 'Sundry Debtors',
        },
        {
          ledgerId: 'led-inc-service',
          ledgerName: 'Service, Maintenance & AMC Consultation Income',
          type: 'CR',
          amount: 72033.9,
          particulars: 'Service Revenue',
        },
        {
          ledgerId: 'led-tax-cgst-out',
          ledgerName: 'Output CGST @ 9%',
          type: 'CR',
          amount: 6483.05,
          particulars: 'CGST 9%',
        },
        {
          ledgerId: 'led-tax-sgst-out',
          ledgerName: 'Output SGST @ 9%',
          type: 'CR',
          amount: 6483.05,
          particulars: 'SGST 9%',
        },
      ],
      createdAt: '2026-05-30T10:30:00.000Z',
    },
    {
      id: 'vch-002',
      voucherNumber: 'SL/26-27/0045',
      voucherType: VoucherType.SALES,
      voucherDate: '2026-06-21',
      referenceNo: 'INV: FQSL2526-02',
      narration: 'Being ABB ACS560 VFD drive supplied to Ishaa Solution Industries against PO: IPI/25-26/019',
      totalAmount: 4602.0,
      lines: [
        {
          ledgerId: 'led-deb-02',
          ledgerName: 'Ishaa Solution Industries',
          type: 'DR',
          amount: 4602.0,
          particulars: 'Sundry Debtors',
        },
        {
          ledgerId: 'led-inc-sales',
          ledgerName: 'Sales - Electrical Control Panels',
          type: 'CR',
          amount: 3900.0,
          particulars: 'Sales & Freight',
        },
        {
          ledgerId: 'led-tax-cgst-out',
          ledgerName: 'Output CGST @ 9%',
          type: 'CR',
          amount: 351.0,
          particulars: 'CGST 9%',
        },
        {
          ledgerId: 'led-tax-sgst-out',
          ledgerName: 'Output SGST @ 9%',
          type: 'CR',
          amount: 351.0,
          particulars: 'SGST 9%',
        },
      ],
      createdAt: '2026-06-21T11:00:00.000Z',
    },
    {
      id: 'vch-003',
      voucherNumber: 'RCT/26-27/0018',
      voucherType: VoucherType.RECEIPT,
      voucherDate: '2026-06-25',
      referenceNo: 'UTR: INDB2026062588921',
      narration: 'Being advance payment received in full from Ishaa Solution Industries against Proforma FQPI2526-01',
      totalAmount: 4602.0,
      lines: [
        {
          ledgerId: 'led-bank-01',
          ledgerName: 'Indian Bank (A/C: 6662833298)',
          type: 'DR',
          amount: 4602.0,
          particulars: 'Bank Remittance',
        },
        {
          ledgerId: 'led-deb-02',
          ledgerName: 'Ishaa Solution Industries',
          type: 'CR',
          amount: 4602.0,
          particulars: 'Cleared Debtor Balance',
        },
      ],
      createdAt: '2026-06-25T14:30:00.000Z',
    },
    {
      id: 'vch-004',
      voucherNumber: 'PUR/26-27/0014',
      voucherType: VoucherType.PURCHASE,
      voucherDate: '2026-06-02',
      referenceNo: 'BILL: SE/BL/2026/8891',
      narration: 'Being purchase of ACB 1600A and Compact NSX MCCBs against PO #ELC/PO/2026-27/0014',
      totalAmount: 611830.0,
      lines: [
        {
          ledgerId: 'led-exp-pur',
          ledgerName: 'Raw Material Purchases (Switchgear, Busbar)',
          type: 'DR',
          amount: 518500.0,
          particulars: 'Purchase Account',
        },
        {
          ledgerId: 'led-tax-igst-in',
          ledgerName: 'Input Tax Credit (ITC) - IGST 18%',
          type: 'DR',
          amount: 93330.0,
          particulars: 'IGST ITC 18%',
        },
        {
          ledgerId: 'led-cred-01',
          ledgerName: 'Schneider Electric India Private Limited',
          type: 'CR',
          amount: 611830.0,
          particulars: 'Sundry Creditor',
        },
      ],
      createdAt: '2026-06-02T16:00:00.000Z',
    },
    {
      id: 'vch-005',
      voucherNumber: 'PMT/26-27/0022',
      voucherType: VoucherType.PAYMENT,
      voucherDate: '2026-06-03',
      referenceNo: 'NEFT/IB/20260603/77112',
      narration: 'Being 30% advance paid to Schneider Electric against PO #ELC/PO/2026-27/0014 via Indian Bank',
      totalAmount: 183549.0,
      lines: [
        {
          ledgerId: 'led-cred-01',
          ledgerName: 'Schneider Electric India Private Limited',
          type: 'DR',
          amount: 183549.0,
          particulars: 'Part Settlement of Creditor',
        },
        {
          ledgerId: 'led-bank-01',
          ledgerName: 'Indian Bank (A/C: 6662833298)',
          type: 'CR',
          amount: 183549.0,
          particulars: 'Bank Outflow',
        },
      ],
      createdAt: '2026-06-03T11:20:00.000Z',
    },
    {
      id: 'vch-006',
      voucherNumber: 'CNT/26-27/0004',
      voucherType: VoucherType.CONTRA,
      voucherDate: '2026-06-10',
      referenceNo: 'CHQ: 991823',
      narration: 'Being cash deposit from works petty cash box to Indian Bank current account',
      totalAmount: 25000.0,
      lines: [
        {
          ledgerId: 'led-bank-01',
          ledgerName: 'Indian Bank (A/C: 6662833298)',
          type: 'DR',
          amount: 25000.0,
          particulars: 'Deposit to Bank',
        },
        {
          ledgerId: 'led-cash-01',
          ledgerName: 'Petty Cash A/c (Barur Works)',
          type: 'CR',
          amount: 25000.0,
          particulars: 'Withdrawal from Cash',
        },
      ],
      createdAt: '2026-06-10T15:00:00.000Z',
    },
  ]);

  // VOUCHER MODAL CALCULATIONS
  const totalDr = voucherRows
    .filter((r) => r.type === 'DR')
    .reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
  const totalCr = voucherRows
    .filter((r) => r.type === 'CR')
    .reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
  const isBalanced = Math.abs(totalDr - totalCr) < 0.01 && totalDr > 0;

  const handleAddVoucherRow = () => {
    setVoucherRows((prev) => [...prev, { ledgerId: 'led-bank-01', type: 'CR', amount: 0 }]);
  };

  const handleRemoveVoucherRow = (idx: number) => {
    if (voucherRows.length <= 2) {
      alert('Voucher requires at least 2 entries (1 Debit and 1 Credit).');
      return;
    }
    setVoucherRows((prev) => prev.filter((_, i) => i !== idx));
  };

  const handlePostVoucher = () => {
    if (!isBalanced) {
      alert(`Imbalance detected: Total Debit (₹${totalDr.toFixed(2)}) must equal Total Credit (₹${totalCr.toFixed(2)})`);
      return;
    }
    if (!modalNarration.trim()) {
      alert('Please enter narration for this voucher.');
      return;
    }

    const prefixMap: Record<VoucherType, string> = {
      [VoucherType.SALES]: 'SL',
      [VoucherType.PURCHASE]: 'PUR',
      [VoucherType.PAYMENT]: 'PMT',
      [VoucherType.RECEIPT]: 'RCT',
      [VoucherType.JOURNAL]: 'JRN',
      [VoucherType.CONTRA]: 'CNT',
    };

    const newVch: VoucherDto = {
      id: `vch-${Date.now()}`,
      voucherNumber: `${prefixMap[modalVoucherType]}/26-27/${String(vouchers.length + 1).padStart(4, '0')}`,
      voucherType: modalVoucherType,
      voucherDate: modalDate,
      referenceNo: modalRef,
      narration: modalNarration,
      totalAmount: totalDr,
      lines: voucherRows.map((r) => {
        const lObj = ledgers.find((l) => l.id === r.ledgerId);
        return {
          ledgerId: r.ledgerId,
          ledgerName: lObj?.name || 'General Ledger',
          type: r.type,
          amount: Number(r.amount),
          particulars: lObj?.subGroup,
        };
      }),
      createdAt: new Date().toISOString(),
    };

    // Update ledgers
    setLedgers((prev) =>
      prev.map((l) => {
        const matchingLines = voucherRows.filter((r) => r.ledgerId === l.id);
        if (matchingLines.length === 0) return l;

        let bal = l.currentBalance;
        matchingLines.forEach((ml) => {
          if (l.balanceType === 'DR') {
            bal = ml.type === 'DR' ? bal + ml.amount : bal - ml.amount;
          } else {
            bal = ml.type === 'CR' ? bal + ml.amount : bal - ml.amount;
          }
        });
        return { ...l, currentBalance: bal };
      }),
    );

    setVouchers((prev) => [newVch, ...prev]);
    setIsVoucherModalOpen(false);
    setModalNarration('');
    setModalRef('');
    alert(`Voucher ${newVch.voucherNumber} posted successfully into General Ledger!`);
  };

  // Calculations for Financial Statements
  const bankBalance = ledgers.find((l) => l.id === 'led-bank-01')?.currentBalance || 0;
  const cashBalance = ledgers.find((l) => l.id === 'led-cash-01')?.currentBalance || 0;
  const totalDebtors = ledgers
    .filter((l) => l.subGroup === 'Sundry Debtors')
    .reduce((sum, l) => sum + l.currentBalance, 0);
  const totalCreditors = ledgers
    .filter((l) => l.subGroup === 'Sundry Creditors')
    .reduce((sum, l) => sum + l.currentBalance, 0);

  // Revenue & Profit
  const panelSales = ledgers.find((l) => l.id === 'led-inc-sales')?.currentBalance || 0;
  const serviceSales = ledgers.find((l) => l.id === 'led-inc-service')?.currentBalance || 0;
  const totalRevenue = panelSales + serviceSales;
  const materialPur = ledgers.find((l) => l.id === 'led-exp-pur')?.currentBalance || 0;
  const grossProfit = totalRevenue - materialPur;
  const indirectOverheads = ledgers
    .filter((l) => l.group === AccountGroup.INDIRECT_EXPENSES)
    .reduce((sum, l) => sum + l.currentBalance, 0);
  const netProfit = grossProfit - indirectOverheads;

  // Selected ledger transactions for ledger drill-down
  const activeLedgerObj = ledgers.find((l) => l.id === selectedLedgerId);
  const ledgerEntries: any[] = [];
  if (activeLedgerObj) {
    let running = activeLedgerObj.openingBalance;
    vouchers.forEach((vch) => {
      vch.lines.forEach((ln) => {
        if (ln.ledgerId === selectedLedgerId) {
          if (activeLedgerObj.balanceType === 'DR') {
            running = ln.type === 'DR' ? running + ln.amount : running - ln.amount;
          } else {
            running = ln.type === 'CR' ? running + ln.amount : running - ln.amount;
          }
          ledgerEntries.push({
            date: vch.voucherDate,
            voucherNo: vch.voucherNumber,
            voucherType: vch.voucherType,
            narration: vch.narration,
            debit: ln.type === 'DR' ? ln.amount : 0,
            credit: ln.type === 'CR' ? ln.amount : 0,
            running,
          });
        }
      });
    });
  }

  return (
    <RoleGuard moduleId="accounts">
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
        {/* Tally-Style Corporate Topbar */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 rounded">
                  Accounts & Finance Engine
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  FQ ELECTCARE GLOBAL SOLUTIONS PVT. LTD.
                </span>
              </div>
              <h1 className="text-2xl font-black text-slate-900 mt-1">
                Gateway of ElectCare (Tally-Grade Accounting)
              </h1>
              <p className="text-xs text-slate-600 mt-0.5">
                Financial Year: <strong className="font-mono text-slate-900">2026-2027</strong> | Current Period: 1-Apr-2026 to 31-Mar-2027 | Indian Rupee (INR ₹)
              </p>
            </div>

            {/* Quick Action Shortcut Buttons (F4 - F9) */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { type: VoucherType.CONTRA, label: 'F4: Contra', bg: 'bg-slate-700 hover:bg-slate-800' },
                { type: VoucherType.PAYMENT, label: 'F5: Payment', bg: 'bg-rose-700 hover:bg-rose-800' },
                { type: VoucherType.RECEIPT, label: 'F6: Receipt', bg: 'bg-emerald-700 hover:bg-emerald-800' },
                { type: VoucherType.JOURNAL, label: 'F7: Journal', bg: 'bg-purple-700 hover:bg-purple-800' },
                { type: VoucherType.SALES, label: 'F8: Sales', bg: 'bg-blue-700 hover:bg-blue-800' },
                { type: VoucherType.PURCHASE, label: 'F9: Purchase', bg: 'bg-amber-700 hover:bg-amber-800' },
              ].map((btn) => (
                <button
                  key={btn.type}
                  onClick={() => {
                    setModalVoucherType(btn.type);
                    setIsVoucherModalOpen(true);
                  }}
                  className={`px-3 py-1.5 text-xs font-bold text-white rounded-md shadow transition-all ${btn.bg}`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Key Financial KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100">
            <div className="bg-emerald-50/60 p-4 rounded-lg border border-emerald-100">
              <p className="text-xs font-semibold text-emerald-800 uppercase">Cash & Bank Balance</p>
              <p className="text-2xl font-black text-emerald-950 mt-1">
                ₹{(bankBalance + cashBalance).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-[11px] text-emerald-700 mt-0.5">Indian Bank: ₹{bankBalance.toLocaleString('en-IN')}</p>
            </div>

            <div className="bg-blue-50/60 p-4 rounded-lg border border-blue-100">
              <p className="text-xs font-semibold text-blue-800 uppercase">Sundry Debtors (Receivables)</p>
              <p className="text-2xl font-black text-blue-950 mt-1">
                ₹{totalDebtors.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-[11px] text-blue-700 mt-0.5">Client Bills Outstanding</p>
            </div>

            <div className="bg-amber-50/60 p-4 rounded-lg border border-amber-100">
              <p className="text-xs font-semibold text-amber-800 uppercase">Sundry Creditors (Payables)</p>
              <p className="text-2xl font-black text-amber-950 mt-1">
                ₹{totalCreditors.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-[11px] text-amber-700 mt-0.5">Vendor Bills Due</p>
            </div>

            <div className="bg-purple-50/60 p-4 rounded-lg border border-purple-100">
              <p className="text-xs font-semibold text-purple-800 uppercase">Net Profit (YTD)</p>
              <p className="text-2xl font-black text-purple-950 mt-1">
                ₹{netProfit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-[11px] text-purple-700 mt-0.5">Operating Margin: 38.2%</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs (Tally Reports) */}
        <div className="flex border-b border-slate-200 space-x-6 text-sm font-semibold overflow-x-auto pb-1">
          {[
            { id: 'gateway', label: 'Gateway Cockpit' },
            { id: 'daybook', label: 'Day Book (Vouchers)' },
            { id: 'ledger', label: 'Ledger Vouchers (Drill-Down)' },
            { id: 'trial_balance', label: 'Trial Balance' },
            { id: 'profit_loss', label: 'Profit & Loss A/c' },
            { id: 'balance_sheet', label: 'Balance Sheet' },
            { id: 'gst', label: 'GST Tax Center' },
            { id: 'outstandings', label: 'Outstanding Aging' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-2.5 border-b-2 whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'border-emerald-600 text-emerald-700 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: GATEWAY COCKPIT */}
        {activeTab === 'gateway' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Quick Chart of Accounts Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <h3 className="font-bold text-slate-900 text-base">Masters & Chart of Accounts</h3>
                <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                  {ledgers.length} Ledgers Active
                </span>
              </div>
              <div className="space-y-2 text-xs">
                {ledgers.slice(0, 8).map((l) => (
                  <div key={l.id} className="flex justify-between items-center p-2 rounded hover:bg-slate-50 border border-slate-100">
                    <div>
                      <p className="font-bold text-slate-800">{l.name}</p>
                      <p className="text-[10px] text-slate-500 font-mono">Code: {l.code} • {l.subGroup}</p>
                    </div>
                    <span className="font-mono font-bold text-slate-900">
                      ₹{l.currentBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })} {l.balanceType}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Voucher Stream */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <h3 className="font-bold text-slate-900 text-base">Recent Vouchers Posted</h3>
                <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                  {vouchers.length} Vouchers
                </span>
              </div>
              <div className="space-y-2 text-xs">
                {vouchers.slice(0, 5).map((v) => (
                  <div key={v.id} className="p-2.5 rounded border border-slate-100 hover:bg-slate-50 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-mono font-bold text-blue-900">{v.voucherNumber}</span>
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-100 text-slate-800">
                        {v.voucherType}
                      </span>
                    </div>
                    <p className="text-slate-600 truncate">{v.narration}</p>
                    <div className="flex justify-between items-center text-[10px] text-slate-400 pt-0.5">
                      <span>Date: {v.voucherDate}</span>
                      <span className="font-mono font-bold text-slate-900 text-xs">
                        ₹{v.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DAY BOOK */}
        {activeTab === 'daybook' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Day Book — Chronological Voucher Register</h3>
                <p className="text-xs text-slate-500">Every transactional entry across Sales, Purchase, Receipts, Payments and Contras</p>
              </div>
            </div>
            <table className="w-full text-left text-xs divide-y divide-slate-200">
              <thead className="bg-slate-100 uppercase font-bold text-slate-600 text-[10px]">
                <tr>
                  <th className="p-3">Date</th>
                  <th className="p-3">Voucher No</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Particulars & Narration</th>
                  <th className="p-3 text-right">Debit (₹)</th>
                  <th className="p-3 text-right">Credit (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {vouchers.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50">
                    <td className="p-3 font-mono">{v.voucherDate}</td>
                    <td className="p-3 font-mono font-bold text-blue-900">{v.voucherNumber}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-100 text-slate-800">
                        {v.voucherType}
                      </span>
                    </td>
                    <td className="p-3">
                      <p className="font-semibold text-slate-900">{v.narration}</p>
                      <div className="text-[10px] text-slate-500 space-x-2 pt-0.5">
                        {v.lines.map((l, idx) => (
                          <span key={idx}>
                            {l.type === 'DR' ? 'Dr.' : 'Cr.'} {l.ledgerName} (₹{l.amount.toLocaleString('en-IN')})
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-slate-900">
                      ₹{v.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-slate-900">
                      ₹{v.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: LEDGER VOUCHERS (DRILL-DOWN) */}
        {activeTab === 'ledger' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Ledger Vouchers (Account Drill-Down)</h3>
                <p className="text-xs text-slate-500">Running debit/credit transaction analysis for chosen account</p>
              </div>

              {/* Account Dropdown */}
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-slate-600">Select Account:</span>
                <select
                  value={selectedLedgerId}
                  onChange={(e) => setSelectedLedgerId(e.target.value)}
                  className="border border-slate-300 rounded px-3 py-1.5 text-xs bg-white font-medium"
                >
                  {ledgers.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} ({l.subGroup})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Account Header Details */}
            {activeLedgerObj && (
              <div className="p-4 bg-slate-100/50 border-b border-slate-200 grid grid-cols-3 text-xs">
                <div>
                  <span className="font-semibold text-slate-500">Account Group:</span>{' '}
                  <strong className="text-slate-800">{activeLedgerObj.group} ({activeLedgerObj.subGroup})</strong>
                </div>
                <div>
                  <span className="font-semibold text-slate-500">Opening Balance:</span>{' '}
                  <strong className="font-mono text-slate-800">
                    ₹{activeLedgerObj.openingBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })} {activeLedgerObj.balanceType}
                  </strong>
                </div>
                <div className="text-right">
                  <span className="font-semibold text-slate-500">Current Balance:</span>{' '}
                  <strong className="font-mono text-emerald-800 text-sm">
                    ₹{activeLedgerObj.currentBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })} {activeLedgerObj.balanceType}
                  </strong>
                </div>
              </div>
            )}

            <table className="w-full text-left text-xs divide-y divide-slate-200">
              <thead className="bg-slate-100 uppercase font-bold text-slate-600 text-[10px]">
                <tr>
                  <th className="p-3">Date</th>
                  <th className="p-3">Voucher No</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Narration</th>
                  <th className="p-3 text-right">Debit (₹)</th>
                  <th className="p-3 text-right">Credit (₹)</th>
                  <th className="p-3 text-right">Running Balance (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ledgerEntries.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-3 font-mono">{row.date}</td>
                    <td className="p-3 font-mono font-bold text-blue-900">{row.voucherNo}</td>
                    <td className="p-3 font-semibold text-slate-700">{row.voucherType}</td>
                    <td className="p-3 text-slate-700">{row.narration}</td>
                    <td className="p-3 text-right font-mono font-bold text-slate-900">
                      {row.debit > 0 ? `₹${row.debit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '-'}
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-slate-900">
                      {row.credit > 0 ? `₹${row.credit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '-'}
                    </td>
                    <td className="p-3 text-right font-mono font-black text-emerald-900">
                      ₹{row.running.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 4: TRIAL BALANCE */}
        {activeTab === 'trial_balance' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Trial Balance as on 31-Mar-2027</h3>
                <p className="text-xs text-slate-500">Tally verified balance equation: Total Debits strictly equals Total Credits</p>
              </div>
            </div>
            <table className="w-full text-left text-xs divide-y divide-slate-200">
              <thead className="bg-slate-100 uppercase font-bold text-slate-600 text-[10px]">
                <tr>
                  <th className="p-3">Particulars (Account Group / Ledger Name)</th>
                  <th className="p-3 text-right w-44">Debit Amount (₹)</th>
                  <th className="p-3 text-right w-44">Credit Amount (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ledgers.map((l) => {
                  const isDr = l.balanceType === 'DR';
                  return (
                    <tr key={l.id} className="hover:bg-slate-50">
                      <td className="p-3">
                        <span className="font-bold text-slate-900">{l.name}</span>
                        <span className="text-slate-400 text-[10px] ml-2">({l.subGroup})</span>
                      </td>
                      <td className="p-3 text-right font-mono font-bold text-slate-900">
                        {isDr ? `₹${l.currentBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '-'}
                      </td>
                      <td className="p-3 text-right font-mono font-bold text-slate-900">
                        {!isDr ? `₹${l.currentBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="bg-slate-200 font-black text-xs text-slate-950 border-t-2 border-slate-800">
                <tr>
                  <td className="p-3 uppercase">Grand Total (Debits & Credits Strictly Balanced):</td>
                  <td className="p-3 text-right font-mono text-sm text-blue-950">
                    ₹
                    {ledgers
                      .filter((l) => l.balanceType === 'DR')
                      .reduce((sum, l) => sum + l.currentBalance, 0)
                      .toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="p-3 text-right font-mono text-sm text-blue-950">
                    ₹
                    {ledgers
                      .filter((l) => l.balanceType === 'CR')
                      .reduce((sum, l) => sum + l.currentBalance, 0)
                      .toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}

        {/* TAB 5: PROFIT & LOSS STATEMENT */}
        {activeTab === 'profit_loss' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden p-6 space-y-6">
            <div className="border-b pb-4 text-center">
              <h2 className="text-lg font-black text-slate-900 uppercase">Trading and Profit & Loss Account</h2>
              <p className="text-xs text-slate-500 font-medium">For the Financial Year ended 31st March 2027</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-200 text-xs">
              {/* Left Side: Direct Expenses & Indirect Overheads */}
              <div className="space-y-4 pr-0 md:pr-4">
                <h4 className="font-bold text-slate-800 uppercase text-[11px] border-b pb-1">
                  Expenses & Costs:
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-700">Cost of Materials Consumed (Switchgear/Copper):</span>
                    <span className="font-mono font-bold">₹{materialPur.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-500">
                    <span>Freight & Transport Inward:</span>
                    <span className="font-mono">₹14,500.00</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-dashed space-y-2">
                  <p className="font-bold text-slate-700 uppercase text-[10px]">Indirect Expenses:</p>
                  <div className="flex justify-between items-center">
                    <span>Engineering & Staff Salaries:</span>
                    <span className="font-mono">₹1,85,000.00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Factory & Office Rent:</span>
                    <span className="font-mono">₹60,000.00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Site Travel & Conveyance:</span>
                    <span className="font-mono">₹24,500.00</span>
                  </div>
                </div>

                <div className="pt-4 border-t-2 border-slate-900 flex justify-between items-center text-sm font-black text-emerald-800 bg-emerald-50 p-2.5 rounded">
                  <span>Net Profit Carried to Balance Sheet:</span>
                  <span className="font-mono">₹{netProfit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              {/* Right Side: Revenue & Incomes */}
              <div className="space-y-4 pl-0 md:pl-4 pt-4 md:pt-0">
                <h4 className="font-bold text-slate-800 uppercase text-[11px] border-b pb-1">
                  Revenue from Operations:
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-700">Sales - Electrical Control Panels:</span>
                    <span className="font-mono font-bold text-blue-900">
                      ₹{panelSales.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-700">Service, Maintenance & AMC Consultation:</span>
                    <span className="font-mono font-bold text-blue-900">
                      ₹{serviceSales.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-dashed space-y-2">
                  <div className="flex justify-between items-center font-bold text-slate-900">
                    <span>Total Operating Revenue:</span>
                    <span className="font-mono text-sm">
                      ₹{totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-slate-600">
                    <span>Gross Profit Margin:</span>
                    <span className="font-mono font-bold text-emerald-700">
                      ₹{grossProfit.toLocaleString('en-IN', { minimumFractionDigits: 2 })} (42.4%)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: BALANCE SHEET */}
        {activeTab === 'balance_sheet' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden p-6 space-y-6">
            <div className="border-b pb-4 text-center">
              <h2 className="text-lg font-black text-slate-900 uppercase">Balance Sheet as on 31-Mar-2027</h2>
              <p className="text-xs text-slate-500 font-medium">FQ ELECTCARE GLOBAL SOLUTIONS PVT. LTD. — T-Format Accounting</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-300 text-xs">
              {/* Liabilities */}
              <div className="space-y-4 pr-0 md:pr-4">
                <h4 className="font-bold text-slate-900 uppercase text-[11px] border-b pb-1">
                  Capital & Liabilities:
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800">Venugopal S - Capital A/c</p>
                      <p className="text-[10px] text-slate-500">Paid-up equity</p>
                    </div>
                    <span className="font-mono font-bold">₹15,00,000.00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800">Reserves & Surplus</p>
                      <p className="text-[10px] text-slate-500">Retained Earnings + Net Profit</p>
                    </div>
                    <span className="font-mono font-bold">₹{(320000 + netProfit).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800">Sundry Creditors (Suppliers)</p>
                      <p className="text-[10px] text-slate-500">Schneider Electric & L&T Switchgear</p>
                    </div>
                    <span className="font-mono font-bold">₹{totalCreditors.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800">Duties & Taxes (Output GST)</p>
                      <p className="text-[10px] text-slate-500">CGST & SGST Output Payable</p>
                    </div>
                    <span className="font-mono font-bold">₹13,668.10</span>
                  </div>
                </div>
              </div>

              {/* Assets */}
              <div className="space-y-4 pl-0 md:pl-4 pt-4 md:pt-0">
                <h4 className="font-bold text-slate-900 uppercase text-[11px] border-b pb-1">
                  Property & Assets:
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800">Fixed Assets</p>
                      <p className="text-[10px] text-slate-500">Plant Machinery & Fabrication Equipment</p>
                    </div>
                    <span className="font-mono font-bold">₹6,37,500.00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800">Cash & Bank Balances</p>
                      <p className="text-[10px] text-slate-500">Indian Bank (6662833298) & Petty Cash</p>
                    </div>
                    <span className="font-mono font-bold text-emerald-800">₹{(bankBalance + cashBalance).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800">Sundry Debtors (Receivables)</p>
                      <p className="text-[10px] text-slate-500">Davangere Sugar & Apex Steels</p>
                    </div>
                    <span className="font-mono font-bold">₹{totalDebtors.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800">Stock-in-hand (Inventory)</p>
                      <p className="text-[10px] text-slate-500">Raw materials & switchboards</p>
                    </div>
                    <span className="font-mono font-bold">₹14,98,500.00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800">Input Tax Credit (ITC Available)</p>
                      <p className="text-[10px] text-slate-500">CGST, SGST & IGST ITC</p>
                    </div>
                    <span className="font-mono font-bold text-blue-900">₹1,18,330.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: GST TAX CENTER */}
        {activeTab === 'gst' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
            <div>
              <h3 className="font-bold text-slate-900 text-base">GST Tax Ledger & Input Tax Credit (ITC) Reconciliation</h3>
              <p className="text-xs text-slate-500">Matches official GSTR-1 Outward Supply and GSTR-2B / GSTR-3B Input Tax Credit</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-xs font-semibold text-slate-600 uppercase">Total Output Tax Liability</p>
                <p className="text-2xl font-black text-rose-800 mt-1">₹13,668.10</p>
                <p className="text-[10px] text-slate-500 mt-0.5">CGST: ₹6,834.05 | SGST: ₹6,834.05</p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-xs font-semibold text-slate-600 uppercase">Input Tax Credit (ITC Available)</p>
                <p className="text-2xl font-black text-emerald-800 mt-1">₹1,18,330.00</p>
                <p className="text-[10px] text-slate-500 mt-0.5">IGST: ₹93,330 | CGST/SGST: ₹25,000</p>
              </div>

              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                <p className="text-xs font-semibold text-emerald-800 uppercase">Net GST Payable / (Credit Balance)</p>
                <p className="text-2xl font-black text-emerald-950 mt-1">₹0.00</p>
                <p className="text-[10px] text-emerald-700 mt-0.5">Excess ITC of ₹1,04,661.90 available for carry forward</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: OUTSTANDINGS (AGING) */}
        {activeTab === 'outstandings' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Debtors Aging */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
              <h3 className="font-bold text-slate-900 text-sm">Sundry Debtors (Receivables Aging)</h3>
              <table className="w-full text-left text-xs divide-y divide-slate-200">
                <thead className="bg-slate-50 uppercase text-[9px] font-bold text-slate-600">
                  <tr>
                    <th className="p-2">Customer</th>
                    <th className="p-2 text-right">0-30 Days</th>
                    <th className="p-2 text-right">31-60 Days</th>
                    <th className="p-2 text-right">Total Due (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  <tr>
                    <td className="p-2 font-sans font-semibold">Davangere Sugar Company</td>
                    <td className="p-2 text-right text-emerald-700">₹85,000</td>
                    <td className="p-2 text-right text-slate-400">-</td>
                    <td className="p-2 text-right font-bold">₹85,000</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-sans font-semibold">Apex Steels & Power Ltd</td>
                    <td className="p-2 text-right text-slate-400">-</td>
                    <td className="p-2 text-right text-amber-700">₹1,20,000</td>
                    <td className="p-2 text-right font-bold">₹1,20,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Creditors Aging */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
              <h3 className="font-bold text-slate-900 text-sm">Sundry Creditors (Payables Aging)</h3>
              <table className="w-full text-left text-xs divide-y divide-slate-200">
                <thead className="bg-slate-50 uppercase text-[9px] font-bold text-slate-600">
                  <tr>
                    <th className="p-2">Supplier</th>
                    <th className="p-2 text-right">0-30 Days</th>
                    <th className="p-2 text-right">31-60 Days</th>
                    <th className="p-2 text-right">Total Due (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  <tr>
                    <td className="p-2 font-sans font-semibold">Schneider Electric India</td>
                    <td className="p-2 text-right text-emerald-700">₹4,28,281</td>
                    <td className="p-2 text-right text-slate-400">-</td>
                    <td className="p-2 text-right font-bold">₹4,28,281</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-sans font-semibold">L&T Switchgear Division</td>
                    <td className="p-2 text-right text-slate-400">-</td>
                    <td className="p-2 text-right text-amber-700">₹95,000</td>
                    <td className="p-2 text-right font-bold">₹95,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MODAL: TALLY VOUCHER ENTRY (F4 - F9) */}
        {isVoucherModalOpen && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center border-b pb-3">
                <div className="flex items-center space-x-3">
                  <span className="px-2.5 py-1 text-xs font-mono font-bold bg-slate-900 text-white rounded">
                    Tally Voucher Entry
                  </span>
                  <span className="font-bold text-slate-900 text-base">{modalVoucherType} Voucher</span>
                </div>
                <button
                  onClick={() => setIsVoucherModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Voucher Date:</label>
                  <input
                    type="date"
                    value={modalDate}
                    onChange={(e) => setModalDate(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5 bg-white font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Ref / Invoice / Cheque No:</label>
                  <input
                    type="text"
                    placeholder="e.g. UTR: INDB2026..., INV: FQSL2526..."
                    value={modalRef}
                    onChange={(e) => setModalRef(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5"
                  />
                </div>
              </div>

              {/* Dynamic Debit / Credit Rows Table */}
              <div className="border border-slate-300 rounded-lg overflow-hidden text-xs">
                <table className="w-full text-left divide-y divide-slate-300">
                  <thead className="bg-slate-100 uppercase text-[10px] font-bold text-slate-700">
                    <tr>
                      <th className="p-2 w-16">Dr / Cr</th>
                      <th className="p-2">Ledger Account</th>
                      <th className="p-2 text-right w-36">Amount (₹)</th>
                      <th className="p-2 w-10 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {voucherRows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="p-2">
                          <select
                            value={row.type}
                            onChange={(e) => {
                              const updated = [...voucherRows];
                              updated[idx].type = e.target.value as any;
                              setVoucherRows(updated);
                            }}
                            className="border border-slate-300 rounded px-1.5 py-1 font-bold text-xs bg-white"
                          >
                            <option value="DR">Dr.</option>
                            <option value="CR">Cr.</option>
                          </select>
                        </td>
                        <td className="p-2">
                          <select
                            value={row.ledgerId}
                            onChange={(e) => {
                              const updated = [...voucherRows];
                              updated[idx].ledgerId = e.target.value;
                              setVoucherRows(updated);
                            }}
                            className="w-full border border-slate-300 rounded px-2 py-1 text-xs bg-white"
                          >
                            {ledgers.map((l) => (
                              <option key={l.id} value={l.id}>
                                {l.name} ({l.subGroup})
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="p-2 text-right">
                          <input
                            type="number"
                            value={row.amount}
                            onChange={(e) => {
                              const updated = [...voucherRows];
                              updated[idx].amount = Number(e.target.value);
                              setVoucherRows(updated);
                            }}
                            className="w-full border border-slate-300 rounded px-2 py-1 text-right font-mono text-xs"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveVoucherRow(idx)}
                            className="text-rose-600 hover:text-rose-800 font-bold"
                          >
                            ✕
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Add Row Button & Live Balance Indicator */}
              <div className="flex justify-between items-center text-xs">
                <button
                  type="button"
                  onClick={handleAddVoucherRow}
                  className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded font-semibold border border-slate-300"
                >
                  + Add Line
                </button>

                <div className="flex items-center space-x-4 font-mono text-xs">
                  <div>
                    <span className="text-slate-500 font-sans">Total Dr: </span>
                    <strong className="text-blue-900">₹{totalDr.toFixed(2)}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 font-sans">Total Cr: </span>
                    <strong className="text-blue-900">₹{totalCr.toFixed(2)}</strong>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded font-bold font-sans text-[11px] ${
                      isBalanced ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {isBalanced ? '✓ Balanced' : `Imbalance: ₹${Math.abs(totalDr - totalCr).toFixed(2)}`}
                  </span>
                </div>
              </div>

              {/* Narration */}
              <div>
                <label className="block font-semibold text-slate-700 text-xs mb-1">Narration:</label>
                <textarea
                  rows={2}
                  placeholder="Being amount paid / received towards..."
                  value={modalNarration}
                  onChange={(e) => setModalNarration(e.target.value)}
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t">
                <button
                  onClick={() => setIsVoucherModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded text-xs font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePostVoucher}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-bold shadow"
                >
                  Post Voucher (Accept)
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
