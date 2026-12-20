# scripts/apply_complete_conceptual_polish.py
import sys
sys.stdout.reconfigure(encoding='utf-8')

client_js_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
with open(client_js_path, 'r', encoding='utf-8') as f:
    code = f.read()

print("Original code length:", len(code))

# =========================================================================
# 1. Update renderDashboard() with Feature 1: Deal Velocity Radar
# =========================================================================
old_dash_header = '''function renderDashboard() {
  const allTodos = getPersonaTodoList(currentRole);
  const approvals = allTodos.filter(t => t.category === 'approvals');
  const alerts = allTodos.filter(t => t.category === 'alerts');
  const workflows = allTodos.filter(t => t.category === 'workflows');

  let displayTodos = allTodos;
  if (currentDashboardTodoFilter === 'approvals') displayTodos = approvals;
  else if (currentDashboardTodoFilter === 'alerts') displayTodos = alerts;
  else if (currentDashboardTodoFilter === 'workflows') displayTodos = workflows;

  return `
    <div class="space-y-6">
      <!-- Top Persona Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b pb-4">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-[10px] font-bold bg-blue-100 text-blue-800 rounded-full uppercase tracking-wider">Enterprise Workspace</span>
            <span class="text-xs font-semibold text-slate-500">${currentRole.replace(/_/g, ' ')} Console</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Approvals, Notifications & Action Center</h2>
          <p class="text-xs text-slate-600 mt-0.5">Real-time task synchronization across CRM, Sales, Purchase, Inventory, SOP Service & Accounts</p>
        </div>
        <div class="text-xs bg-emerald-50 text-emerald-800 font-bold px-3 py-1.5 rounded-lg border border-emerald-200 flex items-center space-x-1.5">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span>Live Telemetry Active</span>
        </div>
      </div>'''

new_dash_header = '''function renderDashboard() {
  const allTodos = getPersonaTodoList(currentRole);
  const approvals = allTodos.filter(t => t.category === 'approvals');
  const alerts = allTodos.filter(t => t.category === 'alerts');
  const workflows = allTodos.filter(t => t.category === 'workflows');

  let displayTodos = allTodos;
  if (currentDashboardTodoFilter === 'approvals') displayTodos = approvals;
  else if (currentDashboardTodoFilter === 'alerts') displayTodos = alerts;
  else if (currentDashboardTodoFilter === 'workflows') displayTodos = workflows;

  // Real-time Pipeline Velocity Calculations for Executive Cockpit
  const totalQuoteVal = salesQuotations.reduce((sum, q) => sum + (q.grandTotal || 0), 0);
  const totalSOVal = salesOrders.reduce((sum, so) => sum + (so.grandTotal || 0), 0);
  const totalPipelineVal = totalQuoteVal + totalSOVal + 1450000;
  const approvedQuotes = salesQuotations.filter(q => q.status === 'APPROVED');
  const clientPos = salesQuotations.filter(q => q.clientPo || salesOrders.some(so => so.quoteRef === q.quotationNumber));
  const stagedOrders = salesOrders.filter(so => so.status.includes('MATERIAL') || so.status.includes('DISPATCH'));
  const completedOrders = salesOrders.filter(so => so.status === 'COMPLETED_DISPATCHED');

  return `
    <div class="space-y-6">
      <!-- Top Persona Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b pb-4">
        <div>
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 text-[10px] font-bold bg-rose-100 text-rose-800 rounded-full uppercase tracking-wider">ElectCare Enterprise Cockpit</span>
            <span class="text-xs font-semibold text-slate-500">${currentRole.replace(/_/g, ' ')} Console</span>
          </div>
          <h2 class="text-xl font-black text-slate-900 mt-1">Industrial Operational Control & Action Center</h2>
          <p class="text-xs text-slate-600 mt-0.5">Real-time task synchronization across CRM, Sales Pipeline, Purchase, Stores Bay 2, Field Service & Accounts</p>
        </div>
        <div class="flex items-center space-x-2">
          <button onclick="openCommandPalette()" class="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs flex items-center space-x-1.5 transition-colors">
            <i class="fa-solid fa-magnifying-glass text-rose-400"></i>
            <span>Spotlight (Ctrl+K)</span>
          </button>
          <div class="text-xs bg-emerald-50 text-emerald-800 font-bold px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center space-x-1.5">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Live Telemetry Active</span>
          </div>
        </div>
      </div>

      <!-- CONCEPTUAL FEATURE 1: THE EXECUTIVE DEAL VELOCITY RADAR & PIPELINE ORBIT -->
      <div class="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-5 rounded-2xl border border-slate-800 text-white shadow-xl space-y-4">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-800/80 pb-3">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-lg bg-rose-600/20 text-rose-500 flex items-center justify-center font-bold text-sm border border-rose-500/30">
              <i class="fa-solid fa-radar"></i>
            </div>
            <div>
              <h3 class="font-black text-sm tracking-wide flex items-center space-x-2">
                <span>Executive Deal Velocity Radar</span>
                <span class="px-2 py-0.5 rounded-full text-[9px] bg-emerald-500/20 text-emerald-400 font-mono border border-emerald-500/30">Real-time Flow</span>
              </h3>
              <p class="text-[11px] text-slate-400">Live operational throughput from qualified enquiry to client PO, stores staging and final LR dispatch</p>
            </div>
          </div>
          <div class="flex items-center space-x-2 text-xs">
            <span class="text-slate-400 font-medium">Pipeline Throughput:</span>
            <span class="font-mono font-bold text-emerald-400 text-sm">₹${totalPipelineVal.toLocaleString('en-IN')}.00</span>
          </div>
        </div>

        <!-- 7-Gate Horizontal Pipeline Orbit -->
        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-xs">
          <div onclick="navigate('crm')" class="p-2.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl cursor-pointer transition-all hover:border-blue-500/40 group">
            <div class="flex items-center justify-between">
              <span class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">1. Enquiries</span>
              <span class="w-2 h-2 rounded-full bg-blue-500"></span>
            </div>
            <span class="text-sm font-black font-mono text-white mt-1 block">${crmLeads.length} Leads</span>
            <span class="text-[10px] text-blue-400 mt-0.5 block">₹14.50 L Pipeline</span>
          </div>

          <div onclick="navigate('sales'); setSalesSubTab('quotations');" class="p-2.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl cursor-pointer transition-all hover:border-sky-500/40 group">
            <div class="flex items-center justify-between">
              <span class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">2. Quotes</span>
              <span class="w-2 h-2 rounded-full bg-sky-500"></span>
            </div>
            <span class="text-sm font-black font-mono text-white mt-1 block">${salesQuotations.length} Active</span>
            <span class="text-[10px] text-sky-400 mt-0.5 block">₹${(totalQuoteVal / 100000).toFixed(2)} L Value</span>
          </div>

          <div onclick="navigate('sales'); setSalesSubTab('quotations'); setSalesQuoteStatusFilter('APPROVED');" class="p-2.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl cursor-pointer transition-all hover:border-emerald-500/40 group">
            <div class="flex items-center justify-between">
              <span class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">3. Approved</span>
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
            <span class="text-sm font-black font-mono text-white mt-1 block">${approvedQuotes.length} Ready</span>
            <span class="text-[10px] text-emerald-400 mt-0.5 block">Ready for Email</span>
          </div>

          <div onclick="navigate('sales'); setSalesSubTab('pos');" class="p-2.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl cursor-pointer transition-all hover:border-indigo-500/40 group">
            <div class="flex items-center justify-between">
              <span class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">4. Client POs</span>
              <span class="w-2 h-2 rounded-full bg-indigo-500"></span>
            </div>
            <span class="text-sm font-black font-mono text-white mt-1 block">${clientPos.length} Orders</span>
            <span class="text-[10px] text-indigo-400 mt-0.5 block">Attached Docs</span>
          </div>

          <div onclick="navigate('sales'); setSalesSubTab('orders');" class="p-2.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl cursor-pointer transition-all hover:border-purple-500/40 group">
            <div class="flex items-center justify-between">
              <span class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">5. Sales Orders</span>
              <span class="w-2 h-2 rounded-full bg-purple-500"></span>
            </div>
            <span class="text-sm font-black font-mono text-white mt-1 block">${salesOrders.length} In Works</span>
            <span class="text-[10px] text-purple-400 mt-0.5 block">Finance Verified</span>
          </div>

          <div onclick="navigate('inventory');" class="p-2.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl cursor-pointer transition-all hover:border-amber-500/40 group">
            <div class="flex items-center justify-between">
              <span class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">6. Stores</span>
              <span class="w-2 h-2 rounded-full bg-amber-500"></span>
            </div>
            <span class="text-sm font-black font-mono text-white mt-1 block">${stagedOrders.length} Staged</span>
            <span class="text-[10px] text-amber-400 mt-0.5 block">Bay 2 / In-Transit</span>
          </div>

          <div onclick="navigate('sales'); setSalesSubTab('invoices');" class="p-2.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl cursor-pointer transition-all hover:border-cyan-500/40 group">
            <div class="flex items-center justify-between">
              <span class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">7. Dispatched</span>
              <span class="w-2 h-2 rounded-full bg-cyan-500"></span>
            </div>
            <span class="text-sm font-black font-mono text-white mt-1 block">${completedOrders.length} Delivered</span>
            <span class="text-[10px] text-cyan-400 mt-0.5 block">LR & Tally F8</span>
          </div>
        </div>
      </div>'''

if old_dash_header in code:
    code = code.replace(old_dash_header, new_dash_header, 1)
    print("[OK] Integrated Feature 1: Deal Velocity Radar into Dashboard")
else:
    print("[FAIL] old_dash_header not found")
    sys.exit(1)

# =========================================================================
# 2. Add [👁️ Quick Inspect] button to CRM table rows
# =========================================================================
old_crm_actions = '''                  <div class="flex items-center justify-center space-x-1.5">
                    ${l.status === 'Pending KYC' ? `
                      <button onclick="verifyLeadKyc('${l.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs">✓ Verify KYC</button>
                    ` : ''}
                    <button onclick="openCreateQuoteForLead('${l.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1" title="Convert to Quotation">
                      <i class="fa-solid fa-file-invoice-dollar text-[10px]"></i>
                      <span>+ Create Quote</span>
                    </button>
                  </div>'''

new_crm_actions = '''                  <div class="flex items-center justify-center space-x-1.5">
                    <button onclick="openInspectionDrawer('lead', '${l.id}')" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300 shadow-2xs flex items-center space-x-1" title="Quick Inspect Drawer">
                      <i class="fa-solid fa-eye text-[10px] text-slate-500"></i>
                      <span>Inspect</span>
                    </button>
                    ${l.status === 'Pending KYC' ? `
                      <button onclick="verifyLeadKyc('${l.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[11px] shadow-xs">✓ Verify KYC</button>
                    ` : ''}
                    <button onclick="openCreateQuoteForLead('${l.id}')" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] shadow-xs flex items-center space-x-1" title="Convert to Quotation">
                      <i class="fa-solid fa-file-invoice-dollar text-[10px]"></i>
                      <span>+ Create Quote</span>
                    </button>
                  </div>'''

if old_crm_actions in code:
    code = code.replace(old_crm_actions, new_crm_actions, 1)
    print("[OK] Injected [👁️ Quick Inspect] into CRM leads table")
else:
    print("[FAIL] old_crm_actions not found")
    sys.exit(1)

# =========================================================================
# 3. Add [👁️ Quick Inspect] button to Quotations Pipeline table rows
# =========================================================================
old_quote_actions = '<button onclick="openQuotePrintPreview(\'${q.id}\')"'
new_quote_actions = '<button onclick="openInspectionDrawer(\'quote\', \'${q.id}\')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300 shadow-2xs flex items-center space-x-1" title="Quick Inspect Drawer"><i class="fa-solid fa-eye text-[10px] text-slate-500"></i><span>Inspect</span></button>\n                      <button onclick="openQuotePrintPreview(\'${q.id}\')"'

if old_quote_actions in code:
    code = code.replace(old_quote_actions, new_quote_actions, 1)
    print("[OK] Injected [👁️ Quick Inspect] into Quotations pipeline table")
else:
    print("[FAIL] old_quote_actions not found")
    sys.exit(1)

# =========================================================================
# 4. Add [👁️ Quick Inspect] button to Sales Orders Register table rows
# =========================================================================
old_so_actions_anchor = '<div class="flex flex-col items-center justify-center space-y-1.5">'
new_so_actions = '''<div class="flex flex-col items-center justify-center space-y-1.5">
                      <button onclick="openInspectionDrawer('so', '${so.id}')" class="px-2.5 py-1 bg-slate-100 hover:bg-purple-100 text-purple-900 font-bold rounded text-[10px] border border-slate-300 shadow-2xs flex items-center space-x-1 w-full justify-center" title="Quick Inspect Drawer">
                        <i class="fa-solid fa-eye text-[10px] text-purple-600"></i>
                        <span>Inspect SO</span>
                      </button>'''

if old_so_actions_anchor in code:
    code = code.replace(old_so_actions_anchor, new_so_actions, 1)
    print("[OK] Injected [👁️ Quick Inspect] into Sales Orders table")
else:
    print("[FAIL] old_so_actions_anchor not found")
    sys.exit(1)

# =========================================================================
# 5. Update Printable Quotation Preview Header to use ElectCare vector logo (NO QR)
# =========================================================================
old_print_header = '''          <div class="border-b-2 border-slate-900 pb-3 flex justify-between items-start">
            <div>
              <h1 class="text-xl font-black text-slate-900 uppercase tracking-tight">${COMPANY.name}</h1>
              <p class="text-[11px] font-bold text-slate-600">${COMPANY.subtitle}</p>
              <p class="text-[10px] text-slate-500 mt-1">Works: ${COMPANY.worksAddress}</p>
              <p class="text-[10px] text-slate-500">Phone: ${COMPANY.phones} | Email: ${COMPANY.emails}</p>
            </div>
            <div class="text-right text-[10px] font-mono text-slate-700">
              <p><strong>GSTIN:</strong> ${COMPANY.gstin}</p>
              <p><strong>PAN:</strong> ${COMPANY.pan}</p>
              <p><strong>CIN:</strong> ${COMPANY.cin}</p>
              <p class="text-blue-800 font-bold mt-1">ISO 9001:2015 Certified</p>
            </div>
          </div>'''

new_print_header = '''          <div class="border-b-2 border-slate-900 pb-3 flex justify-between items-start">
            <div class="flex items-start space-x-4">
              <!-- ElectCare Vector Logo from doc -->
              <div class="flex flex-col">
                <div class="flex items-baseline text-2xl font-black tracking-tight leading-none">
                  <span class="text-rose-600 font-extrabold tracking-tighter">Elect</span><span class="text-slate-900 font-bold tracking-tight">Care</span>
                </div>
                <div class="flex items-center space-x-1 mt-0.5">
                  <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
                  <span class="text-[7.5px] uppercase tracking-[0.2em] text-slate-500 font-bold">FEEL THE EXCELLENCE</span>
                  <span class="h-[1.5px] w-2.5 bg-rose-600"></span>
                </div>
              </div>

              <div class="border-l border-slate-300 pl-4">
                <h1 class="text-sm font-black text-slate-900 uppercase tracking-tight">${COMPANY.name}</h1>
                <p class="text-[10px] font-bold text-slate-600"># 1/22 Perumal Kovil Street, Barur (Po), Krishnagiri (Dt) - 635201, Tamil Nadu, India.</p>
                <p class="text-[9.5px] text-slate-500">Phone: ${COMPANY.phones} | Email: ${COMPANY.emails} | Web: ${COMPANY.website || 'www.svgelectric.com'}</p>
                <p class="text-[9.5px] text-slate-500">Works: ${COMPANY.worksAddress}</p>
              </div>
            </div>

            <div class="text-right text-[10px] font-mono text-slate-700 border-l border-slate-300 pl-4">
              <p><strong>GSTIN:</strong> ${COMPANY.gstin}</p>
              <p><strong>PAN:</strong> ${COMPANY.pan}</p>
              <p><strong>CIN:</strong> ${COMPANY.cin}</p>
              <p class="text-blue-800 font-bold mt-1">ISO 9001:2015 Certified</p>
            </div>
          </div>'''

if old_print_header in code:
    code = code.replace(old_print_header, new_print_header, 1)
    print("[OK] Updated Printable Quotation preview header with ElectCare logo & Barur address (no QR)")
else:
    print("[FAIL] old_print_header not found")
    sys.exit(1)

with open(client_js_path, 'w', encoding='utf-8') as f:
    f.write(code)

print("SUCCESS: ALL APPROVED CONCEPTUAL UI ENHANCEMENTS APPLIED TO client_app.js!")
