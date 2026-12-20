import sys
sys.stdout.reconfigure(encoding='utf-8')

client_js_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
with open(client_js_path, 'r', encoding='utf-8') as f:
    code = f.read()

print("Original code length:", len(code))

# 1. Update subnavigation tabs in renderSales
old_tabs_block = '''      <!-- SUB-NAVIGATION TABS -->
      <div class="flex items-center space-x-2 border-b border-slate-200 pb-2">
        <button
          onclick="setSalesSubTab('quotations')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 ${
            activeSalesSubTab === 'quotations'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-file-lines"></i>
          <span>Quotations Pipeline (${salesQuotations.length})</span>
        </button>

        <button
          onclick="setSalesSubTab('orders')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 ${
            activeSalesSubTab === 'orders'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-file-invoice-dollar"></i>
          <span>Sales Orders (SO Register) (${salesOrders.length})</span>
        </button>

        <button
          onclick="setSalesSubTab('logs')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 ${
            activeSalesSubTab === 'logs'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-clock-rotate-left"></i>
          <span>Audit Trail & Lifecycle Logs (${systemAuditLogs.length})</span>
        </button>
      </div>'''

new_tabs_block = '''      <!-- SUB-NAVIGATION TABS -->
      <div class="flex items-center space-x-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          onclick="setSalesSubTab('quotations')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 whitespace-nowrap ${
            activeSalesSubTab === 'quotations'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-file-lines"></i>
          <span>Quotations Pipeline (${salesQuotations.length})</span>
        </button>

        <button
          onclick="setSalesSubTab('orders')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 whitespace-nowrap ${
            activeSalesSubTab === 'orders'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-file-invoice-dollar"></i>
          <span>Sales Orders (SO Register) (${salesOrders.length})</span>
        </button>

        <button
          onclick="setSalesSubTab('pos')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 whitespace-nowrap ${
            activeSalesSubTab === 'pos'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-receipt"></i>
          <span>Client POs Register (${salesQuotations.filter(q => q.clientPo || salesOrders.some(so => so.quoteRef === q.quotationNumber)).length})</span>
        </button>

        <button
          onclick="setSalesSubTab('invoices')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 whitespace-nowrap ${
            activeSalesSubTab === 'invoices'
              ? 'bg-cyan-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-truck-fast"></i>
          <span>Invoices & Dispatches Register (${salesOrders.filter(so => so.proformaInvoice || so.taxInvoice || so.logisticsDispatch).length})</span>
        </button>

        <button
          onclick="setSalesSubTab('logs')"
          class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center space-x-2 whitespace-nowrap ${
            activeSalesSubTab === 'logs'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }"
        >
          <i class="fa-solid fa-clock-rotate-left"></i>
          <span>Audit Trail & Logs (${systemAuditLogs.length})</span>
        </button>
      </div>'''

if old_tabs_block in code:
    code = code.replace(old_tabs_block, new_tabs_block, 1)
    print("[OK] Updated subnavigation tabs in renderSales")
else:
    print("[FAIL] old_tabs_block not found")
    sys.exit(1)

# 2. Add Quotation filter and search controls before Quotation table
old_quote_tab_start = '''      <!-- TAB 1: QUOTATIONS PIPELINE -->
      ${activeSalesSubTab === 'quotations' ? `
        <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">'''

new_quote_tab_start = '''      <!-- TAB 1: QUOTATIONS PIPELINE -->
      ${activeSalesSubTab === 'quotations' ? (() => {
        const filteredQuotes = salesQuotations.filter(q => {
          const matchSearch = !salesQuoteSearchQuery ||
            (q.quotationNumber && q.quotationNumber.toLowerCase().includes(salesQuoteSearchQuery.toLowerCase())) ||
            (q.customerName && q.customerName.toLowerCase().includes(salesQuoteSearchQuery.toLowerCase())) ||
            (q.contactPerson && q.contactPerson.toLowerCase().includes(salesQuoteSearchQuery.toLowerCase())) ||
            (q.clientPo && q.clientPo.poNumber && q.clientPo.poNumber.toLowerCase().includes(salesQuoteSearchQuery.toLowerCase()));
          const matchStatus = salesQuoteStatusFilter === 'all' || q.status === salesQuoteStatusFilter;
          return matchSearch && matchStatus;
        });

        return `
        <div class="space-y-3">
          <!-- Quotations Search & Status Filter Controls -->
          <div class="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
            <div class="relative w-full sm:w-80">
              <i class="fa-solid fa-search absolute left-3 top-2.5 text-slate-400 text-xs"></i>
              <input
                type="text"
                placeholder="Search quotation #, customer, contact, PO ref..."
                value="${salesQuoteSearchQuery}"
                oninput="setSalesQuoteSearch(this.value)"
                class="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div class="flex items-center space-x-1.5 w-full sm:w-auto overflow-x-auto text-xs">
              <button
                onclick="setSalesQuoteStatusFilter('all')"
                class="px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  salesQuoteStatusFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }"
              >All (${salesQuotations.length})</button>
              <button
                onclick="setSalesQuoteStatusFilter('PENDING_SALES_MANAGER_APPROVAL')"
                class="px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  salesQuoteStatusFilter === 'PENDING_SALES_MANAGER_APPROVAL' ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                }"
              >Pending Manager (${salesQuotations.filter(q => q.status === 'PENDING_SALES_MANAGER_APPROVAL').length})</button>
              <button
                onclick="setSalesQuoteStatusFilter('APPROVED')"
                class="px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  salesQuoteStatusFilter === 'APPROVED' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }"
              >Approved (${salesQuotations.filter(q => q.status === 'APPROVED').length})</button>
              <button
                onclick="setSalesQuoteStatusFilter('SHARED_WITH_CUSTOMER')"
                class="px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  salesQuoteStatusFilter === 'SHARED_WITH_CUSTOMER' ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-800 hover:bg-sky-100'
                }"
              >Shared (${salesQuotations.filter(q => q.status === 'SHARED_WITH_CUSTOMER').length})</button>
              <button
                onclick="setSalesQuoteStatusFilter('CLIENT_PO_RECEIVED')"
                class="px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  salesQuoteStatusFilter === 'CLIENT_PO_RECEIVED' ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                }"
              >PO Received (${salesQuotations.filter(q => q.status === 'CLIENT_PO_RECEIVED').length})</button>
              <button
                onclick="setSalesQuoteStatusFilter('REVISION_REQUESTED')"
                class="px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  salesQuoteStatusFilter === 'REVISION_REQUESTED' ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-800 hover:bg-rose-100'
                }"
              >Revisions (${salesQuotations.filter(q => q.status === 'REVISION_REQUESTED').length})</button>
            </div>
          </div>

          <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">'''

if old_quote_tab_start in code:
    code = code.replace(old_quote_tab_start, new_quote_tab_start, 1)
    # Replace salesQuotations.map with filteredQuotes.map
    code = code.replace('${salesQuotations.map(q => `', '${filteredQuotes.map(q => `', 1)
    # Replace end of Tab 1
    old_quote_tab_end = '''            </tbody>
          </table>
        </div>
      ` : ''}'''
    new_quote_tab_end = '''            </tbody>
          </table>
        </div>
        </div>
        `;
      })() : ''}'''
    code = code.replace(old_quote_tab_end, new_quote_tab_end, 1)
    print("[OK] Updated Tab 1 (Quotations Pipeline) with filters and search")
else:
    print("[FAIL] old_quote_tab_start not found")
    sys.exit(1)

# 3. Add Sales Order search control and filter in Tab 2
old_so_tab_start = '''      <!-- TAB 2: SALES ORDERS REGISTER -->
      ${activeSalesSubTab === 'orders' ? `
        <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">'''

new_so_tab_start = '''      <!-- TAB 2: SALES ORDERS REGISTER -->
      ${activeSalesSubTab === 'orders' ? (() => {
        const filteredOrders = salesOrders.filter(so => {
          return !salesOrderSearchQuery ||
            (so.soNumber && so.soNumber.toLowerCase().includes(salesOrderSearchQuery.toLowerCase())) ||
            (so.customerName && so.customerName.toLowerCase().includes(salesOrderSearchQuery.toLowerCase())) ||
            (so.poNumber && so.poNumber.toLowerCase().includes(salesOrderSearchQuery.toLowerCase())) ||
            (so.quoteRef && so.quoteRef.toLowerCase().includes(salesOrderSearchQuery.toLowerCase()));
        });

        return `
        <div class="space-y-3">
          <!-- Sales Orders Search -->
          <div class="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200">
            <div class="relative w-full sm:w-80">
              <i class="fa-solid fa-search absolute left-3 top-2.5 text-slate-400 text-xs"></i>
              <input
                type="text"
                placeholder="Search SO #, quote ref, client PO, customer..."
                value="${salesOrderSearchQuery}"
                oninput="setSalesOrderSearch(this.value)"
                class="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <span class="text-xs text-slate-500 font-bold hidden sm:inline">Showing ${filteredOrders.length} of ${salesOrders.length} Sales Orders</span>
          </div>

          <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">'''

if old_so_tab_start in code:
    code = code.replace(old_so_tab_start, new_so_tab_start, 1)
    # Replace salesOrders.map with filteredOrders.map
    code = code.replace('${salesOrders.map(so => `', '${filteredOrders.map(so => `', 1)
    # Replace end of Tab 2
    old_so_tab_end = '''            </tbody>
          </table>
        </div>
      ` : ''}'''
    new_so_tab_end = '''            </tbody>
          </table>
        </div>
        </div>
        `;
      })() : ''}'''
    code = code.replace(old_so_tab_end, new_so_tab_end, 1)
    print("[OK] Updated Tab 2 (Sales Orders Register) with search")
else:
    print("[FAIL] old_so_tab_start not found")
    sys.exit(1)

# 4. Update Sales Order status badges & action buttons in Tab 2:
# 4A. Status badges for MATERIAL_IN_TRANSIT and MATERIAL_PURCHASE_INDENT_RAISED
old_so_status_checks = '''                        so.status === 'MATERIAL_CHECK_PENDING' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-orange-100 text-orange-900 border border-orange-300 animate-pulse">STORES CHECK PENDING</span>
                        ` :
                        so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-900 border border-emerald-300">MATERIALS STAGED (BAY 2)</span>
                        ` :'''

new_so_status_checks = '''                        so.status === 'MATERIAL_CHECK_PENDING' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-orange-100 text-orange-900 border border-orange-300 animate-pulse">STORES CHECK (3 CHOICES)</span>
                        ` :
                        so.status === 'MATERIAL_IN_TRANSIT' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-sky-100 text-sky-900 border border-sky-300">MATERIAL IN TRANSIT (PURCHASED)</span>
                        ` :
                        so.status === 'MATERIAL_PURCHASE_INDENT_RAISED' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-purple-100 text-purple-900 border border-purple-300">PURCHASE INDENT RAISED</span>
                        ` :
                        so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH' ? `
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-900 border border-emerald-300">MATERIALS STAGED (BAY 2)</span>
                        ` :'''

if old_so_status_checks in code:
    code = code.replace(old_so_status_checks, new_so_status_checks, 1)
    print("[OK] Updated SO status badges for in-transit and purchase indent")
else:
    print("[FAIL] old_so_status_checks not found")
    sys.exit(1)

# 4B. Action buttons for MATERIAL_CHECK_PENDING, MATERIAL_IN_TRANSIT, MATERIAL_PURCHASE_INDENT_RAISED
old_so_actions_mat = '''                      ${so.status === 'MATERIAL_CHECK_PENDING' ? `
                        ${currentRole === 'INVENTORY_USER' || currentRole === 'MD' ? `
                          <button onclick="inventoryConfirmMaterialAvailability('${so.id}')" class="px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-box-open"></i>
                            <span>✓ Confirm Materials Ready (Stores)</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-orange-50 text-orange-800 rounded font-bold text-[10px] border border-orange-200 animate-pulse">
                            Stores Staging Inspection
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH' ? `'''

new_so_actions_mat = '''                      ${so.status === 'MATERIAL_CHECK_PENDING' ? `
                        ${currentRole === 'INVENTORY_USER' || currentRole === 'MD' ? `
                          <button onclick="openMaterialCheckModal('${so.id}')" class="px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-boxes-stacked"></i>
                            <span>📦 Material Check (3 Options)</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-orange-50 text-orange-800 rounded font-bold text-[10px] border border-orange-200 animate-pulse">
                            Stores Staging Inspection
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'MATERIAL_IN_TRANSIT' ? `
                        ${currentRole === 'INVENTORY_USER' || currentRole === 'MD' ? `
                          <button onclick="inventoryReceiveTransitStock('${so.id}')" class="px-3 py-1 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-dolly"></i>
                            <span>📥 Inward Stock & Notify</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-sky-50 text-sky-800 rounded font-bold text-[10px] border border-sky-200">
                            Material In Transit (Awaiting Inward)
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'MATERIAL_PURCHASE_INDENT_RAISED' ? `
                        ${currentRole === 'PURCHASE_USER' || currentRole === 'MD' ? `
                          <button onclick="purchaseUserFulfillIndent('${so.id}')" class="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                            <i class="fa-solid fa-cart-shopping"></i>
                            <span>🛒 Sanction PO & Order</span>
                          </button>
                        ` : `
                          <span class="px-2.5 py-1 bg-purple-50 text-purple-800 rounded font-bold text-[10px] border border-purple-200">
                            Purchase Indent Raised
                          </span>
                        `}
                      ` : ''}

                      ${so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH' ? `'''

if old_so_actions_mat in code:
    code = code.replace(old_so_actions_mat, new_so_actions_mat, 1)
    print("[OK] Updated SO material check action buttons (3 options, inward, purchase)")
else:
    print("[FAIL] old_so_actions_mat not found")
    sys.exit(1)

# 4C. Update Coordinator permission checks in renderSales
code = code.replace("currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD'", "(currentRole === 'SALES_COORDINATOR' || currentRole === 'SERVICE_COORDINATOR' || currentRole === 'MD')")
code = code.replace("currentRole === 'SERVICE_COORDINATOR' || currentRole === 'ACCOUNTS_USER' || currentRole === 'MD'", "(currentRole === 'SALES_COORDINATOR' || currentRole === 'SERVICE_COORDINATOR' || currentRole === 'ACCOUNTS_USER' || currentRole === 'MD')")

# 5. Inject Tab 3 (Client POs Register) and Tab 4 (Invoices & Dispatches Register)
tab_insertion_marker = '<!-- ============================================================= -->\n      <!-- COMPREHENSIVE END-OF-PAGE AUDIT TRAIL & LOG HISTORY           -->'

new_tabs_3_and_4 = '''<!-- TAB 3: CLIENT PURCHASE ORDERS REGISTER -->
      ${activeSalesSubTab === 'pos' ? (() => {
        const allClientPOs = [];
        // Gather from quotations with client POs
        salesQuotations.forEach(q => {
          if (q.clientPo) {
            allClientPOs.push({
              source: 'quote',
              id: q.id,
              poNumber: q.clientPo.poNumber,
              poDate: q.clientPo.poDate,
              customerName: q.customerName,
              contactPerson: q.contactPerson,
              phone: q.phone,
              email: q.email,
              quoteRef: q.quotationNumber,
              poValue: q.clientPo.poValue || q.grandTotal,
              attachedFileName: q.clientPo.attachedFileName || 'PO_DOCUMENT.pdf',
              hasSO: salesOrders.some(so => so.quoteRef === q.quotationNumber),
              soRef: (salesOrders.find(so => so.quoteRef === q.quotationNumber) || {}).soNumber || null,
              soStatus: (salesOrders.find(so => so.quoteRef === q.quotationNumber) || {}).status || null,
              status: q.status
            });
          }
        });

        // Also check any Sales Orders with PO not in quotes
        salesOrders.forEach(so => {
          if (so.poNumber && !allClientPOs.some(p => p.poNumber === so.poNumber)) {
            allClientPOs.push({
              source: 'so',
              id: so.id,
              poNumber: so.poNumber,
              poDate: so.poDate,
              customerName: so.customerName,
              contactPerson: so.contactPerson,
              phone: so.phone,
              email: so.email,
              quoteRef: so.quoteRef,
              poValue: so.grandTotal,
              attachedFileName: so.attachedFileName || 'PO_DOCUMENT.pdf',
              hasSO: true,
              soRef: so.soNumber,
              soStatus: so.status,
              status: so.status
            });
          }
        });

        return `
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl border border-slate-200 gap-2">
            <div>
              <h3 class="font-bold text-slate-900 text-sm flex items-center space-x-2">
                <i class="fa-solid fa-receipt text-emerald-600"></i>
                <span>Client Purchase Orders Register</span>
                <span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] rounded-full font-mono">${allClientPOs.length} Total</span>
              </h3>
              <p class="text-xs text-slate-500">Commercial register of all client POs received, verified values, linked quotations and attached customer documents</p>
            </div>
          </div>

          <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="bg-emerald-50/70 text-slate-800 font-bold border-b border-emerald-200">
                  <th class="p-3">Client PO Reference</th>
                  <th class="p-3">Customer & Contact Person</th>
                  <th class="p-3">Linked Quotation Ref</th>
                  <th class="p-3 text-right">PO Order Value (₹)</th>
                  <th class="p-3 text-center">Attached PO Document</th>
                  <th class="p-3 text-center">Sales Order & Execution Status</th>
                  <th class="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${allClientPOs.length === 0 ? `
                  <tr>
                    <td colspan="7" class="p-8 text-center text-slate-500 font-medium">No Client Purchase Orders recorded yet.</td>
                  </tr>
                ` : allClientPOs.map(po => `
                  <tr class="hover:bg-slate-50 transition-colors">
                    <td class="p-3">
                      <span class="font-mono font-black text-emerald-900 text-sm block">${po.poNumber}</span>
                      <span class="text-slate-500 text-[11px] font-mono">PO Date: ${po.poDate}</span>
                    </td>
                    <td class="p-3">
                      <strong class="text-slate-900 block">${po.customerName}</strong>
                      <span class="text-slate-500 text-[11px]">${po.contactPerson} • +91 ${po.phone}</span>
                    </td>
                    <td class="p-3">
                      <span class="font-mono font-bold text-blue-900 block">${po.quoteRef}</span>
                      <button onclick="openQuotePrintPreview('${po.id}')" class="text-[10px] text-blue-600 hover:underline">👁️ Preview Quotation</button>
                    </td>
                    <td class="p-3 text-right font-mono font-black text-slate-900 text-sm">
                      ₹${(po.poValue || 0).toLocaleString('en-IN')}.00
                    </td>
                    <td class="p-3 text-center">
                      <span class="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded border border-emerald-200 text-[11px] font-bold">
                        <i class="fa-solid fa-file-pdf text-emerald-600"></i>
                        <span>${po.attachedFileName}</span>
                      </span>
                    </td>
                    <td class="p-3 text-center">
                      ${po.hasSO ? `
                        <div class="flex flex-col items-center space-y-1">
                          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-900 border border-purple-300 font-mono">
                            SO: ${po.soRef}
                          </span>
                          <span class="text-[9px] text-slate-500">${(po.soStatus || '').replace(/_/g, ' ')}</span>
                        </div>
                      ` : `
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                          Awaiting SO Creation
                        </span>
                      `}
                    </td>
                    <td class="p-3 text-center">
                      ${po.hasSO ? `
                        <button onclick="setSalesSubTab('orders')" class="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-[11px] shadow-xs">
                          📑 View SO Register
                        </button>
                      ` : `
                        <button onclick="autoGenerateSalesOrder('${po.id}')" class="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1">
                          <i class="fa-solid fa-bolt"></i>
                          <span>⚡ Auto-Create SO</span>
                        </button>
                      `}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
        `;
      })() : ''}

      <!-- TAB 4: COMMERCIAL INVOICES & DISPATCHES REGISTER -->
      ${activeSalesSubTab === 'invoices' ? (() => {
        const billingOrders = salesOrders.filter(so => so.proformaInvoice || so.taxInvoice || so.logisticsDispatch || so.payment);

        return `
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl border border-slate-200 gap-2">
            <div>
              <h3 class="font-bold text-slate-900 text-sm flex items-center space-x-2">
                <i class="fa-solid fa-truck-fast text-cyan-600"></i>
                <span>Commercial Invoices, Payments & Dispatches Register</span>
                <span class="px-2 py-0.5 bg-cyan-100 text-cyan-800 text-[10px] rounded-full font-mono">${billingOrders.length} Records</span>
              </h3>
              <p class="text-xs text-slate-500">Cross-departmental fulfillment tracking: Proforma Invoices, RTGS/NEFT Remittance, Tally F8 Tax Invoices, Transporter & Lorry Receipts</p>
            </div>
          </div>

          <div class="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-xs">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="bg-cyan-50/70 text-slate-800 font-bold border-b border-cyan-200">
                  <th class="p-3">Sales Order Ref</th>
                  <th class="p-3">Customer & Delivery Site</th>
                  <th class="p-3">Proforma Invoice (PI)</th>
                  <th class="p-3">Payment & Remittance</th>
                  <th class="p-3">GST Tax Invoice (Tally F8)</th>
                  <th class="p-3">Logistics & Lorry Receipt (LR)</th>
                  <th class="p-3 text-center">Lifecycle Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${billingOrders.length === 0 ? `
                  <tr>
                    <td colspan="7" class="p-8 text-center text-slate-500 font-medium">No commercial invoices or dispatches issued yet.</td>
                  </tr>
                ` : billingOrders.map(so => `
                  <tr class="hover:bg-slate-50 transition-colors">
                    <td class="p-3">
                      <span class="font-mono font-black text-purple-900 text-sm block">${so.soNumber}</span>
                      <span class="text-slate-500 text-[11px] font-mono">PO: ${so.poNumber}</span>
                    </td>
                    <td class="p-3">
                      <strong class="text-slate-900 block">${so.customerName}</strong>
                      <span class="text-slate-400 text-[10px] block truncate max-w-xs">${so.shippingAddress}</span>
                    </td>
                    <td class="p-3">
                      ${so.proformaInvoice ? `
                        <div>
                          <span class="font-mono font-bold text-blue-900 block">${so.proformaInvoice.piNumber}</span>
                          <span class="text-[10px] text-slate-500 font-mono">Date: ${so.proformaInvoice.piDate} • ₹${(so.proformaInvoice.grandTotal || so.grandTotal).toLocaleString('en-IN')}</span>
                          <span class="inline-block px-1.5 py-0.5 bg-blue-50 text-blue-800 rounded text-[9px] font-bold border border-blue-200 mt-0.5">
                            ${so.piSharedWithCustomer ? 'Emailed to Customer' : 'Generated'}
                          </span>
                        </div>
                      ` : '<span class="text-slate-400 text-[11px]">Not Generated</span>'}
                    </td>
                    <td class="p-3">
                      ${so.payment ? `
                        <div>
                          <span class="font-mono font-bold text-teal-900 block">₹${(so.payment.amount || so.grandTotal).toLocaleString('en-IN')}</span>
                          <span class="text-[10px] text-teal-700 font-mono">UTR: ${so.payment.utrNumber}</span>
                          <span class="text-[9px] text-slate-500 block">Bank: Indian Bank Barur (${so.payment.paymentMode})</span>
                        </div>
                      ` : '<span class="px-2 py-0.5 bg-amber-50 text-amber-800 rounded text-[10px] font-bold border border-amber-200">Awaiting Remittance</span>'}
                    </td>
                    <td class="p-3">
                      ${so.taxInvoice ? `
                        <div>
                          <span class="font-mono font-bold text-purple-900 block">${so.taxInvoice.invoiceNumber}</span>
                          <span class="text-[10px] text-purple-700 font-mono">Date: ${so.taxInvoice.invoiceDate}</span>
                          <span class="inline-block px-1.5 py-0.5 bg-purple-50 text-purple-800 rounded text-[9px] font-bold border border-purple-200 mt-0.5">
                            Tally F8 Sales Posted
                          </span>
                        </div>
                      ` : '<span class="text-slate-400 text-[11px]">Pending Payment</span>'}
                    </td>
                    <td class="p-3">
                      ${so.logisticsDispatch ? `
                        <div>
                          <span class="font-bold text-slate-900 block">${so.logisticsDispatch.transporter}</span>
                          <span class="text-[10px] font-mono text-emerald-800 block">LR #: <strong>${so.logisticsDispatch.lrNumber}</strong> (${so.logisticsDispatch.lrDate})</span>
                          <span class="text-[9px] text-slate-500 block">Vehicle: ${so.logisticsDispatch.vehicleNumber} • Driver: ${so.logisticsDispatch.driverPhone}</span>
                          ${so.dispatchSharedWithCustomer ? `
                            <span class="inline-block px-1.5 py-0.5 bg-emerald-100 text-emerald-900 rounded text-[9px] font-bold mt-0.5">
                              ✓ Intimated to Client
                            </span>
                          ` : ''}
                        </div>
                      ` : (so.dispatchRequest ? `
                        <span class="px-2 py-0.5 bg-cyan-50 text-cyan-800 rounded text-[10px] font-bold border border-cyan-200">
                          DR Assigned to Logistics
                        </span>
                      ` : '<span class="text-slate-400 text-[11px]">Pending Staging</span>')}
                    </td>
                    <td class="p-3 text-center">
                      <span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        so.status === 'COMPLETED_DISPATCHED' ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-black' :
                        so.status.includes('DISPATCH') ? 'bg-cyan-100 text-cyan-900' :
                        so.status.includes('INVOICE') ? 'bg-purple-100 text-purple-900' :
                        so.status.includes('PAYMENT') ? 'bg-teal-100 text-teal-900' :
                        'bg-slate-100 text-slate-700'
                      }">
                        ${so.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
        `;
      })() : ''}

      ''' + tab_insertion_marker

if tab_insertion_marker in code:
    code = code.replace(tab_insertion_marker, new_tabs_3_and_4, 1)
    print("[OK] Injected Tab 3 (Client POs) and Tab 4 (Invoices & Dispatches)")
else:
    print("[FAIL] tab_insertion_marker not found")
    sys.exit(1)

with open(client_js_path, 'w', encoding='utf-8') as f:
    f.write(code)

print("ALL SALES VIEWS & REGISTERS APPLIED SUCCESSFULLY!")
