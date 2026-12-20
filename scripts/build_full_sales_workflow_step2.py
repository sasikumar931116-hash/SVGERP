import os
import re
import subprocess
import sys

def main():
    source_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    with open(source_path, 'r', encoding='utf-8') as f:
        code = f.read()

    # =========================================================================
    # 1. UPDATE getPersonaTodoList TO INCLUDE SALES ORDER & EMAIL WORKFLOW
    # =========================================================================
    # Locate the start of Sales Quotations in getPersonaTodoList
    old_todo_quote_pattern = r'  // 1\. Sales & Quotations Approvals, Revisions & Notifications[\s\S]*?  // 2\. CRM & KYC Compliance'
    
    new_todo_block = """  // 1. Sales & Quotations Approvals, Revisions & Notifications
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

  // 2. CRM & KYC Compliance"""

    code = re.sub(old_todo_quote_pattern, new_todo_block, code, count=1)
    print("[OK] Updated getPersonaTodoList with all 8 workflow stages!")

    with open(source_path, 'w', encoding='utf-8') as f:
        f.write(code)

if __name__ == '__main__':
    main()
