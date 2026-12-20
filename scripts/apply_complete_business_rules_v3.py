# scripts/apply_complete_business_rules_v3.py
import sys

client_js_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
with open(client_js_path, 'r', encoding='utf-8') as f:
    code = f.read()

print("Initial code length:", len(code))

# =========================================================================
# 1. Update To-Do list generator in getPersonaTodoList
# =========================================================================
# In getPersonaTodoList:
# Replace role === 'SERVICE_COORDINATOR' with (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR')
# Update quotation revision badge
# Add MATERIAL_IN_TRANSIT and MATERIAL_PURCHASE_INDENT_RAISED to-dos

# 1A. Revision Requested To-Do badge & version label
old_todo_rev = '''    // 1D. REVISION_REQUESTED -> EDIT & RESUBMIT:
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
    }'''

new_todo_rev = '''    // 1D. REVISION_REQUESTED -> EDIT & RESUBMIT:
    // Strictly assigned to SALES_USER (Sales Executive)
    if (q.status === 'REVISION_REQUESTED') {
      if (role === 'SALES_USER') {
        const isClientRev = (q.version && q.version > 1) || (q.revisionRequestedBy && q.revisionRequestedBy.includes('Client'));
        todos.push({
          id: 'todo-q-rev-' + q.id,
          module: 'sales',
          moduleName: 'Sales Execution',
          category: 'alerts',
          icon: 'fa-pen-to-square',
          badge: isClientRev ? ('CLIENT REVISION (V' + q.version + ')') : 'MANAGER REVISION (V1 DRAFT)',
          badgeColor: isClientRev ? 'bg-amber-100 text-amber-900 border-amber-300' : 'bg-blue-100 text-blue-900 border-blue-300',
          priority: 'CRITICAL',
          title: 'Quotation Revision Needed: ' + q.quotationNumber + (isClientRev ? (' (Version ' + q.version + ')') : ''),
          subtitle: 'Requested by ' + (q.revisionRequestedBy || 'Sales Manager') + ' • ' + q.customerName,
          meta: 'Notes: "' + (q.revisionNotes || 'Please review rates and BOM specifications.') + '"',
          actionLabel: isClientRev ? ('✏️ Edit & Resubmit Version ' + q.version) : '✏️ Edit & Resubmit to Manager',
          actionColor: 'bg-blue-600 hover:bg-blue-700 text-white font-bold',
          actionFn: "openEditResubmitQuote('" + q.id + "')",
        });
      }
    }'''

if old_todo_rev in code:
    code = code.replace(old_todo_rev, new_todo_rev, 1)
    print("[OK] Updated quotation revision To-Do logic!")
else:
    print("[FAIL] old_todo_rev not found")
    sys.exit(1)

# 1B. Material check and coordination To-Dos
old_mat_todos = '''    // Stage 9: MATERIAL_CHECK_PENDING -> Strictly for INVENTORY_USER to inspect and confirm materials ready in warehouse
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
    }'''

new_mat_todos = '''    // Stage 9A: MATERIAL_CHECK_PENDING -> Strictly for INVENTORY_USER to inspect & choose from 3 options
    if (so.status === 'MATERIAL_CHECK_PENDING') {
      if (role === 'INVENTORY_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-inv-verify-' + so.id,
          module: 'inventory',
          moduleName: 'Warehouse Inspection',
          category: 'approvals',
          icon: 'fa-dolly',
          badge: 'STORES INSPECTION (3 OPTIONS)',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
          priority: 'CRITICAL',
          title: 'Verify BOM Material Availability & Staging: ' + so.soNumber,
          subtitle: 'Item: ' + (so.items[0] ? so.items[0].description : '') + ' • Customer: ' + so.customerName,
          meta: 'Select option: 1) Material Available in Bay 2, 2) In Transit (already purchased), or 3) Need to Purchase (raise indent).',
          actionLabel: '📦 Material Check (3 Options)',
          actionColor: 'bg-orange-600 hover:bg-orange-700 text-white font-bold',
          actionFn: "openMaterialCheckModal('" + so.id + "')",
        });
      }
    }

    // Stage 9B: MATERIAL_IN_TRANSIT -> Strictly for INVENTORY_USER: Inward into stock upon arrival and notify coordinator
    if (so.status === 'MATERIAL_IN_TRANSIT') {
      if (role === 'INVENTORY_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-transit-' + so.id,
          module: 'inventory',
          moduleName: 'Stores Goods Inward',
          category: 'approvals',
          icon: 'fa-truck-fast',
          badge: 'IN-TRANSIT STOCK RECEIPT',
          badgeColor: 'bg-sky-100 text-sky-900 border-sky-300',
          priority: 'CRITICAL',
          title: '📦 In-Transit Consignment Awaiting Stores Inward: ' + so.soNumber,
          subtitle: 'Carrier: ' + (so.materialAvailability ? so.materialAvailability.carrier : 'VRL Logistics') + ' • Tracking Ref: ' + (so.materialAvailability ? so.materialAvailability.trackingRef : '') + ' • Expected: ' + (so.materialAvailability ? so.materialAvailability.expectedDate : ''),
          meta: 'Material already purchased and in transit. Once shipment arrives at Hosur Works stores, inward stock and notify Sales Coordinator.',
          actionLabel: '📥 Inward Stock & Notify Coordinator',
          actionColor: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold',
          actionFn: "inventoryReceiveTransitStock('" + so.id + "')",
        });
      }
    }

    // Stage 9C: MATERIAL_PURCHASE_INDENT_RAISED -> Strictly for PURCHASE_USER: Procure required items
    if (so.status === 'MATERIAL_PURCHASE_INDENT_RAISED') {
      if (role === 'PURCHASE_USER' || role === 'MD') {
        todos.push({
          id: 'todo-so-indent-' + so.id,
          module: 'purchase',
          moduleName: 'Purchase Indent Fulfillment',
          category: 'approvals',
          icon: 'fa-cart-shopping',
          badge: 'PURCHASE INDENT',
          badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
          priority: 'CRITICAL',
          title: '⚡ Purchase Indent ' + (so.materialAvailability ? so.materialAvailability.indentNo : '') + ' for ' + so.soNumber,
          subtitle: 'Customer: ' + so.customerName + ' • Required: ' + (so.materialAvailability ? so.materialAvailability.item : 'Components'),
          meta: 'Stores created indent for missing components. Float RFQ, sanction PO, and arrange delivery to Stores.',
          actionLabel: '✓ Sanction PO & Order to Stores',
          actionColor: 'bg-purple-600 hover:bg-purple-700 text-white font-bold',
          actionFn: "purchaseUserFulfillIndent('" + so.id + "')",
        });
      }
    }

    // Stage 10: MATERIAL_AVAILABLE_FOR_DISPATCH -> Strictly for SALES_COORDINATOR to create Dispatch Request
    if (so.status === 'MATERIAL_AVAILABLE_FOR_DISPATCH' && !so.dispatchRequest) {
      if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR' || role === 'MD') {
        todos.push({
          id: 'todo-so-dr-create-' + so.id,
          module: 'sales',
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
    }'''

if old_mat_todos in code:
    code = code.replace(old_mat_todos, new_mat_todos, 1)
    print("[OK] Replaced material check To-Do items with 3-option workflows!")
else:
    print("[FAIL] old_mat_todos not found")
    sys.exit(1)

# 1C. Replace remaining Coordinator checks in getPersonaTodoList
code = code.replace("if (role === 'SERVICE_COORDINATOR' || role === 'MD')", "if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR' || role === 'MD')")
code = code.replace("if (role === 'SERVICE_COORDINATOR')", "if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR')")
code = code.replace("if (role === 'SERVICE_COORDINATOR' || role === 'ACCOUNTS_USER')", "if (role === 'SALES_COORDINATOR' || role === 'SERVICE_COORDINATOR' || role === 'ACCOUNTS_USER')")

print("[OK] Updated all coordinator role checks in getPersonaTodoList!")

with open(client_js_path, 'w', encoding='utf-8') as f:
    f.write(code)

print("[STAGE 4 COMPLETE]")
