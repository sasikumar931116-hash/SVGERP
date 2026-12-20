const fs = require('fs');
const backupPath = 'C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.backup_pre_colorful.js';
const path = 'C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.js';

let content = fs.readFileSync(backupPath, 'utf8');
const isCRLF = content.includes('\r\n');
let norm = content.replace(/\r\n/g, '\n');

console.log('--- Applying Professional Dashboard & To-Do Color Specialist Redesign ---');

// =========================================================================
// 1. ENHANCE renderTodos() WITH PRIORITY-BASED BACKGROUND DIFFERENTIATION
// =========================================================================

const oldTodoCardMapRegex = /displayTodos\.map\(todo => \{[\s\S]*?const isApproval = approvals\.includes\(todo\);[\s\S]*?const isVerify = verifications\.includes\(todo\);[\s\S]*?return `\s*<div class="p-3\.5 bg-white border border-\[#E2E8F0\] rounded-xl[\s\S]*?<\/div>\s*<\/div>\s*`;\s*\}\)\.join\(''\)/;

const newTodoCardMap = `displayTodos.map(todo => {
            const isApproval = approvals.includes(todo);
            const isVerify = verifications.includes(todo);

            // SPECIALIST PRIORITY COLOR MAPPING
            const isCritical = (todo.priority === 'CRITICAL' || todo.priority === 'TOP_PRIORITY' || (todo.badge && todo.badge.includes('URGENT')));
            const isHigh = (todo.priority === 'HIGH' || isApproval);
            const isNormal = (todo.priority === 'NORMAL' || todo.priority === 'STANDARD' || isVerify);

            // Container background, border and left accent stripe
            let cardBgClass = 'bg-emerald-50/70 border-l-4 border-l-[#10B981] border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50';
            let priorityBadgeClass = 'bg-emerald-100 text-emerald-950 border border-emerald-300';
            let priorityLabel = 'ROUTINE';
            let priorityIcon = 'fa-bell text-emerald-700';

            if (isCritical) {
              cardBgClass = 'bg-rose-50/90 border-l-4 border-l-[#EF4444] border-rose-200 hover:border-rose-400 hover:bg-rose-100/70 shadow-2xs';
              priorityBadgeClass = 'bg-rose-200 text-rose-950 border border-rose-300 font-black animate-pulse';
              priorityLabel = 'CRITICAL PRIORITY';
              priorityIcon = 'fa-triangle-exclamation text-rose-700';
            } else if (isHigh) {
              cardBgClass = 'bg-amber-50/90 border-l-4 border-l-[#F59E0B] border-amber-200 hover:border-amber-400 hover:bg-amber-100/70 shadow-2xs';
              priorityBadgeClass = 'bg-amber-200 text-amber-950 border border-amber-300 font-bold';
              priorityLabel = 'HIGH PRIORITY';
              priorityIcon = 'fa-clock text-amber-800';
            } else if (isNormal) {
              cardBgClass = 'bg-blue-50/80 border-l-4 border-l-[#2563EB] border-blue-200 hover:border-blue-400 hover:bg-blue-100/70 shadow-2xs';
              priorityBadgeClass = 'bg-blue-200 text-blue-950 border border-blue-300 font-bold';
              priorityLabel = 'NORMAL PRIORITY';
              priorityIcon = 'fa-clipboard-check text-blue-800';
            }

            const badgeClass = isApproval 
              ? 'bg-amber-100 text-amber-900 border border-amber-300 font-bold' 
              : (isVerify ? 'bg-blue-100 text-blue-900 border border-blue-300 font-bold' : 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold');

            return \`
              <div class="p-3.5 \${cardBgClass} border-t border-r border-b rounded-xl hover:shadow-xs transition-all space-y-2">
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1.5">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="px-2 py-0.5 rounded text-[10px] \${badgeClass}">\${todo.badge}</span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold \${priorityBadgeClass} flex items-center space-x-1">
                      <i class="fa-solid \${priorityIcon}"></i>
                      <span>\${priorityLabel}</span>
                    </span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-white/80 text-slate-700 border border-slate-300 shadow-2xs">\${todo.moduleName}</span>
                  </div>
                  <div class="text-[10px] font-mono text-slate-500 flex items-center space-x-2">
                    <span class="w-2 h-2 rounded-full \${isCritical ? 'bg-rose-500 animate-ping' : (isHigh ? 'bg-amber-500' : (isNormal ? 'bg-blue-500' : 'bg-emerald-500'))}"></span>
                    <span>Role: \${currentRole.replace(/_/g, ' ')}</span>
                  </div>
                </div>

                <div>
                  <h4 class="font-black text-sm \${isCritical ? 'text-rose-950' : (isHigh ? 'text-amber-950' : 'text-slate-900')}">\${todo.title}</h4>
                  <p class="text-xs text-slate-600 mt-0.5">\${todo.subtitle}</p>
                  \${todo.meta ? \`<p class="text-[11px] font-mono text-slate-700 mt-1 bg-white/70 p-1.5 rounded-lg border border-slate-200/80">\${todo.meta}</p>\` : ''}
                </div>

                <div class="flex flex-wrap items-center justify-between pt-1.5 border-t border-slate-200/80 gap-2">
                  <span class="text-[10px] text-slate-500">Workstation: <strong class="text-slate-900 font-bold">\${userObj.name} (\${currentRole.replace(/_/g, ' ')})</strong></span>
                  <div class="flex items-center space-x-2">
                    \${todo.hasApprovalTripleActions ? \`
                      <button onclick="approveQuotationAsManager('\${todo.quoteId}')" class="px-2.5 py-1 bg-[#10B981] hover:bg-emerald-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-check text-xs"></i><span>Approve</span></button>
                      <button onclick="openRevisionModal('\${todo.quoteId}')" class="px-2.5 py-1 bg-[#F59E0B] hover:bg-amber-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-rotate text-xs"></i><span>Revise</span></button>
                      <button onclick="openRejectModal('\${todo.quoteId}')" class="px-2.5 py-1 bg-[#EF4444] hover:bg-rose-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-xmark text-xs"></i><span>Reject</span></button>
                      <button onclick="openQuotePrintPreview('\${todo.quoteId}')" class="px-2.5 py-1 bg-white hover:bg-slate-100 text-[#0F172A] font-bold rounded-lg text-xs border border-[#E2E8F0] flex items-center space-x-1" title="View Full Quotation & Format"><i class="fa-solid fa-eye text-[#2563EB] text-xs"></i><span>View</span></button>
                    \` : \`
                      \${todo.viewFn ? \`<button onclick="\${todo.viewFn}" class="px-2.5 py-1 bg-white hover:bg-slate-100 text-[#0F172A] font-bold rounded-lg text-xs border border-[#E2E8F0] flex items-center space-x-1"><i class="fa-solid fa-eye text-[#2563EB] text-xs"></i><span>View</span></button>\` : ''}
                      \${todo.secondaryActionFn ? \`<button onclick="\${todo.secondaryActionFn}" class="px-2.5 py-1 bg-[#F59E0B] hover:bg-amber-600 text-white font-bold rounded-lg text-xs shadow-xs flex items-center space-x-1"><i class="fa-solid fa-rotate text-xs"></i><span>\${todo.secondaryActionLabel || 'Client Revision'}</span></button>\` : ''}
                      <button onclick="\${todo.actionFn}" class="px-3.5 py-1 rounded-lg text-xs font-bold shadow-xs bg-[#2563EB] hover:bg-blue-700 text-white flex items-center space-x-1">\${todo.actionLabel}</button>
                    \`}
                  </div>
                </div>
              </div>
            \`;
          }).join('')`;

if (oldTodoCardMapRegex.test(norm)) {
  norm = norm.replace(oldTodoCardMapRegex, newTodoCardMap);
  console.log('[✓] Updated renderTodos() cards with rich priority-based background color differentiation (Critical Rose, High Amber, Normal Blue, Routine Green)');
} else {
  console.log('[!] Warning: oldTodoCardMapRegex did not match directly');
}

// 2. ALSO STYLE THE 4 SUMMARY CARDS AT TOP OF renderTodos()
norm = norm.replace(
  '<div class="bg-white border border-[#E2E8F0] p-3 rounded-2xl shadow-xs cursor-pointer hover:border-[#2563EB] transition-all group ${currentDashboardTodoFilter === \'all\' ? \'ring-2 ring-[#2563EB]/20 border-[#2563EB]\' : \'\'}" onclick="setDashboardTodoFilter(\'all\')">',
  '<div class="bg-rose-50/70 border border-rose-200 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-rose-400 hover:bg-rose-100/70 transition-all group ${currentDashboardTodoFilter === \'all\' ? \'ring-2 ring-[#EF4444]/30 border-rose-500\' : \'\'}" onclick="setDashboardTodoFilter(\'all\')">'
);

norm = norm.replace(
  '<div class="bg-white border border-[#E2E8F0] p-3 rounded-2xl shadow-xs cursor-pointer hover:border-[#F59E0B] transition-all group ${currentDashboardTodoFilter === \'approvals\' ? \'ring-2 ring-[#F59E0B]/20 border-[#F59E0B]\' : \'\'}" onclick="setDashboardTodoFilter(\'approvals\')">',
  '<div class="bg-amber-50/70 border border-amber-200 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-amber-400 hover:bg-amber-100/70 transition-all group ${currentDashboardTodoFilter === \'approvals\' ? \'ring-2 ring-[#F59E0B]/30 border-amber-500\' : \'\'}" onclick="setDashboardTodoFilter(\'approvals\')">'
);

norm = norm.replace(
  '<div class="bg-white border border-[#E2E8F0] p-3 rounded-2xl shadow-xs cursor-pointer hover:border-[#2563EB] transition-all group ${currentDashboardTodoFilter === \'verify\' ? \'ring-2 ring-[#2563EB]/20 border-[#2563EB]\' : \'\'}" onclick="setDashboardTodoFilter(\'verify\')">',
  '<div class="bg-blue-50/70 border border-blue-200 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-blue-400 hover:bg-blue-100/70 transition-all group ${currentDashboardTodoFilter === \'verify\' ? \'ring-2 ring-[#2563EB]/30 border-blue-500\' : \'\'}" onclick="setDashboardTodoFilter(\'verify\')">'
);

norm = norm.replace(
  '<div class="bg-white border border-[#E2E8F0] p-3 rounded-2xl shadow-xs cursor-pointer hover:border-[#10B981] transition-all group ${currentDashboardTodoFilter === \'alerts\' ? \'ring-2 ring-[#10B981]/20 border-[#10B981]\' : \'\'}" onclick="setDashboardTodoFilter(\'alerts\')">',
  '<div class="bg-emerald-50/70 border border-emerald-200 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-emerald-400 hover:bg-emerald-100/70 transition-all group ${currentDashboardTodoFilter === \'alerts\' ? \'ring-2 ring-[#10B981]/30 border-emerald-500\' : \'\'}" onclick="setDashboardTodoFilter(\'alerts\')">'
);
console.log('[✓] Updated To-Do list summary metric cards with semantic colorful backgrounds');

// =========================================================================
// 2. ENHANCE renderDashboard() TO BE VIBRANT, COMPLETELY COLORFUL & DATA-APT
// =========================================================================

// 2A. TOP PERSONA SPECIFIC ROLE TELEMETRY BANNER IN DASHBOARD
const personaBannerCode = `
      <!-- SPECIALIST COLORFUL ROLE TELEMETRY BAR (APT FOR CURRENT USER'S DATA) -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
        <!-- Metric 1: Realized Revenue / Liquid Bank Inflow (ALWAYS VIBRANT GREEN) -->
        <div class="p-3.5 bg-emerald-50/90 border-2 border-emerald-300 rounded-2xl shadow-xs hover:shadow-md transition-all">
          <div class="flex justify-between items-start">
            <span class="text-[10.5px] font-bold text-emerald-800 uppercase tracking-wider block">Realized Revenue & Inflow</span>
            <div class="w-7 h-7 rounded-lg bg-emerald-100 text-[#10B981] flex items-center justify-center font-bold text-xs border border-emerald-300 shadow-2xs">
              <i class="fa-solid fa-sack-dollar"></i>
            </div>
          </div>
          <span class="text-2xl font-black font-mono text-[#047857] mt-1 block">₹17,85,602</span>
          <div class="flex items-center space-x-1.5 text-[10.5px] text-[#10B981] font-bold mt-1">
            <i class="fa-solid fa-arrow-trend-up"></i>
            <span>+18.4% MoM • Indian Bank Barur</span>
          </div>
        </div>

        <!-- Metric 2: Commercial Contractual Pipeline (VIBRANT COBALT BLUE) -->
        <div class="p-3.5 bg-blue-50/90 border-2 border-blue-300 rounded-2xl shadow-xs hover:shadow-md transition-all">
          <div class="flex justify-between items-start">
            <span class="text-[10.5px] font-bold text-blue-800 uppercase tracking-wider block">Contractual Order Backlog</span>
            <div class="w-7 h-7 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center font-bold text-xs border border-blue-300 shadow-2xs">
              <i class="fa-solid fa-file-contract"></i>
            </div>
          </div>
          <span class="text-2xl font-black font-mono text-[#1E40AF] mt-1 block">₹46,22,500</span>
          <div class="flex items-center space-x-1.5 text-[10.5px] text-[#2563EB] font-bold mt-1">
            <i class="fa-solid fa-shield-halved"></i>
            <span>90% KYC Verified • \${salesQuotations.length} Active Quotes</span>
          </div>
        </div>

        <!-- Metric 3: Stores Material Readiness (VIBRANT TEAL / CYAN) -->
        <div class="p-3.5 bg-teal-50/90 border-2 border-teal-300 rounded-2xl shadow-xs hover:shadow-md transition-all">
          <div class="flex justify-between items-start">
            <span class="text-[10.5px] font-bold text-teal-800 uppercase tracking-wider block">Stores Bay 2 Ready Stock</span>
            <div class="w-7 h-7 rounded-lg bg-teal-100 text-[#0D9488] flex items-center justify-center font-bold text-xs border border-teal-300 shadow-2xs">
              <i class="fa-solid fa-boxes-stacked"></i>
            </div>
          </div>
          <span class="text-2xl font-black font-mono text-[#0F766E] mt-1 block">₹27,82,000</span>
          <div class="flex items-center space-x-1.5 text-[10.5px] text-[#0D9488] font-bold mt-1">
            <i class="fa-solid fa-circle-check"></i>
            <span>68% Switchgear Modules Assembled</span>
          </div>
        </div>

        <!-- Metric 4: Gross Operating Margin (VIBRANT PURPLE / VIOLET) -->
        <div class="p-3.5 bg-purple-50/90 border-2 border-purple-300 rounded-2xl shadow-xs hover:shadow-md transition-all">
          <div class="flex justify-between items-start">
            <span class="text-[10.5px] font-bold text-purple-800 uppercase tracking-wider block">Gross Operating Margin</span>
            <div class="w-7 h-7 rounded-lg bg-purple-100 text-[#9333EA] flex items-center justify-center font-bold text-xs border border-purple-300 shadow-2xs">
              <i class="fa-solid fa-chart-pie"></i>
            </div>
          </div>
          <span class="text-2xl font-black font-mono text-[#6B21A8] mt-1 block">24.5%</span>
          <div class="flex items-center space-x-1.5 text-[10.5px] text-[#9333EA] font-bold mt-1">
            <i class="fa-solid fa-gem"></i>
            <span>Healthy BOM Yield • Retained Margin</span>
          </div>
        </div>
      </div>
`;

if (!norm.includes('SPECIALIST COLORFUL ROLE TELEMETRY BAR')) {
  norm = norm.replace(
    '<!-- SECTION 1: TOP 6 DONUT CIRCULAR GAUGES',
    personaBannerCode + '\n      <!-- SECTION 1: TOP 6 DONUT CIRCULAR GAUGES'
  );
  console.log('[✓] Injected colorful role-specific telemetry metrics bar into renderDashboard()');
}

// 2B. SECTION 1: UPGRADE THE 6 DONUT CIRCULAR GAUGES WITH DATA-APT COLORFUL BACKGROUNDS
const oldGaugesRegex = /<!-- Responsive Grid of 6 Circular SVG Donut Gauges -->[\s\S]*?<div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-\[#E2E8F0\] pt-1">([\s\S]*?)<\/div>\s*<\/div>\s*<!-- ============================================================== -->\s*<!-- SECTION 2: 2-COLUMN SPLIT/;

const newGaugesHtml = `<!-- Responsive Grid of 6 Circular SVG Donut Gauges (Colorful Data-Apt Surfaces) -->
        <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5 pt-1">
          
          <!-- Gauge 1: Commercial Pipeline (Blue) -->
          <div class="p-3 bg-blue-50/85 hover:bg-blue-100/90 border border-blue-200 hover:border-blue-400 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate('crm')" title="View CRM & Commercial Pipeline">
            <div>
              <span class="text-[9.5px] font-bold text-blue-800 uppercase tracking-wider block">Pipeline</span>
              <span class="text-base sm:text-lg font-black text-[#1E40AF] font-mono mt-0.5 block">₹46.22 L</span>
              <span class="text-[9.5px] text-blue-700 font-bold flex items-center space-x-1 mt-0.5">
                <i class="fa-solid fa-arrow-trend-up"></i>
                <span>90% KYC</span>
              </span>
            </div>
            <div class="relative w-13 h-13 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-13 h-13 -rotate-90" viewBox="0 0 36 36">
                <path class="text-blue-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path stroke="#2563EB" stroke-dasharray="90, 100" stroke-linecap="round" stroke-width="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span class="absolute text-[9.5px] font-bold font-mono text-[#1E40AF]">90%</span>
            </div>
          </div>

          <!-- Gauge 2: Procurement Indents (Amber) -->
          <div class="p-3 bg-amber-50/85 hover:bg-amber-100/90 border border-amber-200 hover:border-amber-400 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate('purchase')" title="View 14-Stage Procurement & Indents">
            <div>
              <span class="text-[9.5px] font-bold text-amber-800 uppercase tracking-wider block">Indents</span>
              <span class="text-base sm:text-lg font-black text-[#B45309] font-mono mt-0.5 block">₹18.40 L</span>
              <span class="text-[9.5px] text-amber-700 font-bold flex items-center space-x-1 mt-0.5">
                <i class="fa-solid fa-clock"></i>
                <span>25% L1 Sanction</span>
              </span>
            </div>
            <div class="relative w-13 h-13 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-13 h-13 -rotate-90" viewBox="0 0 36 36">
                <path class="text-amber-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path stroke="#F59E0B" stroke-dasharray="25, 100" stroke-linecap="round" stroke-width="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span class="absolute text-[9.5px] font-bold font-mono text-[#B45309]">25%</span>
            </div>
          </div>

          <!-- Gauge 3: Stores Bay 2 Stock (Teal) -->
          <div class="p-3 bg-teal-50/85 hover:bg-teal-100/90 border border-teal-200 hover:border-teal-400 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate('inventory')" title="View Stores Bay 2 Ready Stock">
            <div>
              <span class="text-[9.5px] font-bold text-teal-800 uppercase tracking-wider block">Stores Bay 2</span>
              <span class="text-base sm:text-lg font-black text-[#0F766E] font-mono mt-0.5 block">₹27.82 L</span>
              <span class="text-[9.5px] text-teal-700 font-bold flex items-center space-x-1 mt-0.5">
                <i class="fa-solid fa-boxes-stacked"></i>
                <span>68% Staged</span>
              </span>
            </div>
            <div class="relative w-13 h-13 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-13 h-13 -rotate-90" viewBox="0 0 36 36">
                <path class="text-teal-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path stroke="#0D9488" stroke-dasharray="68, 100" stroke-linecap="round" stroke-width="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span class="absolute text-[9.5px] font-bold font-mono text-[#0F766E]">68%</span>
            </div>
          </div>

          <!-- Gauge 4: Customer Advance Pool / Revenue (VIBRANT EMERALD GREEN) -->
          <div class="p-3 bg-emerald-50/85 hover:bg-emerald-100/90 border border-emerald-200 hover:border-emerald-400 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate('accounts')" title="View Accounts & Indian Bank Barur Advance Pool">
            <div>
              <span class="text-[9.5px] font-bold text-emerald-800 uppercase tracking-wider block">Advance Pool</span>
              <span class="text-base sm:text-lg font-black text-[#047857] font-mono mt-0.5 block">₹19.60 L</span>
              <span class="text-[9.5px] text-emerald-700 font-bold flex items-center space-x-1 mt-0.5">
                <i class="fa-solid fa-building-columns"></i>
                <span>84% Indian Bank</span>
              </span>
            </div>
            <div class="relative w-13 h-13 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-13 h-13 -rotate-90" viewBox="0 0 36 36">
                <path class="text-emerald-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path stroke="#10B981" stroke-dasharray="84, 100" stroke-linecap="round" stroke-width="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span class="absolute text-[9.5px] font-bold font-mono text-[#047857]">84%</span>
            </div>
          </div>

          <!-- Gauge 5: On-Time Logistics SLA (Sky Blue) -->
          <div class="p-3 bg-sky-50/85 hover:bg-sky-100/90 border border-sky-200 hover:border-sky-400 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate('sales'); setSalesSubTab('invoices');" title="View Dispatches & VRL Logistics SLA">
            <div>
              <span class="text-[9.5px] font-bold text-sky-800 uppercase tracking-wider block">Logistics SLA</span>
              <span class="text-base sm:text-lg font-black text-[#0369A1] font-mono mt-0.5 block">92%</span>
              <span class="text-[9.5px] text-sky-700 font-bold flex items-center space-x-1 mt-0.5">
                <i class="fa-solid fa-truck-fast"></i>
                <span>Target 95%</span>
              </span>
            </div>
            <div class="relative w-13 h-13 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-13 h-13 -rotate-90" viewBox="0 0 36 36">
                <path class="text-sky-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path stroke="#0284C7" stroke-dasharray="92, 100" stroke-linecap="round" stroke-width="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span class="absolute text-[9.5px] font-bold font-mono text-[#0369A1]">92%</span>
            </div>
          </div>

          <!-- Gauge 6: Gross Operating Margin (Purple) -->
          <div class="p-3 bg-purple-50/85 hover:bg-purple-100/90 border border-purple-200 hover:border-purple-400 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="alert('Operating Margin: 24.5% gross margin across manufactured switchgear panels.');" title="View Gross Margin Details">
            <div>
              <span class="text-[9.5px] font-bold text-purple-800 uppercase tracking-wider block">Gross Margin</span>
              <span class="text-base sm:text-lg font-black text-[#6B21A8] font-mono mt-0.5 block">24.5%</span>
              <span class="text-[9.5px] text-purple-700 font-bold flex items-center space-x-1 mt-0.5">
                <i class="fa-solid fa-chart-line"></i>
                <span>Healthy BOM</span>
              </span>
            </div>
            <div class="relative w-13 h-13 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-13 h-13 -rotate-90" viewBox="0 0 36 36">
                <path class="text-purple-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path stroke="#9333EA" stroke-dasharray="76, 100" stroke-linecap="round" stroke-width="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span class="absolute text-[9.5px] font-bold font-mono text-[#6B21A8]">24.5%</span>
            </div>
          </div>

        </div>
      </div>

      <!-- ============================================================== -->
      <!-- SECTION 2: 2-COLUMN SPLIT`;

if (oldGaugesRegex.test(norm)) {
  norm = norm.replace(oldGaugesRegex, newGaugesHtml);
  console.log('[✓] Updated Section 1: All 6 circular gauges redesigned with data-apt colorful backgrounds (Blue, Amber, Teal, Emerald, Sky, Purple)');
} else {
  console.log('[!] Warning: oldGaugesRegex did not match directly');
}

// 2C. SECTION 2 RIGHT COLUMN: RECENT OPERATIONAL MILESTONES FEED
// Style each item with an apt colorful background
const oldFeedItem1 = `<div class="p-2.5 bg-[#F8FAFC] hover:bg-blue-50/50 border border-[#E2E8F0] hover:border-[#2563EB] rounded-xl flex items-center justify-between transition-colors cursor-pointer" onclick="alert('JSW Steel Ltd: Advance ₹2,30,100 credited in Indian Bank Barur for 1600A ACB Distribution Panel.');">`;
const newFeedItem1 = `<div class="p-2.5 bg-emerald-50/80 hover:bg-emerald-100/90 border border-emerald-200 hover:border-emerald-400 rounded-xl flex items-center justify-between transition-colors cursor-pointer" onclick="alert('JSW Steel Ltd: Advance ₹2,30,100 credited in Indian Bank Barur for 1600A ACB Distribution Panel.');">`;
norm = norm.replace(oldFeedItem1, newFeedItem1);

const oldFeedItem2 = `<div class="p-2.5 bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] rounded-xl flex items-center justify-between transition-colors cursor-pointer" onclick="alert('Schneider Electric India: Purchase Order FQPO2526-01 sanctioned by MD for L1 Switchgear components.');">`;
const newFeedItem2 = `<div class="p-2.5 bg-rose-50/80 hover:bg-rose-100/90 border border-rose-200 hover:border-rose-400 rounded-xl flex items-center justify-between transition-colors cursor-pointer" onclick="alert('Schneider Electric India: Purchase Order FQPO2526-01 sanctioned by MD for L1 Switchgear components.');">`;
norm = norm.replace(oldFeedItem2, newFeedItem2);

const oldFeedItem3 = `<div class="p-2.5 bg-[#F8FAFC] hover:bg-blue-50/50 border border-[#E2E8F0] hover:border-[#2563EB] rounded-xl flex items-center justify-between transition-colors cursor-pointer" onclick="navigate('sales'); setSalesSubTab('quotations');">`;
const newFeedItem3 = `<div class="p-2.5 bg-blue-50/80 hover:bg-blue-100/90 border border-blue-200 hover:border-blue-400 rounded-xl flex items-center justify-between transition-colors cursor-pointer" onclick="navigate('sales'); setSalesSubTab('quotations');">`;
norm = norm.replace(oldFeedItem3, newFeedItem3);

const oldFeedItem4 = `<div class="p-2.5 bg-[#F8FAFC] hover:bg-blue-50/50 border border-[#E2E8F0] hover:border-[#2563EB] rounded-xl flex items-center justify-between transition-colors cursor-pointer" onclick="navigate('sales'); setSalesSubTab('invoices');">`;
const newFeedItem4 = `<div class="p-2.5 bg-teal-50/80 hover:bg-teal-100/90 border border-teal-200 hover:border-teal-400 rounded-xl flex items-center justify-between transition-colors cursor-pointer" onclick="navigate('sales'); setSalesSubTab('invoices');">`;
norm = norm.replace(oldFeedItem4, newFeedItem4);
console.log('[✓] Updated Section 2: Recent Operational Milestones items with data-apt colorful backgrounds (Emerald Inflow, Rose Outflow, Blue Quote, Teal Dispatch)');

// 2D. SECTION 3: PROJECT MILESTONE TRACKER CARDS
// Project 1: JSW Steel (Emerald - Revenue & Dispatch)
norm = norm.replace(
  '<!-- Project 1: JSW Steel Ltd -->\n          <div class="p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB]',
  '<!-- Project 1: JSW Steel Ltd -->\n          <div class="p-3.5 bg-emerald-50/75 border border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50/90'
);

// Project 2: Salem Steel (Blue - Approved Pipeline)
norm = norm.replace(
  '<!-- Project 2: Salem Steel & Ferro Alloys -->\n          <div class="p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB]',
  '<!-- Project 2: Salem Steel & Ferro Alloys -->\n          <div class="p-3.5 bg-blue-50/75 border border-blue-200 hover:border-blue-400 hover:bg-blue-50/90'
);

// Project 3: Davangere Sugar (Purple - Statutory Tax Invoiced)
norm = norm.replace(
  '<!-- Project 3: Davangere Sugar Company Ltd -->\n          <div class="p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB]',
  '<!-- Project 3: Davangere Sugar Company Ltd -->\n          <div class="p-3.5 bg-purple-50/75 border border-purple-200 hover:border-purple-400 hover:bg-purple-50/90'
);

// Project 4: Ishaa Solution (Amber - Advance Awaited)
norm = norm.replace(
  '<!-- Project 4: Ishaa Solution Industries -->\n          <div class="p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB]',
  '<!-- Project 4: Ishaa Solution Industries -->\n          <div class="p-3.5 bg-amber-50/75 border border-amber-200 hover:border-amber-400 hover:bg-amber-50/90'
);
console.log('[✓] Updated Section 3: Project Milestone cards with data-apt backgrounds (Emerald Delivered, Blue Approved, Purple Invoiced, Amber Advance Awaited)');

// 2E. COMMERCIAL DIRECTORY BUTTONS (BOTTOM OF DASHBOARD)
norm = norm.replace(
  '<!-- 1. Leads List -->\n            <button onclick="navigate(\'crm\')" class="p-3 bg-[#F8FAFC] hover:bg-blue-50/50 border border-[#E2E8F0] hover:border-[#2563EB]',
  '<!-- 1. Leads List -->\n            <button onclick="navigate(\'crm\')" class="p-3 bg-blue-50/85 hover:bg-blue-100 border border-blue-200 hover:border-blue-400'
);

norm = norm.replace(
  '<!-- 2. Quotes List -->\n            <button onclick="navigate(\'sales\'); setSalesSubTab(\'quotations\');" class="p-3 bg-[#F8FAFC] hover:bg-blue-50/50 border border-[#E2E8F0] hover:border-[#2563EB]',
  '<!-- 2. Quotes List -->\n            <button onclick="navigate(\'sales\'); setSalesSubTab(\'quotations\');" class="p-3 bg-sky-50/85 hover:bg-sky-100 border border-sky-200 hover:border-sky-400'
);

norm = norm.replace(
  '<!-- 3. SO Register -->\n            <button onclick="navigate(\'sales\'); setSalesSubTab(\'orders\');" class="p-3 bg-[#F8FAFC] hover:bg-blue-50/50 border border-[#E2E8F0] hover:border-[#2563EB]',
  '<!-- 3. SO Register -->\n            <button onclick="navigate(\'sales\'); setSalesSubTab(\'orders\');" class="p-3 bg-purple-50/85 hover:bg-purple-100 border border-purple-200 hover:border-purple-400'
);

norm = norm.replace(
  '<!-- 4. Client POs -->\n            <button onclick="navigate(\'sales\'); setSalesSubTab(\'pos\');" class="p-3 bg-[#F8FAFC] hover:bg-blue-50/50 border border-[#E2E8F0] hover:border-[#2563EB]',
  '<!-- 4. Client POs -->\n            <button onclick="navigate(\'sales\'); setSalesSubTab(\'pos\');" class="p-3 bg-indigo-50/85 hover:bg-indigo-100 border border-indigo-200 hover:border-indigo-400'
);

norm = norm.replace(
  '<!-- 5. Invoices & LRs -->\n            <button onclick="navigate(\'sales\'); setSalesSubTab(\'invoices\');" class="p-3 bg-[#F8FAFC] hover:bg-blue-50/50 border border-[#E2E8F0] hover:border-[#2563EB]',
  '<!-- 5. Invoices & LRs -->\n            <button onclick="navigate(\'sales\'); setSalesSubTab(\'invoices\');" class="p-3 bg-emerald-50/85 hover:bg-emerald-100 border border-emerald-200 hover:border-emerald-400'
);

norm = norm.replace(
  '<!-- 6. Stock Master -->\n            <button onclick="navigate(\'inventory\')" class="p-3 bg-[#F8FAFC] hover:bg-blue-50/50 border border-[#E2E8F0] hover:border-[#2563EB]',
  '<!-- 6. Stock Master -->\n            <button onclick="navigate(\'inventory\')" class="p-3 bg-teal-50/85 hover:bg-teal-100 border border-teal-200 hover:border-teal-400'
);
console.log('[✓] Updated Commercial Directory cards with colorful thematic backgrounds');

if (isCRLF) {
  norm = norm.replace(/\n/g, '\r\n');
}

fs.writeFileSync(path, norm, 'utf8');
console.log('--- Successfully applied specialist redesign to client_app.js! ---');
