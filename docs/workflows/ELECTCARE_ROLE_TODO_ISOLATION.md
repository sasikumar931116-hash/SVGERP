# FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED
## Strict Role-Based Approval Buttons & Dashboard To-Do Task Isolation Specification

> [!IMPORTANT]
> **Strict Non-Leaking Task & Approval Isolation Rule:**
> In accordance with your explicit requirements:
> 1. **Quotation Approvals (`[✓ Approve]`, `[⚠️ Revise]`, `[✕ Reject]`):** Must be enabled and actionable **STRICTLY for Sales Manager (`SALES_MANAGER`)** and Managing Director (`MD`). When logged in as `SALES_USER` (Sales Executive), approval buttons are hidden/disabled and displayed as informational status `Awaiting Manager Approval`.
> 2. **Account, Bank & GST Compliance Verification (`openSOChecklistModal`):** Must be viewable and actionable **STRICTLY for Finance User (`FINANCE_USER`)** and Managing Director (`MD`). Full editable inputs are provided for all fields (Customer KYC, Shipping/Billing Address, Client PO, Remittance Bank, GSTIN, and Attached Document).
> 3. **Quotation Versioning Rule:** If revisions are requested internally by the Sales Manager, it does **NOT** increment version (remains Version 1 draft). Only once shared with the customer via email, if revisions are requested, does it advance to Version 2 (`-V2`), then `V3`, `V4`, etc.
> 4. **Inventory Material Check (3 Options):**
>    - **Option A (Material Available):** Direct progression to Dispatch Request by Sales Coordinator.
>    - **Option B (In Transit):** Material already purchased and in transit; Inventory User To-Do tracks stores inward upon arrival.
>    - **Option C (Need to Purchase):** Generates Purchase Indent `IND-2026-XXXX`; Purchase User To-Do triggers RFQ/PO sanction.
> 5. **Role Terminology:** Standardized strictly as **Sales Coordinator** (`SALES_COORDINATOR`).
> 6. **Lists & Registers Provisions for Sales Roles:** Sales Manager and Sales User have full access to view Leads, Quotations, Sales Orders, Client POs Register, Commercial Invoices & Dispatches Register, and Inventory Stock Master.

---

## 1. Strict Role-by-Role Task & Approval Ownership Matrix

```mermaid
flowchart TD
    subgraph Sales Execution
        SU["Suresh Kumar<br/>(SALES_USER)"] -->|Owns Only| SU_T["📧 Share Approved Quote in Mail<br/>📥 Intake Client PO & Attach File<br/>✏️ Edit & Resubmit Quote (V1 / V2+)<br/>⚡ Auto-Generate Sales Order"]
    end

    subgraph Sales Management
        SM["Anandhan P<br/>(SALES_MANAGER)"] -->|Owns Only| SM_T["✓ Approve Quotation<br/>⚠️ Request Manager Revision (Stays V1)<br/>✕ Reject Quotation (with Reason)"]
    end

    subgraph Finance & Compliance
        FU["Srinivasan R<br/>(FINANCE_USER)"] -->|Owns Only| FU_T["🔍 Edit & Verify Customer KYC & Works Site<br/>🏦 Edit & Verify Indian Bank Barur (A/C: 6662833298)<br/>📋 Edit & Verify 15-char GSTIN & Attached PO<br/>✓ Finance Sign-off & Approve SO"]
    end

    subgraph Stores & Procurement
        IU["Store In-charge<br/>(INVENTORY_USER)"] -->|Owns Only| IU_T["📦 Material Check: Available / In Transit / Purchase<br/>📥 Inward In-Transit Consignments upon Delivery"]
        PU["Prakash S<br/>(PURCHASE_USER)"] -->|Owns Only| PU_T["🛒 Fulfill Purchase Indents (IND-2026-XXXX)<br/>⚡ Float RFQs & Sanction L1 POs"]
    end

    subgraph Order Fulfillment
        SC["Karthikeyan M<br/>(SALES_COORDINATOR)"] -->|Owns Only| SC_T["✓ Verify SO & Notify Accounts<br/>📧 Share PI via Mail to Client<br/>💳 Confirm Payment Receipt with Accounts<br/>📦 Request Stores Staging Inspection<br/>🚚 Create Dispatch Request (DR)<br/>📧 Email Dispatch & LR to Client"]
        AU["Deepa Sundaram<br/>(ACCOUNTS_USER)"] -->|Owns Only| AU_T["📄 Prepare Proforma Invoice (PI)<br/>💳 Confirm Payment & Post F6 Receipt<br/>🧾 Issue Official GST Tax Invoice (F8)"]
        LU["Murugan V<br/>(LOGISTICS_USER)"] -->|Owns Only| LU_T["🚛 Book VRL Truck & Vehicle TN 70 AZ 4591<br/>📋 Driver Contact & E-Way Bill Entry<br/>📎 Upload & Hand Over Lorry Receipt (LR)"]
    end

    classDef sales fill:#f0fdf4,stroke:#16a34a,stroke-width:2px;
    classDef mgr fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef fin fill:#eff6ff,stroke:#2563eb,stroke-width:2px;
    classDef coord fill:#faf5ff,stroke:#9333ea,stroke-width:2px;
    classDef stores fill:#fff7ed,stroke:#ea580c,stroke-width:2px;

    class SU,SU_T sales;
    class SM,SM_T mgr;
    class FU,FU_T fin;
    class IU,IU_T,PU,PU_T stores;
    class SC,SC_T,AU,AU_T,LU,LU_T coord;
```

---

## 2. Granular Persona Audit Table

| Persona / User | Permitted Actions & Visible To-Dos | Strictly Hidden & Disabled |
|:---|:---|:---|
| **Suresh Kumar**<br/>*(Sales Executive - `SALES_USER`)* | • Create & edit draft quotations<br/>• Email approved quotation to customer<br/>• Record Client PO and attach PDF<br/>• Edit & resubmit Revision (V1 draft or V2+)<br/>• Auto-generate Sales Order (zero manual entry)<br/>• **Full View Access:** Leads List, Quotations, Sales Orders, Client POs Register, Invoices & Dispatches Register, Inventory Stock Master | ❌ **Quotation Approvals (`[Approve]`, `[Revise]`, `[Reject]`)** - Only manager can approve<br/>❌ **Verify Acc, Bank & GST Details** - Only Finance User verifies<br/>❌ **Finance Sign-off**<br/>❌ **Accounts Invoicing (PI, Tax Inv)**<br/>❌ **Stores / Logistics Booking** |
| **Anandhan P**<br/>*(Sales Manager - `SALES_MANAGER`)* | • Review quotation margins and pricing<br/>• **`[✓ Approve]` Quotation**<br/>• **`[⚠️ Revise]` Quotation (Internal Revision Notes - Preserves V1)**<br/>• **`[✕ Reject]` Quotation (with Mandatory Reason)**<br/>• **Full View Access:** Leads List, Quotations, Sales Orders, Client POs Register, Invoices & Dispatches Register, Inventory Stock Master | ❌ Drafting or emailing quotes to clients<br/>❌ Client PO recording<br/>❌ Sales Order compliance checking<br/>❌ Finance approvals<br/>❌ Dispatch & logistics |
| **Srinivasan R**<br/>*(Finance User - `FINANCE_USER`)* | • **Edit & Verify Customer KYC & delivery location**<br/>• **Edit & Verify Indian Bank Barur details (A/C: `6662833298`)**<br/>• **Edit & Verify GSTIN 15-char structure & attached PO document**<br/>• **`[Verify Acc & GST & Approve]` Sales Order** | ❌ Quotation approvals<br/>❌ Sales email dispatches<br/>❌ Stores staging inspection<br/>❌ Transporter truck booking |
| **Karthikeyan M**<br/>*(Sales Coordinator - `SALES_COORDINATOR`)* | • Verify SO delivery schedule & notify accounts<br/>• Email Proforma Invoice to client<br/>• Confirm advance payment receipt (UTR logging)<br/>• Dispatch stores material check request<br/>• Raise Dispatch Request (`ELC/DR/2026-27/0048`)<br/>• Email final dispatch intimation, driver contact & LR copy | ❌ Quotation approvals<br/>❌ Client PO intake<br/>❌ Tally voucher posting<br/>❌ Physical stores component staging<br/>❌ Transporter truck booking |
| **Store In-charge**<br/>*(Inventory User - `INVENTORY_USER`)* | • Inward Goods Receipt Note (GRN)<br/>• **Material Check (3 Options):**<br/>&nbsp;&nbsp;1) *Material Available* (Stage in Bay 2)<br/>&nbsp;&nbsp;2) *In Transit* (Record carrier/LR tracking)<br/>&nbsp;&nbsp;3) *Need to Purchase* (Auto-raise Indent `IND-2026-XXXX`)<br/>• Inward In-Transit stock upon arrival and notify coordinator | ❌ Quotation approvals<br/>❌ Customer communication<br/>❌ Accounts vouchers<br/>❌ Logistics booking |
| **Prakash S**<br/>*(Purchase User - `PURCHASE_USER`)* | • Fulfill Purchase Indents raised by Stores (`[🛒 Sanction PO & Order]`)<br/>• Float RFQs to approved vendors<br/>• Generate Purchase Orders (`FQPO2526-04`) | ❌ Sales quotations<br/>❌ Sales orders<br/>❌ Invoicing<br/>❌ Final customer dispatches |
| **Deepa Sundaram**<br/>*(Accounts User - `ACCOUNTS_USER`)* | • Prepare Proforma Invoice (`ELC/PI/2026-27/0048`)<br/>• Confirm payment remittance & auto-post **Tally F6 Receipt**<br/>• Generate Official 18% GST Tax Invoice (`ELC/INV/2026-27/0048`) & auto-post **Tally F8 Sales** | ❌ Quotation approvals<br/>❌ Sales order checklist<br/>❌ Client emails<br/>❌ Stores staging<br/>❌ Logistics truck booking |
| **Murugan V**<br/>*(Logistics Desk - `LOGISTICS_USER`)* | • Transport booking (`VRL Logistics Limited`)<br/>• Vehicle allocation (`TN 70 AZ 4591`), Driver (`Mr. M. Kumar +91 94431 88720`) & E-Way Bill<br/>• Upload Lorry Receipt document (`📎 LR_VRL_LOGISTICS_88410.pdf`) | ❌ Quotation approvals<br/>❌ Sales Order checklist<br/>❌ Accounts invoicing<br/>❌ Client emailing |
| **Venugopal S**<br/>*(Managing Director - `MD`)* | • Full executive access across all modules, approvals, vouchers, and audit trails | None (Full Access) |

---

## 3. Dedicated Registers & Lists Available in ERP

1. **CRM Leads Directory (`crm`):**
   - Search by Company, Contact Person, Phone, or GSTIN.
   - Status filters: `All Leads`, `Pending KYC`, `KYC Verified`.
2. **Quotations Pipeline (`sales` -> Tab 1):**
   - Search by Quote #, Customer, Contact, or PO ref.
   - Status filters: `All Quotes`, `Pending Manager`, `Approved`, `Shared`, `PO Received`, `Revisions`.
3. **Sales Orders Register (`sales` -> Tab 2):**
   - Search by SO #, Quote ref, Client PO, Customer.
   - Full status badges and action cards for all 10 stages.
4. **Client POs Register (`sales` -> Tab 3):**
   - Direct visibility into all customer PO numbers, dates, commercial values, and attached documents.
   - One-click auto-creation of Sales Orders or jump to existing SO.
5. **Invoices & Dispatches Register (`sales` -> Tab 4):**
   - Cross-departmental register showing Proforma Invoices, Remittance UTRs, Tally F8 GST Tax Invoices, Transporter Names, and LR numbers.
6. **Inventory Stock Master (`inventory`):**
   - Real-time balances and reorder levels for all 16 industrial components and switchgear SKUs.
7. **Commercial Directory Banner (`dashboard`):**
   - Quick-access interactive shortcuts on the Dashboard for Sales User, Sales Manager, and Sales Coordinator to navigate instantly to any register.
