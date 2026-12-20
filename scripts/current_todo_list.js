function getPersonaTodoList(role) {
  const todos = [];

  // 1. Sales & Quotations Approvals, Revisions & Notifications
  salesQuotations.forEach(q => {
    // A. Pending Sales Manager / MD Approval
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
          title: (q.revisionCount > 0 ? 'Resubmitted Quotation (Rev ' + q.revisionCount + '): ' : 'Quotation Review & Approval: ') + q.quotationNumber,
          subtitle: 'Customer: ' + q.customerName + ' • Scope: ' + q.subject,
          meta: 'Grand Total: ₹' + q.grandTotal.toLocaleString('en-IN') + '.00 (Incl. 18% GST) • Approve, Revise or Reject',
          hasApprovalTripleActions: true,
          quoteId: q.id,
          actionLabel: '✓ Approve Quotation',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
          actionFn: "approveQuotationAsManager('" + q.id + "')",
          viewFn: "openQuotePrintPreview('" + q.id + "')",
        });
      } else if (role === 'SALES_USER') {
        todos.push({
          id: 'todo-q-wait-' + q.id,
          module: 'sales',
          moduleName: 'Sales & Quotations',
          category: 'workflows',
          icon: 'fa-clock',
          badge: 'UNDER REVIEW',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          priority: 'NORMAL',
          title: 'Quotation Queued for Manager Review: ' + q.quotationNumber,
          subtitle: 'Customer: ' + q.customerName + ' • Value: ₹' + q.grandTotal.toLocaleString('en-IN'),
          meta: 'Dispatched for sign-off by Anandhan P (Sales Manager) / Venugopal S (MD)',
          actionLabel: 'View Quotation',
          actionColor: 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300',
          actionFn: "openQuotePrintPreview('" + q.id + "')",
        });
      }
    }

    // B. Approved by Sales Manager -> Next Stage: Share with Customer in Mail!
    if (q.status === 'APPROVED') {
      if (role === 'SALES_USER' || role === 'SALES_MANAGER' || role === 'MD') {
        todos.push({
          id: 'todo-q-mail-' + q.id,
          module: 'sales',
          moduleName: 'Sales & Quotations',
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

    // C. Shared with Customer -> Awaiting Client PO or Client Revision Request
    if (q.status === 'SHARED_WITH_CUSTOMER') {
      if (role === 'SALES_USER' || role === 'SALES_MANAGER' || role === 'MD') {
        todos.push({
          id: 'todo-q-client-po-' + q.id,
          module: 'sales',
          moduleName: 'Sales & Quotations',
          category: 'workflows',
          icon: 'fa-file-arrow-up',
          badge: 'CLIENT PO INTAKE',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'HIGH',
          title: 'Client Shared PO / Record PO & Attach File: ' + q.quotationNumber,
          subtitle: 'Customer: ' + q.customerName + ' • Emailed: ' + (q.emailDispatchedAt || 'Today'),
          meta: 'Customer confirmed? Record PO details & attach document • Or if client asked changes, record revision notes (becomes Version 2)',
          actionLabel: '📥 Client Shared PO & Attach File',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openRecordPOModal('" + q.id + "')",
          secondaryActionLabel: '🔄 Client Revision (V2)',
          secondaryActionColor: 'bg-amber-600 hover:bg-amber-700 text-white font-bold',
          secondaryActionFn: "openClientRevisionModal('" + q.id + "')",
        });
      }
    }

    // D. Revision Requested (by Manager or Client) -> Action for Sales User!
    if (q.status === 'REVISION_REQUESTED') {
      if (role === 'SALES_USER' || role === 'SALES_MANAGER' || role === 'MD') {
        todos.push({
          id: 'todo-q-rev-' + q.id,
          module: 'sales',
          moduleName: 'Sales & Quotations',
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

    // E. Client PO Received & Attached -> Zero-Manual-Entry Auto Sales Order Creation!
    if (q.status === 'CLIENT_PO_RECEIVED') {
      if (role === 'SALES_USER' || role === 'SALES_MANAGER' || role === 'MD') {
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

  // 1.1 Sales Orders Workflow Pipeline (Compliance Checklist, Finance Approval, Coordinator Hand-off)
  salesOrders.forEach(so => {
    // Stage A: Draft Sales Order awaiting Customer, Bank, and GST Details Verification
    if (so.status === 'DRAFT_CHECKLIST_PENDING') {
      if (role === 'SALES_USER' || role === 'SALES_MANAGER' || role === 'MD' || role === 'FINANCE_USER') {
        todos.push({
          id: 'todo-so-chk-' + so.id,
          module: 'sales',
          moduleName: 'Sales Orders (SO)',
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

    // Stage B: Pending Finance User Verification & Approval
    if (so.status === 'PENDING_FINANCE_APPROVAL') {
      if (role === 'FINANCE_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-fin-' + so.id,
          module: 'sales',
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

    // Stage C: Approved by Finance User -> Received by Sales Coordinator for Further Processing
    if (so.status === 'ASSIGNED_TO_SALES_COORDINATOR') {
      if (role === 'SERVICE_COORDINATOR' || role === 'MD' || role === 'SALES_MANAGER') {
        todos.push({
          id: 'todo-so-coord-' + so.id,
          module: 'sales',
          moduleName: 'Sales Coordinator Queue',
          category: 'workflows',
          icon: 'fa-dolly',
          badge: 'COORDINATOR DISPATCH',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          priority: 'HIGH',
          title: 'Received by Sales Coordinator: ' + so.soNumber + ' (' + so.customerName + ')',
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
          actionFn: "verifyLeadKyc('" + lead.id + "')",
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
          meta: 'Current Stock: ' + item.qty + ' ' + item.uom + ' (Min Reorder Level: ' + item.reorder + ' ' + item.uom + ') • Standard Rate: ₹' + item.rate.toLocaleString('en-IN'),
          actionLabel: '+ Raise Purchase RFQ',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white',
          actionFn: "openCreatePRModal('" + item.code + "')",
        });
      }
    }
  });

  // 4. Purchase Requisitions & L1 PO Sanctions
  purchaseRequisitions.forEach(pr => {
    if (pr.status === 'RFQ_FLOATED' && (role === 'PURCHASE_USER' || role === 'MD')) {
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
    if (pr.status === 'PO_SANCTIONED' && (role === 'INVENTORY_USER' || role === 'PURCHASE_USER')) {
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
  });

  // 5. SOP Field Service: Travel & Accommodation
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
        title: 'Travel & Stay Sanction: ' + trv.reqNo + ' (' + trv.scope + ')',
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

  // 6. SOP Field Service: Expense Claims (4-Tier Gate)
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
  });

  // 7. Site Arrival Protocol & Safety Check-in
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
      actionFn: "openCreateSafetyModal()",
    });
  }

  // 8. Completed Service Tickets Ready for Invoicing
  serviceTickets.forEach(t => {
    if (t.status === 'SERVICE_COMPLETED_SSR_APPROVED' && !t.invoiceGenerated && (role === 'ACCOUNTS_USER' || role === 'FINANCE_USER' || role === 'MD')) {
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
        actionColor: 'bg-purple-600 hover:bg-purple-700 text-white',
        actionFn: "generateF8InvoiceFromTicket('" + t.id + "')",
      });
    }
  });

  return todos.filter(t => !dismissedTodoIds.includes(t.id));
}

