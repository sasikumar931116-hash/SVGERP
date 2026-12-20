const fs = require('fs');
const path = require('path');

const clientAppPath = path.join(__dirname, '..', 'server', 'client_app.js');
let content = fs.readFileSync(clientAppPath, 'utf8');

const targetFunction = `function renderAccounts() {
  return \`
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 gap-3">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-emerald-100 text-emerald-800 rounded-full">Module 6: Accounts</span>
            <span class="text-xs font-semibold text-slate-500">Tally F4-F9 Double-Entry Engine</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Tally Double-Entry Vouchers, Day Book & General Ledger</h2>
          <p class="text-xs text-slate-600 mt-0.5">Strict double-entry balance validation (sum(Dr) == sum(Cr)), Sales Tax Invoices & Bank Receipts</p>
        </div>
        <button onclick="openPostVoucherModal()" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow flex items-center space-x-2">
          <i class="fa-solid fa-calculator"></i>
          <span>Post Tally Voucher (F4-F9)</span>
        </button>
      </div>

      <!-- Quick Balance Equation -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div class="p-3.5 bg-slate-50 border rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Trading & P&L Gross Profit</span>
          <span class="text-lg font-black text-emerald-800 font-mono">₹1,80,500.00 (42.4%)</span>
          <span class="text-[10px] text-emerald-600 block mt-0.5">Revenue ₹4,25,800 • Direct COGS ₹2,45,300</span>
        </div>
        <div class="p-3.5 bg-slate-50 border rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Balance Sheet Equation</span>
          <span class="text-lg font-black text-blue-900 font-mono">Total Assets = Liabilities ✓</span>
          <span class="text-[10px] text-blue-600 block mt-0.5">Double-entry ledger verified in real time</span>
        </div>
        <div class="p-3.5 bg-slate-50 border rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Indian Bank Barur A/C</span>
          <span class="text-lg font-black text-slate-900 font-mono">₹7,85,602.00</span>
          <span class="text-[10px] text-slate-500 block mt-0.5">IFSC: IDIB000B012 • Clean Reconciliation</span>
        </div>
      </div>

      <!-- Vouchers Register -->
      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
              <th class="p-3">Voucher No</th>
              <th class="p-3">Type</th>
              <th class="p-3">Date</th>
              <th class="p-3">Particulars / Ledger</th>
              <th class="p-3 text-right">Debit (₹)</th>
              <th class="p-3 text-right">Credit (₹)</th>
              <th class="p-3">Narration</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            \${tallyVouchers.map(v => \`
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-blue-900">\${v.no}</td>
                <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-800">\${v.type}</span></td>
                <td class="p-3 font-mono text-slate-600">\${v.date}</td>
                <td class="p-3 font-bold text-slate-900">\${v.party}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">₹\${v.debit.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">₹\${v.credit.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-slate-600 text-[11px] truncate max-w-xs">\${v.desc}</td>
              </tr>
            \`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  \`;
}`;

const replacementViews = `// =============================================================
// ENTERPRISE ACCOUNTS MODULE VIEWS (ERPNext / Odoo / SAP Standard)
// =============================================================

function renderAccountsAccessDenied() {
  return \`
    <div class="flex flex-col items-center justify-center h-full min-h-[480px] p-6 text-center">
      <div class="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center text-2xl font-bold mb-4 shadow-xs border border-rose-200">
        <i class="fa-solid fa-lock"></i>
      </div>
      <span class="px-3 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-full text-xs font-bold uppercase tracking-wider">Access Restricted — Accounts & Finance Suite</span>
      <h3 class="text-xl font-black text-slate-900 mt-3">Confidential Enterprise Financial System</h3>
      <p class="text-xs text-slate-600 max-w-md mt-2 leading-relaxed">
        Your current role (<strong class="text-slate-800">\${currentRole.replace(/_/g, ' ')}</strong>) is not granted clearance to view General Ledger, Chart of Accounts, Bank Reconciliation (BRS), or Statutory GST filings.
      </p>
      <div class="mt-4 p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-left text-xs max-w-md w-full">
        <div class="font-bold text-slate-800 mb-1.5 flex items-center space-x-1.5">
          <i class="fa-solid fa-user-shield text-blue-600"></i>
          <span>Authorized Financial Officers:</span>
        </div>
        <ul class="text-[11px] text-slate-600 space-y-1 list-disc list-inside">
          <li><strong>Deepa Sundaram</strong> (ACCOUNTS_USER) — Daily Invoicing, AR, AP, BRS & Day Book</li>
          <li><strong>Srinivasan R</strong> (FINANCE_USER) — CFO, Chart of Accounts, Compliance & Tax</li>
          <li><strong>Venugopal S</strong> (MD) — Executive Financial Oversight & Audit Sign-Off</li>
        </ul>
      </div>
      <button onclick="navigate('dashboard')" class="mt-6 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-xs transition-all flex items-center space-x-2">
        <i class="fa-solid fa-arrow-left"></i>
        <span>Return to Executive Dashboard</span>
      </button>
    </div>
  \`;
}

function renderAccounts() {
  const allowed = (typeof ROLE_PERMISSIONS !== 'undefined' && ROLE_PERMISSIONS[currentRole])
    ? ROLE_PERMISSIONS[currentRole].includes('accounts')
    : true;
  if (!allowed) {
    return renderAccountsAccessDenied();
  }

  const isFinanceAuthority = currentRole === 'FINANCE_USER' || currentRole === 'MD';
  const isAccountsOfficer = currentRole === 'ACCOUNTS_USER';

  let tabContentHtml = '';
  if (accountsSubTab === 'overview') tabContentHtml = renderAccountsOverview();
  else if (accountsSubTab === 'coa') tabContentHtml = renderAccountsCOA();
  else if (accountsSubTab === 'receivables') tabContentHtml = renderAccountsReceivables();
  else if (accountsSubTab === 'payables') tabContentHtml = renderAccountsPayables();
  else if (accountsSubTab === 'banking') tabContentHtml = renderAccountsBanking();
  else if (accountsSubTab === 'vouchers') tabContentHtml = renderAccountsVouchers();
  else if (accountsSubTab === 'statements') tabContentHtml = renderAccountsStatements();
  else tabContentHtml = renderAccountsOverview();

  const pendingInvoicesCount = customerInvoices.filter(i => i.status !== 'PAID').length;
  const pendingBillsCount = vendorBills.filter(b => b.status !== 'PAID').length;

  return \`
    <div class="space-y-4">
      <!-- Header & Role Governance Banner -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-3.5 gap-3">
        <div>
          <div class="flex items-center space-x-2 flex-wrap gap-y-1">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-emerald-100 text-emerald-800 rounded-full flex items-center space-x-1.5">
              <i class="fa-solid fa-calculator"></i>
              <span>Module 6: Accounts & Finance</span>
            </span>
            <span class="text-xs font-bold \${isFinanceAuthority ? 'bg-indigo-100 text-indigo-900 border border-indigo-200' : 'bg-purple-100 text-purple-900 border border-purple-200'} px-2.5 py-0.5 rounded-full flex items-center space-x-1">
              <i class="fa-solid \${isFinanceAuthority ? 'fa-shield-halved text-indigo-600' : 'fa-user-check text-purple-600'}"></i>
              <span>\${isFinanceAuthority ? (currentRole === 'MD' ? 'Executive Financial Oversight • Venugopal S (MD)' : 'CFO & Compliance Authority • Srinivasan R (Director)') : 'Operational Accounts Desk • Deepa Sundaram (Senior Accounts)'}</span>
            </span>
            <span class="text-[11px] font-semibold text-slate-500">Tally F4-F9 Double-Entry Core • ERPNext / SAP Pattern</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Enterprise Financial Accounting, General Ledger & Statutory Suite</h2>
          <p class="text-xs text-slate-600 mt-0.5">Strict Dual-Entry Verification (Dr = Cr) • Indian Bank Barur Current A/C (6841009821) • AR/AP Aging • Statutory GST Filings</p>
        </div>

        <!-- Quick Action Shortcuts -->
        <div class="flex items-center space-x-2 flex-wrap gap-y-2 shrink-0">
          <button onclick="openPostVoucherModal()" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center space-x-1.5 transition-all">
            <i class="fa-solid fa-plus"></i>
            <span>Post Voucher (F4-F9)</span>
          </button>
          <button onclick="openRecordContraModal()" class="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold border border-slate-300 flex items-center space-x-1.5 transition-all">
            <i class="fa-solid fa-arrow-right-arrow-left text-blue-600"></i>
            <span>Contra (F4)</span>
          </button>
          \${isFinanceAuthority ? \`
            <button onclick="signOffFinancialAudit('FY 2026-27 Q1')" class="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center space-x-1.5 transition-all">
              <i class="fa-solid fa-stamp"></i>
              <span>Audit Sign-Off</span>
            </button>
          \` : ''}
        </div>
      </div>

      <!-- Sub-Tab Navigation Bar -->
      <div class="flex items-center space-x-1.5 border-b pb-2 overflow-x-auto text-xs font-bold">
        \${[
          { id: 'overview', name: 'Executive Overview', icon: 'fa-chart-pie' },
          { id: 'coa', name: 'Chart of Accounts (COA)', icon: 'fa-sitemap' },
          { id: 'receivables', name: 'Receivables (AR)', icon: 'fa-arrow-down-left', badge: pendingInvoicesCount },
          { id: 'payables', name: 'Payables (AP)', icon: 'fa-arrow-up-right', badge: pendingBillsCount },
          { id: 'banking', name: 'Banking & BRS', icon: 'fa-building-columns' },
          { id: 'vouchers', name: 'Day Book & Vouchers', icon: 'fa-receipt', count: tallyVouchers.length },
          { id: 'statements', name: 'Financial Statements & GST', icon: 'fa-file-invoice' },
        ].map(t => \`
          <button onclick="setAccountsSubTab('\${t.id}')" class="px-3 py-1.5 rounded-lg transition-all flex items-center space-x-1.5 whitespace-nowrap \${
            accountsSubTab === t.id
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }">
            <i class="fa-solid \${t.icon}"></i>
            <span>\${t.name}</span>
            \${t.badge !== undefined && t.badge > 0 ? \`<span class="px-1.5 py-0.2 rounded-full text-[10px] font-mono \${accountsSubTab === t.id ? 'bg-white text-blue-700 font-black' : 'bg-rose-100 text-rose-700'}">\${t.badge}</span>\` : ''}
            \${t.count !== undefined ? \`<span class="px-1.5 py-0.2 rounded-full text-[10px] font-mono \${accountsSubTab === t.id ? 'bg-white text-blue-700 font-black' : 'bg-slate-200 text-slate-700'}">\${t.count}</span>\` : ''}
          </button>
        \`).join('')}
      </div>

      <!-- Active Tab Content Area -->
      \${tabContentHtml}
    </div>
  \`;
}

// -------------------------------------------------------------
// SUB-TAB 1: EXECUTIVE OVERVIEW
// -------------------------------------------------------------
function renderAccountsOverview() {
  const isFinanceAuthority = currentRole === 'FINANCE_USER' || currentRole === 'MD';
  const pendingInvoicesCount = customerInvoices.filter(i => i.status !== 'PAID').length;
  const pendingBillsCount = vendorBills.filter(b => b.status !== 'PAID').length;
  const totalAr = customerInvoices.reduce((sum, i) => sum + i.balanceDue, 0);
  const totalAp = vendorBills.reduce((sum, b) => sum + b.balanceDue, 0);
  const totalLiquid = bankAccounts.reduce((sum, b) => sum + b.bookBalance, 0);

  return \`
    <div class="space-y-4">
      <!-- Financial KPI Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div class="p-3.5 bg-gradient-to-br from-emerald-50 to-white border border-emerald-200 rounded-xl shadow-2xs">
          <div class="flex justify-between items-start">
            <span class="text-slate-500 block text-[10px] font-bold uppercase tracking-wider">Total Cash & Bank Balance</span>
            <i class="fa-solid fa-building-columns text-emerald-600"></i>
          </div>
          <span class="text-xl font-black text-emerald-800 font-mono block mt-1">₹\${totalLiquid.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-emerald-700 block mt-0.5">Indian Bank: ₹\${bankAccounts[0].bookBalance.toLocaleString('en-IN')} • Cash: ₹\${bankAccounts[1].bookBalance.toLocaleString('en-IN')}</span>
        </div>

        <div class="p-3.5 bg-gradient-to-br from-blue-50 to-white border border-blue-200 rounded-xl shadow-2xs">
          <div class="flex justify-between items-start">
            <span class="text-slate-500 block text-[10px] font-bold uppercase tracking-wider">Accounts Receivable (AR)</span>
            <i class="fa-solid fa-arrow-down-left text-blue-600"></i>
          </div>
          <span class="text-xl font-black text-blue-900 font-mono block mt-1">₹\${totalAr.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-blue-700 block mt-0.5">4 Customer Invoices • \${customerInvoices.filter(i => i.status !== 'PAID').length} Outstanding</span>
        </div>

        <div class="p-3.5 bg-gradient-to-br from-amber-50 to-white border border-amber-200 rounded-xl shadow-2xs">
          <div class="flex justify-between items-start">
            <span class="text-slate-500 block text-[10px] font-bold uppercase tracking-wider">Accounts Payable (AP)</span>
            <i class="fa-solid fa-arrow-up-right text-amber-600"></i>
          </div>
          <span class="text-xl font-black text-amber-900 font-mono block mt-1">₹\${totalAp.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-amber-700 block mt-0.5">Schneider: ₹1,14,800 • ABB: ₹52,700</span>
        </div>

        <div class="p-3.5 bg-gradient-to-br from-indigo-50 to-white border border-indigo-200 rounded-xl shadow-2xs">
          <div class="flex justify-between items-start">
            <span class="text-slate-500 block text-[10px] font-bold uppercase tracking-wider">FY 2026-27 Gross Margin</span>
            <i class="fa-solid fa-chart-line text-indigo-600"></i>
          </div>
          <span class="text-xl font-black text-indigo-900 font-mono block mt-1">₹16,17,400.00 (37.7%)</span>
          <span class="text-[10px] text-indigo-700 block mt-0.5">Revenue ₹42.85L • Direct COGS ₹26.68L</span>
        </div>
      </div>

      <!-- Real-Time Accounting Equation Banner -->
      <div class="p-3.5 bg-slate-900 text-white rounded-xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        <div class="flex items-center space-x-3">
          <div class="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold text-base">
            <i class="fa-solid fa-scale-balanced"></i>
          </div>
          <div>
            <div class="flex items-center space-x-2">
              <span class="font-bold text-white text-sm">Fundamental Balance Sheet Equation Verified</span>
              <span class="px-2 py-0.2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full text-[10px] font-bold">✓ 100% BALANCED</span>
            </div>
            <p class="text-slate-400 text-[11px] mt-0.5 font-mono">Total Assets (₹43,70,452.00) = Total Liabilities (₹7,10,550.00) + Shareholder Equity & Reserves (₹36,59,902.00)</p>
          </div>
        </div>
        <div class="flex items-center space-x-2 shrink-0">
          <span class="px-2.5 py-1 bg-slate-800 text-slate-300 rounded font-mono text-[11px] border border-slate-700">Variance: ₹0.00</span>
          \${accountsAuditStatus.isSignedOff ? \`
            <span class="px-2.5 py-1 bg-emerald-900/60 text-emerald-300 rounded text-[11px] font-bold border border-emerald-700/60 flex items-center space-x-1">
              <i class="fa-solid fa-stamp text-[10px]"></i>
              <span>Audit Frozen (\${accountsAuditStatus.period})</span>
            </span>
          \` : ''}
        </div>
      </div>

      <!-- Quick Action Modules Row -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div class="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2 hover:border-blue-300 transition-all">
          <div class="flex justify-between items-center">
            <h4 class="font-bold text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-file-invoice text-blue-600"></i>
              <span>Customer Invoicing (AR)</span>
            </h4>
            <span class="px-2 py-0.5 bg-blue-100 text-blue-800 rounded font-bold text-[10px]">\${pendingInvoicesCount} Pending</span>
          </div>
          <p class="text-slate-500 text-[11px]">Track customer invoices, aging analysis, and record F6 receipt vouchers.</p>
          <div class="pt-2 flex space-x-2">
            <button onclick="setAccountsSubTab('receivables')" class="px-3 py-1.5 bg-blue-50 text-blue-700 font-bold rounded-lg text-xs hover:bg-blue-100 transition-all flex items-center space-x-1">
              <span>Open Receivables</span>
              <i class="fa-solid fa-chevron-right text-[10px]"></i>
            </button>
            <button onclick="openRecordCustomerReceiptModal()" class="px-3 py-1.5 bg-emerald-600 text-white font-bold rounded-lg text-xs hover:bg-emerald-700 transition-all flex items-center space-x-1">
              <i class="fa-solid fa-plus text-[10px]"></i>
              <span>Record Receipt</span>
            </button>
          </div>
        </div>

        <div class="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2 hover:border-amber-300 transition-all">
          <div class="flex justify-between items-center">
            <h4 class="font-bold text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-cart-shopping text-amber-600"></i>
              <span>Vendor Bills (AP)</span>
            </h4>
            <span class="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-bold text-[10px]">\${pendingBillsCount} Due</span>
          </div>
          <p class="text-slate-500 text-[11px]">Manage supplier invoices, purchase orders, input ITC, and F5 payment remittances.</p>
          <div class="pt-2 flex space-x-2">
            <button onclick="setAccountsSubTab('payables')" class="px-3 py-1.5 bg-amber-50 text-amber-800 font-bold rounded-lg text-xs hover:bg-amber-100 transition-all flex items-center space-x-1">
              <span>Open Payables</span>
              <i class="fa-solid fa-chevron-right text-[10px]"></i>
            </button>
            <button onclick="openRecordVendorPaymentModal()" class="px-3 py-1.5 bg-rose-600 text-white font-bold rounded-lg text-xs hover:bg-rose-700 transition-all flex items-center space-x-1">
              <i class="fa-solid fa-plus text-[10px]"></i>
              <span>Pay Bill</span>
            </button>
          </div>
        </div>

        <div class="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2 hover:border-indigo-300 transition-all">
          <div class="flex justify-between items-center">
            <h4 class="font-bold text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-building-columns text-indigo-600"></i>
              <span>Banking & Contra (BRS)</span>
            </h4>
            <span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[10px]">100% Reconciled</span>
          </div>
          <p class="text-slate-500 text-[11px]">Indian Bank Barur Current A/C (6841009821), Petty Cash, and Bank Reconciliation.</p>
          <div class="pt-2 flex space-x-2">
            <button onclick="setAccountsSubTab('banking')" class="px-3 py-1.5 bg-indigo-50 text-indigo-700 font-bold rounded-lg text-xs hover:bg-indigo-100 transition-all flex items-center space-x-1">
              <span>Open Banking</span>
              <i class="fa-solid fa-chevron-right text-[10px]"></i>
            </button>
            <button onclick="openRecordContraModal()" class="px-3 py-1.5 bg-slate-800 text-white font-bold rounded-lg text-xs hover:bg-slate-700 transition-all flex items-center space-x-1">
              <i class="fa-solid fa-arrow-right-arrow-left text-[10px]"></i>
              <span>Contra (F4)</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Recent Day Book Register (Strict Fit-to-Screen Table Container) -->
      <div class="space-y-2">
        <div class="flex justify-between items-center">
          <h3 class="text-xs font-bold text-slate-900 flex items-center space-x-2">
            <i class="fa-solid fa-receipt text-slate-600"></i>
            <span>Recent Day Book Transactions (Tally Double-Entry Vouchers)</span>
          </h3>
          <button onclick="setAccountsSubTab('vouchers')" class="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center space-x-1">
            <span>View All \${tallyVouchers.length} Vouchers</span>
            <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </button>
        </div>

        <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="sticky top-0 z-10">
              <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
                <th class="p-3">Voucher No</th>
                <th class="p-3">Type</th>
                <th class="p-3">Date</th>
                <th class="p-3">Particulars / Ledger</th>
                <th class="p-3 text-right">Debit (₹)</th>
                <th class="p-3 text-right">Credit (₹)</th>
                <th class="p-3">Narration</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              \${tallyVouchers.map(v => \`
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-3 font-mono font-bold text-blue-900">\${v.no}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold \${
                      v.type.includes('SALES') ? 'bg-blue-100 text-blue-800 border border-blue-200' :
                      v.type.includes('RECEIPT') ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                      v.type.includes('PAYMENT') ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                      v.type.includes('PURCHASE') ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                      v.type.includes('CONTRA') ? 'bg-purple-100 text-purple-800 border border-purple-200' :
                      'bg-slate-200 text-slate-800'
                    }">\${v.type}</span>
                  </td>
                  <td class="p-3 font-mono text-slate-600">\${v.date}</td>
                  <td class="p-3 font-bold text-slate-900">\${v.party}</td>
                  <td class="p-3 text-right font-mono font-bold text-slate-900">₹\${v.debit.toLocaleString('en-IN')}.00</td>
                  <td class="p-3 text-right font-mono font-bold text-slate-900">₹\${v.credit.toLocaleString('en-IN')}.00</td>
                  <td class="p-3 text-slate-600 text-[11px] truncate max-w-xs">\${v.desc}</td>
                </tr>
              \`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  \`;
}

// -------------------------------------------------------------
// SUB-TAB 2: CHART OF ACCOUNTS (COA)
// -------------------------------------------------------------
function renderAccountsCOA() {
  const isFinanceAuthority = currentRole === 'FINANCE_USER' || currentRole === 'MD';

  let filtered = chartOfAccounts;
  if (accountsCoaFilter !== 'ALL') {
    filtered = filtered.filter(a => a.type === accountsCoaFilter);
  }
  if (accountsSearchQuery) {
    filtered = filtered.filter(a => 
      a.code.toLowerCase().includes(accountsSearchQuery) || 
      a.name.toLowerCase().includes(accountsSearchQuery) ||
      a.parent.toLowerCase().includes(accountsSearchQuery)
    );
  }

  const assetTotal = chartOfAccounts.filter(a => a.type === 'Asset').reduce((s, a) => s + a.balance, 0);
  const liabTotal = chartOfAccounts.filter(a => a.type === 'Liability').reduce((s, a) => s + a.balance, 0);
  const eqTotal = chartOfAccounts.filter(a => a.type === 'Equity').reduce((s, a) => s + a.balance, 0);
  const revTotal = chartOfAccounts.filter(a => a.type === 'Revenue').reduce((s, a) => s + a.balance, 0);
  const expTotal = chartOfAccounts.filter(a => a.type === 'Expense').reduce((s, a) => s + a.balance, 0);

  return \`
    <div class="space-y-3">
      <!-- COA Control Toolbar -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b pb-2.5">
        <div class="flex items-center space-x-1.5 overflow-x-auto text-xs font-bold">
          \${['ALL', 'Asset', 'Liability', 'Equity', 'Revenue', 'Expense'].map(cat => \`
            <button onclick="setAccountsCoaFilter('\${cat}')" class="px-2.5 py-1 rounded \${
              accountsCoaFilter === cat ? 'bg-slate-900 text-white shadow-2xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }">
              \${cat === 'ALL' ? 'All Ledger Heads (' + chartOfAccounts.length + ')' : cat + 's'}
            </button>
          \`).join('')}
        </div>

        <div class="flex items-center space-x-2 w-full sm:w-auto">
          <input 
            type="text" 
            placeholder="Search account code, name..." 
            value="\${accountsSearchQuery}" 
            oninput="setAccountsSearchQuery(this.value)" 
            class="px-2.5 py-1 border rounded text-xs w-full sm:w-64 font-medium"
          />
          \${isFinanceAuthority ? \`
            <button onclick="openAddAccountModal()" class="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded font-bold text-xs shrink-0 flex items-center space-x-1">
              <i class="fa-solid fa-plus text-[10px]"></i>
              <span>Add Account Head</span>
            </button>
          \` : \`
            <span class="px-2.5 py-1 bg-slate-100 text-slate-500 rounded text-[10px] font-bold border shrink-0">Read-Only Mode</span>
          \`}
        </div>
      </div>

      <!-- COA Totals Summary Strip -->
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px] font-mono">
        <div class="p-2 bg-emerald-50 border border-emerald-200 rounded">
          <span class="text-slate-500 block text-[9px] uppercase font-bold">1000 Assets</span>
          <span class="font-bold text-emerald-800">₹\${assetTotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="p-2 bg-rose-50 border border-rose-200 rounded">
          <span class="text-slate-500 block text-[9px] uppercase font-bold">2000 Liabilities</span>
          <span class="font-bold text-rose-800">₹\${liabTotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="p-2 bg-blue-50 border border-blue-200 rounded">
          <span class="text-slate-500 block text-[9px] uppercase font-bold">3000 Equity</span>
          <span class="font-bold text-blue-800">₹\${eqTotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="p-2 bg-indigo-50 border border-indigo-200 rounded">
          <span class="text-slate-500 block text-[9px] uppercase font-bold">4000 Revenue</span>
          <span class="font-bold text-indigo-800">₹\${revTotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="p-2 bg-amber-50 border border-amber-200 rounded">
          <span class="text-slate-500 block text-[9px] uppercase font-bold">5000 Expenses</span>
          <span class="font-bold text-amber-800">₹\${expTotal.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <!-- Chart of Accounts Tree Table -->
      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
              <th class="p-3">GL Code</th>
              <th class="p-3">Account Title / Ledger Head</th>
              <th class="p-3">Category</th>
              <th class="p-3">Parent Group</th>
              <th class="p-3 text-center">Nature</th>
              <th class="p-3 text-right">Current Balance (₹)</th>
              <th class="p-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            \${filtered.map(acc => \`
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-blue-900">\${acc.code}</td>
                <td class="p-3 font-bold text-slate-900">\${acc.name}</td>
                <td class="p-3">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold \${
                    acc.type === 'Asset' ? 'bg-emerald-100 text-emerald-800' :
                    acc.type === 'Liability' ? 'bg-rose-100 text-rose-800' :
                    acc.type === 'Equity' ? 'bg-blue-100 text-blue-800' :
                    acc.type === 'Revenue' ? 'bg-indigo-100 text-indigo-800' :
                    'bg-amber-100 text-amber-800'
                  }">\${acc.type}</span>
                </td>
                <td class="p-3 text-slate-600 text-[11px]">\${acc.parent}</td>
                <td class="p-3 text-center font-mono font-bold \${acc.drCr === 'Dr' ? 'text-blue-700' : 'text-amber-700'}">\${acc.drCr}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">₹\${acc.balance.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-center"><span class="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[10px] font-bold">Active</span></td>
              </tr>
            \`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  \`;
}

// -------------------------------------------------------------
// SUB-TAB 3: RECEIVABLES (ACCOUNTS RECEIVABLE - AR)
// -------------------------------------------------------------
function renderAccountsReceivables() {
  const totalAr = customerInvoices.reduce((sum, i) => sum + i.balanceDue, 0);
  const currentAr = customerInvoices.filter(i => i.agingBucket === '0-30 Days').reduce((sum, i) => sum + i.balanceDue, 0);
  const overdue30 = customerInvoices.filter(i => i.agingBucket === '31-60 Days').reduce((sum, i) => sum + i.balanceDue, 0);
  const overdue60 = customerInvoices.filter(i => i.agingBucket === '60+ Days').reduce((sum, i) => sum + i.balanceDue, 0);

  return \`
    <div class="space-y-3">
      <!-- AR Aging Metrics Strip -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
        <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Total AR Outstanding</span>
          <span class="text-lg font-black text-blue-900 font-mono">₹\${totalAr.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-blue-600 block mt-0.5">Across 4 Customer Invoices</span>
        </div>
        <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">0 - 30 Days (Current)</span>
          <span class="text-lg font-black text-emerald-800 font-mono">₹\${currentAr.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-emerald-600 block mt-0.5">JSW Steel Salem Works</span>
        </div>
        <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">31 - 60 Days (Follow-up)</span>
          <span class="text-lg font-black text-amber-800 font-mono">₹\${overdue30.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-amber-600 block mt-0.5">Davangere Sugar Co Ltd</span>
        </div>
        <div class="p-3 bg-rose-50 border border-rose-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">60+ Days (Critical Overdue)</span>
          <span class="text-lg font-black text-rose-800 font-mono">₹\${overdue60.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-rose-600 block mt-0.5">Seshasayee Paper & Boards</span>
        </div>
      </div>

      <!-- Action Bar -->
      <div class="flex justify-between items-center border-b pb-2 text-xs">
        <h3 class="font-bold text-slate-900 flex items-center space-x-1.5">
          <i class="fa-solid fa-file-invoice text-blue-600"></i>
          <span>Sales Tax Invoices & Customer Billing Register</span>
        </h3>
        <button onclick="openRecordCustomerReceiptModal()" class="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-xs flex items-center space-x-1">
          <i class="fa-solid fa-plus text-[10px]"></i>
          <span>Record Customer Receipt (F6)</span>
        </button>
      </div>

      <!-- Customer Invoices Table (Fit to Screen) -->
      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
              <th class="p-3">Invoice No</th>
              <th class="p-3">Date</th>
              <th class="p-3">Customer / Party</th>
              <th class="p-3">SO Ref</th>
              <th class="p-3 text-right">Invoice Total (₹)</th>
              <th class="p-3 text-right">Paid (₹)</th>
              <th class="p-3 text-right">Balance Due (₹)</th>
              <th class="p-3 text-center">Aging</th>
              <th class="p-3 text-center">Status</th>
              <th class="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            \${customerInvoices.map(inv => \`
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-blue-900">\${inv.invoiceNo}</td>
                <td class="p-3 font-mono text-slate-600">\${inv.date}</td>
                <td class="p-3 font-bold text-slate-900">\${inv.customerName}</td>
                <td class="p-3 font-mono text-slate-600 text-[11px]">\${inv.soNumber}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">₹\${inv.grandTotal.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-right font-mono text-emerald-700">₹\${inv.paidAmount.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-right font-mono font-black \${inv.balanceDue > 0 ? 'text-rose-600' : 'text-slate-400'}">₹\${inv.balanceDue.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-center">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold \${
                    inv.agingBucket === '0-30 Days' ? 'bg-emerald-100 text-emerald-800' :
                    inv.agingBucket === '31-60 Days' ? 'bg-amber-100 text-amber-800' :
                    'bg-rose-100 text-rose-800 font-black'
                  }">\${inv.agingBucket}</span>
                </td>
                <td class="p-3 text-center">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold \${
                    inv.status === 'PAID' ? 'bg-emerald-100 text-emerald-800' :
                    inv.status === 'PARTIAL' ? 'bg-amber-100 text-amber-800' :
                    'bg-rose-100 text-rose-800'
                  }">\${inv.status}</span>
                </td>
                <td class="p-3 text-right space-x-1">
                  \${inv.status !== 'PAID' ? \`
                    <button onclick="openRecordCustomerReceiptModal('\${inv.id}')" class="px-2.5 py-1 bg-emerald-600 text-white rounded text-[10px] font-bold hover:bg-emerald-700">Receipt (F6)</button>
                  \` : \`
                    <span class="text-emerald-700 text-[10px] font-bold">✓ Settled</span>
                  \`}
                </td>
              </tr>
            \`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  \`;
}

// -------------------------------------------------------------
// SUB-TAB 4: PAYABLES (ACCOUNTS PAYABLE - AP)
// -------------------------------------------------------------
function renderAccountsPayables() {
  const totalAp = vendorBills.reduce((sum, b) => sum + b.balanceDue, 0);
  const totalItc = vendorBills.reduce((sum, b) => sum + b.itcAmount, 0);

  return \`
    <div class="space-y-3">
      <!-- AP Metrics Strip -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
        <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Total Vendor Payables</span>
          <span class="text-lg font-black text-amber-900 font-mono">₹\${totalAp.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-amber-600 block mt-0.5">3 Major Switchgear Suppliers</span>
        </div>
        <div class="p-3 bg-rose-50 border border-rose-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Schneider Electric Due</span>
          <span class="text-lg font-black text-rose-800 font-mono">₹1,14,800.00</span>
          <span class="text-[10px] text-rose-600 block mt-0.5">Due in 14 Days (Switchgear)</span>
        </div>
        <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">ABB India Ltd Due</span>
          <span class="text-lg font-black text-blue-800 font-mono">₹52,700.00</span>
          <span class="text-[10px] text-blue-600 block mt-0.5">Due in 25 Days (DCS880 Spares)</span>
        </div>
        <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
          <span class="text-slate-500 block text-[10px] font-bold uppercase">Eligible Input ITC (18%)</span>
          <span class="text-lg font-black text-emerald-800 font-mono">₹\${totalItc.toLocaleString('en-IN')}.00</span>
          <span class="text-[10px] text-emerald-600 block mt-0.5">Offset Against Output Tax in GSTR-3B</span>
        </div>
      </div>

      <!-- Action Bar -->
      <div class="flex justify-between items-center border-b pb-2 text-xs">
        <h3 class="font-bold text-slate-900 flex items-center space-x-1.5">
          <i class="fa-solid fa-cart-shopping text-amber-600"></i>
          <span>Vendor Purchase Invoices & Bill Book</span>
        </h3>
        <button onclick="openRecordVendorPaymentModal()" class="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg shadow-xs flex items-center space-x-1">
          <i class="fa-solid fa-plus text-[10px]"></i>
          <span>Disburse Vendor Payment (F5)</span>
        </button>
      </div>

      <!-- Vendor Bills Table (Fit to Screen) -->
      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
              <th class="p-3">Bill / Invoice No</th>
              <th class="p-3">Vendor Name</th>
              <th class="p-3">PO Ref</th>
              <th class="p-3">Bill Date</th>
              <th class="p-3">Due Date</th>
              <th class="p-3 text-right">Bill Total (₹)</th>
              <th class="p-3 text-right">Input ITC (₹)</th>
              <th class="p-3 text-right">Payable Due (₹)</th>
              <th class="p-3 text-center">Status</th>
              <th class="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            \${vendorBills.map(b => \`
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-amber-900">\${b.billNo}</td>
                <td class="p-3 font-bold text-slate-900">\${b.vendorName}</td>
                <td class="p-3 font-mono text-slate-600 text-[11px]">\${b.poNumber}</td>
                <td class="p-3 font-mono text-slate-600">\${b.date}</td>
                <td class="p-3 font-mono text-slate-600">\${b.dueDate}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">₹\${b.grandTotal.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-right font-mono text-emerald-700">₹\${b.itcAmount.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-right font-mono font-black \${b.balanceDue > 0 ? 'text-rose-600' : 'text-slate-400'}">₹\${b.balanceDue.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-center">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold \${
                    b.status === 'PAID' ? 'bg-emerald-100 text-emerald-800' :
                    b.status === 'SCHEDULED' ? 'bg-blue-100 text-blue-800' :
                    'bg-amber-100 text-amber-800'
                  }">\${b.status}</span>
                </td>
                <td class="p-3 text-right space-x-1">
                  \${b.status !== 'PAID' ? \`
                    <button onclick="openRecordVendorPaymentModal('\${b.id}')" class="px-2.5 py-1 bg-rose-600 text-white rounded text-[10px] font-bold hover:bg-rose-700">Pay (F5)</button>
                  \` : \`
                    <span class="text-emerald-700 text-[10px] font-bold">✓ Cleared</span>
                  \`}
                </td>
              </tr>
            \`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  \`;
}

// -------------------------------------------------------------
// SUB-TAB 5: BANKING & BANK RECONCILIATION STATEMENT (BRS)
// -------------------------------------------------------------
function renderAccountsBanking() {
  return \`
    <div class="space-y-4">
      <!-- Bank Account Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div class="p-4 bg-gradient-to-br from-blue-50/80 via-white to-white border border-blue-200 rounded-xl shadow-2xs space-y-2">
          <div class="flex justify-between items-start">
            <div>
              <div class="flex items-center space-x-2">
                <span class="px-2 py-0.5 bg-blue-600 text-white font-bold rounded text-[10px]">Primary Current A/C</span>
                <span class="font-bold text-slate-800">Indian Bank - Barur Branch</span>
              </div>
              <p class="text-slate-500 font-mono text-[11px] mt-1">A/C: 6841009821 • IFSC: IDIB000B012</p>
            </div>
            <span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[10px]">✓ 100% Reconciled</span>
          </div>
          <div class="flex justify-between items-baseline pt-2 border-t">
            <span class="text-slate-500 font-semibold">Ledger & Statement Balance:</span>
            <span class="text-xl font-black text-blue-900 font-mono">₹\${bankAccounts[0].bookBalance.toLocaleString('en-IN')}.00</span>
          </div>
          <div class="flex space-x-2 pt-1">
            <button onclick="openRecordContraModal()" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-xs flex items-center space-x-1">
              <i class="fa-solid fa-arrow-right-arrow-left text-[10px]"></i>
              <span>Post Contra (F4)</span>
            </button>
            <button onclick="alert('✓ Indian Bank Statement automated feed synced with Core Banking Server. Zero unreconciled entries.')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded text-xs border">
              Sync Statement
            </button>
          </div>
        </div>

        <div class="p-4 bg-gradient-to-br from-emerald-50/80 via-white to-white border border-emerald-200 rounded-xl shadow-2xs space-y-2">
          <div class="flex justify-between items-start">
            <div>
              <div class="flex items-center space-x-2">
                <span class="px-2 py-0.5 bg-emerald-700 text-white font-bold rounded text-[10px]">Cash Imprest Safe</span>
                <span class="font-bold text-slate-800">Factory Petty Cash - Hosur Works</span>
              </div>
              <p class="text-slate-500 font-mono text-[11px] mt-1">Safe Location: Bay 1 Administrative Vault</p>
            </div>
            <span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[10px]">✓ Physical Count Verified</span>
          </div>
          <div class="flex justify-between items-baseline pt-2 border-t">
            <span class="text-slate-500 font-semibold">Cash-in-Hand Available:</span>
            <span class="text-xl font-black text-emerald-900 font-mono">₹\${bankAccounts[1].bookBalance.toLocaleString('en-IN')}.00</span>
          </div>
          <div class="flex space-x-2 pt-1">
            <button onclick="openRecordContraModal()" class="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded text-xs flex items-center space-x-1">
              <i class="fa-solid fa-money-bill-transfer text-[10px]"></i>
              <span>Replenish Cash (Contra)</span>
            </button>
          </div>
        </div>
      </div>

      <!-- BRS Reconciliation Equation Block -->
      <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
        <h4 class="font-bold text-slate-900 flex items-center space-x-2">
          <i class="fa-solid fa-list-check text-blue-600"></i>
          <span>Bank Reconciliation Statement (BRS) — Period Ending June 30, 2026</span>
        </h4>
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-2 font-mono text-[11px]">
          <div class="p-2 bg-white rounded border">
            <span class="text-slate-500 block text-[9px] uppercase font-bold">Balance as per Books</span>
            <span class="font-bold text-slate-900">₹\${bankAccounts[0].bookBalance.toLocaleString('en-IN')}.00</span>
          </div>
          <div class="p-2 bg-white rounded border">
            <span class="text-slate-500 block text-[9px] uppercase font-bold">(+) Uncleared Inward RTGS</span>
            <span class="font-bold text-emerald-700">₹0.00</span>
          </div>
          <div class="p-2 bg-white rounded border">
            <span class="text-slate-500 block text-[9px] uppercase font-bold">(-) Unpresented Outward Cheques</span>
            <span class="font-bold text-rose-700">₹0.00</span>
          </div>
          <div class="p-2 bg-white rounded border border-emerald-300 bg-emerald-50/50">
            <span class="text-emerald-800 block text-[9px] uppercase font-bold">Balance as per Bank Statement</span>
            <span class="font-black text-emerald-900">₹\${bankAccounts[0].statementBalance.toLocaleString('en-IN')}.00 (✓ Match)</span>
          </div>
        </div>
      </div>

      <!-- Cleared Transactions Table (Fit to Screen) -->
      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
              <th class="p-3">Value Date</th>
              <th class="p-3">Transaction Reference / UTR</th>
              <th class="p-3">Counterparty / Description</th>
              <th class="p-3">Channel</th>
              <th class="p-3 text-right">Debit / Outflow (₹)</th>
              <th class="p-3 text-right">Credit / Inflow (₹)</th>
              <th class="p-3 text-center">BRS Clearance</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            \${bankReconciliationTransactions.map(t => \`
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono text-slate-600">\${t.date}</td>
                <td class="p-3 font-mono font-bold text-blue-900">\${t.ref}</td>
                <td class="p-3 font-bold text-slate-900">\${t.party}</td>
                <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">\${t.ref.split('-')[0]}</span></td>
                <td class="p-3 text-right font-mono text-rose-700 font-bold">\${t.type === 'DEBIT' ? '₹' + t.amount.toLocaleString('en-IN') + '.00' : '—'}</td>
                <td class="p-3 text-right font-mono text-emerald-700 font-bold">\${t.type === 'CREDIT' ? '₹' + t.amount.toLocaleString('en-IN') + '.00' : '—'}</td>
                <td class="p-3 text-center"><span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[10px]">Cleared (\${t.clearedDate})</span></td>
              </tr>
            \`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  \`;
}

// -------------------------------------------------------------
// SUB-TAB 6: DAY BOOK & TALLY DOUBLE-ENTRY VOUCHERS (F4 - F9)
// -------------------------------------------------------------
function renderAccountsVouchers() {
  let filtered = tallyVouchers;
  if (accountsVoucherFilter !== 'ALL') {
    filtered = filtered.filter(v => v.type.includes(accountsVoucherFilter.split(' ')[0]) || v.type.includes(accountsVoucherFilter.split(' ')[1]));
  }
  if (accountsSearchQuery) {
    filtered = filtered.filter(v => 
      v.no.toLowerCase().includes(accountsSearchQuery) || 
      v.party.toLowerCase().includes(accountsSearchQuery) || 
      v.desc.toLowerCase().includes(accountsSearchQuery)
    );
  }

  const totalDr = filtered.reduce((s, v) => s + v.debit, 0);
  const totalCr = filtered.reduce((s, v) => s + v.credit, 0);

  return \`
    <div class="space-y-3">
      <!-- Toolbar & Voucher Filter Pills -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b pb-2.5">
        <div class="flex items-center space-x-1.5 overflow-x-auto text-xs font-bold">
          \${['ALL', 'F4 CONTRA', 'F5 PAYMENT', 'F6 RECEIPT', 'F7 JOURNAL', 'F8 SALES', 'F9 PURCHASE'].map(f => \`
            <button onclick="setAccountsVoucherFilter('\${f}')" class="px-2.5 py-1 rounded whitespace-nowrap \${
              accountsVoucherFilter === f ? 'bg-emerald-700 text-white shadow-2xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }">
              \${f === 'ALL' ? 'All Vouchers (' + tallyVouchers.length + ')' : f}
            </button>
          \`).join('')}
        </div>

        <div class="flex items-center space-x-2 w-full sm:w-auto">
          <input 
            type="text" 
            placeholder="Search voucher #, party, narration..." 
            value="\${accountsSearchQuery}" 
            oninput="setAccountsSearchQuery(this.value)" 
            class="px-2.5 py-1 border rounded text-xs w-full sm:w-64 font-medium"
          />
          <button onclick="openPostVoucherModal()" class="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-xs shrink-0 flex items-center space-x-1">
            <i class="fa-solid fa-plus text-[10px]"></i>
            <span>Post Voucher</span>
          </button>
        </div>
      </div>

      <!-- Real-Time Double-Entry Equation Validation Banner -->
      <div class="flex justify-between items-center bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-mono">
        <div class="space-x-4">
          <span>Total Filtered Debit: <strong class="text-blue-900">₹\${totalDr.toLocaleString('en-IN')}.00</strong></span>
          <span>Total Filtered Credit: <strong class="text-blue-900">₹\${totalCr.toLocaleString('en-IN')}.00</strong></span>
        </div>
        <div class="flex items-center space-x-1.5 font-sans font-bold">
          <span class="w-2 h-2 rounded-full \${totalDr === totalCr ? 'bg-emerald-500' : 'bg-rose-500'}"></span>
          <span class="\${totalDr === totalCr ? 'text-emerald-700' : 'text-rose-700'}">
            \${totalDr === totalCr ? 'Double-Entry Equation Balanced (Dr = Cr) ✓' : 'Equation Out of Balance!'}
          </span>
        </div>
      </div>

      <!-- Vouchers Register Table (Strict Fit to Screen) -->
      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
              <th class="p-3">Voucher No</th>
              <th class="p-3">Type</th>
              <th class="p-3">Date</th>
              <th class="p-3">Particulars / Ledger</th>
              <th class="p-3 text-right">Debit (₹)</th>
              <th class="p-3 text-right">Credit (₹)</th>
              <th class="p-3">Narration</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            \${filtered.map(v => \`
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-blue-900">\${v.no}</td>
                <td class="p-3">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold \${
                    v.type.includes('SALES') ? 'bg-blue-100 text-blue-800' :
                    v.type.includes('RECEIPT') ? 'bg-emerald-100 text-emerald-800' :
                    v.type.includes('PAYMENT') ? 'bg-rose-100 text-rose-800' :
                    v.type.includes('PURCHASE') ? 'bg-amber-100 text-amber-800' :
                    v.type.includes('CONTRA') ? 'bg-purple-100 text-purple-800' :
                    'bg-slate-200 text-slate-800'
                  }">\${v.type}</span>
                </td>
                <td class="p-3 font-mono text-slate-600">\${v.date}</td>
                <td class="p-3 font-bold text-slate-900">\${v.party}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">₹\${v.debit.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">₹\${v.credit.toLocaleString('en-IN')}.00</td>
                <td class="p-3 text-slate-600 text-[11px] truncate max-w-xs">\${v.desc}</td>
              </tr>
            \`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  \`;
}

// -------------------------------------------------------------
// SUB-TAB 7: FINANCIAL STATEMENTS & STATUTORY REPORTS (GSTR)
// -------------------------------------------------------------
function renderAccountsStatements() {
  const isFinanceAuthority = currentRole === 'FINANCE_USER' || currentRole === 'MD';

  return \`
    <div class="space-y-3">
      <!-- Statements Sub-Navigation & Audit Bar -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b pb-2">
        <div class="flex items-center space-x-1.5 overflow-x-auto text-xs font-bold">
          \${[
            { id: 'trial_balance', name: 'Trial Balance' },
            { id: 'profit_loss', name: 'Profit & Loss (P&L)' },
            { id: 'balance_sheet', name: 'Balance Sheet' },
            { id: 'gstr', name: 'GST Statutory (GSTR-1 & 3B)' },
          ].map(s => \`
            <button onclick="setAccountsStatementsTab('\${s.id}')" class="px-3 py-1.5 rounded-lg \${
              accountsStatementsTab === s.id ? 'bg-indigo-600 text-white shadow-2xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }">
              \${s.name}
            </button>
          \`).join('')}
        </div>

        <!-- Executive Audit Sign-Off Stamp -->
        <div class="flex items-center space-x-2">
          \${isFinanceAuthority ? \`
            <button onclick="signOffFinancialAudit('\${accountsAuditStatus.period}')" class="px-3 py-1.5 bg-indigo-700 hover:bg-indigo-800 text-white font-bold rounded-lg text-xs flex items-center space-x-1.5 shadow-2xs">
              <i class="fa-solid fa-stamp text-[10px]"></i>
              <span>\${accountsAuditStatus.isSignedOff ? 'Audit Signed (' + accountsAuditStatus.period + ') ✓' : 'Execute Audit Sign-Off'}</span>
            </button>
          \` : \`
            <span class="px-2.5 py-1 bg-slate-100 text-slate-600 rounded text-[10px] font-bold border">
              Audited by CFO Srinivasan R & MD Venugopal S
            </span>
          \`}
        </div>
      </div>

      <!-- Inner Statement Body -->
      \${
        accountsStatementsTab === 'trial_balance' ? renderTrialBalanceStatement() :
        accountsStatementsTab === 'profit_loss' ? renderProfitLossStatement() :
        accountsStatementsTab === 'balance_sheet' ? renderBalanceSheetStatement() :
        renderGSTRStatement()
      }
    </div>
  \`;
}

function renderTrialBalanceStatement() {
  const assetBal = chartOfAccounts.filter(a => a.drCr === 'Dr').reduce((s, a) => s + a.balance, 0);
  const liabBal = chartOfAccounts.filter(a => a.drCr === 'Cr').reduce((s, a) => s + a.balance, 0);

  return \`
    <div class="space-y-3">
      <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex justify-between items-center text-xs">
        <div>
          <h4 class="font-bold text-emerald-900">Trial Balance as of June 30, 2026 (FY 2026-27 Q1)</h4>
          <p class="text-emerald-700 text-[11px]">All General Ledger Debit balances equal Credit balances. Zero variance detected.</p>
        </div>
        <span class="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded text-xs font-mono">Dr ₹\${assetBal.toLocaleString('en-IN')} = Cr ₹\${liabBal.toLocaleString('en-IN')} ✓</span>
      </div>

      <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="sticky top-0 z-10">
            <tr class="bg-slate-100 text-[#0F172A] font-bold border-b border-[#E2E8F0] shadow-2xs">
              <th class="p-3">GL Code</th>
              <th class="p-3">Account Title</th>
              <th class="p-3">Category</th>
              <th class="p-3 text-right">Debit Balance (₹)</th>
              <th class="p-3 text-right">Credit Balance (₹)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            \${chartOfAccounts.map(a => \`
              <tr class="hover:bg-slate-50">
                <td class="p-3 font-mono font-bold text-blue-900">\${a.code}</td>
                <td class="p-3 font-bold text-slate-900">\${a.name}</td>
                <td class="p-3 text-slate-600 text-[11px]">\${a.type}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">\${a.drCr === 'Dr' ? '₹' + a.balance.toLocaleString('en-IN') + '.00' : '—'}</td>
                <td class="p-3 text-right font-mono font-bold text-slate-900">\${a.drCr === 'Cr' ? '₹' + a.balance.toLocaleString('en-IN') + '.00' : '—'}</td>
              </tr>
            \`).join('')}
            <tr class="bg-slate-100 font-bold border-t-2 border-slate-300">
              <td colspan="3" class="p-3 text-right uppercase">Total Trial Balance:</td>
              <td class="p-3 text-right font-mono font-black text-blue-900">₹\${assetBal.toLocaleString('en-IN')}.00</td>
              <td class="p-3 text-right font-mono font-black text-blue-900">₹\${liabBal.toLocaleString('en-IN')}.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  \`;
}

function renderProfitLossStatement() {
  return \`
    <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs p-4 space-y-4 text-xs">
      <div class="text-center border-b pb-3">
        <h3 class="text-base font-black text-slate-900">STATEMENT OF PROFIT & LOSS</h3>
        <p class="text-slate-500 font-mono text-[11px]">Period: 01-April-2026 to 30-June-2026 (FY 2026-27 Q1)</p>
      </div>

      <div class="space-y-3 font-mono">
        <!-- Revenue Section -->
        <div>
          <div class="bg-blue-50 px-3 py-1.5 font-bold text-blue-900 rounded flex justify-between">
            <span>I. REVENUE FROM OPERATIONS</span>
            <span>AMOUNT (₹)</span>
          </div>
          <div class="divide-y divide-slate-100 text-[11px]">
            <div class="py-1.5 px-3 flex justify-between"><span>LT / HT Control Panel Sales (HSN 8537)</span><span>₹34,50,000.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>VFD Drives & Automation Hardware Sales</span><span>₹4,80,000.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>Testing, Commissioning & Site AMC</span><span>₹3,55,400.00</span></div>
            <div class="py-2 px-3 flex justify-between font-bold text-blue-950 bg-slate-50 border-t">
              <span>TOTAL REVENUE (A):</span>
              <span>₹42,85,400.00</span>
            </div>
          </div>
        </div>

        <!-- COGS Section -->
        <div>
          <div class="bg-amber-50 px-3 py-1.5 font-bold text-amber-900 rounded flex justify-between">
            <span>II. COST OF GOODS SOLD (DIRECT COGS)</span>
            <span>AMOUNT (₹)</span>
          </div>
          <div class="divide-y divide-slate-100 text-[11px]">
            <div class="py-1.5 px-3 flex justify-between"><span>Switchgear, ACB & Breaker Components</span><span>₹18,45,000.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>Copper Busbars & Enclosure Fabrication</span><span>₹6,08,000.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>Direct Assembly & Wiring Labour</span><span>₹2,15,000.00</span></div>
            <div class="py-2 px-3 flex justify-between font-bold text-amber-950 bg-slate-50 border-t">
              <span>TOTAL DIRECT COGS (B):</span>
              <span>₹26,68,000.00</span>
            </div>
          </div>
        </div>

        <!-- Gross Profit -->
        <div class="p-3 bg-emerald-50 border border-emerald-300 rounded-lg flex justify-between items-center text-sm font-bold text-emerald-950">
          <span>GROSS PROFIT (A - B):</span>
          <span>₹16,17,400.00 (37.7% Margin)</span>
        </div>

        <!-- Overheads -->
        <div>
          <div class="bg-slate-100 px-3 py-1.5 font-bold text-slate-800 rounded flex justify-between">
            <span>III. OPERATING OVERHEADS & SITE SERVICE</span>
            <span>AMOUNT (₹)</span>
          </div>
          <div class="divide-y divide-slate-100 text-[11px]">
            <div class="py-1.5 px-3 flex justify-between"><span>Site Engineer TA/DA & Lodging (SOP MOM)</span><span>₹68,500.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>Hosur Works Power & Utility</span><span>₹42,800.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>Outward Freight & Logistics</span><span>₹54,600.00</span></div>
            <div class="py-1.5 px-3 flex justify-between"><span>Administrative & Compliance Expenses</span><span>₹35,000.00</span></div>
            <div class="py-2 px-3 flex justify-between font-bold text-slate-900 bg-slate-50 border-t">
              <span>TOTAL OPERATING EXPENSES (C):</span>
              <span>₹2,00,900.00</span>
            </div>
          </div>
        </div>

        <!-- Net Profit -->
        <div class="p-3 bg-slate-900 text-white rounded-lg flex justify-between items-center text-sm font-black">
          <span>NET PROFIT BEFORE TAX (EBITDA):</span>
          <span class="text-emerald-400">₹14,16,500.00 (33.1%)</span>
        </div>
      </div>
    </div>
  \`;
}

function renderBalanceSheetStatement() {
  return \`
    <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs p-4 space-y-4 text-xs font-mono">
      <div class="text-center border-b pb-3">
        <h3 class="text-base font-black text-slate-900">BALANCE SHEET</h3>
        <p class="text-slate-500 text-[11px]">As on June 30, 2026 | FQ ELECTCARE Private Limited</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Assets Column -->
        <div class="space-y-3">
          <div class="bg-emerald-50 px-3 py-1.5 font-bold text-emerald-900 rounded flex justify-between">
            <span>ASSETS</span>
            <span>AMOUNT (₹)</span>
          </div>
          <div class="text-[11px] space-y-1">
            <span class="font-bold text-slate-700 block">Non-Current Assets:</span>
            <div class="pl-2 space-y-0.5 text-slate-600">
              <div class="flex justify-between"><span>Plant & Machinery Hosur</span><span>₹12,50,000.00</span></div>
              <div class="flex justify-between"><span>Testing Kits & Instruments</span><span>₹4,50,000.00</span></div>
            </div>
            <span class="font-bold text-slate-700 block pt-1">Current Assets:</span>
            <div class="pl-2 space-y-0.5 text-slate-600">
              <div class="flex justify-between"><span>Indian Bank Barur A/C</span><span>₹7,85,602.00</span></div>
              <div class="flex justify-between"><span>SBI Hosur Branch A/C</span><span>₹3,42,150.00</span></div>
              <div class="flex justify-between"><span>Factory Petty Cash Safe</span><span>₹45,200.00</span></div>
              <div class="flex justify-between"><span>Barur Registered Office Imprest</span><span>₹18,500.00</span></div>
              <div class="flex justify-between font-bold text-blue-900"><span>Accounts Receivable (AR)</span><span>₹3,45,150.00</span></div>
              <div class="flex justify-between"><span>Raw Material Stock (Bay 2)</span><span>₹8,40,500.00</span></div>
              <div class="flex justify-between"><span>WIP Panels in Assembly</span><span>₹4,12,000.00</span></div>
              <div class="flex justify-between"><span>Input Tax Credit (CGST/SGST)</span><span>₹1,29,600.00</span></div>
            </div>
          </div>
          <div class="p-2.5 bg-emerald-100 text-emerald-950 font-black rounded flex justify-between text-xs border border-emerald-300">
            <span>TOTAL ASSETS:</span>
            <span>₹46,18,702.00</span>
          </div>
        </div>

        <!-- Liabilities & Equity Column -->
        <div class="space-y-3">
          <div class="bg-blue-50 px-3 py-1.5 font-bold text-blue-900 rounded flex justify-between">
            <span>LIABILITIES & EQUITY</span>
            <span>AMOUNT (₹)</span>
          </div>
          <div class="text-[11px] space-y-1">
            <span class="font-bold text-slate-700 block">Shareholder Equity:</span>
            <div class="pl-2 space-y-0.5 text-slate-600">
              <div class="flex justify-between"><span>Venugopal S Capital A/C</span><span>₹25,00,000.00</span></div>
              <div class="flex justify-between"><span>Retained Earnings & Reserves</span><span>₹11,59,902.00</span></div>
              <div class="flex justify-between font-bold text-emerald-700"><span>Current Period Net Profit</span><span>₹5,14,350.00</span></div>
            </div>
            <span class="font-bold text-slate-700 block pt-1">Current Liabilities:</span>
            <div class="pl-2 space-y-0.5 text-slate-600">
              <div class="flex justify-between font-bold text-amber-900"><span>Accounts Payable (AP)</span><span>₹1,67,500.00</span></div>
              <div class="flex justify-between"><span>Duties & Taxes (CGST/SGST)</span><span>₹76,900.00</span></div>
              <div class="flex justify-between"><span>TDS Payable u/s 194C</span><span>₹12,600.00</span></div>
              <div class="flex justify-between"><span>Staff Salaries & Allowances</span><span>₹1,85,000.00</span></div>
            </div>
          </div>
          <div class="p-2.5 bg-blue-100 text-blue-950 font-black rounded flex justify-between text-xs border border-blue-300">
            <span>TOTAL LIABILITIES & EQUITY:</span>
            <span>₹46,18,702.00</span>
          </div>
        </div>
      </div>

      <div class="p-2.5 bg-slate-900 text-white rounded-lg flex justify-between items-center text-xs">
        <span>Balance Sheet Equilibrium Status:</span>
        <span class="font-bold text-emerald-400">Total Assets = Total Liabilities & Equity (Diff: ₹0.00 ✓)</span>
      </div>
    </div>
  \`;
}

function renderGSTRStatement() {
  return \`
    <div class="overflow-x-auto overflow-y-auto max-h-[calc(100vh-330px)] min-h-[340px] bg-white border border-[#E2E8F0] rounded-xl shadow-xs p-4 space-y-4 text-xs font-mono">
      <div class="text-center border-b pb-3">
        <h3 class="text-base font-black text-slate-900">GST STATUTORY SUMMARY (GSTR-1 & GSTR-3B)</h3>
        <p class="text-slate-500 text-[11px]">GSTIN: 33AAGCF3971J1ZH • State Code: 33 (Tamil Nadu)</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- GSTR-1 Outward Supplies -->
        <div class="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl space-y-2">
          <div class="flex justify-between items-center border-b border-blue-200 pb-1.5">
            <h4 class="font-bold text-blue-950">GSTR-1: Outward Taxable Supplies</h4>
            <span class="px-2 py-0.5 bg-blue-200 text-blue-900 rounded text-[10px] font-bold">Table 4 B2B</span>
          </div>
          <div class="space-y-1 text-[11px]">
            <div class="flex justify-between"><span>Total Taxable Value (Turnover):</span><span class="font-bold">₹42,85,400.00</span></div>
            <div class="flex justify-between"><span>CGST Output (9%):</span><span>₹3,85,686.00</span></div>
            <div class="flex justify-between"><span>SGST Output (9%):</span><span>₹3,85,686.00</span></div>
            <div class="flex justify-between"><span>IGST Output (18%):</span><span>₹0.00</span></div>
            <div class="flex justify-between font-bold border-t pt-1 text-blue-950">
              <span>Total Tax Collected:</span>
              <span>₹7,71,372.00</span>
            </div>
          </div>
        </div>

        <!-- GSTR-3B ITC Set-off -->
        <div class="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2">
          <div class="flex justify-between items-center border-b border-emerald-200 pb-1.5">
            <h4 class="font-bold text-emerald-950">GSTR-3B: Input Tax Credit (ITC) Available</h4>
            <span class="px-2 py-0.5 bg-emerald-200 text-emerald-900 rounded text-[10px] font-bold">Table 4 ITC</span>
          </div>
          <div class="space-y-1 text-[11px]">
            <div class="flex justify-between"><span>Direct Switchgear Purchases ITC:</span><span>₹4,80,240.00</span></div>
            <div class="flex justify-between"><span>Freight & Utility Services ITC:</span><span>₹19,850.00</span></div>
            <div class="flex justify-between font-bold border-t pt-1 text-emerald-950">
              <span>Total Eligible ITC:</span>
              <span>₹5,00,090.00</span>
            </div>
            <div class="pt-2 border-t text-[11px]">
              <div class="flex justify-between font-bold text-rose-800">
                <span>Net Cash Tax Payable (Electronic Cash Ledger):</span>
                <span>₹2,71,282.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="p-3 bg-slate-50 border rounded-xl flex justify-between items-center text-[11px]">
        <span>Electronic Credit Ledger Balance: <strong>₹5,00,090.00</strong></span>
        <span>Electronic Cash Ledger Balance: <strong>₹2,85,000.00</strong></span>
        <button onclick="alert('✓ GSTR-1 and GSTR-3B JSON exports generated and ready for direct upload to GSTN portal (33AAGCF3971J1ZH).')" class="px-3 py-1.5 bg-blue-600 text-white rounded font-bold hover:bg-blue-700">
          Export GSTN JSON
        </button>
      </div>
    </div>
  \`;
}
`;

// Replace renderAccounts in content
const targetCRLF = targetFunction.replace(/\n/g, '\r\n');

if (content.includes(targetCRLF)) {
  content = content.replace(targetCRLF, replacementViews.replace(/\n/g, '\r\n'));
  console.log('Replaced renderAccounts successfully (CRLF)!');
} else if (content.includes(targetFunction)) {
  content = content.replace(targetFunction, replacementViews);
  console.log('Replaced renderAccounts successfully (LF)!');
} else {
  console.error('Could not find targetFunction for renderAccounts!');
  process.exit(1);
}

fs.writeFileSync(clientAppPath, content, 'utf8');
console.log('All enterprise accounts views installed into client_app.js!');
