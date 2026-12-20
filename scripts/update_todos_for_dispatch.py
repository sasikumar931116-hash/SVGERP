import os
import sys

def main():
    path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    with open(path, 'r', encoding='utf-8') as f:
        code = f.read()

    start_marker = "  // =========================================================================\n  // 2. SALES ORDERS WORKFLOW PIPELINE (STRICT ROLE TASK ISOLATION)\n  // ========================================================================="
    end_marker = "  // =========================================================================\n  // 3. CRM & KYC COMPLIANCE (STRICT ROLE TASK ISOLATION)\n  // ========================================================================="

    idx_start = code.find(start_marker)
    idx_end = code.find(end_marker)

    if idx_start == -1 or idx_end == -1:
        print("[FAIL] Markers not found in client_app.js!")
        return

    new_so_todo_block = r"""  // =========================================================================
  // 2. SALES ORDERS WORKFLOW PIPELINE (STRICT ROLE TASK ISOLATION)
  // =========================================================================
  salesOrders.forEach(so => {
    // Stage 1: DRAFT_CHECKLIST_PENDING -> Strictly for SALES_USER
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

    // Stage 2: PENDING_FINANCE_APPROVAL -> Strictly for FINANCE_USER (and MD)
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

    // Stage 3: ASSIGNED_TO_SALES_COORDINATOR -> Strictly for SERVICE_COORDINATOR to verify order & notify accounts
    if (so.status === 'ASSIGNED_TO_SALES_COORDINATOR' && !so.coordinatorVerified) {
      if (role === 'SERVICE_COORDINATOR' || role === 'MD') {
        todos.push({
          id: 'todo-so-coord-verify-' + so.id,
          module: 'sales',
          moduleName: 'Coordinator Verification',
          category: 'approvals',
          icon: 'fa-clipboard-check',
          badge: 'COORDINATOR VERIFICATION',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          priority: 'HIGH',
          title: 'Verify Sales Order & Notify Accounts: ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • PO Ref: ' + so.poNumber,
          meta: 'Finance approved by ' + (so.financeApprovedBy || 'Finance User') + ' • Verify BOM & delivery specifications to notify Accounts for Proforma Invoice.',
          actionLabel: '✓ Verify SO & Notify Accounts',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "coordinatorVerifySalesOrder('" + so.id + "')",
        });
      }
    }

    // Stage 4: SO_VERIFIED_BY_COORDINATOR -> Strictly for ACCOUNTS_USER to prepare Proforma Invoice (PI)
    if (so.status === 'SO_VERIFIED_BY_COORDINATOR' && !so.proformaInvoice) {
      if (role === 'ACCOUNTS_USER') {
        todos.push({
          id: 'todo-so-pi-prep-' + so.id,
          module: 'accounts',
          moduleName: 'Tally Accounts (PI)',
          category: 'workflows',
          icon: 'fa-file-invoice',
          badge: 'PREPARE PROFORMA INVOICE',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
          priority: 'HIGH',
          title: 'Prepare Proforma Invoice: ' + so.soNumber + ' (' + so.customerName + ')',
          subtitle: 'Verified by Sales Coordinator (' + (so.coordinatorVerifiedBy || 'Coordinator') + ') • Total Value: ₹' + so.grandTotal.toLocaleString('en-IN'),
          meta: 'Prepare official PI with payment terms (30% advance) & Indian Bank Barur remittance details.',
          actionLabel: '📄 Prepare Proforma Invoice',
          actionColor: 'bg-amber-600 hover:bg-amber-700 text-white font-bold',
          actionFn: "openCreatePIModal('" + so.id + "')",
        });
      }
    }

    // Stage 5: PROFORMA_INVOICE_GENERATED -> Strictly for SERVICE_COORDINATOR to share with customer via mail
    if (so.status === 'PROFORMA_INVOICE_GENERATED' && !so.piSharedWithCustomer) {
      if (role === 'SERVICE_COORDINATOR') {
        todos.push({
          id: 'todo-so-pi-share-' + so.id,
          module: 'sales',
          moduleName: 'Coordinator Dispatch',
          category: 'workflows',
          icon: 'fa-paper-plane',
          badge: 'SHARE PROFORMA INVOICE',
          badgeColor: 'bg-sky-100 text-sky-900 border-sky-300',
          priority: 'HIGH',
          title: 'Share Proforma Invoice with Customer in Mail: ' + (so.proformaInvoice ? so.proformaInvoice.piNumber : so.soNumber),
          subtitle: 'Customer: ' + so.customerName + ' (' + so.email + ') • Value: ₹' + so.grandTotal.toLocaleString('en-IN'),
          meta: 'PI generated by Accounts. E-mail official PI document to customer with Indian Bank Barur remittance instructions.',
          actionLabel: '📧 Share PI in Mail',
          actionColor: 'bg-sky-600 hover:bg-sky-700 text-white font-bold',
          actionFn: "openSharePIModal('" + so.id + "')",
        });
      }
    }

    // Stage 6: PI_SHARED_WITH_CUSTOMER -> For SERVICE_COORDINATOR & ACCOUNTS_USER to confirm payment received
    if (so.status === 'PI_SHARED_WITH_CUSTOMER' && !so.payment) {
      if (role === 'SERVICE_COORDINATOR' || role === 'ACCOUNTS_USER') {
        todos.push({
          id: 'todo-so-pay-confirm-' + so.id,
          module: 'accounts',
          moduleName: 'Payment Intake',
          category: 'workflows',
          icon: 'fa-hand-holding-dollar',
          badge: 'CONFIRM PAYMENT',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          priority: 'HIGH',
          title: 'Confirm Payment Received: ' + so.soNumber + ' (' + so.customerName + ')',
          subtitle: 'Awaiting customer remittance against PI: ' + (so.proformaInvoice ? so.proformaInvoice.piNumber : ''),
          meta: 'Client shared UTR reference? Enter UTR number and confirm remittance into Indian Bank Barur (A/C: 6662833298).',
          actionLabel: '💳 Confirm Payment Received',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openConfirmPaymentModal('" + so.id + "')",
        });
      }
    }

    // Stage 7: PAYMENT_CONFIRMED -> Strictly for ACCOUNTS_USER to create GST Tax Invoice
    if (so.status === 'PAYMENT_CONFIRMED' && !so.taxInvoice) {
      if (role === 'ACCOUNTS_USER') {
        todos.push({
          id: 'todo-so-tax-inv-' + so.id,
          module: 'accounts',
          moduleName: 'Tally Invoicing (F8)',
          category: 'approvals',
          icon: 'fa-file-invoice-dollar',
          badge: 'GENERATE TAX INVOICE',
          badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
          priority: 'CRITICAL',
          title: 'Generate GST Tax Invoice: ' + so.soNumber + ' (' + so.customerName + ')',
          subtitle: 'Payment Confirmed: ₹' + (so.payment ? so.payment.amount.toLocaleString('en-IN') : so.grandTotal.toLocaleString('en-IN')) + ' (UTR #' + (so.payment ? so.payment.utrNumber : '') + ')',
          meta: 'Issue official GST Tax Invoice with 18% GST (CGST 9% + SGST 9%) and post F8 Sales Register Voucher in Tally.',
          actionLabel: '🧾 Generate GST Tax Invoice',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "openCreateTaxInvoiceModal('" + so.id + "')",
        });
      }
    }

    // Stage 8: TAX_INVOICE_GENERATED -> Strictly for SERVICE_COORDINATOR to coordinate material check with Stores
    if (so.status === 'TAX_INVOICE_GENERATED' && !so.materialAvailability) {
      if (role === 'SERVICE_COORDINATOR') {
        todos.push({
          id: 'todo-so-mat-check-' + so.id,
          module: 'inventory',
          moduleName: 'Stores Coordination',
          category: 'workflows',
          icon: 'fa-boxes-packing',
          badge: 'CHECK MATERIAL AVAILABILITY',
          badgeColor: 'bg-indigo-100 text-indigo-900 border-indigo-300',
          priority: 'HIGH',
          title: 'Coordinate Material Availability with Stores: ' + so.soNumber,
          subtitle: 'Tax Invoice: ' + (so.taxInvoice ? so.taxInvoice.invoiceNumber : '') + ' • Customer: ' + so.customerName,
          meta: 'Tax Invoice generated. Coordinate with Store In-charge to verify panel assembly completion, wiring and staging.',
          actionLabel: '📦 Check Material Availability',
          actionColor: 'bg-indigo-600 hover:bg-indigo-700 text-white font-bold',
          actionFn: "coordinatorRequestMaterialCheck('" + so.id + "')",
        });
      }
    }

    // Stage 9: MATERIAL_CHECK_PENDING -> Strictly for INVENTORY_USER to inspect and confirm materials ready in warehouse
    if (so.status === 'MATERIAL_CHECK_PENDING') {
      if (role === 'INVENTORY_USER') {
        todos.push({
          id: 'todo-so-inv-verify-' + so.id,
          module: 'inventory',
          moduleName: 'Warehouse Inspection',
          category: 'approvals',
          icon: 'fa-dolly',
          badge: 'STORES INSPECTION',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
          priority: 'CRITICAL',
          title: 'Verify BOM Material Availability & Staging: ' + so.soNumber,
          subtitle: 'Consignment: ' + so.items[0].description + ' • Customer: ' + so.customerName,
          meta: 'Inspect physical panel fabrication, busbar assembly and wooden crate packing. Confirm readiness for dispatch.',
          actionLabel: '✓ Confirm Materials Available',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "inventoryConfirmMaterialAvailability('" + so.id + "')",
        });
      }
    }

    // Stage 10: MATERIAL_AVAILABLE_FOR_DISPATCH -> Strictly for SERVICE_COORDINATOR to create Dispatch Request
    if (so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH' && !so.dispatchRequest) {
      if (role === 'SERVICE_COORDINATOR') {
        todos.push({
          id: 'todo-so-dr-create-' + so.id,
          module: 'service',
          moduleName: 'Dispatch Coordination',
          category: 'workflows',
          icon: 'fa-truck-fast',
          badge: 'CREATE DISPATCH REQUEST',
          badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
          priority: 'CRITICAL',
          title: 'Create Dispatch Request & Route to Logistics: ' + so.soNumber,
          subtitle: 'Staged at ' + (so.materialAvailability ? so.materialAvailability.location : 'Finished Goods Bay') + ' • Destination: ' + so.shippingAddress,
          meta: 'Materials verified by Stores. Generate Dispatch Request (DR) with package dimensions & route to Logistics Desk.',
          actionLabel: '🚚 Create Dispatch Request',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "openCreateDRModal('" + so.id + "')",
        });
      }
    }

    // Stage 11: DISPATCH_REQUESTED -> Strictly for LOGISTICS_USER to arrange transporter & submit LR document
    if (so.status === 'DISPATCH_REQUESTED' && !so.logisticsDispatch) {
      if (role === 'LOGISTICS_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-logistics-' + so.id,
          module: 'inventory',
          moduleName: 'Logistics & Transport Desk',
          category: 'workflows',
          icon: 'fa-truck-front',
          badge: 'LOGISTICS & LR DOCUMENT',
          badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
          priority: 'CRITICAL',
          title: 'Arrange Transporter & Upload LR Document: ' + (so.dispatchRequest ? so.dispatchRequest.drNumber : so.soNumber),
          subtitle: 'Customer: ' + so.customerName + ' • Packages: ' + (so.dispatchRequest ? so.dispatchRequest.packages : '1 Crate'),
          meta: 'Book truck/transporter, generate Lorry Receipt (LR) & E-Way Bill, attach scanned LR PDF, and hand over to Sales Coordinator.',
          actionLabel: '🚛 Submit Dispatch Details & LR',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "openLogisticsDispatchModal('" + so.id + "')",
        });
      }
    }

    // Stage 12: DISPATCHED_PENDING_CLIENT_INTIMATION -> Strictly for SERVICE_COORDINATOR to email tracking details to customer
    if (so.status === 'DISPATCHED_PENDING_CLIENT_INTIMATION' && !so.dispatchSharedWithCustomer) {
      if (role === 'SERVICE_COORDINATOR') {
        todos.push({
          id: 'todo-so-disp-mail-' + so.id,
          module: 'sales',
          moduleName: 'Customer Tracking Intimation',
          category: 'workflows',
          icon: 'fa-paper-plane',
          badge: 'SHARE DISPATCH WITH CLIENT',
          badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
          priority: 'CRITICAL',
          title: 'Share Dispatch Details & LR with Customer in Mail: ' + so.soNumber,
          subtitle: 'Transporter: ' + (so.logisticsDispatch ? so.logisticsDispatch.transporter : '') + ' (Truck: ' + (so.logisticsDispatch ? so.logisticsDispatch.vehicleNo : '') + ')',
          meta: 'LR document & Tax Invoice attached. Dispatch email to customer (' + so.email + ') with driver mobile & delivery window.',
          actionLabel: '📧 Share Dispatch & LR in Mail',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "openShareDispatchModal('" + so.id + "')",
        });
      }
    }
  });
"""

    code = code[:idx_start] + new_so_todo_block + "\n" + code[idx_end:]
    print("[OK] Replaced salesOrders to-do block with all industrial dispatch stages!")

    with open(path, 'w', encoding='utf-8') as f:
        f.write(code)

if __name__ == '__main__':
    main()
