import sys
sys.stdout.reconfigure(encoding='utf-8')

client_js_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
with open(client_js_path, 'r', encoding='utf-8') as f:
    code = f.read()

print("Original code length:", len(code))

# =========================================================================
# 1. Add filter helper functions around setSalesSubTab
# =========================================================================
old_set_tab = '''function setSalesSubTab(tab) {
  activeSalesSubTab = tab;
  renderContent();
}'''

new_set_tab = '''function setSalesSubTab(tab) {
  activeSalesSubTab = tab;
  renderContent();
}

function setCrmLeadSearch(query) {
  crmLeadSearchQuery = query;
  renderContent();
}

function setCrmLeadStatusFilter(status) {
  crmLeadStatusFilter = status;
  renderContent();
}

function setSalesQuoteSearch(query) {
  salesQuoteSearchQuery = query;
  renderContent();
}

function setSalesQuoteStatusFilter(status) {
  salesQuoteStatusFilter = status;
  renderContent();
}

function setSalesOrderSearch(query) {
  salesOrderSearchQuery = query;
  renderContent();
}'''

if old_set_tab in code:
    code = code.replace(old_set_tab, new_set_tab, 1)
    print("[OK] Injected filter helper functions")
else:
    print("[WARN] old_set_tab not found, checking if already injected")

# =========================================================================
# 2. Update renderCRM() with search and status filters
# =========================================================================
old_crm = '''function renderCRM() {
  return `
    <div class="space-y-5">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-3 gap-2">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-blue-800 rounded-full">Module 1: CRM</span>
            <span class="text-xs font-semibold text-slate-500">Qualified Leads & Finance KYC</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">CRM, Customer Onboarding & KYC Verification</h2>
          <p class="text-xs text-slate-600">Strict field rules: 10-digit mobile, 15-char GSTIN syntax, auto-derived PAN</p>
        </div>
        <button onclick="openCreateLeadModal()" class="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow hover:bg-blue-700 flex items-center space-x-2">
          <i class="fa-solid fa-user-plus"></i>
          <span>+ New Qualified Lead</span>
        </button>
      </div>

      <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-bold border-b">
              <th class="p-3">Customer Company</th>
              <th class="p-3">Contact Person</th>
              <th class="p-3">Mobile (10 Digits)</th>
              <th class="p-3">GSTIN / PAN</th>
              <th class="p-3">Enquiry Type</th>
              <th class="p-3 text-center">KYC Status</th>
              <th class="p-3 text-center">Interconnected Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${crmLeads.map(l => `
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="p-3 font-bold text-slate-900">${l.company}</td>
                <td class="p-3 text-slate-700">${l.contact}</td>
                <td class="p-3 font-mono text-slate-800 font-bold">+91 ${l.phone}</td>
                <td class="p-3 font-mono">
                  <span class="block text-slate-900 font-bold">${l.gstin}</span>
                  <span class="text-slate-500 text-[10px]">PAN: ${l.pan}</span>
                </td>
                <td class="p-3 text-slate-700">${l.type}</td>
                <td class="p-3 text-center">
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    l.status === 'KYC Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800 animate-pulse'
                  }">
                    ${l.status}
                  </span>
                </td>
                <td class="p-3 text-center">
                  <div class="flex items-center justify-center space-x-1.5">
                    ${l.status === 'Pending KYC' ? `
                      <button onclick="verifyLeadKyc('${l.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs">✓ Verify KYC</button>
                    ` : ''}
                    <button onclick="openCreateQuoteForLead('${l.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1" title="Convert to Quotation">
                      <i class="fa-solid fa-file-invoice-dollar text-[10px]"></i>
                      <span>+ Create Quote</span>
                    </button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}'''

new_crm = '''function renderCRM() {
  const filteredLeads = crmLeads.filter(l => {
    const matchSearch = !crmLeadSearchQuery ||
      l.company.toLowerCase().includes(crmLeadSearchQuery.toLowerCase()) ||
      l.contact.toLowerCase().includes(crmLeadSearchQuery.toLowerCase()) ||
      l.phone.includes(crmLeadSearchQuery) ||
      l.gstin.toLowerCase().includes(crmLeadSearchQuery.toLowerCase());
    const matchStatus = crmLeadStatusFilter === 'all' || l.status === crmLeadStatusFilter;
    return matchSearch && matchStatus;
  });

  return `
    <div class="space-y-5">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-3 gap-2">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-blue-800 rounded-full">Module 1: CRM</span>
            <span class="text-xs font-semibold text-slate-500">Qualified Leads & Finance KYC (${crmLeads.length} Total)</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">CRM, Customer Onboarding & KYC Verification</h2>
          <p class="text-xs text-slate-600">Strict field rules: 10-digit mobile, 15-char GSTIN syntax, auto-derived PAN</p>
        </div>
        <button onclick="openCreateLeadModal()" class="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow hover:bg-blue-700 flex items-center space-x-2">
          <i class="fa-solid fa-user-plus"></i>
          <span>+ New Qualified Lead</span>
        </button>
      </div>

      <!-- Search & Status Filter Controls -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
        <div class="relative w-full sm:w-80">
          <i class="fa-solid fa-search absolute left-3 top-2.5 text-slate-400 text-xs"></i>
          <input
            type="text"
            placeholder="Search company, contact, phone, GSTIN..."
            value="${crmLeadSearchQuery}"
            oninput="setCrmLeadSearch(this.value)"
            class="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div class="flex items-center space-x-1.5 w-full sm:w-auto overflow-x-auto text-xs">
          <button
            onclick="setCrmLeadStatusFilter('all')"
            class="px-3 py-1 rounded-lg font-bold transition-colors ${
              crmLeadStatusFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }"
          >All (${crmLeads.length})</button>
          <button
            onclick="setCrmLeadStatusFilter('Pending KYC')"
            class="px-3 py-1 rounded-lg font-bold transition-colors ${
              crmLeadStatusFilter === 'Pending KYC' ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
            }"
          >Pending KYC (${crmLeads.filter(l => l.status === 'Pending KYC').length})</button>
          <button
            onclick="setCrmLeadStatusFilter('KYC Verified')"
            class="px-3 py-1 rounded-lg font-bold transition-colors ${
              crmLeadStatusFilter === 'KYC Verified' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
            }"
          >KYC Verified (${crmLeads.filter(l => l.status === 'KYC Verified').length})</button>
        </div>
      </div>

      <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-bold border-b">
              <th class="p-3">Customer Company</th>
              <th class="p-3">Contact Person</th>
              <th class="p-3">Mobile (10 Digits)</th>
              <th class="p-3">GSTIN / PAN</th>
              <th class="p-3">Enquiry Type</th>
              <th class="p-3 text-center">KYC Status</th>
              <th class="p-3 text-center">Interconnected Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${filteredLeads.length === 0 ? `
              <tr>
                <td colspan="7" class="p-8 text-center text-slate-500 font-medium">
                  No customer leads matching the selected filter or query.
                </td>
              </tr>
            ` : filteredLeads.map(l => `
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="p-3 font-bold text-slate-900">${l.company}</td>
                <td class="p-3 text-slate-700">${l.contact}</td>
                <td class="p-3 font-mono text-slate-800 font-bold">+91 ${l.phone}</td>
                <td class="p-3 font-mono">
                  <span class="block text-slate-900 font-bold">${l.gstin}</span>
                  <span class="text-slate-500 text-[10px]">PAN: ${l.pan}</span>
                </td>
                <td class="p-3 text-slate-700">${l.type}</td>
                <td class="p-3 text-center">
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    l.status === 'KYC Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800 animate-pulse'
                  }">
                    ${l.status}
                  </span>
                </td>
                <td class="p-3 text-center">
                  <div class="flex items-center justify-center space-x-1.5">
                    ${l.status === 'Pending KYC' ? `
                      <button onclick="verifyLeadKyc('${l.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs">✓ Verify KYC</button>
                    ` : ''}
                    <button onclick="openCreateQuoteForLead('${l.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1" title="Convert to Quotation">
                      <i class="fa-solid fa-file-invoice-dollar text-[10px]"></i>
                      <span>+ Create Quote</span>
                    </button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}'''

if old_crm in code:
    code = code.replace(old_crm, new_crm, 1)
    print("[OK] Updated renderCRM with search and filters")
else:
    print("[FAIL] old_crm not found")
    sys.exit(1)

# =========================================================================
# 3. Update Dashboard with Commercial Directory Banner
# =========================================================================
old_dash_anchor = '<!-- KPI Cards -->'
new_dash_banner = '''<!-- COMMERCIAL DIRECTORY QUICK ACCESS FOR SALES PERSONAS -->
      ${(currentRole === 'SALES_USER' || currentRole === 'SALES_MANAGER' || currentRole === 'SALES_COORDINATOR' || currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD') ? `
        <div class="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-4 rounded-2xl text-white shadow-sm border border-slate-800 space-y-3">
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <h3 class="font-black text-sm flex items-center space-x-2 text-blue-200">
                <i class="fa-solid fa-table-list text-blue-400"></i>
                <span>Commercial Registers & Lists Directory</span>
              </h3>
              <p class="text-xs text-slate-300">Dedicated registry provisions for Sales Manager, Sales Executive & Sales Coordinator</p>
            </div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-800/60 text-blue-200 border border-blue-700">Full Visibility Mode</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
            <button onclick="navigate('crm')" class="p-2.5 bg-slate-800/90 hover:bg-blue-900 border border-slate-700 rounded-xl text-left transition-colors flex flex-col justify-between">
              <span class="text-[10px] text-slate-400 font-bold block"><i class="fa-solid fa-users text-blue-400 mr-1"></i>Leads List</span>
              <span class="font-bold text-white text-xs mt-1 block">${crmLeads.length} Leads</span>
              <span class="text-[9px] text-emerald-400 mt-0.5">KYC Verified & Pending</span>
            </button>
            <button onclick="navigate('sales'); setSalesSubTab('quotations');" class="p-2.5 bg-slate-800/90 hover:bg-blue-900 border border-slate-700 rounded-xl text-left transition-colors flex flex-col justify-between">
              <span class="text-[10px] text-slate-400 font-bold block"><i class="fa-solid fa-file-lines text-blue-400 mr-1"></i>Quotes List</span>
              <span class="font-bold text-white text-xs mt-1 block">${salesQuotations.length} Quotes</span>
              <span class="text-[9px] text-sky-400 mt-0.5">V1, V2 Pipeline</span>
            </button>
            <button onclick="navigate('sales'); setSalesSubTab('orders');" class="p-2.5 bg-slate-800/90 hover:bg-blue-900 border border-slate-700 rounded-xl text-left transition-colors flex flex-col justify-between">
              <span class="text-[10px] text-slate-400 font-bold block"><i class="fa-solid fa-file-invoice-dollar text-purple-400 mr-1"></i>SO Register</span>
              <span class="font-bold text-white text-xs mt-1 block">${salesOrders.length} Orders</span>
              <span class="text-[9px] text-purple-300 mt-0.5">Finance Sign-off</span>
            </button>
            <button onclick="navigate('sales'); setSalesSubTab('pos');" class="p-2.5 bg-slate-800/90 hover:bg-blue-900 border border-slate-700 rounded-xl text-left transition-colors flex flex-col justify-between">
              <span class="text-[10px] text-slate-400 font-bold block"><i class="fa-solid fa-receipt text-emerald-400 mr-1"></i>Client POs</span>
              <span class="font-bold text-white text-xs mt-1 block">${salesQuotations.filter(q => q.clientPo || salesOrders.some(so => so.quoteRef === q.quotationNumber)).length} POs</span>
              <span class="text-[9px] text-emerald-300 mt-0.5">Attached Docs</span>
            </button>
            <button onclick="navigate('sales'); setSalesSubTab('invoices');" class="p-2.5 bg-slate-800/90 hover:bg-blue-900 border border-slate-700 rounded-xl text-left transition-colors flex flex-col justify-between">
              <span class="text-[10px] text-slate-400 font-bold block"><i class="fa-solid fa-truck-fast text-cyan-400 mr-1"></i>Invoices & LRs</span>
              <span class="font-bold text-white text-xs mt-1 block">${salesOrders.filter(so => so.proformaInvoice || so.taxInvoice || so.logisticsDispatch).length} Dispatches</span>
              <span class="text-[9px] text-cyan-300 mt-0.5">PI, F8 Inv, LR</span>
            </button>
            <button onclick="navigate('inventory')" class="p-2.5 bg-slate-800/90 hover:bg-blue-900 border border-slate-700 rounded-xl text-left transition-colors flex flex-col justify-between">
              <span class="text-[10px] text-slate-400 font-bold block"><i class="fa-solid fa-boxes-stacked text-amber-400 mr-1"></i>Stock Master</span>
              <span class="font-bold text-white text-xs mt-1 block">${inventoryItems.length} SKUs</span>
              <span class="text-[9px] text-amber-300 mt-0.5">Stores Inventory</span>
            </button>
          </div>
        </div>
      ` : ''}

      <!-- KPI Cards -->'''

if old_dash_anchor in code:
    code = code.replace(old_dash_anchor, new_dash_banner, 1)
    print("[OK] Injected Commercial Directory banner into Dashboard")
else:
    print("[FAIL] old_dash_anchor not found")
    sys.exit(1)

with open(client_js_path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Stage 1 of UI updates complete. Next: renderSales subtabs and tables.")
