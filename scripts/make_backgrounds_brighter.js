const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, '..', 'server', 'client_app.js');
const v1BackupPath = path.join(__dirname, '..', 'server', 'client_app.backup_colorful_v1.js');

// 1. Create a backup of colorful v1
let content = fs.readFileSync(appPath, 'utf8');
fs.writeFileSync(v1BackupPath, content, 'utf8');
console.log('[✓] Preserved backup of Colorful V1 at server/client_app.backup_colorful_v1.js');

let norm = content.replace(/\r\n/g, '\n');

console.log('--- Applying Brighter Backgrounds across Dashboard & To-Dos ---');

// =========================================================================
// 1. BRIGHTER TO-DO LIST CARDS (renderTodos)
// =========================================================================

// Priority cards in renderTodos
norm = norm.replace(
  `            // Container background, border and left accent stripe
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
            }`,
  `            // Container background, border and left accent stripe (BRIGHTER, LUMINOUS & VIBRANT SURFACES)
            let cardBgClass = 'bg-emerald-100/90 border-l-4 border-l-[#10B981] border-emerald-300 hover:border-emerald-500 hover:bg-emerald-100 shadow-2xs ring-1 ring-emerald-200/80';
            let priorityBadgeClass = 'bg-emerald-200 text-emerald-950 border border-emerald-400 font-bold';
            let priorityLabel = 'ROUTINE';
            let priorityIcon = 'fa-bell text-emerald-700';

            if (isCritical) {
              cardBgClass = 'bg-rose-100/95 border-l-4 border-l-[#EF4444] border-rose-300 hover:border-rose-500 hover:bg-rose-100 shadow-xs ring-1 ring-rose-300/80';
              priorityBadgeClass = 'bg-rose-200 text-rose-950 border border-rose-400 font-black animate-pulse';
              priorityLabel = 'CRITICAL PRIORITY';
              priorityIcon = 'fa-triangle-exclamation text-rose-700';
            } else if (isHigh) {
              cardBgClass = 'bg-amber-100/95 border-l-4 border-l-[#F59E0B] border-amber-300 hover:border-amber-500 hover:bg-amber-100 shadow-2xs ring-1 ring-amber-300/80';
              priorityBadgeClass = 'bg-amber-200 text-amber-950 border border-amber-400 font-bold';
              priorityLabel = 'HIGH PRIORITY';
              priorityIcon = 'fa-clock text-amber-800';
            } else if (isNormal) {
              cardBgClass = 'bg-blue-100/90 border-l-4 border-l-[#2563EB] border-blue-300 hover:border-blue-500 hover:bg-blue-100 shadow-2xs ring-1 ring-blue-300/80';
              priorityBadgeClass = 'bg-blue-200 text-blue-950 border border-blue-400 font-bold';
              priorityLabel = 'NORMAL PRIORITY';
              priorityIcon = 'fa-clipboard-check text-blue-800';
            }`
);
console.log('[✓] Upgraded To-Do priority cards to brighter, vivid pastel surfaces (rose-100, amber-100, blue-100, emerald-100)');

// 4 Summary cards at top of renderTodos()
norm = norm.replace(
  `<div class="bg-rose-50/70 border border-rose-200 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-rose-400 hover:bg-rose-100/70 transition-all group \${currentDashboardTodoFilter === 'all' ? 'ring-2 ring-[#EF4444]/30 border-rose-500' : ''}" onclick="setDashboardTodoFilter('all')">`,
  `<div class="bg-rose-100/90 border border-rose-300 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-rose-500 hover:bg-rose-100 transition-all group \${currentDashboardTodoFilter === 'all' ? 'ring-2 ring-[#EF4444]/40 border-rose-500 shadow-sm' : ''}" onclick="setDashboardTodoFilter('all')">`
);

norm = norm.replace(
  `<div class="bg-amber-50/70 border border-amber-200 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-amber-400 hover:bg-amber-100/70 transition-all group \${currentDashboardTodoFilter === 'approvals' ? 'ring-2 ring-[#F59E0B]/30 border-amber-500' : ''}" onclick="setDashboardTodoFilter('approvals')">`,
  `<div class="bg-amber-100/90 border border-amber-300 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-amber-500 hover:bg-amber-100 transition-all group \${currentDashboardTodoFilter === 'approvals' ? 'ring-2 ring-[#F59E0B]/40 border-amber-500 shadow-sm' : ''}" onclick="setDashboardTodoFilter('approvals')">`
);

norm = norm.replace(
  `<div class="bg-blue-50/70 border border-blue-200 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-blue-400 hover:bg-blue-100/70 transition-all group \${currentDashboardTodoFilter === 'verify' ? 'ring-2 ring-[#2563EB]/30 border-blue-500' : ''}" onclick="setDashboardTodoFilter('verify')">`,
  `<div class="bg-blue-100/90 border border-blue-300 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-blue-500 hover:bg-blue-100 transition-all group \${currentDashboardTodoFilter === 'verify' ? 'ring-2 ring-[#2563EB]/40 border-blue-500 shadow-sm' : ''}" onclick="setDashboardTodoFilter('verify')">`
);

norm = norm.replace(
  `<div class="bg-emerald-50/70 border border-emerald-200 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-emerald-400 hover:bg-emerald-100/70 transition-all group \${currentDashboardTodoFilter === 'alerts' ? 'ring-2 ring-[#10B981]/30 border-emerald-500' : ''}" onclick="setDashboardTodoFilter('alerts')">`,
  `<div class="bg-emerald-100/90 border border-emerald-300 p-3 rounded-2xl shadow-xs cursor-pointer hover:border-emerald-500 hover:bg-emerald-100 transition-all group \${currentDashboardTodoFilter === 'alerts' ? 'ring-2 ring-[#10B981]/40 border-emerald-500 shadow-sm' : ''}" onclick="setDashboardTodoFilter('alerts')">`
);
console.log('[✓] Upgraded To-Do summary cards to brighter backgrounds');

// Also brighten To-Do task container inner surface
norm = norm.replace(
  '<div class="p-3 sm:p-4 space-y-2.5 bg-[#F8FAFC] max-h-[calc(100vh-380px)] min-h-[300px] overflow-y-auto pr-1">',
  '<div class="p-3 sm:p-4 space-y-2.5 bg-slate-50/50 max-h-[calc(100vh-380px)] min-h-[300px] overflow-y-auto pr-1">'
);

// =========================================================================
// 2. BRIGHTER ROLE TELEMETRY BANNER IN DASHBOARD
// =========================================================================
norm = norm.replace(
  '<div class="p-3.5 bg-emerald-50/90 border-2 border-emerald-300 rounded-2xl shadow-xs hover:shadow-md transition-all">',
  '<div class="p-3.5 bg-gradient-to-br from-emerald-100 via-emerald-50 to-white border-2 border-emerald-400 rounded-2xl shadow-xs hover:shadow-md hover:from-emerald-200/80 transition-all">'
);

norm = norm.replace(
  '<div class="p-3.5 bg-blue-50/90 border-2 border-blue-300 rounded-2xl shadow-xs hover:shadow-md transition-all">',
  '<div class="p-3.5 bg-gradient-to-br from-blue-100 via-blue-50 to-white border-2 border-blue-400 rounded-2xl shadow-xs hover:shadow-md hover:from-blue-200/80 transition-all">'
);

norm = norm.replace(
  '<div class="p-3.5 bg-teal-50/90 border-2 border-teal-300 rounded-2xl shadow-xs hover:shadow-md transition-all">',
  '<div class="p-3.5 bg-gradient-to-br from-teal-100 via-teal-50 to-white border-2 border-teal-400 rounded-2xl shadow-xs hover:shadow-md hover:from-teal-200/80 transition-all">'
);

norm = norm.replace(
  '<div class="p-3.5 bg-purple-50/90 border-2 border-purple-300 rounded-2xl shadow-xs hover:shadow-md transition-all">',
  '<div class="p-3.5 bg-gradient-to-br from-purple-100 via-purple-50 to-white border-2 border-purple-400 rounded-2xl shadow-xs hover:shadow-md hover:from-purple-200/80 transition-all">'
);
console.log('[✓] Upgraded Role Telemetry Bar cards to bright radiant gradient surfaces with crisp borders');

// =========================================================================
// 3. BRIGHTER CIRCULAR SVG GAUGES (SECTION 1)
// =========================================================================
norm = norm.replace(
  '<div class="p-3 bg-blue-50/85 hover:bg-blue-100/90 border border-blue-200 hover:border-blue-400 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate(\'crm\')" title="View CRM & Commercial Pipeline">',
  '<div class="p-3 bg-gradient-to-br from-blue-100/95 via-blue-50 to-white hover:from-blue-100 hover:to-blue-50 border border-blue-300 hover:border-blue-500 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate(\'crm\')" title="View CRM & Commercial Pipeline">'
);

norm = norm.replace(
  '<div class="p-3 bg-amber-50/85 hover:bg-amber-100/90 border border-amber-200 hover:border-amber-400 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate(\'purchase\')" title="View 14-Stage Procurement & Indents">',
  '<div class="p-3 bg-gradient-to-br from-amber-100/95 via-amber-50 to-white hover:from-amber-100 hover:to-amber-50 border border-amber-300 hover:border-amber-500 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate(\'purchase\')" title="View 14-Stage Procurement & Indents">'
);

norm = norm.replace(
  '<div class="p-3 bg-teal-50/85 hover:bg-teal-100/90 border border-teal-200 hover:border-teal-400 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate(\'inventory\')" title="View Stores Bay 2 Ready Stock">',
  '<div class="p-3 bg-gradient-to-br from-teal-100/95 via-teal-50 to-white hover:from-teal-100 hover:to-teal-50 border border-teal-300 hover:border-teal-500 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate(\'inventory\')" title="View Stores Bay 2 Ready Stock">'
);

norm = norm.replace(
  '<div class="p-3 bg-emerald-50/85 hover:bg-emerald-100/90 border border-emerald-200 hover:border-emerald-400 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate(\'accounts\')" title="View Accounts & Indian Bank Barur Advance Pool">',
  '<div class="p-3 bg-gradient-to-br from-emerald-100/95 via-emerald-50 to-white hover:from-emerald-100 hover:to-emerald-50 border border-emerald-300 hover:border-emerald-500 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate(\'accounts\')" title="View Accounts & Indian Bank Barur Advance Pool">'
);

norm = norm.replace(
  '<div class="p-3 bg-sky-50/85 hover:bg-sky-100/90 border border-sky-200 hover:border-sky-400 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate(\'sales\'); setSalesSubTab(\'invoices\');" title="View Dispatches & VRL Logistics SLA">',
  '<div class="p-3 bg-gradient-to-br from-sky-100/95 via-sky-50 to-white hover:from-sky-100 hover:to-sky-50 border border-sky-300 hover:border-sky-500 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="navigate(\'sales\'); setSalesSubTab(\'invoices\');" title="View Dispatches & VRL Logistics SLA">'
);

norm = norm.replace(
  '<div class="p-3 bg-purple-50/85 hover:bg-purple-100/90 border border-purple-200 hover:border-purple-400 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="alert(\'Operating Margin: 24.5% gross margin across manufactured switchgear panels.\');" title="View Gross Margin Details">',
  '<div class="p-3 bg-gradient-to-br from-purple-100/95 via-purple-50 to-white hover:from-purple-100 hover:to-purple-50 border border-purple-300 hover:border-purple-500 rounded-xl flex items-center justify-between cursor-pointer group transition-all shadow-2xs" onclick="alert(\'Operating Margin: 24.5% gross margin across manufactured switchgear panels.\');" title="View Gross Margin Details">'
);
console.log('[✓] Upgraded Section 1: All 6 gauges to radiant, brighter gradient surfaces');

// =========================================================================
// 4. BRIGHTER 7-STAGE DEAL FUNNEL (SECTION 2)
// =========================================================================
norm = norm.replace(
  'w-full mx-auto p-2 bg-blue-50/85 hover:bg-blue-100/90 border border-blue-200',
  'w-full mx-auto p-2 bg-blue-100/90 hover:bg-blue-100 border border-blue-300'
);

norm = norm.replace(
  'w-[92%] mx-auto p-2 bg-sky-50/85 hover:bg-sky-100/90 border border-sky-200',
  'w-[92%] mx-auto p-2 bg-sky-100/90 hover:bg-sky-100 border border-sky-300'
);

norm = norm.replace(
  'w-[84%] mx-auto p-2 bg-emerald-50/85 hover:bg-emerald-100/90 border border-emerald-200',
  'w-[84%] mx-auto p-2 bg-emerald-100/90 hover:bg-emerald-100 border border-emerald-300'
);

norm = norm.replace(
  'w-[76%] mx-auto p-2 bg-indigo-50/85 hover:bg-indigo-100/90 border border-indigo-200',
  'w-[76%] mx-auto p-2 bg-indigo-100/90 hover:bg-indigo-100 border border-indigo-300'
);

norm = norm.replace(
  'w-[68%] mx-auto p-2 bg-amber-50/85 hover:bg-amber-100/90 border border-amber-200',
  'w-[68%] mx-auto p-2 bg-amber-100/90 hover:bg-amber-100 border border-amber-300'
);

norm = norm.replace(
  'w-[60%] mx-auto p-2 bg-orange-50/85 hover:bg-orange-100/90 border border-orange-200',
  'w-[60%] mx-auto p-2 bg-orange-100/90 hover:bg-orange-100 border border-orange-300'
);

norm = norm.replace(
  'w-[52%] mx-auto p-2 bg-teal-50/85 hover:bg-teal-100/90 border border-teal-200',
  'w-[52%] mx-auto p-2 bg-teal-100/90 hover:bg-teal-100 border border-teal-300'
);
console.log('[✓] Upgraded Section 2: 7-Stage Deal Funnel to brighter pastel tiers');

// =========================================================================
// 5. BRIGHTER RECENT OPERATIONAL MILESTONES (SECTION 2 RIGHT COLUMN)
// =========================================================================
norm = norm.replace(
  '<div class="p-2.5 bg-emerald-50/80 hover:bg-emerald-100/90 border border-emerald-200 hover:border-emerald-400 rounded-xl flex items-center justify-between transition-colors cursor-pointer" onclick="alert(\'JSW Steel Ltd: Advance ₹2,30,100 credited in Indian Bank Barur for 1600A ACB Distribution Panel.\');">',
  '<div class="p-2.5 bg-emerald-100/90 hover:bg-emerald-100 border border-emerald-300 hover:border-emerald-500 rounded-xl flex items-center justify-between transition-colors cursor-pointer shadow-2xs" onclick="alert(\'JSW Steel Ltd: Advance ₹2,30,100 credited in Indian Bank Barur for 1600A ACB Distribution Panel.\');">'
);

norm = norm.replace(
  '<div class="p-2.5 bg-rose-50/80 hover:bg-rose-100/90 border border-rose-200 hover:border-rose-400 rounded-xl flex items-center justify-between transition-colors cursor-pointer" onclick="alert(\'Schneider Electric India: Purchase Order FQPO2526-01 sanctioned by MD for L1 Switchgear components.\');">',
  '<div class="p-2.5 bg-rose-100/90 hover:bg-rose-100 border border-rose-300 hover:border-rose-500 rounded-xl flex items-center justify-between transition-colors cursor-pointer shadow-2xs" onclick="alert(\'Schneider Electric India: Purchase Order FQPO2526-01 sanctioned by MD for L1 Switchgear components.\');">'
);

norm = norm.replace(
  '<div class="p-2.5 bg-blue-50/80 hover:bg-blue-100/90 border border-blue-200 hover:border-blue-400 rounded-xl flex items-center justify-between transition-colors cursor-pointer" onclick="navigate(\'sales\'); setSalesSubTab(\'quotations\');">',
  '<div class="p-2.5 bg-blue-100/90 hover:bg-blue-100 border border-blue-300 hover:border-blue-500 rounded-xl flex items-center justify-between transition-colors cursor-pointer shadow-2xs" onclick="navigate(\'sales\'); setSalesSubTab(\'quotations\');">'
);

norm = norm.replace(
  '<div class="p-2.5 bg-teal-50/80 hover:bg-teal-100/90 border border-teal-200 hover:border-teal-400 rounded-xl flex items-center justify-between transition-colors cursor-pointer" onclick="navigate(\'sales\'); setSalesSubTab(\'invoices\');">',
  '<div class="p-2.5 bg-teal-100/90 hover:bg-teal-100 border border-teal-300 hover:border-teal-500 rounded-xl flex items-center justify-between transition-colors cursor-pointer shadow-2xs" onclick="navigate(\'sales\'); setSalesSubTab(\'invoices\');">'
);
console.log('[✓] Upgraded Section 2: Recent Milestones items to brighter surfaces');

// =========================================================================
// 6. BRIGHTER PROJECT MILESTONES (SECTION 3)
// =========================================================================
norm = norm.replace(
  'p-3.5 bg-emerald-50/75 border border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50/90',
  'p-3.5 bg-emerald-100/80 border border-emerald-300 hover:border-emerald-500 hover:bg-emerald-100'
);

norm = norm.replace(
  'p-3.5 bg-blue-50/75 border border-blue-200 hover:border-blue-400 hover:bg-blue-50/90',
  'p-3.5 bg-blue-100/80 border border-blue-300 hover:border-blue-500 hover:bg-blue-100'
);

norm = norm.replace(
  'p-3.5 bg-purple-50/75 border border-purple-200 hover:border-purple-400 hover:bg-purple-50/90',
  'p-3.5 bg-purple-100/80 border border-purple-300 hover:border-purple-500 hover:bg-purple-100'
);

norm = norm.replace(
  'p-3.5 bg-amber-50/75 border border-amber-200 hover:border-amber-400 hover:bg-amber-50/90',
  'p-3.5 bg-amber-100/80 border border-amber-300 hover:border-amber-500 hover:bg-amber-100'
);
console.log('[✓] Upgraded Section 3: Project Milestone cards to brighter surfaces');

// =========================================================================
// 7. BRIGHTER COMMERCIAL DIRECTORY BUTTONS
// =========================================================================
norm = norm.replace(
  '<button onclick="navigate(\'crm\')" class="p-3 bg-blue-50/85 hover:bg-blue-100 border border-blue-200 hover:border-blue-400 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">',
  '<button onclick="navigate(\'crm\')" class="p-3 bg-blue-100/90 hover:bg-blue-100 border border-blue-300 hover:border-blue-500 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">'
);

norm = norm.replace(
  '<button onclick="navigate(\'sales\'); setSalesSubTab(\'quotations\');" class="p-3 bg-emerald-50/85 hover:bg-emerald-100 border border-emerald-200 hover:border-emerald-400 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">',
  '<button onclick="navigate(\'sales\'); setSalesSubTab(\'quotations\');" class="p-3 bg-emerald-100/90 hover:bg-emerald-100 border border-emerald-300 hover:border-emerald-500 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">'
);

norm = norm.replace(
  '<button onclick="navigate(\'sales\'); setSalesSubTab(\'pos\');" class="p-3 bg-amber-50/85 hover:bg-amber-100 border border-amber-200 hover:border-amber-400 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">',
  '<button onclick="navigate(\'sales\'); setSalesSubTab(\'pos\');" class="p-3 bg-amber-100/90 hover:bg-amber-100 border border-amber-300 hover:border-amber-500 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">'
);

norm = norm.replace(
  '<button onclick="navigate(\'sales\'); setSalesSubTab(\'orders\');" class="p-3 bg-indigo-50/85 hover:bg-indigo-100 border border-indigo-200 hover:border-indigo-400 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">',
  '<button onclick="navigate(\'sales\'); setSalesSubTab(\'orders\');" class="p-3 bg-indigo-100/90 hover:bg-indigo-100 border border-indigo-300 hover:border-indigo-500 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">'
);

norm = norm.replace(
  '<button onclick="navigate(\'sales\'); setSalesSubTab(\'invoices\');" class="p-3 bg-purple-50/85 hover:bg-purple-100 border border-purple-200 hover:border-purple-400 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">',
  '<button onclick="navigate(\'sales\'); setSalesSubTab(\'invoices\');" class="p-3 bg-purple-100/90 hover:bg-purple-100 border border-purple-300 hover:border-purple-500 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">'
);

norm = norm.replace(
  '<button onclick="navigate(\'inventory\')" class="p-3 bg-teal-50/85 hover:bg-teal-100 border border-teal-200 hover:border-teal-400 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">',
  '<button onclick="navigate(\'inventory\')" class="p-3 bg-teal-100/90 hover:bg-teal-100 border border-teal-300 hover:border-teal-500 rounded-xl text-left transition-all shadow-xs flex flex-col justify-between group">'
);
console.log('[✓] Upgraded Commercial Directory buttons to brighter surfaces');

// Save back with CRLF preservation
const finalContent = norm.replace(/\n/g, '\r\n');
fs.writeFileSync(appPath, finalContent, 'utf8');
console.log('--- Successfully applied brighter backgrounds to client_app.js! ---');
