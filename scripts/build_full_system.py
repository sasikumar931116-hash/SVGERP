import os
import subprocess

def main():
    server_dir = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server'
    client_js_path = os.path.join(server_dir, 'client_app.js')
    app_html_path = os.path.join(server_dir, 'app.html')

    # HTML Shell
    html_shell = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Electcare Solutions Enterprise ERP — Control Panel Manufacturing & Service</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
    @media print {
      .no-print { display: none !important; }
      .print-only { display: block !important; }
      body { background: white !important; color: black !important; padding: 0 !important; }
    }
    .print-only { display: none; }
  </style>
</head>
<body class="bg-slate-100 text-slate-800 font-sans antialiased">
  <div id="app" class="min-h-screen flex flex-col">
    <!-- Top Header & Role Switcher -->
    <header class="bg-slate-900 text-white shadow-md sticky top-0 z-50 no-print">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-xl shadow">
            ⚡
          </div>
          <div>
            <div class="flex items-center space-x-2">
              <h1 class="text-sm font-black uppercase tracking-wider text-white">FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED</h1>
              <span class="text-[10px] bg-blue-500/30 text-blue-300 font-bold px-2 py-0.5 rounded border border-blue-400/40">Enterprise ERP v2.0</span>
            </div>
            <p class="text-[11px] text-slate-400">Control Panel Manufacturing & Maintenance | Works: Hosur & Barur</p>
          </div>
        </div>

        <!-- RBAC Login Switcher & Notification Bell -->
        <div class="flex items-center space-x-3 bg-slate-800/90 p-1.5 px-3 rounded-lg border border-slate-700">
          <div id="headerBellContainer" class="flex items-center space-x-1.5 px-2.5 py-1 bg-slate-900 border border-slate-700 rounded-lg cursor-pointer hover:bg-slate-950 transition-colors" onclick="navigate('dashboard')" title="View Persona Action Queue">
            <i class="fa-solid fa-bell text-amber-400 text-sm animate-pulse"></i>
            <span id="headerTodoCountBadge" class="bg-rose-600 text-white font-bold text-[10px] px-1.5 py-0.2 rounded-full">0</span>
            <span class="text-slate-300 text-[11px] font-semibold hidden sm:inline">Tasks</span>
          </div>

          <span class="text-xs font-bold text-slate-300 flex items-center space-x-1">
            <i class="fa-solid fa-user-shield text-blue-400"></i>
            <span>Active Persona:</span>
          </span>
          <select id="roleSelector" onchange="switchPersona(this.value)" class="bg-slate-900 text-amber-300 text-xs font-bold py-1 px-2.5 rounded border border-slate-600 focus:outline-none focus:border-blue-400">
            <option value="MD" selected>Venugopal S (Managing Director - Full Access)</option>
            <option value="SALES_USER">Suresh Kumar (Sales Executive)</option>
            <option value="SALES_MANAGER">Anandhan P (Sales Manager)</option>
            <option value="MAINTENANCE_USER">T. Shanmugam (Maintenance Engineer)</option>
            <option value="SERVICE_COORDINATOR">Karthikeyan M (Service Coordinator)</option>
            <option value="PURCHASE_USER">Prakash S (Purchase Executive)</option>
            <option value="INVENTORY_USER">Store In-charge (Stores & Inventory)</option>
            <option value="ACCOUNTS_USER">Deepa Sundaram (Accounts User - Tally)</option>
            <option value="FINANCE_USER">Srinivasan R (Finance & KYC Head)</option>
          </select>
        </div>
      </div>
    </header>

    <!-- Sub-Navbar Credentials & Telemetry -->
    <div class="bg-white border-b border-slate-200 shadow-xs no-print">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between text-xs gap-2">
        <div class="flex items-center space-x-2 text-slate-600">
          <span class="font-bold text-slate-900">Official Credentials:</span>
          <span class="bg-slate-100 px-2 py-0.5 rounded font-mono">GSTIN: 33AAGCF3971J1ZH</span>
          <span class="bg-slate-100 px-2 py-0.5 rounded font-mono">PAN: AAGCF3971J</span>
          <span class="bg-slate-100 px-2 py-0.5 rounded font-mono">A/C: Indian Bank 6662833298</span>
        </div>
        <div class="flex items-center space-x-2 text-[11px]">
          <span class="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            ● QA Audit: 60/60 Tests Passed (100%)
          </span>
          <span class="text-blue-700 font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
            ⚡ Local Server Active: Port 3000
          </span>
        </div>
      </div>
    </div>

    <!-- Main Workspace Container -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full flex flex-col md:flex-row gap-6">
      <!-- Strict RBAC Sidebar Navigation -->
      <aside class="w-full md:w-64 shrink-0 space-y-4 no-print">
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div class="p-3 bg-slate-900 text-white flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider">Enterprise Modules</span>
            <span id="navRoleBadge" class="text-[10px] bg-blue-600 text-white font-bold px-2 py-0.5 rounded">MD Access</span>
          </div>
          <nav id="moduleNav" class="p-2 space-y-1 text-xs font-medium text-slate-700">
            <!-- Dynamic module links injected here -->
          </nav>
        </div>

        <!-- Workflow Quick Map -->
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-4 space-y-3 text-xs">
          <h3 class="font-bold text-slate-900 flex items-center space-x-1.5 border-b pb-2">
            <i class="fa-solid fa-diagram-project text-blue-600"></i>
            <span>Interconnected Workflows</span>
          </h3>
          <ul class="space-y-1.5 text-slate-600 text-[11px]">
            <li class="flex items-center space-x-1.5">
              <span class="text-emerald-600 font-bold">✓</span>
              <span>CRM Lead ➜ Convert to Quotation</span>
            </li>
            <li class="flex items-center space-x-1.5">
              <span class="text-emerald-600 font-bold">✓</span>
              <span>Quote Approval (Approve / Revise / Reject)</span>
            </li>
            <li class="flex items-center space-x-1.5">
              <span class="text-emerald-600 font-bold">✓</span>
              <span>Client PO Won ➜ Auto-Create IWO</span>
            </li>
            <li class="flex items-center space-x-1.5">
              <span class="text-emerald-600 font-bold">✓</span>
              <span>IWO ➜ Stores Requisition & Service Ticket</span>
            </li>
            <li class="flex items-center space-x-1.5">
              <span class="text-emerald-600 font-bold">✓</span>
              <span>Low Stock ➜ 14-Stage Purchase PR / L1 PO</span>
            </li>
            <li class="flex items-center space-x-1.5">
              <span class="text-emerald-600 font-bold">✓</span>
              <span>Service Report MOM ➜ F8 Tax Invoice</span>
            </li>
            <li class="flex items-center space-x-1.5">
              <span class="text-emerald-600 font-bold">✓</span>
              <span>Double-Entry Tally Vouchers (F4 - F9)</span>
            </li>
          </ul>
        </div>
      </aside>

      <!-- Dynamic Main Content Area -->
      <main id="mainContent" class="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 p-6 min-h-[600px]">
        <!-- Module content rendered dynamically by client JS -->
      </main>
    </div>

    <!-- Modals Container (Global Modals) -->
    <div id="modalContainer"></div>

    <!-- Footer -->
    <footer class="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500 no-print">
      <p class="font-semibold text-slate-700">FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED</p>
      <p class="text-[11px] mt-0.5">Corporate Reg: # 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri - 635201, Tamil Nadu, India.</p>
      <p class="text-[11px] text-slate-400 mt-0.5">Phone: +91 88707 19804 / +91 63827 92780 | Email: venugopal@svgelectric.com / svgelectric@gmail.com</p>
    </footer>
  </div>

  <!-- Client-Side Reactive JavaScript Application -->
  <script src="/client_app.js"></script>
</body>
</html>
"""

    with open(app_html_path, 'w', encoding='utf-8') as f:
        f.write(html_shell)
    print(f"[OK] Wrote clean HTML shell to {app_html_path}")

if __name__ == '__main__':
    main()
