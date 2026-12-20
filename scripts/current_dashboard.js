function renderDashboard() {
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
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div class="bg-rose-50/80 border border-rose-200 p-4 rounded-xl shadow-xs">
          <div class="flex justify-between items-center">
            <span class="text-[10px] font-bold text-rose-800 uppercase tracking-wider block">Pending Actions</span>
            <span class="w-2.5 h-2.5 rounded-full ${allTodos.length > 0 ? 'bg-rose-500 animate-pulse' : 'bg-slate-300'}"></span>
          </div>
          <span class="text-2xl font-black text-rose-950 font-mono mt-1 block">${allTodos.length} Tasks</span>
          <span class="text-[10px] text-rose-700 block mt-0.5">${approvals.length} Approvals • ${alerts.length} Alerts</span>
        </div>
        <div class="bg-blue-50 border border-blue-200 p-4 rounded-xl shadow-xs">
          <span class="text-[10px] font-bold text-blue-800 uppercase tracking-wider block">Service Tickets</span>
          <span class="text-2xl font-black text-blue-950 font-mono mt-1 block">${serviceTickets.length} Active</span>
          <span class="text-[10px] text-blue-600 block mt-0.5">Flow 2 (Tax) & Flow 3 (Advance)</span>
        </div>
        <div class="bg-amber-50 border border-amber-200 p-4 rounded-xl shadow-xs">
          <span class="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">Component Master</span>
          <span class="text-2xl font-black text-amber-950 font-mono mt-1 block">${inventoryItems.length} SKUs</span>
          <span class="text-[10px] text-amber-700 block mt-0.5">${inventoryItems.filter(i => i.qty <= i.reorder).length} at Reorder Threshold</span>
        </div>
        <div class="bg-emerald-50 border border-emerald-200 p-4 rounded-xl shadow-xs">
          <span class="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">Indian Bank Balance</span>
          <span class="text-2xl font-black text-emerald-950 font-mono mt-1 block">₹7,85,602</span>
          <span class="text-[10px] text-emerald-700 block mt-0.5">Barur Branch A/C: 6662833298</span>
        </div>
      </div>

      <!-- Action Queue Container -->
      <div class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div class="p-4 sm:p-5 bg-slate-900 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h3 class="font-black text-base flex items-center space-x-2">
              <i class="fa-solid fa-list-check text-blue-400"></i>
              <span>Action Items & Notification Queue</span>
              <span class="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full font-mono">${allTodos.length}</span>
            </h3>
            <p class="text-xs text-slate-400 mt-0.5">Active persona: <strong class="text-amber-300 font-bold">${currentRole.replace(/_/g, ' ')}</strong></p>
          </div>

          <!-- Filter Tabs -->
          <div class="flex items-center space-x-1.5 bg-slate-800 p-1 rounded-xl text-xs font-bold border border-slate-700">
            <button onclick="setDashboardTodoFilter('all')" class="px-3 py-1 rounded-lg ${currentDashboardTodoFilter === 'all' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}">All (${allTodos.length})</button>
            <button onclick="setDashboardTodoFilter('approvals')" class="px-3 py-1 rounded-lg ${currentDashboardTodoFilter === 'approvals' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'}">Approvals (${approvals.length})</button>
            <button onclick="setDashboardTodoFilter('alerts')" class="px-3 py-1 rounded-lg ${currentDashboardTodoFilter === 'alerts' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'}">Alerts (${alerts.length})</button>
            <button onclick="setDashboardTodoFilter('workflows')" class="px-3 py-1 rounded-lg ${currentDashboardTodoFilter === 'workflows' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}">Workflows (${workflows.length})</button>
          </div>
        </div>

        <div class="p-4 sm:p-5 space-y-3 bg-slate-50/50 min-h-[250px]">
          ${displayTodos.length === 0 ? `
            <div class="text-center py-12 space-y-2">
              <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl font-bold">✓</div>
              <h4 class="font-bold text-slate-800 text-sm">All caught up!</h4>
              <p class="text-xs text-slate-500 max-w-sm mx-auto">No pending tasks requiring attention for your persona right now.</p>
            </div>
          ` : displayTodos.map(todo => `
            <div class="p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-xs transition-all space-y-2.5">
              <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div class="flex items-center space-x-2">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold border ${todo.badgeColor}">${todo.badge}</span>
                  <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-semibold"><i class="fa-solid ${todo.icon} mr-1 text-[10px]"></i>${todo.moduleName}</span>
                  ${todo.priority === 'CRITICAL' ? '<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 text-[10px] font-bold uppercase tracking-wider animate-pulse">● Critical</span>' : ''}
                </div>
                <button onclick="dismissTodoItem('${todo.id}')" class="text-slate-400 hover:text-slate-600 px-2 py-1 text-xs font-semibold rounded hover:bg-slate-100">Dismiss</button>
              </div>

              <div>
                <h4 class="font-bold text-slate-900 text-sm">${todo.title}</h4>
                <p class="text-xs text-slate-600 mt-0.5 font-medium">${todo.subtitle}</p>
                <p class="text-[11px] text-slate-500 font-mono mt-1 bg-slate-50 p-2 rounded border border-slate-100">${todo.meta}</p>
              </div>

              <div class="flex flex-wrap items-center justify-between pt-2 border-t border-slate-100 gap-2">
                <span class="text-[10px] text-slate-400">Target Role: <strong class="text-slate-600 font-bold">${currentRole}</strong></span>
                <div class="flex items-center space-x-2">
                  ${todo.hasApprovalTripleActions ? `
                    <button onclick="approveQuotationAsManager('${todo.quoteId}')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-xs">✓ Approve</button>
                    <button onclick="openRevisionModal('${todo.quoteId}')" class="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg text-xs shadow-xs">⚠️ Revise</button>
                    <button onclick="openRejectModal('${todo.quoteId}')" class="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-xs shadow-xs">✕ Reject</button>
                    <button onclick="openQuotePrintPreview('${todo.quoteId}')" class="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs border border-slate-200">🖨️ Format</button>
                  ` : `
                    ${todo.viewFn ? `<button onclick="${todo.viewFn}" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs border border-slate-200">👁️ View</button>` : ''}
                    <button onclick="${todo.actionFn}" class="px-4 py-1.5 rounded-lg text-xs font-bold shadow-xs transition-transform transform active:scale-95 ${todo.actionColor}">${todo.actionLabel}</button>
                  `}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

