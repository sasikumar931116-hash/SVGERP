import os
import re

def update_app_html():
    path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\app.html'
    with open(path, 'r', encoding='utf-8') as f:
        html = f.read()

    target = '<option value="FINANCE_USER">Srinivasan R (Finance & KYC Head)</option>'
    replacement = '<option value="FINANCE_USER">Srinivasan R (Finance & KYC Head)</option>\n            <option value="LOGISTICS_USER">Murugan V (Logistics & Transporter Desk)</option>'

    if target in html and 'LOGISTICS_USER' not in html:
        html = html.replace(target, replacement, 1)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(html)
        print("[OK] Added LOGISTICS_USER option to app.html!")
    else:
        print("[SKIP] app.html already has LOGISTICS_USER or target not found.")

def update_client_app():
    path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
    with open(path, 'r', encoding='utf-8') as f:
        code = f.read()

    # 1. Update ROLE_PERMISSIONS
    old_role_block = """const ROLE_PERMISSIONS = {
  MD: ['dashboard', 'crm', 'sales', 'purchase', 'inventory', 'service', 'accounts', 'print_formats'],
  SALES_USER: ['dashboard', 'crm', 'sales', 'print_formats'],
  SALES_MANAGER: ['dashboard', 'crm', 'sales', 'print_formats'],
  MAINTENANCE_USER: ['dashboard', 'service', 'print_formats'],
  SERVICE_COORDINATOR: ['dashboard', 'service', 'print_formats'],
  PURCHASE_USER: ['dashboard', 'purchase', 'inventory', 'print_formats'],
  INVENTORY_USER: ['dashboard', 'inventory', 'print_formats'],
  ACCOUNTS_USER: ['dashboard', 'accounts', 'service', 'print_formats'],
  FINANCE_USER: ['dashboard', 'accounts', 'crm', 'print_formats'],
};"""

    new_role_block = """const ROLE_PERMISSIONS = {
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
};"""

    if old_role_block in code:
        code = code.replace(old_role_block, new_role_block, 1)
        print("[OK] Updated ROLE_PERMISSIONS with LOGISTICS_USER and cross-functional access!")

    # 2. Add new modal states
    old_state_block = """let isSOChecklistModalOpen = false;
let soChecklistTargetSOId = null;
let activeSalesSubTab = 'quotations'; // 'quotations' | 'orders' | 'logs'"""

    new_state_block = """let isSOChecklistModalOpen = false;
let soChecklistTargetSOId = null;
let activeSalesSubTab = 'quotations'; // 'quotations' | 'orders' | 'logs'

// Coordinator, Accounts, Stores & Logistics Lifecycle Modals
let isPIModalOpen = false;
let piTargetSOId = null;
let isSharePIModalOpen = false;
let sharePITargetSOId = null;
let isPaymentModalOpen = false;
let paymentTargetSOId = null;
let isTaxInvoiceModalOpen = false;
let taxInvoiceTargetSOId = null;
let isMaterialCheckModalOpen = false;
let materialCheckTargetSOId = null;
let isDRModalOpen = false;
let drTargetSOId = null;
let isLogisticsModalOpen = false;
let logisticsTargetSOId = null;
let attachedLRFileName = 'LR_VRL_LOGISTICS_88410.pdf';
let attachedLRFileSize = '185 KB';
let isShareDispatchModalOpen = false;
let shareDispatchTargetSOId = null;"""

    if old_state_block in code:
        code = code.replace(old_state_block, new_state_block, 1)
        print("[OK] Added new modal states for PI, Tax Invoice, Material Check, DR, and Logistics!")

    with open(path, 'w', encoding='utf-8') as f:
        f.write(code)

if __name__ == '__main__':
    update_app_html()
    update_client_app()
