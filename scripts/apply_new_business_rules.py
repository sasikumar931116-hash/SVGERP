# scripts/apply_new_business_rules.py
import sys
import re

print("--- 1. UPDATING server/app.html ---")
app_html_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\app.html'
with open(app_html_path, 'r', encoding='utf-8') as f:
    app_html = f.read()

# Update option value and label in app.html
app_html = app_html.replace(
    '<option value="SERVICE_COORDINATOR">Karthikeyan M (Service Coordinator)</option>',
    '<option value="SALES_COORDINATOR">Karthikeyan M (Sales Coordinator)</option>'
)

with open(app_html_path, 'w', encoding='utf-8') as f:
    f.write(app_html)
print("[OK] app.html updated with SALES_COORDINATOR option!")

print("\n--- 2. UPDATING server/client_app.js ---")
client_js_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
with open(client_js_path, 'r', encoding='utf-8') as f:
    code = f.read()

# -----------------------------------------------------------------
# A. ROLE_PERMISSIONS: Add SALES_COORDINATOR and give SALES_USER & SALES_MANAGER inventory access
# -----------------------------------------------------------------
role_perm_target = '''const ROLE_PERMISSIONS = {
  MD: ['dashboard', 'crm', 'sales', 'purchase', 'inventory', 'service', 'accounts', 'print_formats'],
  SALES_USER: ['dashboard', 'crm', 'sales', 'print_formats'],
  SALES_MANAGER: ['dashboard', 'crm', 'sales', 'print_formats'],
  MAINTENANCE_USER: ['dashboard', 'service', 'print_formats'],
  SERVICE_COORDINATOR: ['dashboard', 'sales', 'service', 'inventory', 'print_formats'],
  PURCHASE_USER: ['dashboard', 'purchase', 'inventory', 'print_formats'],
  INVENTORY_USER: ['dashboard', 'inventory', 'service', 'print_formats'],
  ACCOUNTS_USER: ['dashboard', 'accounts', 'sales', 'service', 'print_formats'],
  FINANCE_USER: ['dashboard', 'accounts', 'crm', 'sales', 'print_formats'],
  LOGISTICS_USER: ['dashboard', 'sales', 'service', 'inventory', 'print_formats'],
};'''

role_perm_replacement = '''const ROLE_PERMISSIONS = {
  MD: ['dashboard', 'crm', 'sales', 'purchase', 'inventory', 'service', 'accounts', 'print_formats'],
  SALES_USER: ['dashboard', 'crm', 'sales', 'inventory', 'print_formats'],
  SALES_MANAGER: ['dashboard', 'crm', 'sales', 'inventory', 'print_formats'],
  MAINTENANCE_USER: ['dashboard', 'service', 'print_formats'],
  SALES_COORDINATOR: ['dashboard', 'sales', 'service', 'inventory', 'crm', 'print_formats'],
  SERVICE_COORDINATOR: ['dashboard', 'sales', 'service', 'inventory', 'crm', 'print_formats'],
  PURCHASE_USER: ['dashboard', 'purchase', 'inventory', 'print_formats'],
  INVENTORY_USER: ['dashboard', 'inventory', 'service', 'print_formats'],
  ACCOUNTS_USER: ['dashboard', 'accounts', 'sales', 'service', 'print_formats'],
  FINANCE_USER: ['dashboard', 'accounts', 'crm', 'sales', 'print_formats'],
  LOGISTICS_USER: ['dashboard', 'sales', 'service', 'inventory', 'print_formats'],
};'''

if role_perm_target in code:
    code = code.replace(role_perm_target, role_perm_replacement, 1)
    print("[OK] ROLE_PERMISSIONS updated with inventory for Sales roles and SALES_COORDINATOR!")
else:
    print("[FAIL] role_perm_target not found")
    sys.exit(1)

# -----------------------------------------------------------------
# B. Filter state variables & Sales Coordinator role unification
# -----------------------------------------------------------------
# Add new state variables for CRM filter and search
state_target = '''let activeSalesSubTab = 'quotations'; // 'quotations' | 'orders' | 'logs'''
state_replacement = '''let activeSalesSubTab = 'quotations'; // 'quotations' | 'orders' | 'pos' | 'invoices' | 'logs'
let crmLeadSearchQuery = '';
let crmLeadStatusFilter = 'all'; // 'all' | 'Pending KYC' | 'KYC Verified'
let salesQuoteSearchQuery = '';
let salesQuoteStatusFilter = 'all'; // 'all' | 'PENDING_SALES_MANAGER_APPROVAL' | 'APPROVED' | 'SHARED_WITH_CUSTOMER' | 'CLIENT_PO_RECEIVED' | 'REVISION_REQUESTED'
let salesOrderSearchQuery = '';'''

if state_target in code:
    code = code.replace(state_target, state_replacement, 1)
    print("[OK] Added search and subtab state variables!")
else:
    print("[FAIL] state_target not found")
    sys.exit(1)

with open(client_js_path, 'w', encoding='utf-8') as f:
    f.write(code)

print("[STAGE 1 COMPLETE]")
