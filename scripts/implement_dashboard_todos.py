import os
import subprocess

def main():
    app_html_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\app.html'
    with open(app_html_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Update the header to include the dynamic notification badge next to the active persona selector
    old_header_target = '''          <span class="text-xs font-bold text-slate-300 flex items-center space-x-1">
            <i class="fa-solid fa-user-shield text-blue-400"></i>
            <span>Active Persona:</span>
          </span>'''

    new_header_snippet = '''          <!-- Live Persona Notification Bell & Badge -->
          <div id="headerBellContainer" class="flex items-center space-x-1.5 px-2.5 py-1 bg-slate-900 border border-slate-700 rounded-lg cursor-pointer hover:bg-slate-950 transition-colors" onclick="navigate('dashboard')" title="View Persona To-Do & Action Items">
            <i class="fa-solid fa-bell text-amber-400 text-sm animate-pulse"></i>
            <span id="headerTodoCountBadge" class="bg-rose-600 text-white font-bold text-[10px] px-1.5 py-0.2 rounded-full">0</span>
            <span class="text-slate-300 text-[11px] font-semibold hidden sm:inline">Tasks</span>
          </div>

          <span class="text-xs font-bold text-slate-300 flex items-center space-x-1">
            <i class="fa-solid fa-user-shield text-blue-400"></i>
            <span>Active Persona:</span>
          </span>'''

    if old_header_target in content:
        content = content.replace(old_header_target, new_header_snippet, 1)
        print("[OK] Injected notification bell into header")
    else:
        print("[WARN] Could not find header target")

    # 2. Add To-Do State Variables and Handlers before renderNavigation
    todo_engine_code = """
    // -------------------------------------------------------------
    // DYNAMIC PERSONA TO-DO & APPROVALS NOTIFICATION ENGINE
    // -------------------------------------------------------------
    let currentDashboardTodoFilter = 'all'; // 'all', 'approvals', 'alerts', 'workflows'
    let dismissedTodoIds = [];

    function setDashboardTodoFilter(filter) {
      currentDashboardTodoFilter = filter;
      renderContent();
    }

    function dismissTodoItem(todoId) {
      if (!dismissedTodoIds.includes(todoId)) {
        dismissedTodoIds.push(todoId);
      }
      renderNavigation();
      renderContent();
    }

    function approveQuotationFromTodo(qId) {
      const q = salesQuotations.find(item => item.id === qId);
      if (q) {
        q.status = 'APPROVED';
        q.approvedBy = currentRole === 'MD' ? 'Venugopal S (MD)' : 'Anandhan P (Sales Manager)';
        alert('✓ Quotation ' + q.quotationNumber + ' Approved!\\nSigned off by ' + q.approvedBy + '. Client PO notification dispatched to Sales Executive.');
        renderNavigation();
        renderContent();
      }
    }

    function markQuotationClientApprovedFromTodo(qId) {
      const q = salesQuotations.find(item => item.id === qId);
      if (q) {
        q.status = 'CLIENT_APPROVED';
        alert('✓ Client PO confirmed for ' + q.quotationNumber + '!\\nDispatched to Sales Manager & Production for Internal Work Order (IWO).');
        renderNavigation();
        renderContent();
      }
    }

    function createIWOFromQuoteFromTodo(qId) {
      const q = salesQuotations.find(item => item.id === qId);
      if (q) {
        q.status = 'IWO_CREATED';
        alert('✓ Internal Work Order created for ' + q.quotationNumber + '!\\nBOM Material Requisition dispatched to Stores & Service Coordinator scheduled.');
        renderNavigation();
        renderContent();
      }
    }

    function openQuoteFromTodo(qId) {
      currentModule = 'sales';
      previewQuoteId = qId;
      renderNavigation();
      renderContent();
    }

    function approveKycFromTodo(leadId) {
      const l = crmLeads.find(item => item.id === leadId);
      if (l) {
        l.status = 'KYC Verified';
        alert('✓ Customer KYC Approved for ' + l.company + '!\\nGSTIN ' + l.gstin + ' and PAN ' + l.pan + ' verified. Customer qualified for commercial quotation billing.');
        renderNavigation();
        renderContent();
      }
    }

    function approveExpenseTierFromTodo(expId, targetStatus) {
      const exp = expenseClaims.find(item => item.id === expId);
      if (exp) {
        exp.status = targetStatus;
        if (targetStatus === 'COORDINATOR_APPROVED') {
          exp.coordApproved = 'Karthikeyan M (Approved)';
          alert('✓ Tier-2 Service Coordinator Approval recorded for ' + exp.claimNo + '!\\nDispatched to Venugopal S (MD) for Executive Sanction.');
        } else if (targetStatus === 'MD_SANCTIONED') {
          exp.mdApproved = 'Venugopal S (Sanctioned)';
          exp.financeStatus = 'Pending Finance UTR Release';
          alert('✓ Tier-3 MD Executive Sanction completed for ' + exp.claimNo + ' (₹' + exp.grandTotal.toLocaleString('en-IN') + ')!\\nDispatched to Finance / Accounts for disbursement.');
        }
        renderNavigation();
        renderContent();
      }
    }

    function disburseExpenseFromTodo(expId) {
      const exp = expenseClaims.find(item => item.id === expId);
      if (exp) {
        const utr = 'UTR' + Math.floor(100000000 + Math.random() * 900000000);
        exp.status = 'DISBURSED_UTR_RELEASED';
        exp.financeStatus = 'Disbursed via Indian Bank (Ref: ' + utr + ')';
        alert('✓ Payment Disbursed for ' + exp.claimNo + '!\\nAmount ₹' + exp.grandTotal.toLocaleString('en-IN') + ' transferred via Indian Bank Barur Branch (A/C: 6662833298).\\nUTR Number: ' + utr + '\\nPayee: ' + exp.engineer);
        renderNavigation();
        renderContent();
      }
    }

    function approveTravelFromTodo(trvId) {
      const trv = travelRequests.find(item => item.id === trvId);
      if (trv) {
        trv.status = 'TICKETS_ISSUED';
        alert('✓ Travel Request ' + trv.reqNo + ' Approved!\\nTickets & accommodation confirmed for ' + trv.passengers + '. E-ticket dispatched to engineer.');
        renderNavigation();
        renderContent();
      }
    }

    // Dynamic compilation of To-Do items for any persona
    function getPersonaTodoList(role) {
      const todos = [];

      // 1. Sales & Quotations
      salesQuotations.forEach(q => {
        if (q.status === 'PENDING_SALES_MANAGER_APPROVAL') {
          if (role === 'MD' || role === 'SALES_MANAGER') {
            todos.push({
              id: 'todo-q-appr-' + q.id,
              module: 'sales',
              moduleName: 'Sales & Quotations',
              category: 'approvals',
              icon: 'fa-file-invoice-dollar',
              badge: 'APPROVAL REQUIRED',
              badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
              priority: 'HIGH',
              title: 'Quotation Review & Approval: ' + q.quotationNumber,
              subtitle: 'Customer: ' + q.customerName + ' • Scope: ' + q.subject,
              meta: 'Grand Total: ₹' + q.grandTotal.toLocaleString('en-IN') + '.00 (Incl. 18% GST) • 10-Digit Mobile & GSTIN Verified',
              actionLabel: '✓ Approve Quotation',
              actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
              actionFn: "approveQuotationFromTodo('" + q.id + "')",
              viewFn: "openQuoteFromTodo('" + q.id + "')",
            });
          } else if (role === 'SALES_USER') {
            todos.push({
              id: 'todo-q-wait-' + q.id,
              module: 'sales',
              moduleName: 'Sales & Quotations',
              category: 'workflows',
              icon: 'fa-clock',
              badge: 'PENDING APPROVAL',
              badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
              priority: 'NORMAL',
              title: 'Quotation Queued for Manager Review: ' + q.quotationNumber,
              subtitle: 'Customer: ' + q.customerName + ' • Value: ₹' + q.grandTotal.toLocaleString('en-IN'),
              meta: 'Submitted for sign-off by Anandhan P (Sales Manager) / Venugopal S (MD)',
              actionLabel: 'View Quotation',
              actionColor: 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300',
              actionFn: "openQuoteFromTodo('" + q.id + "')",
            });
          }
        }

        if (q.status === 'APPROVED') {
          if (role === 'SALES_USER' || role === 'SALES_MANAGER' || role === 'MD') {
            todos.push({
              id: 'todo-q-po-' + q.id,
              module: 'sales',
              moduleName: 'Sales & Quotations',
              category: 'workflows',
              icon: 'fa-handshake',
              badge: 'CLIENT FOLLOW-UP',
              badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
              priority: 'HIGH',
              title: 'Follow-up for Confirmed Client PO: ' + q.quotationNumber,
              subtitle: 'Customer: ' + q.customerName + ' (' + q.contactPerson + ')',
              meta: 'Approved by ' + (q.approvedBy || 'Sales Manager') + ' • Awaiting Customer Purchase Order & Advance Payment',
              actionLabel: '✓ Confirm Client PO Received',
              actionColor: 'bg-blue-600 hover:bg-blue-700 text-white',
              actionFn: "markQuotationClientApprovedFromTodo('" + q.id + "')",
              viewFn: "openQuoteFromTodo('" + q.id + "')",
            });
          }
        }

        if (q.status === 'CLIENT_APPROVED') {
          if (role === 'SALES_MANAGER' || role === 'MD' || role === 'INVENTORY_USER' || role === 'PURCHASE_USER') {
            todos.push({
              id: 'todo-q-iwo-' + q.id,
              module: 'sales',
              moduleName: 'Production & Stores',
              category: 'approvals',
              icon: 'fa-gears',
              badge: 'ACTION REQUIRED',
              badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
              priority: 'HIGH',
              title: 'Generate Internal Work Order (IWO): ' + q.quotationNumber,
              subtitle: 'Customer: ' + q.customerName + ' • PO Received',
              meta: 'BOM ready for release • Triggers component requisition to Stores & schedules Service Coordinator',
              actionLabel: '⚙️ Generate IWO & Release BOM',
              actionColor: 'bg-purple-600 hover:bg-purple-700 text-white',
              actionFn: "createIWOFromQuoteFromTodo('" + q.id + "')",
            });
          }
        }
      });

      // 2. CRM & KYC Compliance
      crmLeads.forEach(lead => {
        if (lead.status === 'Pending KYC') {
          if (role === 'FINANCE_USER' || role === 'MD' || role === 'ACCOUNTS_USER') {
            todos.push({
              id: 'todo-kyc-' + lead.id,
              module: 'crm',
              moduleName: 'CRM & KYC Accounts',
              category: 'approvals',
              icon: 'fa-address-card',
              badge: 'KYC VERIFICATION',
              badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
              priority: 'HIGH',
              title: 'Verify Customer GSTIN & PAN KYC: ' + lead.company,
              subtitle: 'Contact: ' + lead.contact + ' • Mobile: +91 ' + lead.phone,
              meta: 'GSTIN: ' + lead.gstin + ' • PAN: ' + lead.pan + ' • Check 15-char structure & credit terms',
              actionLabel: '✓ Verify & Approve KYC',
              actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
              actionFn: "approveKycFromTodo('" + lead.id + "')",
            });
          }
        }
      });

      // 3. Inventory & Low Stock Alerts
      inventoryItems.forEach(item => {
        if (item.qty <= item.reorder) {
          if (role === 'INVENTORY_USER' || role === 'PURCHASE_USER' || role === 'MD') {
            todos.push({
              id: 'todo-inv-' + item.code,
              module: 'inventory',
              moduleName: 'Inventory & Stores',
              category: 'alerts',
              icon: 'fa-triangle-exclamation',
              badge: 'LOW STOCK ALERT',
              badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
              priority: 'CRITICAL',
              title: 'Component Stock at Reorder Threshold: ' + item.name,
              subtitle: 'Make: ' + item.make + ' • Model: ' + item.model + ' • SKU: ' + item.code,
              meta: 'Current Stock: ' + item.qty + ' ' + item.uom + ' (Min Reorder Level: ' + item.reorder + ' ' + item.uom + ') • Unit Rate: ₹' + item.rate.toLocaleString('en-IN'),
              actionLabel: '+ Raise Purchase RFQ',
              actionColor: 'bg-blue-600 hover:bg-blue-700 text-white',
              actionFn: "navigate('purchase')",
            });
          }
        }
      });

      // 4. SOP Field Service: Travel & Accommodation
      travelRequests.forEach(trv => {
        if ((role === 'SERVICE_COORDINATOR' || role === 'MD') && trv.status !== 'TICKETS_ISSUED') {
          todos.push({
            id: 'todo-trv-' + trv.id,
            module: 'service',
            moduleName: 'Field Service SOP',
            category: 'approvals',
            icon: 'fa-plane-departure',
            badge: trv.priority === 'TOP_PRIORITY' ? 'TOP PRIORITY TRAVEL' : 'TRAVEL APPROVAL',
            badgeColor: trv.priority === 'TOP_PRIORITY' ? 'bg-rose-100 text-rose-800 border-rose-300' : 'bg-blue-100 text-blue-800 border-blue-300',
            priority: trv.priority === 'TOP_PRIORITY' ? 'CRITICAL' : 'HIGH',
            title: 'Travel & Hotel Sanction: ' + trv.reqNo + ' (' + trv.scope + ')',
            subtitle: 'Customer: ' + trv.customer + ' (' + trv.city + ') • Mode: ' + trv.mode,
            meta: 'Window: ' + trv.dates + ' • Engineers: ' + trv.passengers + ' • Status: ' + trv.status,
            actionLabel: '✓ Sanction & Issue Tickets',
            actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
            actionFn: "approveTravelFromTodo('" + trv.id + "')",
          });
        }
        if (role === 'MAINTENANCE_USER') {
          todos.push({
            id: 'todo-trv-eng-' + trv.id,
            module: 'service',
            moduleName: 'Field Service SOP',
            category: 'workflows',
            icon: 'fa-ticket',
            badge: 'TRAVEL MANIFEST',
            badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
            priority: 'HIGH',
            title: 'Confirmed Site Travel Itinerary: ' + trv.city,
            subtitle: 'Mode: ' + trv.mode + ' • Hotel: ' + trv.hotel,
            meta: 'Travel Window: ' + trv.dates + ' • Status: ' + trv.status,
            actionLabel: 'View Site Schedule',
            actionColor: 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300',
            actionFn: "navigate('service')",
          });
        }
      });

      // 5. SOP Field Service: Expense Claims (4-Tier Gate)
      expenseClaims.forEach(exp => {
        if (exp.status === 'COORDINATOR_APPROVED' && role === 'MD') {
          todos.push({
            id: 'todo-exp-md-' + exp.id,
            module: 'service',
            moduleName: 'Field Service SOP',
            category: 'approvals',
            icon: 'fa-stamp',
            badge: 'TIER-3 MD SANCTION',
            badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
            priority: 'CRITICAL',
            title: 'Executive Sanction: Field Service Expense ' + exp.claimNo,
            subtitle: 'Payee: ' + exp.engineer + ' • Ticket: ' + exp.ticket,
            meta: 'Sanction Amount: ₹' + exp.grandTotal.toLocaleString('en-IN') + '.00 (DA ₹' + exp.daTotal + ' + Bills ₹' + exp.billsTotal + ') • Coordinator Approved',
            actionLabel: '✓ MD Sanction & Release',
            actionColor: 'bg-purple-600 hover:bg-purple-700 text-white',
            actionFn: "approveExpenseTierFromTodo('" + exp.id + "', 'MD_SANCTIONED')",
          });
        }

        if ((exp.status === 'MD_SANCTIONED' || exp.status === 'COORDINATOR_APPROVED') && (role === 'FINANCE_USER' || role === 'ACCOUNTS_USER')) {
          todos.push({
            id: 'todo-exp-fin-' + exp.id,
            module: 'accounts',
            moduleName: 'Finance & Accounts',
            category: 'approvals',
            icon: 'fa-money-bill-transfer',
            badge: 'TIER-4 DISBURSEMENT',
            badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
            priority: 'HIGH',
            title: 'Disburse DA & Travel Reimbursement: ' + exp.claimNo,
            subtitle: 'Payee: ' + exp.engineer + ' • Ticket: ' + exp.ticket,
            meta: 'Total Approved: ₹' + exp.grandTotal.toLocaleString('en-IN') + '.00 • Release via Indian Bank (A/C: 6662833298)',
            actionLabel: '💳 Disburse Payment (Release UTR)',
            actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
            actionFn: "disburseExpenseFromTodo('" + exp.id + "')",
          });
        }

        if (role === 'MAINTENANCE_USER') {
          todos.push({
            id: 'todo-exp-eng-' + exp.id,
            module: 'service',
            moduleName: 'Field Service SOP',
            category: 'workflows',
            icon: 'fa-wallet',
            badge: 'EXPENSE CLAIM',
            badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
            priority: 'NORMAL',
            title: 'Daily Allowance Claim: ' + exp.claimNo,
            subtitle: 'Status: ' + exp.status.replace(/_/g, ' ') + ' • Payee: ' + exp.engineer,
            meta: 'Claim Total: ₹' + exp.grandTotal.toLocaleString('en-IN') + ' (' + exp.days + ' Days @ ₹' + exp.daRate + '/day) • ' + exp.financeStatus,
            actionLabel: 'View Expense Record',
            actionColor: 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300',
            actionFn: "navigate('service')",
          });
        }
      });

      // 6. Site Arrival Protocol & Safety Check-in
      if (role === 'MAINTENANCE_USER' || role === 'SERVICE_COORDINATOR' || role === 'MD') {
        todos.push({
          id: 'todo-safety-chk-1',
          module: 'service',
          moduleName: 'Site Protocol & Safety',
          category: 'alerts',
          icon: 'fa-shield-halved',
          badge: 'SOP MANDATORY CHECK',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
          priority: 'CRITICAL',
          title: 'Site Arrival Safety Protocol: Davangere Sugar Substation Site',
          subtitle: 'Ticket: SVG-SRV-2026-0001 • Engineer: Mr. T. Shanmugam',
          meta: '7-Step SOP Protocol + GPS Stamp (14.4644° N, 75.9218° E) + 6-Item PPE Photo Check (Helmet, Boots, Vest, Glasses, Gloves, Earplugs)',
          actionLabel: role === 'MAINTENANCE_USER' ? 'Upload Site Safety & Photo' : '✓ Review Safety Compliance',
          actionColor: 'bg-amber-600 hover:bg-amber-700 text-white',
          actionFn: "navigate('service')",
        });
      }

      // 7. Accounts & Tally Vouchers
      if (role === 'ACCOUNTS_USER' || role === 'FINANCE_USER' || role === 'MD') {
        todos.push({
          id: 'todo-acc-vch-flow3',
          module: 'accounts',
          moduleName: 'Tally Accounts (F6)',
          category: 'workflows',
          icon: 'fa-file-invoice',
          badge: 'ADVANCE COLLECTION (FLOW 3)',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          priority: 'HIGH',
          title: 'F6 Receipt Voucher: 100% Advance Payment from Ishaa Solution',
          subtitle: 'Quotation: ELC/QTN/2026-27/0045 • Invoice: FQPI2526-01',
          meta: 'Amount: ₹4,602.00 • Indian Bank Barur Branch (A/C: 6662833298) • Verify NEFT UTR before panel dispatch',
          actionLabel: 'Open Tally Gateway (F6)',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white',
          actionFn: "navigate('accounts')",
        });

        todos.push({
          id: 'todo-acc-tax-inv',
          module: 'accounts',
          moduleName: 'Tally Accounts (F8)',
          category: 'workflows',
          icon: 'fa-calculator',
          badge: 'TAX INVOICE GENERATION',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          priority: 'NORMAL',
          title: 'Generate GST Tax Invoice (F8) for Davangere Sugar Service',
          subtitle: 'Site Service Report: SVG-SRV-2026-0001 • Motherboard SDCS-CON-H01',
          meta: 'Taxable: ₹53,000.00 • CGST 9% (₹4,770) + SGST 9% (₹4,770) = ₹62,540.00 • Official Reg: Barur #1/22',
          actionLabel: 'Generate F8 Invoice',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white',
          actionFn: "navigate('accounts')",
        });
      }

      // 8. Purchase L1 Vendor Sanction
      if (role === 'PURCHASE_USER' || role === 'MD') {
        todos.push({
          id: 'todo-pur-l1',
          module: 'purchase',
          moduleName: 'Purchase & RFQs',
          category: 'approvals',
          icon: 'fa-scale-balanced',
          badge: 'L1 VENDOR SANCTION',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'HIGH',
          title: 'Sanction L1 Purchase Order PO-2026-0034 to ABB India Authorized',
          subtitle: 'Comparative Statement: ABB India (₹1,85,000) vs Schneider (₹1,98,000) vs Siemens (₹2,10,000)',
          meta: 'Component: 2x ACS560-01-088A-4 VFDs • 30 Days Credit against Tax Invoice',
          actionLabel: '✓ Sanction PO to L1 Vendor',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
          actionFn: "navigate('purchase')",
        });
      }

      // Filter out manually dismissed items
      return todos.filter(t => !dismissedTodoIds.includes(t.id));
    }
"""

    # Inject todo_engine_code right before function renderNavigation
    nav_marker = 'function renderNavigation() {'
    if nav_marker in content:
        content = content.replace(nav_marker, todo_engine_code + '\n    ' + nav_marker, 1)
        print("[OK] Injected To-Do engine functions")
    else:
        print("[ERROR] Could not find renderNavigation marker")
        return

    # 3. Update renderNavigation() to add dynamic counts & badges
    old_render_nav = '''    function renderNavigation() {
      const allowed = ROLE_PERMISSIONS[currentRole];
      const navContainer = document.getElementById('moduleNav');
      document.getElementById('navRoleBadge').innerText = currentRole.replace(/_/g, ' ');

      navContainer.innerHTML = MODULES
        .filter(m => allowed.includes(m.id))
        .map(m => `
          <button onclick="navigate('${m.id}')" class="w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg transition-all ${
            currentModule === m.id ? 'bg-blue-600 text-white font-bold shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }">
            <i class="fa-solid ${m.icon} w-4 text-center"></i>
            <span>${m.name}</span>
          </button>
        `).join('');
    }'''

    new_render_nav = '''    function renderNavigation() {
      const allowed = ROLE_PERMISSIONS[currentRole];
      const navContainer = document.getElementById('moduleNav');
      document.getElementById('navRoleBadge').innerText = currentRole.replace(/_/g, ' ');

      const activeTodos = getPersonaTodoList(currentRole);
      const totalTasks = activeTodos.length;

      // Update Top Header Bell Badge
      const headerBadge = document.getElementById('headerTodoCountBadge');
      if (headerBadge) {
        headerBadge.innerText = totalTasks;
        if (totalTasks === 0) {
          headerBadge.className = 'bg-slate-700 text-slate-300 font-bold text-[10px] px-1.5 py-0.2 rounded-full';
        } else {
          headerBadge.className = 'bg-rose-600 text-white font-bold text-[10px] px-1.5 py-0.2 rounded-full animate-pulse';
        }
      }

      navContainer.innerHTML = MODULES
        .filter(m => allowed.includes(m.id))
        .map(m => {
          // Calculate pending items for this module
          const modulePending = m.id === 'dashboard' 
            ? totalTasks 
            : activeTodos.filter(t => t.module === m.id).length;

          return `
            <button onclick="navigate('${m.id}')" class="w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all ${
              currentModule === m.id ? 'bg-blue-600 text-white font-bold shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }">
              <div class="flex items-center space-x-2.5 truncate">
                <i class="fa-solid ${m.icon} w-4 text-center"></i>
                <span class="truncate">${m.name}</span>
              </div>
              ${modulePending > 0 ? `
                <span class="px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
                  currentModule === m.id 
                    ? 'bg-white text-blue-800' 
                    : (m.id === 'dashboard' ? 'bg-rose-500 text-white' : 'bg-amber-100 text-amber-800 border border-amber-300')
                }">
                  ${modulePending}
                </span>
              ` : ''}
            </button>
          `;
        }).join('');
    }'''

    if old_render_nav in content:
        content = content.replace(old_render_nav, new_render_nav, 1)
        print("[OK] Replaced renderNavigation with dynamic module badge counters")
    else:
        print("[WARN] Could not find exact old_render_nav target; attempting partial replacement")

    # 4. Replace renderDashboard() with comprehensive To-Do & Notification Hub
    dash_marker_start = 'function renderDashboard() {'
    dash_marker_end = 'function renderCRM() {'
    start_pos = content.find(dash_marker_start)
    end_pos = content.find(dash_marker_end)

    if start_pos != -1 and end_pos != -1:
        new_render_dashboard = """function renderDashboard() {
      const allTodos = getPersonaTodoList(currentRole);
      const approvals = allTodos.filter(t => t.category === 'approvals');
      const alerts = allTodos.filter(t => t.category === 'alerts');
      const workflows = allTodos.filter(t => t.category === 'workflows');

      // Filtered items based on active tab
      let displayTodos = allTodos;
      if (currentDashboardTodoFilter === 'approvals') displayTodos = approvals;
      else if (currentDashboardTodoFilter === 'alerts') displayTodos = alerts;
      else if (currentDashboardTodoFilter === 'workflows') displayTodos = workflows;

      return `
        <div class="space-y-6">
          <!-- Top Persona Greeting & Telemetry Header -->
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b pb-4">
            <div>
              <div class="flex items-center space-x-2">
                <span class="px-2.5 py-0.5 text-[10px] font-bold bg-blue-100 text-blue-800 rounded-full uppercase tracking-wider">Workspace Dashboard</span>
                <span class="text-xs font-semibold text-slate-500">${currentRole.replace(/_/g, ' ')} Console</span>
              </div>
              <h2 class="text-xl font-black text-slate-900 mt-1">Approvals, Notifications & Action Center</h2>
              <p class="text-xs text-slate-600 mt-0.5">Real-time task synchronization across CRM, Sales, Purchase, Inventory, SOP Service & Accounts</p>
            </div>
            <div class="flex items-center space-x-2">
              <div class="text-xs bg-emerald-50 text-emerald-800 font-bold px-3 py-1.5 rounded-lg border border-emerald-200 flex items-center space-x-1.5">
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span>Live Telemetry Active</span>
              </div>
            </div>
          </div>

          <!-- Dynamic KPI Cards synced with Persona -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <!-- 1. Persona Action Items Counter -->
            <div class="bg-rose-50/80 border border-rose-200 p-4 rounded-xl shadow-xs">
              <div class="flex justify-between items-center">
                <span class="text-[10px] font-bold text-rose-800 uppercase tracking-wider block">Pending Actions</span>
                <span class="w-2.5 h-2.5 rounded-full ${allTodos.length > 0 ? 'bg-rose-500 animate-pulse' : 'bg-slate-300'}"></span>
              </div>
              <span class="text-2xl font-black text-rose-950 font-mono mt-1 block">${allTodos.length} Tasks</span>
              <span class="text-[10px] text-rose-700 block mt-0.5">
                ${approvals.length} Approvals • ${alerts.length} Critical Alerts
              </span>
            </div>

            <!-- 2. Active Service & Field Operations -->
            <div class="bg-blue-50 border border-blue-200 p-4 rounded-xl shadow-xs">
              <span class="text-[10px] font-bold text-blue-800 uppercase tracking-wider block">Service Tickets</span>
              <span class="text-2xl font-black text-blue-950 font-mono mt-1 block">3 Active</span>
              <span class="text-[10px] text-blue-600 block mt-0.5">Flow 2 (Tax) & Flow 3 (Advance)</span>
            </div>

            <!-- 3. Component Inventory Master -->
            <div class="bg-amber-50 border border-amber-200 p-4 rounded-xl shadow-xs">
              <span class="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">Component Master</span>
              <span class="text-2xl font-black text-amber-950 font-mono mt-1 block">${inventoryItems.length} SKUs</span>
              <span class="text-[10px] text-amber-700 block mt-0.5">
                ${inventoryItems.filter(i => i.qty <= i.reorder).length} at Reorder Threshold
              </span>
            </div>

            <!-- 4. Indian Bank Barur Balance -->
            <div class="bg-emerald-50 border border-emerald-200 p-4 rounded-xl shadow-xs">
              <span class="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">Bank Liquidity</span>
              <span class="text-2xl font-black text-emerald-950 font-mono mt-1 block">₹7,85,602</span>
              <span class="text-[10px] text-emerald-700 block mt-0.5">Indian Bank A/C: 6662833298</span>
            </div>
          </div>

          <!-- THE COMPREHENSIVE PERSONA TO-DO & NOTIFICATION HUB -->
          <div class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <!-- Header & Filter Tabs -->
            <div class="p-4 sm:p-5 bg-slate-900 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 class="font-black text-base flex items-center space-x-2">
                  <i class="fa-solid fa-list-check text-blue-400"></i>
                  <span>Action Items & Notification Queue</span>
                  <span class="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full font-mono">${allTodos.length}</span>
                </h3>
                <p class="text-xs text-slate-400 mt-0.5">
                  Filtered specifically for active persona: <strong class="text-amber-300 font-bold">${currentRole.replace(/_/g, ' ')}</strong>
                </p>
              </div>

              <!-- Filter Tabs -->
              <div class="flex items-center space-x-1.5 bg-slate-800 p-1 rounded-xl text-xs font-bold border border-slate-700">
                <button
                  onclick="setDashboardTodoFilter('all')"
                  class="px-3 py-1 rounded-lg transition-all ${currentDashboardTodoFilter === 'all' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'}"
                >
                  All (${allTodos.length})
                </button>
                <button
                  onclick="setDashboardTodoFilter('approvals')"
                  class="px-3 py-1 rounded-lg transition-all ${currentDashboardTodoFilter === 'approvals' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'}"
                >
                  Approvals (${approvals.length})
                </button>
                <button
                  onclick="setDashboardTodoFilter('alerts')"
                  class="px-3 py-1 rounded-lg transition-all ${currentDashboardTodoFilter === 'alerts' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'}"
                >
                  Alerts (${alerts.length})
                </button>
                <button
                  onclick="setDashboardTodoFilter('workflows')"
                  class="px-3 py-1 rounded-lg transition-all ${currentDashboardTodoFilter === 'workflows' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'}"
                >
                  Workflows (${workflows.length})
                </button>
              </div>
            </div>

            <!-- List of Dynamic Tasks & Approvals -->
            <div class="p-4 sm:p-5 space-y-3 bg-slate-50/50 min-h-[250px]">
              ${displayTodos.length === 0 ? `
                <div class="text-center py-12 space-y-2">
                  <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl font-bold">
                    ✓
                  </div>
                  <h4 class="font-bold text-slate-800 text-sm">All caught up!</h4>
                  <p class="text-xs text-slate-500 max-w-sm mx-auto">
                    There are no pending ${currentDashboardTodoFilter === 'all' ? 'actions' : currentDashboardTodoFilter} requiring attention for your persona right now.
                  </p>
                </div>
              ` : displayTodos.map(todo => `
                <div class="p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-xs transition-all space-y-2.5">
                  <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div class="flex items-center space-x-2">
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold border ${todo.badgeColor}">
                        ${todo.badge}
                      </span>
                      <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-semibold">
                        <i class="fa-solid ${todo.icon} mr-1 text-[10px]"></i>
                        ${todo.moduleName}
                      </span>
                      ${todo.priority === 'CRITICAL' ? `
                        <span class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 text-[10px] font-bold uppercase tracking-wider animate-pulse">
                          ● Critical
                        </span>
                      ` : ''}
                    </div>

                    <div class="flex items-center space-x-1.5 self-end sm:self-auto">
                      <button
                        onclick="dismissTodoItem('${todo.id}')"
                        class="text-slate-400 hover:text-slate-600 px-2 py-1 text-xs font-semibold rounded hover:bg-slate-100"
                        title="Dismiss / Acknowledge"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 class="font-bold text-slate-900 text-sm leading-snug">${todo.title}</h4>
                    <p class="text-xs text-slate-600 mt-0.5 font-medium">${todo.subtitle}</p>
                    <p class="text-[11px] text-slate-500 font-mono mt-1 bg-slate-50 p-2 rounded border border-slate-100">${todo.meta}</p>
                  </div>

                  <!-- Action Buttons on the Card -->
                  <div class="flex flex-wrap items-center justify-between pt-2 border-t border-slate-100 gap-2">
                    <span class="text-[10px] text-slate-400">
                      Target Role: <strong class="text-slate-600 font-bold">${currentRole}</strong>
                    </span>

                    <div class="flex items-center space-x-2">
                      ${todo.viewFn ? `
                        <button
                          onclick="${todo.viewFn}"
                          class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs border border-slate-200 transition-colors"
                        >
                          👁️ View Format
                        </button>
                      ` : ''}

                      <button
                        onclick="${todo.actionFn}"
                        class="px-4 py-1.5 rounded-lg text-xs font-bold shadow-xs transition-transform transform active:scale-95 ${todo.actionColor}"
                      >
                        ${todo.actionLabel}
                      </button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }"""

        content = content[:start_pos] + new_render_dashboard + '\n\n    ' + content[end_pos:]
        print("[OK] Replaced renderDashboard with comprehensive To-Do & Notification Hub")
    else:
        print("[ERROR] Could not find renderDashboard boundaries")
        return

    # Check syntax before saving
    temp_check_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\temp_check_app.js'
    script_start = content.find('<script>') + len('<script>')
    script_end = content.rfind('</script>')
    js_code = content[script_start:script_end]

    with open(temp_check_path, 'w', encoding='utf-8') as f:
        f.write(js_code)

    res = subprocess.run(['node', '--check', temp_check_path], capture_output=True, text=True)
    if res.returncode != 0:
        print("[FAIL] Syntax Error in updated client JS:")
        print(res.stderr)
        return
    else:
        print("[OK] Updated client JS passed syntax validation!")
        if os.path.exists(temp_check_path):
            os.remove(temp_check_path)

    # Write out updated app.html
    with open(app_html_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"[OK] Successfully saved updated app.html ({len(content)} bytes)")

if __name__ == '__main__':
    main()
