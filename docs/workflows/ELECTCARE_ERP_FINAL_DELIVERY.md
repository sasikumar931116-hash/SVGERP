# ELECTCARE SOLUTIONS — COMPLETE ENTERPRISE ERP
## Full Delivery Report & System Architecture Manual

---

### Executive Summary

The complete, customized, industrial-grade **Enterprise ERP** for **FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED** (formerly SVG Electric & Control Products — [svgelectric.com](https://svgelectric.com)) has been architected and developed in the ordered sequence requested:
1. **CRM & Lead-to-Opportunity Management**
2. **Sales & 2-Page Quotation Engineering (Drive PDF Format)**
3. **Purchase Lifecycle (14-Stage L1/L2/L3 Auto-Ranking & PO Format)**
4. **Inventory & Warehouse Stores (Stock Allocation & GRN QC)**
5. **Field Service & Post-Sales Maintenance (Flow 2 & Flow 3, Site Service Report MOM Format, Proforma & Tax Invoices)**

---

### Corporate Identity & Headquarters Information

All document headers, letterheads, declarations, and tax engines are calibrated with Electcare's official credentials:
- **Company Name:** FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED *(Formerly SVG Electric & Control Products)*
- **Registered Address:** `# 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Dharmapuri District / Krishnagiri region, Tamil Nadu - 635201, India`
- **Works Address:** `Door No.: 5/191/23A, Plot No.136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur - 635126. Krishnagiri District, Tamil Nadu`
- **CEO / Managing Director:** Venugopal S
- **Phone Numbers:** `+91 88707 19804` / `+91 63827 92780`
- **Email:** `venugopal@svgelectric.com` / `svgelectric@gmail.com`
- **Website:** [www.svgelectric.com](https://www.svgelectric.com)
- **GSTIN:** `33AAGCF3971J1ZH` | **PAN:** `AAGCF3971J` | **CIN:** `U31909TZ2024PTC033481`
- **Primary Bank Account:** Indian Bank, Barur Branch, A/C: `6662833298`, IFSC: `IDIB000B012`
- **Company Motto:** *"Service is our business | Perfection is our goal | Satisfaction is our guarantee..!"*

---

### The 5 Core Modules — End-to-End Implementation

```mermaid
flowchart TD
    CRM["1. CRM & KYC<br/>Leads & Opportunities<br/>Enquiry Types (Service / Panel / Spares)"] --> Sales["2. Sales & Estimation<br/>Quotation Generation<br/>Manager Approval & Client PO<br/>Internal Work Orders (IWO)"]
    Sales --> Purchase["3. Purchase (14-Stage)<br/>Material Requisition<br/>Supplier RFQs & L1/L2/L3 Analysis<br/>MD Approval & Purchase Order"]
    Purchase --> Inventory["4. Inventory & Stores<br/>Stock Check & Allocation<br/>GRN Inward QC & Rejection<br/>Double-Entry Stock Ledger"]
    Inventory --> Service["5. Field Service & MOM<br/>Flow 2 (Tax Invoice Path)<br/>Flow 3 (Proforma Invoice Path)<br/>Site Service Report & Payment"]
```

---

### 1. CRM Module (`/crm`)
- **Lead Capture & Qualification:** Fast-entry modal with auto-formatting for 10-digit mobile numbers, uppercase email sanitization, and requirement summaries.
- **Enquiry Type Routing:**
  - `Maintenance & Service`
  - `New Panel Manufacturing` (PCC, MCC, APFC, VFD, AMF, Solar)
  - `Spares Supply`
- **Customer Finance Verification (KYC):**
  - Verification of 15-character GSTIN, auto-derived 10-character PAN, Bank Account (9-18 digits), and 11-character IFSC (5th digit 0).
  - Finance User verification stamp required before Internal Work Orders are dispatched.

---

### 2. Sales & Quotations Module (`/sales`)
- **Quotation Builder:** Line items with HSN/SAC code, quantity, unit rate, automatic CGST 9% + SGST 9% (or IGST 18%), and submittals.
- **Service & Sales Manager Approvals:** Quotation approval workflow with revision tracking.
- **Client Approval & Finance Check:** Automatically triggers notification to Finance User upon client approval.
- **Internal Work Order (IWO) Generator:**
  - Flexible, non-mandatory technical fields.
  - Generates dual path: **Tax Invoice Flow (Flow 2)** vs **Proforma Invoice Flow (Flow 3)**.
- **Pixel-Perfect Printable Quotation:** Matches `QUOTATION FORMAT.pdf` with corporate letterhead, itemized tables, commercial terms, and CEO signature block.

---

### 3. Purchase Module (`/purchase`)
- **14-Stage Industrial Procurement Workflow:**
  1. Material Requisition (MR) generation
  2. Supplier discovery & KYC registration
  3. RFQ transmission to multiple suppliers
  4. Vendor Quotation entry (Rate, Discount, Freight, Taxes)
  5. **Automated L1 / L2 / L3 Quotation Analysis:** Compares total landed costs and highlights L1 lowest bidder.
  6. Purchase Manager review & recommendation
  7. **Managing Director (MD) Final Approval**
  8. Purchase Order (PO) creation
  9. PO Issuance to vendor
  10. Proforma Invoice entry (if advance required)
  11. Advance payment release
  12. Material dispatch tracking & LR recording
  13. Inward Goods Receipt Note (GRN) with QC inspection
  14. Final Tax Invoice settlement
- **Pixel-Perfect Printable Purchase Order:** Matches `PURCHASE ORDER FORMAT.pdf`.

---

### 4. Inventory & Stores Module (`/inventory`)
- **10-Field Industrial Component Master:**
  `Item Code`, `Category Group`, `Material Type`, `Make` (Schneider, L&T, Siemens, ABB, Omron), `Model Code`, `Rating / Specification`, `UOM`, `HSN Code`, `List Price`, `Standard Discount %`.
- **Multi-Warehouse Architecture:**
  - `WH-RM`: Raw Material Store (Barur Main Works)
  - `WH-WIP`: Assembly & Wiring Floor
  - `WH-FG`: Finished Goods Yard
- **Material Requirement Stock Check:**
  - If stock available $\rightarrow$ **Allocate & Prepare Material** for shop floor / site.
  - If stock insufficient $\rightarrow$ **Auto-Generate Purchase Requisition** to Purchase User.
- **GRN Inward Inspection & QC:**
  - Rejection logging with mandatory defect reasons.
  - Double-entry stock ledgers tracking balance quantities and valuation.

---

### 5. Field Service & Post-Sales Maintenance (`/service`)
Strictly adheres to user's uploaded workflow diagrams:

#### Path 2: Tax Invoice Path (Standard / Direct Service)
```
Internal Work Order (IWO)
  └──> Service Coordinator reviews
        └──> Requests Service Manager to arrange visit
              └──> Service Manager allocates Maintenance User (Engineer)
                    └──> Site Visit Execution
                          └──> Site Service Report (SSR) / MOM filled
                                └──> Service Manager reviews & signs off
                                      └──> Accounts User issues Tax Invoice
                                            └──> Service Coordinator sends SSR + Invoice to Client
                                                  └──> Accounts User confirms final payment (PAID)
```

#### Path 3: Proforma Invoice Path (Advance Payment / Spares)
```
Internal Work Order (IWO)
  └──> Service Coordinator reviews
        └──> Requests Accounts User to prepare Proforma Invoice
              └──> Accounts User creates & issues Proforma Invoice
                    └──> Client pays advance remittance
                          └──> Accounts User records payment entry (UTR confirmed)
                                └──> Maintenance Visit unlocked!
                                      └──> Service Manager allocates Maintenance User
                                            └──> Site Visit & SSR / MOM completed
                                                  └──> Service Manager signs off
                                                        └──> Final Tax Invoice issued & sent to Client
```

---

### All 5 Official Printable Formats from Google Drive

Accessible directly at `/print-formats` and in each module:
1. **Quotation Format (`QUOTATION FORMAT.pdf`)**
   - Letterhead, 2-page structure, HSN table, terms & conditions, CEO signature block.
2. **Purchase Order Format (`PURCHASE ORDER FORMAT.pdf`)**
   - Supplier details, dispatch terms, itemized specs, 3-tier approvals (Prepared, Verified, Approved).
3. **Site Service Report / MOM (`SERVICE REPORT FORMAT.pdf`)**
   - Ticket No, Date, PO Ref, Call Type (Chargeable/Non-Chargeable), Work Type (Commissioning/AMC/Service/Breakdown).
   - Control System checkboxes (MCC, AMF, IMCC, APFC, PLC/DCS, DC DRIVE, VFD, PCC, SOLAR).
   - System specs (Drive Model, PLC Model, Sr. No, Machine Details).
   - Problems, Work Done, Work Conclusion, Daily In/Out log, Recommendations, and Dual Signatures.
4. **Proforma Invoice Format (`PROFORMA INVOICE FORMAT.pdf`)**
   - Advance billing, HSN summary, CGST 9% + SGST 9%, bank details (Indian Bank), declaration.
5. **Tax Invoice Format (`INVOICE FORMAT.pdf`)**
   - Original for recipient, e-Way bill, LR No, Vehicle No, HSN tax table, prepared/verified/signatory boxes.

---

### Universal Real-Time To-Do Dashboard (`/`)

The Dashboard To-Do List provides role-tailored action items with 1-click execution:
- **Managing Director (MD):** Approve L1 Purchase Quotation Analysis, high-discount quotations.
- **Service Manager:** Approve Quotations (Service), Allocate Engineers, Review & Sign SSRs.
- **Sales User:** Qualify Leads, Prepare Quotations, Follow up with Clients.
- **Finance User:** Verify Bank & GST KYC before Internal Work Orders.
- **Inventory User:** Check Material Availability, Allocate Stock, Inward GRN QC.
- **Purchase User:** Send RFQs, Compare Quotations, Issue POs.
- **Maintenance User:** Execute Site Visits, Record In/Out times, Submit SSR / MOM.
- **Accounts User:** Issue Proforma Invoices, Record Client Payments, Issue Tax Invoices.
