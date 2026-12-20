# ELECTCARE SOLUTIONS — ENTERPRISE ERP
## Additions: Geolocation & Photos, Tally-Grade Accounts & Strict RBAC

---

### 1. Field Service Visit: GPS Geolocation & Photo Verification

Engineers executing field visits can now record tamper-proof site verification details directly into the **Site Service Report (SSR / MOM)**:

#### Capabilities:
- **GPS Coordinates Stamping:**
  - One-click **"📍 Capture Site GPS"** using browser `navigator.geolocation` with high accuracy mode.
  - Automatically captures `latitude`, `longitude`, `accuracyMeters`, reverse-geocoded location name, and timestamp.
  - Direct clickable link: *"View on Google Maps ↗"* for customer audit.
- **Categorized Photo Upload & Evidence Gallery:**
  - `PANEL_NAMEPLATE`: Verifies serial number and rating plate on-site.
  - `BEFORE_WORK`: Initial state before maintenance.
  - `WORK_IN_PROGRESS`: Control panel wiring, PLC communication cable setup, VFD parameter screens.
  - `AFTER_WORK`: Completed installation on full load trial.
  - `DEFECT_COMPONENT`: Obsolete or damaged parts.
  - `THERMAL_SCAN`: Thermal camera inspection images.
- **Printed Document Replica:**
  - Added dedicated **"🛰️ Site Geolocation & Photo Evidence"** section to the printable [Site Service Report Document](file:///C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/apps/web/src/components/service/site-service-report-document.tsx).

---

### 2. Tally-Grade Accounts & Financial Management Module (`/accounts`)

A complete double-entry accounting engine modeled directly after **TallyPrime / Tally.ERP 9**:

#### Core Features:
1. **Tally Voucher Entry Engine (F4 – F9):**
   - **F4: Contra Voucher:** Cash-to-bank deposits, cash withdrawals, and inter-bank transfers.
   - **F5: Payment Voucher:** Vendor remittances (Schneider Electric, L&T), factory rent, staff salaries, travel expenses.
   - **F6: Receipt Voucher:** Customer payments against Proforma & Tax Invoices with UTR reference.
   - **F7: Journal Voucher:** Adjustments, depreciation, and provisioning entries.
   - **F8: Sales Voucher:** Panel sales & on-site service revenue (linked to Invoices with 18% GST).
   - **F9: Purchase Voucher:** Raw material purchases (Switchgear, copper busbars) with Input Tax Credit (ITC).
   - **Dual-Entry Imbalance Guard:** Real-time visual validator ensuring $\sum \text{Debit} == \sum \text{Credit}$ before voucher acceptance.

2. **Full Financial Reporting Suite:**
   - **Day Book:** Chronological voucher journal with date filters and line item breakdown.
   - **Ledger Vouchers (Account Drill-Down):** Running balance calculation for any chosen ledger (Indian Bank, Davangere Sugar, Schneider Electric, Duties & Taxes).
   - **Trial Balance:** Standard Tally format with debit and credit balance equation verification.
   - **Trading and Profit & Loss A/c:**
     - Operating Revenue (Panel Sales + Service Income)
     - Less: Direct Material & Freight Costs
     - **Gross Profit (42.4%)**
     - Less: Indirect Overheads (Salaries, Rent, Travel)
     - **Net Profit**
   - **Balance Sheet (T-Format):**
     - Capital Account + Reserves & Surplus + Creditors + GST Output
     - strictly equals Fixed Assets + Bank/Cash + Debtors + Inventory + Input ITC!
   - **GST Tax Center:** GSTR-1 Outward liability vs GSTR-2B/3B Input ITC reconciliation.
   - **Outstanding Bills (Aging):** Receivables and Payables aging (0-30 days, 31-60 days, >60 days).

---

### 3. Strict Role-Based Access Control (RBAC)

Per user instruction: *"Based on the user logins, the modules should be shown. No non-respective modules should be visible for that any user."*

#### Authorized Modules Matrix:

| Role | Persona Name | Visible Sidebar Modules | Hidden Modules |
| :--- | :--- | :--- | :--- |
| **MD** | Venugopal S | **ALL (11 Modules)** | None (Full Executive Access) |
| **SALES_USER** | Suresh Kumar | Dashboard, Tasks, CRM, Sales, Print Formats | Purchase, Inventory, Manufacturing, Service, Accounts, Settings |
| **SALES_MANAGER** | Anandhan P | Dashboard, Tasks, CRM, Sales, Print Formats | Purchase, Inventory, Manufacturing, Service, Accounts, Settings |
| **SALES_COORDINATOR**| Priya R | Dashboard, Tasks, Sales, Service, Print Formats | CRM, Purchase, Inventory, Accounts, Settings |
| **SERVICE_COORDINATOR**| Sangeetha M | Dashboard, Tasks, Service, Print Formats | CRM, Sales, Purchase, Inventory, Accounts, Settings |
| **SERVICE_MANAGER** | Karthikeyan M | Dashboard, Tasks, Service, Print Formats | CRM, Sales, Purchase, Inventory, Accounts, Settings |
| **MAINTENANCE_USER** | T. Shanmugam | Dashboard, Tasks, Service (Visits, SSR, GPS), Print Formats | CRM, Sales, Purchase, Inventory, Accounts, Settings |
| **PURCHASE_USER** | Prakash S | Dashboard, Tasks, Purchase, Inventory, Print Formats | CRM, Sales, Service, Accounts, Settings |
| **PURCHASE_MANAGER**| Venkatesh R | Dashboard, Tasks, Purchase, Inventory, Print Formats | CRM, Sales, Service, Accounts, Settings |
| **INVENTORY_USER** | Store In-charge | Dashboard, Tasks, Inventory, Print Formats | CRM, Sales, Purchase, Service, Accounts, Settings |
| **ACCOUNTS_USER** | Deepa Sundaram | Dashboard, Tasks, Accounts (Tally), Service (Billing), Print Formats | CRM, Sales, Purchase, Inventory, Manufacturing, Settings |
| **FINANCE_USER** | Srinivasan R | Dashboard, Tasks, Accounts (Tally), CRM (KYC Verification), Print Formats | Purchase, Inventory, Manufacturing, Service, Settings |

#### Enforcement Mechanisms:
1. **Dynamic Navigation Filtering:** In [`apps/web/src/components/layout/sidebar.tsx`](file:///C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/apps/web/src/components/layout/sidebar.tsx), modules are filtered through `canAccess(moduleId)`. Non-respective modules are not rendered in the DOM.
2. **Interactive Header Switcher:** In [`apps/web/src/components/layout/header.tsx`](file:///C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/apps/web/src/components/layout/header.tsx), stakeholders can instantly test logging in as any role via the dropdown.
3. **Route Security Guard:** Built [`RoleGuard`](file:///C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/apps/web/src/components/auth/role-guard.tsx) protecting all module pages from direct URL navigation.
