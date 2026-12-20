import os
import sys

def main():
    source_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    with open(source_path, 'r', encoding='utf-8') as f:
        code = f.read()

    start_marker = "function getPersonaTodoList(role) {"
    end_marker = "// =============================================================\n// QUOTATION APPROVAL MATRIX"

    idx_start = code.find(start_marker)
    idx_end = code.find(end_marker)

    if idx_start == -1 or idx_end == -1:
        print("[FAIL] Markers not found!")
        return

    new_todo_code = r"""function getPersonaTodoList(role) {
  const todos = [];

  // =========================================================================
  // 1. SALES & QUOTATIONS PIPELINE (STRICT ROLE TASK ISOLATION)
  // =========================================================================
  salesQuotations.forEach(q => {
    // 1A. PENDING_SALES_MANAGER_APPROVAL:
    // Strictly assigned to SALES_MANAGER (and MD for executive approval)
    if (q.status === 'PENDING_SALES_MANAGER_APPROVAL') {
      if (role === 'SALES_MANAGER' || role === 'MD') {
        todos.push({
          id: 'todo-q-appr-' + q.id,
          module: 'sales',
          moduleName: 'Sales & Quotations',
          category: 'approvals',
          icon: 'fa-file-invoice-dollar',
          badge: 'APPROVAL REQUIRED',
          badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
          priority: 'HIGH',
          title: (q.revisionCount > 0 ? 'Resubmitted Quotation (Rev ' + q.revisionCount + '): ' : 'Quotation Review & Approval: ') + q.quotationNumber,
          subtitle: 'Customer: ' + q.customerName + ' • Scope: ' + q.subject,
          meta: 'Grand Total: ₹' + q.grandTotal.toLocaleString('en-IN') + '.00 (Incl. 18% GST) • Evaluate margins and approve, revise or reject',
          hasApprovalTripleActions: true,
          quoteId: q.id,
          actionLabel: '✓ Approve Quotation',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "approveQuotationAsManager('" + q.id + "')",
          viewFn: "openQuotePrintPreview('" + q.id + "')",
        });
      }
      // Note: SALES_USER is not shown this task because approving quotations is the manager's task, not theirs.
    }

    // 1B. APPROVED -> SHARE WITH CUSTOMER IN MAIL:
    // Strictly assigned to SALES_USER (Sales Executive)
    if (q.status === 'APPROVED') {
      if (role === 'SALES_USER') {
        todos.push({
          id: 'todo-q-mail-' + q.id,
          module: 'sales',
          moduleName: 'Sales Execution',
          category: 'workflows',
          icon: 'fa-paper-plane',
          badge: 'EMAIL DISPATCH',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          priority: 'HIGH',
          title: 'Share Approved Quotation with Customer in Mail: ' + q.quotationNumber,
          subtitle: 'Customer: ' + q.customerName + ' (' + q.email + ')',
          meta: 'Approved by ' + (q.approvedBy || 'Sales Manager') + ' • Dispatch official quotation PDF via email',
          actionLabel: '📧 Share with Customer in Mail',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "openShareEmailModal('" + q.id + "')",
          viewFn: "openQuotePrintPreview('" + q.id + "')",
        });
      }
    }

    // 1C. SHARED_WITH_CUSTOMER -> CLIENT PO INTAKE OR REVISION:
    // Strictly assigned to SALES_USER (Sales Executive)
    if (q.status === 'SHARED_WITH_CUSTOMER') {
      if (role === 'SALES_USER') {
        todos.push({
          id: 'todo-q-client-po-' + q.id,
          module: 'sales',
          moduleName: 'Sales Execution',
          category: 'workflows',
          icon: 'fa-file-arrow-up',
          badge: 'CLIENT PO INTAKE',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'HIGH',
          title: 'Client Shared PO / Record PO & Attach File: ' + q.quotationNumber,
          subtitle: 'Customer: ' + q.customerName + ' • Emailed: ' + (q.emailDispatchedAt || 'Today'),
          meta: 'Customer confirmed? Record PO details & attach document • Or if client requested changes, record revision notes (becomes Version 2)',
          actionLabel: '📥 Client Shared PO & Attach File',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openRecordPOModal('" + q.id + "')",
          secondaryActionLabel: '🔄 Client Revision (V2)',
          secondaryActionColor: 'bg-amber-600 hover:bg-amber-700 text-white font-bold',
          secondaryActionFn: "openClientRevisionModal('" + q.id + "')",
        });
      }
    }

    // 1D. REVISION_REQUESTED -> EDIT & RESUBMIT:
    // Strictly assigned to SALES_USER (Sales Executive)
    if (q.status === 'REVISION_REQUESTED') {
      if (role === 'SALES_USER') {
        todos.push({
          id: 'todo-q-rev-' + q.id,
          module: 'sales',
          moduleName: 'Sales Execution',
          category: 'alerts',
          icon: 'fa-pen-to-square',
          badge: 'REVISION (V' + (q.version || 2) + ')',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
          priority: 'CRITICAL',
          title: 'Quotation Revision Needed: ' + q.quotationNumber,
          subtitle: 'Requested by ' + (q.revisionRequestedBy || 'Sales Manager') + ' • ' + q.customerName,
          meta: 'Notes from Approver: "' + (q.revisionNotes || 'Please review rates and BOM specifications.') + '"',
          actionLabel: '✏️ Edit & Resubmit Version ' + (q.version || 2),
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "openEditResubmitQuote('" + q.id + "')",
        });
      }
    }

    // 1E. CLIENT_PO_RECEIVED -> AUTO SALES ORDER GENERATION:
    // Strictly assigned to SALES_USER (Sales Executive)
    if (q.status === 'CLIENT_PO_RECEIVED') {
      if (role === 'SALES_USER') {
        todos.push({
          id: 'todo-q-auto-so-' + q.id,
          module: 'sales',
          moduleName: 'Sales Order Automation',
          category: 'workflows',
          icon: 'fa-bolt',
          badge: 'AUTO SO CREATION',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          priority: 'CRITICAL',
          title: '⚡ Auto-Generate Sales Order (Zero Manual Entry): ' + q.quotationNumber,
          subtitle: 'Customer PO: ' + (q.clientPo ? q.clientPo.poNumber : '') + ' • Attached: ' + (q.clientPo ? q.clientPo.attachedFileName : 'PO.pdf'),
          meta: 'Zero manual data entry! System auto-fetches customer info, Indian Bank Barur details, BOM items, and PO reference.',
          actionLabel: '⚡ Auto-Generate Sales Order',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "autoGenerateSalesOrder('" + q.id + "')",
        });
      }
    }
  });

  // =========================================================================
  // 2. SALES ORDERS WORKFLOW PIPELINE (STRICT ROLE TASK ISOLATION)
  // =========================================================================
  salesOrders.forEach(so => {
    // 2A. DRAFT_CHECKLIST_PENDING:
    // Strictly assigned to SALES_USER to verify Customer, Bank & GST Details
    if (so.status === 'DRAFT_CHECKLIST_PENDING') {
      if (role === 'SALES_USER') {
        todos.push({
          id: 'todo-so-chk-' + so.id,
          module: 'sales',
          moduleName: 'Sales Execution',
          category: 'approvals',
          icon: 'fa-list-check',
          badge: 'COMPLIANCE CHECKLIST',
          badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
          priority: 'HIGH',
          title: 'Verify Customer, Bank & GST Details: ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • PO Ref: ' + so.poNumber + ' (₹' + so.grandTotal.toLocaleString('en-IN') + ')',
          meta: 'Interactive check of Works Address, Indian Bank Barur (A/C: 6662833298), and 15-char GSTIN structure before Finance Approval.',
          actionLabel: '🔍 Check Details & Submit to Finance',
          actionColor: 'bg-amber-600 hover:bg-amber-700 text-white font-bold',
          actionFn: "openSOChecklistModal('" + so.id + "')",
        });
      }
    }

    // 2B. PENDING_FINANCE_APPROVAL:
    // Strictly assigned to FINANCE_USER (and MD for executive approval)
    if (so.status === 'PENDING_FINANCE_APPROVAL') {
      if (role === 'FINANCE_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-fin-' + so.id,
          module: 'accounts',
          moduleName: 'Finance Approval',
          category: 'approvals',
          icon: 'fa-stamp',
          badge: 'FINANCE SIGN-OFF',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'CRITICAL',
          title: 'Finance User Verification & Approval: ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • Value: ₹' + so.grandTotal.toLocaleString('en-IN') + ' • PO: ' + so.poNumber,
          meta: 'Customer details, Indian Bank A/C 6662833298, and GST validated. Attached: ' + so.attachedFileName + '. Finance sign-off required.',
          actionLabel: '✓ Finance Verify & Approve SO',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "approveSalesOrderByFinance('" + so.id + "')",
        });
      }
    }

    // 2C. ASSIGNED_TO_SALES_COORDINATOR:
    // Strictly assigned to SERVICE_COORDINATOR for stores requisition & scheduling
    if (so.status === 'ASSIGNED_TO_SALES_COORDINATOR' && (!so.coordinatorActions.materialRequisitionRaised || !so.coordinatorActions.productionScheduled)) {
      if (role === 'SERVICE_COORDINATOR') {
        todos.push({
          id: 'todo-so-coord-' + so.id,
          module: 'service',
          moduleName: 'Sales Coordinator Queue',
          category: 'workflows',
          icon: 'fa-dolly',
          badge: 'COORDINATOR DISPATCH',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          priority: 'HIGH',
          title: 'Sales Order Coordinator Processing: ' + so.soNumber + ' (' + so.customerName + ')',
          subtitle: 'Finance Approved by ' + (so.financeApprovedBy || 'Finance User') + ' • Order Value: ₹' + so.grandTotal.toLocaleString('en-IN'),
          meta: 'Attached PO: ' + so.attachedFileName + ' • Downstream actions: Trigger Stores Material Requisition or Schedule Production',
          actionLabel: '📦 Trigger Stores BOM Requisition',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "salesCoordinatorTriggerRequisition('" + so.id + "')",
          secondaryActionLabel: '🏭 Schedule Production',
          secondaryActionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          secondaryActionFn: "salesCoordinatorScheduleProduction('" + so.id + "')",
        });
      }
    }
  });

  // =========================================================================
  // 3. CRM & KYC COMPLIANCE (STRICT ROLE TASK ISOLATION)
  // =========================================================================
  // Strictly assigned to FINANCE_USER & ACCOUNTS_USER
  crmLeads.forEach(lead => {
    if (lead.status === 'Pending KYC') {
      if (role === 'FINANCE_USER' || role === 'ACCOUNTS_USER') {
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
          actionFn: "verifyLeadKyc('" + lead.id + "')",
        });
      }
    }
  });

  // =========================================================================
  // 4. INVENTORY & PURCHASING PIPELINE (STRICT ROLE TASK ISOLATION)
  // =========================================================================
  // 4A. Component low stock alert -> Strictly assigned to PURCHASE_USER to float RFQ
  inventoryItems.forEach(item => {
    if (item.qty <= item.reorder) {
      if (role === 'PURCHASE_USER') {
        todos.push({
          id: 'todo-inv-rfq-' + item.code,
          module: 'purchase',
          moduleName: 'Purchase & RFQs',
          category: 'alerts',
          icon: 'fa-triangle-exclamation',
          badge: 'LOW STOCK REORDER',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
          priority: 'CRITICAL',
          title: 'Float Purchase RFQ for Low Stock: ' + item.name,
          subtitle: 'Make: ' + item.make + ' • Model: ' + item.model + ' • SKU: ' + item.code,
          meta: 'Stock: ' + item.qty + ' ' + item.uom + ' (Min Reorder Level: ' + item.reorder + ' ' + item.uom + ') • Standard Rate: ₹' + item.rate.toLocaleString('en-IN'),
          actionLabel: '+ Float Purchase RFQ',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white',
          actionFn: "openCreatePRModal('" + item.code + "')",
        });
      }
    }
  });

  // 4B. Purchase Requisitions in RFQ_FLOATED -> Strictly assigned to PURCHASE_USER to sanction L1 PO
  purchaseRequisitions.forEach(pr => {
    if (pr.status === 'RFQ_FLOATED') {
      if (role === 'PURCHASE_USER' || role === 'MD') {
        todos.push({
          id: 'todo-pur-l1-' + pr.id,
          module: 'purchase',
          moduleName: 'Purchase & RFQs',
          category: 'approvals',
          icon: 'fa-scale-balanced',
          badge: 'L1 VENDOR SANCTION',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'HIGH',
          title: 'Sanction L1 Purchase Order for ' + pr.description,
          subtitle: 'L1 Vendor: ' + pr.l1Vendor + ' (₹' + pr.l1Rate.toLocaleString('en-IN') + ') vs L2: ' + pr.l2Vendor,
          meta: 'Requisition: ' + pr.prNo + ' • Qty: ' + pr.qty + ' ' + pr.uom + ' • Purpose: ' + pr.purpose,
          actionLabel: '✓ Sanction PO to L1 Vendor',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
          actionFn: "sanctionL1PO('" + pr.id + "')",
        });
      }
    }

    // 4C. Purchase Requisition in PO_SANCTIONED -> Strictly assigned to INVENTORY_USER (Stores In-charge) to inward goods (GRN)
    if (pr.status === 'PO_SANCTIONED') {
      if (role === 'INVENTORY_USER') {
        todos.push({
          id: 'todo-grn-' + pr.id,
          module: 'inventory',
          moduleName: 'Stores & Inward GRN',
          category: 'workflows',
          icon: 'fa-truck-ramp-box',
          badge: 'GOODS INWARD (GRN)',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          priority: 'HIGH',
          title: 'Inward Delivery Challan & Quality GRN: ' + pr.sanctionedPO,
          subtitle: 'Supplier: ' + pr.l1Vendor + ' • ' + pr.description,
          meta: 'Quantity: ' + pr.qty + ' ' + pr.uom + ' • Verify DC and increment Component Master Stock',
          actionLabel: '📦 Inward Goods (GRN)',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white',
          actionFn: "inwardPRGoods('" + pr.id + "')",
        });
      }
    }
  });

  // =========================================================================
  // 5. FIELD SERVICE SOP: TRAVEL, SAFETY, EXPENSES & BILLING (STRICT ROLE TASK ISOLATION)
  // =========================================================================
  // 5A. Travel & Stay Sanction:
  // - Domestic Travel -> Strictly assigned to SERVICE_COORDINATOR
  // - International Travel -> Strictly assigned to MD
  travelRequests.forEach(trv => {
    if (trv.status !== 'TICKETS_ISSUED') {
      if (trv.scope === 'INTERNATIONAL') {
        if (role === 'MD') {
          todos.push({
            id: 'todo-trv-' + trv.id,
            module: 'service',
            moduleName: 'Field Service SOP',
            category: 'approvals',
            icon: 'fa-plane-departure',
            badge: 'EXECUTIVE TRAVEL SANCTION',
            badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
            priority: 'CRITICAL',
            title: 'Executive International Travel Sanction: ' + trv.reqNo + ' (' + trv.city + ')',
            subtitle: 'Customer: ' + trv.customer + ' • Scope: ' + trv.scope + ' • Mode: ' + trv.mode,
            meta: 'Window: ' + trv.dates + ' • Engineers: ' + trv.passengers + ' • Status: ' + trv.status,
            actionLabel: '✓ Sanction & Issue Tickets',
            actionColor: 'bg-rose-600 hover:bg-rose-700 text-white font-bold',
            actionFn: "issueTravelTickets('" + trv.id + "')",
          });
        }
      } else {
        if (role === 'SERVICE_COORDINATOR') {
          todos.push({
            id: 'todo-trv-' + trv.id,
            module: 'service',
            moduleName: 'Field Service SOP',
            category: 'approvals',
            icon: 'fa-plane-departure',
            badge: 'TRAVEL & STAY APPROVAL',
            badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
            priority: 'HIGH',
            title: 'Travel & Stay Sanction: ' + trv.reqNo + ' (' + trv.customer + ')',
            subtitle: 'Destination: ' + trv.city + ' • Mode: ' + trv.mode + ' • Hotel: ' + trv.hotel,
            meta: 'Window: ' + trv.dates + ' • Engineers: ' + trv.passengers + ' • Status: ' + trv.status,
            actionLabel: '✓ Sanction & Issue Tickets',
            actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
            actionFn: "issueTravelTickets('" + trv.id + "')",
          });
        }
      }
    }
  });

  // 5B. Confirmed Travel Manifest -> Strictly assigned to MAINTENANCE_USER (Field Engineer)
  travelRequests.forEach(trv => {
    if (trv.status === 'TICKETS_ISSUED' && role === 'MAINTENANCE_USER') {
      todos.push({
        id: 'todo-trv-eng-' + trv.id,
        module: 'service',
        moduleName: 'Field Engineer Travel',
        category: 'workflows',
        icon: 'fa-ticket',
        badge: 'CONFIRMED ITINERARY',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        priority: 'NORMAL',
        title: 'Confirmed Site Travel Itinerary: ' + trv.city + ' (' + trv.customer + ')',
        subtitle: 'Mode: ' + trv.mode + ' • Hotel: ' + trv.hotel,
        meta: 'Travel Window: ' + trv.dates + ' • Team: ' + trv.passengers + ' • Carry PPE Safety Kit',
        actionLabel: 'View Site Schedule',
        actionColor: 'bg-slate-700 hover:bg-slate-800 text-white',
        actionFn: "navigate('service')",
      });
    }
  });

  // 5C. Field Service Expenses Tiered Approvals:
  expenseClaims.forEach(exp => {
    // Tier-2: Coordinator Audit -> Strictly assigned to SERVICE_COORDINATOR
    if (exp.status === 'SUBMITTED' && role === 'SERVICE_COORDINATOR') {
      todos.push({
        id: 'todo-exp-coord-' + exp.id,
        module: 'service',
        moduleName: 'Field Service SOP',
        category: 'approvals',
        icon: 'fa-receipt',
        badge: 'TIER-2 COORDINATOR AUDIT',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
        priority: 'HIGH',
        title: 'Audit Field Service Expense Claim: ' + exp.claimNo,
        subtitle: 'Payee: ' + exp.engineer + ' • Ticket: ' + exp.ticket,
        meta: 'Total Claimed: ₹' + exp.grandTotal.toLocaleString('en-IN') + '.00 (DA ₹' + exp.daTotal + ' + Bills ₹' + exp.billsTotal + ') • Verify against bills & SOP ceiling',
        actionLabel: '✓ Coordinator Audit & Pass',
        actionColor: 'bg-blue-600 hover:bg-blue-700 text-white',
        actionFn: "approveExpenseTierFromTodo('" + exp.id + "', 'COORDINATOR_APPROVED')",
      });
    }

    // Tier-3: MD Executive Sanction (> ₹15,000 ceiling) -> Strictly assigned to MD
    if (exp.status === 'COORDINATOR_APPROVED' && exp.grandTotal > 15000 && role === 'MD') {
      todos.push({
        id: 'todo-exp-md-' + exp.id,
        module: 'service',
        moduleName: 'Field Service SOP',
        category: 'approvals',
        icon: 'fa-stamp',
        badge: 'TIER-3 MD SANCTION (> ₹15k)',
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        priority: 'CRITICAL',
        title: 'Executive Sanction: High-Value Expense ' + exp.claimNo,
        subtitle: 'Payee: ' + exp.engineer + ' • Ticket: ' + exp.ticket,
        meta: 'Sanction Amount: ₹' + exp.grandTotal.toLocaleString('en-IN') + '.00 (Exceeds ₹15,000 SOP budget ceiling) • Coordinator Approved',
        actionLabel: '✓ MD Sanction & Release',
        actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
        actionFn: "approveExpenseTierFromTodo('" + exp.id + "', 'MD_SANCTIONED')",
      });
    }

    // Tier-4: Finance / Accounts Disbursement -> Strictly assigned to FINANCE_USER & ACCOUNTS_USER
    const readyForDisbursement = exp.status === 'MD_SANCTIONED' || (exp.status === 'COORDINATOR_APPROVED' && exp.grandTotal <= 15000);
    if (readyForDisbursement && (role === 'FINANCE_USER' || role === 'ACCOUNTS_USER')) {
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
        meta: 'Approved: ₹' + exp.grandTotal.toLocaleString('en-IN') + '.00 • Release payment via Indian Bank Barur (A/C: 6662833298)',
        actionLabel: '💳 Disburse Payment (Release UTR)',
        actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
        actionFn: "disburseExpenseFromTodo('" + exp.id + "')",
      });
    }
  });

  // 5D. Site Arrival Protocol & Safety Check-in -> Strictly assigned to MAINTENANCE_USER (Field Engineer on-site)
  if (role === 'MAINTENANCE_USER') {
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
      actionLabel: '📸 Upload Site Safety & Photo',
      actionColor: 'bg-amber-600 hover:bg-amber-700 text-white font-bold',
      actionFn: "openCreateSafetyModal()",
    });
  }

  // 5E. Completed Service Tickets Ready for Invoicing -> Strictly assigned to ACCOUNTS_USER (Tally Invoicing)
  serviceTickets.forEach(t => {
    if (t.status === 'SERVICE_COMPLETED_SSR_APPROVED' && !t.invoiceGenerated) {
      if (role === 'ACCOUNTS_USER') {
        todos.push({
          id: 'todo-srv-inv-' + t.id,
          module: 'accounts',
          moduleName: 'Tally Accounts (F8)',
          category: 'workflows',
          icon: 'fa-file-invoice',
          badge: 'GENERATE TAX INVOICE',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          priority: 'HIGH',
          title: 'Generate GST Tax Invoice (F8) for Completed Visit: ' + t.ticketNo,
          subtitle: 'Customer: ' + t.customer + ' • ' + t.scope,
          meta: 'Service: ₹' + t.serviceCharge.toLocaleString('en-IN') + ' + Spares: ₹' + t.sparePartCost.toLocaleString('en-IN') + ' = Total: ₹' + t.totalBilling.toLocaleString('en-IN') + ' (Incl. GST)',
          actionLabel: '💳 Generate F8 Invoice in Accounts',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "generateF8InvoiceFromTicket('" + t.id + "')",
        });
      }
    }
  });

  return todos.filter(t => !dismissedTodoIds.includes(t.id));
}
"""

    code = code[:idx_start] + new_todo_code + "\n" + code[idx_end:]
    print("[OK] Replaced getPersonaTodoList with strict role-isolated task allocation!")

    with open(source_path, 'w', encoding='utf-8') as f:
        f.write(code)

if __name__ == '__main__':
    main()
