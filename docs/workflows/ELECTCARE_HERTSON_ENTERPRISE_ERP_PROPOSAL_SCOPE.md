# REVISED ENTERPRISE ERP PROPOSAL & SCOPE OF WORK (SOW)
## Multi-Company Industrial ERP Platform for SVG Group

---

## 1. Executive Summary & Corporate Hierarchy

The **SVG Group Enterprise ERP System** is a unified, multi-company digital operating platform designed to orchestrate commercial, operational, supply chain, manufacturing, field service, quality assurance, and financial governance under a single enterprise umbrella.

```mermaid
graph TD
    SVG["SVG GROUP CONGLOMERATE<br/>Executive Oversight & Consolidated Governance (Venugopal S - MD)"]
    SVG --> EC["1. ELECTCAREGLOBAL PVT LTD<br/>Trading, Spares Distribution & Field Engineering"]
    SVG --> HT["2. HERTSON PVT LTD<br/>Switchgear & Control Panel Manufacturing Sector"]

    EC --> EC_M["Core Modules:<br/>1. CRM & Lead Management<br/>2. Sales & Commercial Proposals<br/>3. Procurement & Sourcing<br/>4. Inventory & Spares Distribution<br/>5. Service & AMC Operations (EXPANDED)<br/>6. Travel, DA & Site Expenses (NEW)<br/>7. Accounts & Finance (Tally F4-F9)"]

    HT --> HT_M["Core Modules:<br/>1. CRM & Technical RFQ Intake<br/>2. Manufacturing Sales & 8-Stage BOM Costing<br/>3. 14-Stage Procurement & Raw Sourcing<br/>4. Raw Stores, Staging Bay 2 & WIP<br/>5. Production & Shopfloor MES<br/>6. Quality Assurance & Testing - QA/QC (NEW)<br/>7. Accounts & Manufacturing Costing"]
```

### 1.1 Operating Entities Under SVG Group

1. **Electcareglobal Pvt Ltd (Trading, Spares & Engineering Service Sector)**:
   - **Business Profile**: Authorized trading and distribution of industrial automation hardware (VFDs, PLCs, HMIs, soft starters, switchgear), preventative maintenance AMC contracts, emergency breakdown site visits, and comprehensive field service engineering.
   - **Core Engine**: CRM $\rightarrow$ Trading Quotations $\rightarrow$ Sourcing & Procurement $\rightarrow$ Multi-Warehouse Inventory $\rightarrow$ **Field Service Scheduling & SOP MOM** $\rightarrow$ **Travel & Site Expense Reimbursement** $\rightarrow$ Commercial Accounts & GST Invoicing.

2. **Hertson Pvt Ltd (Heavy Electrical Manufacturing Sector)**:
   - **Business Profile**: OEM designer and manufacturer of custom Power Control Centers (PCC), Motor Control Centers (MCC), Variable Frequency Drive (VFD) Panels, APFC Panels, and power distribution switchboards type-tested to IS 8623 / IEC 61439-1&2 standards.
   - **Core Engine**: CRM $\rightarrow$ 8-Stage Techno-Commercial Estimation $\rightarrow$ Make-to-Order (MTO) Engineering BOM $\rightarrow$ 14-Stage Raw Material Procurement $\rightarrow$ Bay 2 Staging $\rightarrow$ **Production MES (Work Orders & 6 Job Cards)** $\rightarrow$ **Quality Assurance (IQA, IPQC, Final Testing & RTC Certification)** $\rightarrow$ Logistics Fulfillment $\rightarrow$ Cost Accounting.

---

## 2. Multi-Company Authentication & Login Gateway

The login interface features an active **Company Selection Dropdown** that partitions data, role assignments, user queues, and document branding.

```mermaid
flowchart LR
    A["User Arrives at Login Gateway"] --> B["Select Company Dropdown"]
    B --> C1["Electcareglobal Pvt Ltd (Trading & Service)"]
    B --> C2["Hertson Pvt Ltd (Manufacturing)"]
    C1 --> D["Enter Credentials (JWT Authentication)"]
    C2 --> D
    D --> E["Load Company Workspace, Brand Credentials & Persona To-Do Queue"]
```

### Key Gateway Capabilities:
- **Company Context Switcher**: Dropdown featuring:
  - `Electcareglobal Pvt Ltd (Trading & Service)`
  - `Hertson Pvt Ltd (Manufacturing)`
- **Dynamic Legal Branding**: Auto-loads official letterheads, GSTIN, registered Barur office, Hosur works, bank accounts, and brand marks.
- **Tenant Data Isolation**: Database queries enforce strict `companyId` tenancy partitioning.
- **Cross-Company Executive Access**: The Managing Director (`MD` - Venugopal S) and Finance Head (`FINANCE_USER` - Srinivasan R) can toggle between companies or review consolidated SVG Group dashboards.

---

## 3. Technology Stack & Infrastructure Specifications

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                 TECHNOLOGY STACK MATRIX                                │
├────────────────────────┬───────────────────────────────────────────────────────────────┤
│ Frontend Framework     │ Next.js 15 (React 19 App Router) + TypeScript                 │
│ UI & Design System     │ Tailwind CSS 3.4 + shadcn/ui + Radix UI Accessible Primitives │
│ Tables & Data Grids    │ TanStack Table v8 (Virtualized Sorting, Multi-Filter, Search)  │
│ State & Caching        │ TanStack Query v5 + Reactive Client Virtual State Engine      │
│ Backend API Engine     │ NestJS 10 (TypeScript, Modular Domain-Driven Architecture)     │
│ Real-Time Queue & Web  │ Socket.io Gateway + Redis 7 Pub/Sub Engine                    │
│ Database & ORM         │ PostgreSQL 16 (Alpine) + Prisma ORM 5.20                      │
│ Print & PDF Engine     │ CSS Paged Media (@page, @media print) Pixel-Perfect PDF       │
│ Containerization       │ Docker + Docker Compose Multi-Container Orchestration         │
│ Security & Compliance  │ Argon2 Password Hashing, JWT Auth, Role-Based Access (RBAC)   │
└────────────────────────┴───────────────────────────────────────────────────────────────┘
```

---

## 4. User Personas & Organizational Matrix

```mermaid
classDiagram
    class SVG_Group_MD {
        +Venugopal S (MD)
        +Consolidated Oversight
        +Executive Audit Sign-Off
    }
    class Electcareglobal_Team {
        +Anandhan P (Sales Manager)
        +Suresh Kumar (Sales Executive)
        +Karthikeyan M (Service Coordinator)
        +Rajesh Kannan (Service Manager - NEW)
        +T. Shanmugam (Service Executive - NEW)
        +Rajendran M (Store In-charge)
        +Prakash S (Purchase Executive)
        +Deepa Sundaram (Accounts Executive)
        +Srinivasan R (Finance Head)
    }
    class Hertson_Team {
        +Murugesan K (Production Manager)
        +Senthil Nathan (Production Executive)
        +Balamurugan G (Quality Manager - NEW)
        +Vigneshwaran P (Quality Executive - NEW)
        +Anandhan P (Sales Manager)
        +Suresh Kumar (Sales Executive)
        +Prakash S (Purchase Executive)
        +Rajendran M (Stores In-charge)
        +Deepa Sundaram (Accounts Executive)
        +Srinivasan R (Finance Head)
    }
    SVG_Group_MD --> Electcareglobal_Team
    SVG_Group_MD --> Hertson_Team
```

### 4.1 Master Persona Directory

| Persona Role | User Name | Initial | Entity Association | Core Scope & Responsibilities |
|---|---|:---:|---|---|
| **Managing Director (MD)** | **Venugopal S** | `VS` | SVG Group (Both) | Consolidated P&L, Group Governance, Audit Sign-Off, Executive Sanctions. |
| **Finance Head / CFO** | **Srinivasan R** | `SR` | SVG Group (Both) | Statutory Compliance, Chart of Accounts, Bank Reconciliation, GST, Expense Release. |
| **Senior Accounts Exec** | **Deepa Sundaram** | `DS` | Both Entities | AR Invoicing, AP Vendor Bills, Tally Vouchers (F4-F9), Receipts, Expense Payouts. |
| **Sales Manager** | **Anandhan P** | `AP` | Both Entities | Quotation Approvals, Margin Thresholds, Sales Pipeline Governance. |
| **Sales Executive** | **Suresh Kumar** | `SK` | Both Entities | CRM Leads, Client Enquiries, Technical BOM Costing, Client Mail Sharing, PO Intake. |
| **Service Manager** *(NEW)* | **Rajesh Kannan** | `RK` | **Electcareglobal** | **Service Operations Governance, Ticket Review, Engineer Allocation, Expense Approval.** |
| **Service Coordinator** | **Karthikeyan M** | `KM` | **Electcareglobal** | **Customer Call Intake, Dispatch Scheduling, Replacement Spares Requisition.** |
| **Service Executive** *(NEW)* | **T. Shanmugam** | `TS` | **Electcareglobal** | **On-site Breakdown Support, GPS Check-in, Safety PPE Check, SOP MOM, DA Claims.** |
| **Store In-charge** | **Rajendran M** | `RM` | Both Entities | Inward GRN, Physical Stock Verification, Bay 2 Material Staging, Scrap Return. |
| **Purchase Executive** | **Prakash S** | `PS` | Both Entities | 14-Stage Procurement, Vendor Floating, L1/L2 Matrix, Rate Negotiation, POs. |
| **Logistics Desk** | **Murugan V** | `MV` | Both Entities | Transporter Allocation, LR Number Verification, Vehicle Physical Inspection. |
| **Production Manager** | **Murugesan K** | `MK` | **Hertson Pvt Ltd** | **Production Planning, Work Orders, Capacity Scheduling, Job Card Sign-Offs.** |
| **Production Executive** | **Senthil Nathan** | `SN` | **Hertson Pvt Ltd** | **Shopfloor Assembly, CNC Shearing, Punching, Busbar Bending, Wiring Execution.** |
| **Quality Manager** *(NEW)* | **Balamurugan G** | `BG` | **Hertson Pvt Ltd** | **Head of QA/QC, Routine Test Certification (RTC), FAT Coordination, ISO Audit.** |
| **Quality Executive** *(NEW)* | **Vigneshwaran P** | `VP` | **Hertson Pvt Ltd** | **Inward QC (IQA), In-Process QC (IPQC), HV Dielectric & Megger Testing, NCR Logs.** |

---

## 5. Company 1 Scope: Electcareglobal Pvt Ltd (Trading & Service)

```mermaid
flowchart TD
    CRM["1. CRM & Lead Qualification"] --> QTN["2. Commercial Quotation (Trading Spares / AMC)"]
    QTN --> PO["3. Client PO Intake & Sales Order"]
    PO --> PR["4. Purchase Requisition (Stock Replenishment)"]
    PR --> PO_V["5. Vendor Purchase Order & Inward GRN"]
    PO_V --> STK["6. Multi-Location Inventory Allocation"]
    STK --> SRV["7. Service Module: Breakdown & AMC Dispatch"]
    SRV --> EXP["8. Expense Module: Field Engineer TA/DA & Lodging Claims"]
    EXP --> INV["9. Sales Tax Invoice (F8) & Payment Receipt (F6)"]
```

### Module Breakdown for Electcareglobal Pvt Ltd:

#### Module 1: CRM & Qualified Leads
- **Enquiry Sourcing**: Inward leads from web portal, email RFQs, phone enquiries, and OEM channel referrals.
- **Product Categorization**: Automation Hardware Spares (VFDs, PLCs, HMIs, Soft Starters) vs. Maintenance Service Contracts (AMC / Breakdown).
- **Lead Pipeline**: `NEW_ENQUIRY` $\rightarrow$ `TECHNICAL_SCRUTINY` $\rightarrow$ `QUALIFIED` $\rightarrow$ `CONVERTED_TO_QUOTE` $\rightarrow$ `LOST`.

#### Module 2: Sales & Commercial Quotations
- **Trading Quotation Builder**: Quick line-item entry from catalog with stock availability check.
- **Service & AMC Costing**: Man-day service billing, travel reimbursement estimates, emergency breakdown charges.
- **Commercial Terms**: 100% advance against Proforma / 15-day credit terms, standard warranty terms.
- **Workflow**: Sales Executive creates $\rightarrow$ Sales Manager reviews & approves $\rightarrow$ Dispatched via email PDF.

#### Module 3: Procurement & Vendor Sourcing
- **Direct Sourcing**: Authorized channel sourcing from Schneider Electric, ABB India, Siemens, and L&T.
- **Purchase Requisitions**: Auto-triggered when stock breaches minimum reorder levels.
- **PO Dispatch & Delivery Tracking**: Tracking vendor delivery lead-times to meet client delivery commitments.

#### Module 4: Inventory & Distribution Warehousing
- **Multi-Location Master**: Barur Central Depot, Hosur Service Hub, and On-Site Mobile Van Stock.
- **Serial Number Tracking**: Mandatory serial number scanning for high-value VFD drives and motherboard cards.
- **Goods Receipt Note (GRN)**: 2-step verification (Stores In-charge unboxes $\rightarrow$ Serial number & physical health verified).

#### Module 5: Service Module (Comprehensive Field Operations & AMC)
*(Managed by Service Manager Rajesh Kannan, Service Coordinator Karthikeyan M & Service Executive T. Shanmugam)*
- **AMC Contract Lifecycle**: Comprehensive vs. Non-Comprehensive contracts, warranty tracking, renewal reminders.
- **Helpdesk & Ticketing**: Call intake, automated priority tagging (`CRITICAL_BREAKDOWN`, `PLANNED_PM`, `RETROFIT`), and SLA tracking.
- **Field Engineer Allocation**: Interactive schedule calendar mapping engineers to customer plant sites.
- **Geo-Fenced Mobile/Web Check-in**: GPS coordinates logging upon arrival at client plant site.
- **Site Safety Protocol (SOP)**: Mandatory 4-point PPE check-in (Safety Shoes, Helmet, Insulated Gloves, Arc Flash Visor).
- **Service Site Report (SSR) & Minutes of Meeting (MOM)**: Digital work log with client engineer signature capture on glass.
- **Spares Consumption & Defective Part Return**: Defective parts tagged for return/warranty replacement.

#### Module 6: Expense Module (Travel, DA & Site Reimbursements)
*(Managed by Service Executive T. Shanmugam, Service Manager Rajesh Kannan & Finance Head Srinivasan R)*
- **Multi-Tier Expense Lifecycle**:
  `Draft Claim` $\rightarrow$ `Submitted by Service Executive` $\rightarrow$ `Service Manager Technical Verification` $\rightarrow$ `Finance Head Audit & Approval` $\rightarrow$ `Disbursed via Indian Bank Barur`.
- **Daily Allowance (DA) & Per Diem Policy**: Automated tier-based rates (Metro, Tier-2, Local).
- **Travel Transit Claims**: Rail, bus, flight, and personal vehicle mileage tracking with odometer/ticket photo attachments.
- **Lodging & Boarding Claims**: Hotel invoice verification with automated Input Tax Credit (ITC) separation.
- **Project Cost Deductions**: Direct allocation of site expenses against specific Service Ticket profitability.

#### Module 7: Accounts & Finance (Tally F4-F9 Dual-Entry Core)
- **Accounts Receivable (AR)**: Sales Tax Invoices (F8) linked to Sales Orders; customer aging analysis (0-30, 31-60, 60+ days).
- **Accounts Payable (AP)**: Vendor Bills (F9) with automatic Input Tax Credit (ITC 18%) computation.
- **Banking & BRS**: Indian Bank Barur Current A/C (`6841009821`) automated Bank Reconciliation Statement.
- **Statutory Reporting**: GSTR-1 outward supplies, GSTR-3B ITC summary, P&L, and Balance Sheet.

---

## 6. Company 2 Scope: Hertson Pvt Ltd (Manufacturing Sector)

```mermaid
flowchart TD
    RFQ["1. CRM & Single Line Diagram (SLD) Intake"] --> EST["2. 8-Stage Panel Estimation & Techno-Commercial Quote"]
    EST --> SO["3. Client PO Intake, SO Review & Finance Clearance"]
    SO --> MTO["4. Make-to-Order Work Order Generation"]
    BOM --> PR["5. 14-Stage Raw Material Sourcing & RFQ Floating"]
    PR --> GRN["6. Stores Inward, Bay 2 Material Staging & Inward QC (IQA)"]
    GRN --> PROD["7. Production Routing (Job Cards 1-6) & In-Process QC (IPQC)"]
    PROD --> QUAL["8. Quality Module: Final HV, Megger Testing & RTC Certification"]
    QUAL --> DISP["9. Logistics Dispatch, E-Way Bill & Tax Invoicing"]
```

### Module Breakdown for Hertson Pvt Ltd:

#### Module 1: CRM & Engineering RFQ Intake
- **Single Line Diagram (SLD) Intake**: Upload and technical parsing of client electrical architecture.
- **Feeder Schedule Master**: Incoming ACB/MCCB ratings, outgoing feeder breakers, metering CT/PT, control fuses.
- **Environmental Parameters**: Fault level (e.g. 50kA for 1 sec), IP protection class (IP54/IP55), busbar temperature rise limits.

#### Module 2: Manufacturing Sales & 8-Stage BOM Estimation Engine
- **Panel BOM Costing**:
  1. *Switchgear & Incomers* (Air Circuit Breakers, MCCBs, Contactors, Overload Relays)
  2. *Copper / Aluminium Busbars* (Cross-section sizing based on current density: $1.2\text{ A/mm}^2$ for Cu, $0.8\text{ A/mm}^2$ for Al)
  3. *Sheet Metal Enclosure* (CRCA 2.0mm frame, 1.6mm doors, 9-tank powder coating process)
  4. *Internal Wiring & Control Accessories* (Lugs, ferrules, terminal blocks, PVC channels)
  5. *Metering, Relays & Indicating Lamps*
  6. *Fabrication, Assembly & Wiring Labour Contract Charges*
  7. *Testing, Inspection & Calibration Costs*
  8. *Freight, Wooden Crating & Transit Insurance*
- **Quotation Generator**: 2-Page official proposal with detailed exclusions, price schedule, and commercial terms.

#### Module 3: 14-Stage Procurement & Raw Material Sanctions
- **Strict 14-Stage Procurement Lifecycle**:
  `PR Raised` $\rightarrow$ `Tech Approval` $\rightarrow$ `RFQ Floated to 3 Vendors` $\rightarrow$ `Quotations Intake` $\rightarrow$ `L1/L2 Comparison Matrix` $\rightarrow$ `Price Negotiation` $\rightarrow$ `MD PO Sanction` $\rightarrow$ `PO Dispatched` $\rightarrow$ `Dispatch Confirmation` $\rightarrow$ `Transit Tracking` $\rightarrow$ `Gate Inward` $\rightarrow$ `Quality Inspection` $\rightarrow$ `GRN Acceptance` $\rightarrow$ `Vendor Invoice Booked`.

#### Module 4: Raw Material Stores, Staging Bay 2 & WIP Inventory
- **3-Way Material Allocation**:
  1. *Bay 2 Staged* (Components verified and set aside for specific Work Order).
  2. *In-Transit* (PO released, vendor dispatched with LR reference).
  3. *Need to Purchase* (Stock depleted, auto-triggers PR to Procurement Desk).
- **Physical Segregation**: Raw CRCA sheet steel, electrolytic copper busbar racks, and electronic controller vault.

#### Module 5: Production & Manufacturing Execution System (MES)
*(Managed by Production Manager Murugesan K & Production Executive Senthil Nathan)*

```mermaid
flowchart LR
    WO["Work Order"] --> JC1["JC-01: Fabrication & Shearing"]
    JC1 --> JC2["JC-02: 9-Tank Powder Coating"]
    JC2 --> JC3["JC-03: Busbar Punching & Bending"]
    JC3 --> JC4["JC-04: Component Assembly"]
    JC4 --> JC5["JC-05: Control & Power Wiring"]
    JC5 --> JC6["JC-06: Pre-Testing Stage"]
```

1. **Work Order (WO) Generation**:
   - Auto-generated upon Finance Approval of Customer Sales Order.
   - Binds Customer PO, approved General Arrangement (GA) drawing, and Engineering BOM.
2. **Job Cards (JC) & Shopfloor Routing**:
   - **JC-01: Sheet Metal Fabrication**: CNC turret punching, shearing, bending, and TIG/MIG welding.
   - **JC-02: Surface Preparation & Powder Coating**: 9-tank pre-treatment, 70-80 micron pure polyester powder coating (RAL 7035 / Siemens Grey).
   - **JC-03: Copper Busbar Engineering**: Hydraulic cutting, bending, punching, heat-shrinkable insulation sleeving.
   - **JC-04: Component Assembly**: Switchgear mounting on din rails and base plates as per GA drawing.
   - **JC-05: Power & Control Wiring**: Color-coded ferruled wiring ($1.5\text{ mm}^2$ grey for AC control, $1.5\text{ mm}^2$ red/black for DC, $2.5\text{ mm}^2$ yellow for CT circuits).
   - **JC-06: Pre-Testing Mechanical Inspection**: Interlocks and mechanical operation verification.

#### Module 6: Quality Assurance & Testing Module (QA/QC)
*(Managed by Quality Manager Balamurugan G & Quality Executive Vigneshwaran P)*

```mermaid
flowchart TD
    IQA["1. Inward Quality Assurance (IQA)<br/>Switchgear, Copper Purity, CRCA Steel at GRN"] --> IPQC["2. In-Process Quality Control (IPQC)<br/>Welding, DFT 70-80μm, Busbar Torque & Wiring Crimp"]
    IPQC --> FINAL["3. Final Quality Testing<br/>HV 2.5kV Withstand & Megger >100MΩ"]
    FINAL --> RELAY["4. Relay & Functional Testing<br/>Secondary Injection & Interlocks"]
    RELAY --> RTC["5. Routine Test Certificate (RTC)<br/>Digital Seal by Quality Manager Balamurugan G"]
    FINAL -. Defect .-> NCR["Non-Conformance Report (NCR)<br/>Rework Routing & Root Cause"]
```

1. **Inward Quality Assurance (IQA)**:
   - Verification at GRN stage: Switchgear serial checks, copper busbar dimension/conductivity check, sheet metal thickness verification.
2. **In-Process Quality Control (IPQC)**:
   - Fabrication inspection (dimensional tolerances $\pm 0.5\text{ mm}$, welding seams).
   - Paint inspection (dry film thickness gauge test 70-80 microns, cross-hatch adhesion).
   - Busbar torque verification (tightness marking with torque-seal lacquer).
   - Wiring continuity, ferrule verification, and wire pull-force test.
3. **Final Testing & Routine Test Certification (RTC)**:
   - High Voltage (HV) Dielectric Test: $2.5\text{ kV AC}$ for 1 minute on power circuits.
   - Insulation Resistance Test: $>100\text{ M}\Omega$ at $1000\text{V DC}$ Megger test before and after HV.
   - Secondary Injection Testing: Relay tripping simulation for Overcurrent, Earth Fault, and Short Circuit.
   - Generation of official **Routine Test Certificate (RTC)** with QR code and Quality Manager digital sign-off.
4. **Non-Conformance Reports (NCR) & CAPA**:
   - Defect logging, scrap recording, and corrective action assignment.
5. **Quality Calibration Register**:
   - Tracking calibration validity of HV test benches, megohmmeters, torque wrenches, and digital vernier calipers.

#### Module 7: Manufacturing Accounts & Job Costing
- **Job Work Costing**: Compares estimated BOM vs. actual component consumption and wiring labor.
- **Work-In-Progress (WIP) Valuation**: Real-time asset valuation of panels currently in assembly.
- **Tally F4-F9 Double-Entry Ledger**: Sales invoices (F8), vendor payments (F5), contra vouchers (F4), and Day Book.
- **Statutory Compliance**: E-Way bill generation for consignments exceeding ₹50,000, GSTR-1, and GSTR-3B filings.

---

## 7. Cross-Company Common Frameworks

### 7.1 Universal Action Queue & To-Do Engine
- **Strict Role Isolation**: Every user only sees tasks assigned to their persona.
- **Event-Driven Push**: When an action occurs (e.g. Quality Executive completes HV test), the system immediately moves the task to the next actor (Quality Manager for RTC sign-off).
- **Zero Polling**: WebSockets (Socket.io) dispatch task changes instantly.

### 7.2 Traceable Document Audit Thread
- Full audit thread tracing:
  $$\text{Lead } \rightarrow \text{ Enquiry } \rightarrow \text{ Quotation } \rightarrow \text{ Client PO } \rightarrow \text{ Sales Order } \rightarrow \text{ Work Order } \rightarrow \text{ GRN } \rightarrow \text{ RTC } \rightarrow \text{ Delivery Challan } \rightarrow \text{ Tax Invoice}$$
- Prevents revealing future stages until preceding steps are validated and approved.

### 7.3 Multi-Company Financial Consolidation
- Dedicated executive reporting for the Managing Director (`Venugopal S`):
  - Consolidated Group Revenue
  - Inter-Company Elimination (Trading transactions between Hertson and Electcareglobal)
  - Unified Cash & Bank Position across Indian Bank Barur accounts

---

## 8. Proposal Deliverables & Implementation Milestones

```mermaid
gantt
    title SVG Group Enterprise ERP Implementation Roadmap
    dateFormat  YYYY-MM-DD
    section Phase 1: Core Setup
    Multi-Company Architecture & Login Dropdown :2026-11-25, 5d
    Multi-Tenant Database Schema & Tenancy Guards :2026-11-30, 4d
    section Phase 2: Electcareglobal
    Trading CRM, Sales & Inventory Workflow      :2026-12-04, 6d
    Service Module (AMC, Ticketing, SOP MOM)     :2026-12-10, 6d
    Expense Module (TA/DA & Multi-Tier Approvals):2026-12-16, 5d
    section Phase 3: Hertson Manufacturing
    8-Stage BOM Estimation & 14-Stage Procurement :2026-12-21, 6d
    Production Module (Work Orders, Job Cards)   :2026-12-27, 7d
    Quality Module (IQA, IPQC, Final RTC, NCR)   :2027-01-03, 6d
    section Phase 4: Financials & Sign-Off
    Multi-Company Accounts (Tally F4-F9, BRS, GST) :2027-01-09, 6d
    Consolidated Group Dashboard & Executive Testing :2027-01-15, 5d
```

### Deliverables Checklist:
- [x] **Dual Company Architecture**: `Electcareglobal Pvt Ltd` + `Hertson Pvt Ltd`.
- [x] **Login Screen Company Selection Dropdown**: With tenant-specific branding and data loading.
- [x] **Electcareglobal Service Module**: AMC contracts, helpdesk ticketing, geo-fenced check-in, and SOP MOM.
- [x] **Electcareglobal Expense Module**: TA/DA policies, transit & lodging claims, multi-tier approvals.
- [x] **Hertson Production Module**: Work orders, 6 Job Cards, and shopfloor routing.
- [x] **Hertson Quality Module**: IQA, IPQC, final HV/Megger testing, NCR logs, and digital RTC certification.
- [x] **Dedicated Personas Configured**:
  - Service Executive (`T. Shanmugam`), Service Manager (`Rajesh Kannan`), Service Coordinator (`Karthikeyan M`).
  - Production Manager (`Murugesan K`), Production Executive (`Senthil Nathan`).
  - Quality Manager (`Balamurugan G`), Quality Executive (`Vigneshwaran P`).
- [x] **Enterprise Tally Engine**: Full F4-F9 Double-Entry Day Book, BRS, AR/AP, and GST reporting.
- [x] **Consolidated Group Executive View**: Cross-entity metrics for Group MD Venugopal S.
