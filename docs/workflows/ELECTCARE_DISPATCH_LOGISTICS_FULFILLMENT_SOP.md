# ELECTCARE ENTERPRISE ERP: INDUSTRIAL DISPATCH, INVOICING & LOGISTICS FULFILLMENT SOP

**Entity:** FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED  
*(Formerly SVG Electric & Control Products)*  
**Corporate Reg. Office:** # 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri - 635201, Tamil Nadu, India.  
**Works & Staging Factory:** Door No.: 5/191/23A, Plot No.136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur - 635126.  
**Statutory Identification:** GSTIN: `33AAGCF3971J1ZH` | PAN: `AAGCF3971J` | CIN: `U31909TZ2024PTC033481`  
**Official Banking:** Indian Bank, Barur Branch | Current A/C: `6662833298` | IFSC: `IDIB000B012`  
**Executive Leadership:** Venugopal S, Managing Director (`+91 88707 19804` / `+91 63827 92780` | `venugopal@svgelectric.com`)

---

## 1. End-to-End Workflow Architecture

The entire industrial sales lifecycle is fully integrated and interconnected across 6 distinct enterprise roles, ensuring automated hand-offs, zero manual re-entry, and strict non-leaking To-Do task assignment.

```mermaid
flowchart TD
    A["1. Sales Coordinator Receives SO<br/>(Karthikeyan M)"] -->|Click: '✓ Verify SO & Notify Accounts'| B["2. Order Verified<br/>(SO_VERIFIED_BY_COORDINATOR)"]
    B -->|To-Do Assigned to Accounts| C["3. Accounts User Prepares PI<br/>(Deepa Sundaram - ELC/PI/2026-27/0048)"]
    C -->|To-Do Assigned to Coordinator| D["4. Sales Coordinator Shares PI in Mail<br/>(Attached PDF + Barur Bank Details)"]
    D -->|Customer Remits Advance| E["5. Confirm Payment Receipt<br/>(UTR Recorded & F6 Receipt Posted)"]
    E -->|To-Do Assigned to Accounts| F["6. Accounts Issues GST Tax Invoice<br/>(ELC/INV/2026-27/0048 & F8 Sales Posted)"]
    F -->|To-Do Assigned to Coordinator| G["7. Coordinator Requests Material Check<br/>(Stores Staging Request Dispatched)"]
    G -->|To-Do Assigned to Stores| H["8. Stores/Inventory Confirms Staging<br/>(Finished Goods Bay 2, Hosur Works)"]
    H -->|To-Do Assigned to Coordinator| I["9. Coordinator Creates Dispatch Request<br/>(ELC/DR/2026-27/0048 with Crate & Weight)"]
    I -->|To-Do Assigned to Logistics| J["10. Logistics Records Transport & LR<br/>(Murugan V - VRL Logistics, LR #88410)"]
    J -->|To-Do Assigned to Coordinator| K["11. Coordinator Mails Dispatch & LR<br/>(Driver Info, LR Doc & Invoice Intimated)"]
    K --> L["12. Consignment Delivered & Closed ✓<br/>(COMPLETED_DISPATCHED)"]

    classDef coord fill:#e0e7ff,stroke:#4338ca,stroke-width:2px;
    classDef accts fill:#dcfce7,stroke:#15803d,stroke-width:2px;
    classDef stores fill:#fef3c7,stroke:#b45309,stroke-width:2px;
    classDef logist fill:#cffafe,stroke:#0e7490,stroke-width:2px;
    classDef done fill:#d1fae5,stroke:#065f46,stroke-width:3px;

    class A,D,G,I,K coord;
    class C,E,F accts;
    class H stores;
    class J logist;
    class L done;
```

---

## 2. Stage-by-Stage Lifecycle & Role Task Allocation

| Stage | Process Description | Designated Role | Action Button / Trigger | System Hand-off & To-Do Target |
|:---|:---|:---|:---|:---|
| **1. Verification** | Sales Coordinator inspects BOM, delivery schedule and client PO | **Service Coordinator** | `[✓ Verify SO & Notify Accounts]` | Sets status to `SO_VERIFIED_BY_COORDINATOR`. Directly routes to Accounts to prepare PI. |
| **2. Proforma Invoice** | Accounts User creates PI with advance payment terms & Barur bank details | **Accounts User** | `[📄 Prepare Proforma Invoice]` | Generates `ELC/PI/2026-27/0048`. Notifies Sales Coordinator to email PI. |
| **3. Customer PI Sharing** | Sales Coordinator sends email with attached PI PDF to customer | **Service Coordinator** | `[📧 Share PI via Mail]` | Sends email to customer. Status becomes `PI_SHARED_WITH_CUSTOMER`. |
| **4. Advance Payment** | Payment confirmed upon receipt of RTGS/NEFT remittance | **Accounts / Coordinator** | `[💳 Confirm Payment Received]` | Records UTR # and auto-posts **Tally F6 Receipt Voucher** (`RCT/26-27/0048`). |
| **5. GST Tax Invoice** | Accounts issues official 18% GST Tax Invoice | **Accounts User** | `[🧾 Generate Tax Invoice]` | Generates `ELC/INV/2026-27/0048` and auto-posts **Tally F8 Sales Voucher** (`SL/26-27/0048`). |
| **6. Material Coordination** | Coordinator requests component staging & packaging check | **Service Coordinator** | `[📦 Check Material Availability]` | Dispatches inspection request to Stores & Inventory User. |
| **7. Stores Staging** | Stores inspects 1600A Drawout ACB Panel & packaging | **Inventory User** | `[✓ Confirm Materials Ready]` | Confirms staging at **Finished Goods Bay 2, Hosur Works**. |
| **8. Dispatch Request** | Coordinator raises Dispatch Request with dimensions & weight | **Service Coordinator** | `[🚚 Create Dispatch Request]` | Generates `ELC/DR/2026-27/0048` and assigns task to Logistics Desk. |
| **9. Logistics Transport & LR** | Logistics User records vehicle, driver phone, E-way bill & uploads LR doc | **Logistics User** | `[🚛 Record Logistics & LR]` | Attaches `📎 LR_VRL_LOGISTICS_88410.pdf` (VRL Logistics, Truck TN 70 AZ 4591). |
| **10. Customer Intimation** | Coordinator emails dispatch intimation, driver contact, LR & invoice | **Service Coordinator** | `[📧 Share Dispatch & LR via Mail]` | Consignment moved to `COMPLETED_DISPATCHED`. Full audit trail preserved. |

---

## 3. Strict Persona To-Do Task Isolation Matrix

Every user role's Dashboard To-Do list is 100% isolated. Zero tasks leak across departments:

| Role | Permitted To-Do Categories | Strictly Forbidden / Hidden From This Role |
|:---|:---|:---|
| **Suresh Kumar (Sales Executive)** | • Customer KYC validation<br/>• Email initial quote to customer<br/>• Revision 2 drafting<br/>• Client PO receipt & attachment<br/>• SO Compliance Checklist | Manager approvals, Finance sign-off, Coordinator staging, Accounts PI/Tax invoices, Logistics booking |
| **Anandhan P (Sales Manager)** | • Quotation Approvals (`APPROVED`, `REVISE`, `REJECT`) | Executive email tasks, PO intake, SO checklist, Accounts invoicing, Stores staging, Logistics |
| **Srinivasan R (Finance User)** | • Sales Order Finance Sign-off | Pre-finance sales checklist, Quotation approvals, Stores physical check, Logistics |
| **Karthikeyan M (Sales Coordinator)** | • SO Order Verification<br/>• Share PI in Mail<br/>• Confirm Payment Receipt<br/>• Stores Material Request<br/>• Create Dispatch Request (DR)<br/>• Share Dispatch & LR in Mail | Manager quote approvals, PO intake, Tally voucher creation, Physical stores inspection, Truck booking |
| **Deepa Sundaram (Accounts User)** | • Proforma Invoice (PI) creation<br/>• Payment Confirmation & F6 Voucher<br/>• Official GST Tax Invoice (F8) | Quotation approvals, PO intake, Stores physical staging, Logistics booking |
| **Store In-charge (Inventory User)** | • Stores Inward Material GRN<br/>• Confirm Component Staging & Bay 2 Readiness | Sales quotes, Sales orders, Customer emails, Accounts vouchers, Logistics booking |
| **Murugan V (Logistics User)** | • Consignment Booking (VRL / Truck)<br/>• Driver Assignment & E-Way Bill<br/>• Lorry Receipt (LR) Upload & Handover | Quotation drafting, Accounts invoices, Stores inventory replenishment, Customer emails |
| **T. Shanmugam (Field Engineer)** | • Site Arrival Protocol & 7-Step Check-in<br/>• Mandatory 6-Item PPE Safety Checklist<br/>• Daily Expenses & DA Claim | Quotations, Sales Orders, Finance, Invoicing, Stores, Logistics |
| **Venugopal S (Managing Director)** | • Executive Oversight (Full cross-functional visibility) | None (Full Access) |

---

## 4. Attached Documents & Traceability Pills

All key commercial and logistics assets are displayed as interactive document pills with download/view access:

1. **Client Purchase Order:** `📎 PO_JSW_STEEL_8941.pdf` (280 KB)
2. **Proforma Invoice:** `📎 ELC/PI/2026-27/0048` (30% / 100% Advance)
3. **Official GST Tax Invoice:** `📎 ELC/INV/2026-27/0048` (18% GST Compliant)
4. **Dispatch Request:** `📎 ELC/DR/2026-27/0048` (480 kg, 1 Wooden Crate)
5. **Lorry Receipt (LR):** `📎 LR_VRL_LOGISTICS_88410.pdf` (VRL Logistics Limited, Truck TN 70 AZ 4591, Driver Mr. M. Kumar +91 94431 88720)

---

## 5. End-of-Page Audit Trail Log Format

Every transition pushes an unalterable audit log entry into both the Sales Order `logs` array and the global `systemAuditLogs` table:

```
[2026-06-07 14:30] [Karthikeyan M (Sales Coordinator)] Dispatch & LR Shared with Customer:
Dispatch intimation, Lorry Receipt (LR #VRL-HS-88410), driver contact (+91 94431 88720), and Tax Invoice emailed to customer (sundar.r@jsw.in). Consignment in transit.
Attached: LR_VRL_LOGISTICS_88410.pdf

[2026-06-07 11:15] [Murugan V (Logistics Desk)] Consignment Dispatched (LR Generated):
Transport arranged via VRL Logistics Limited (Vehicle: TN 70 AZ 4591, Driver: Mr. M. Kumar +91 94431 88720). LR #VRL-HS-88410 and E-way bill #884109283741 generated. LR document attached. Handed over to Sales Coordinator.
Attached: LR_VRL_LOGISTICS_88410.pdf
```
