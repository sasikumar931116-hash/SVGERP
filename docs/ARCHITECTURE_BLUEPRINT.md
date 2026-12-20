# ELECTCARE SOLUTIONS – ENTERPRISE ERP
## System Architecture Blueprint (Option 1: Modern Full-Stack TypeScript)

---

## 1. High-Level Architecture Topology

```mermaid
flowchart TB
    subgraph ClientTier["Frontend Layer (apps/web)"]
        Browser["Desktop & Tablet Browser (Next.js 15 / React 19)"]
        UIComponents["shadcn/ui + Tailwind CSS + TanStack Table"]
        SocketClient["Socket.io Client (Real-time To-Do Listener)"]
    end

    subgraph ApiGateway["Application Layer (apps/api - NestJS)"]
        NestApp["NestJS Core Application Engine"]
        AuthModule["JWT Auth & RBAC Guard"]
        TasksModule["Universal To-Do Engine + Socket.io Gateway"]
        CrmModule["CRM & Technical RFQ Intake"]
        SalesModule["Sales & Custom Panel Quotation Engine"]
        PurchaseModule["Purchase Requisitions, POs & GRN Inward"]
        InventoryModule["10-Field Item Master, Warehouses & Stock Ledgers"]
        MfgModule["Work Orders, Job Cards & Routine QC Testing"]
        ServiceModule["Field Service Tickets, AMC & Mobile Reports"]
        PrintEngine["Print Format Service (Headless Chromium PDF)"]
    end

    subgraph DataTier["Data & Message Tier"]
        Postgres[(PostgreSQL 16 Enterprise Database)]
        RedisCache[(Redis 7 Pub/Sub & BullMQ)]
        FileStorage[(Document & Drawing CAD Storage)]
    end

    Browser <-->|HTTPS / REST API| NestApp
    SocketClient <-->|WSS (WebSockets)| TasksModule
    NestApp --> AuthModule
    NestApp --> TasksModule
    NestApp --> CrmModule
    NestApp --> SalesModule
    NestApp --> PurchaseModule
    NestApp --> InventoryModule
    NestApp --> MfgModule
    NestApp --> ServiceModule
    NestApp --> PrintEngine

    NestApp <-->|Prisma ORM| Postgres
    TasksModule <-->|Event Push| RedisCache
    PrintEngine -->|Render PDF| Browser
```

---

## 2. Cross-Cutting Universal To-Do Engine

### Core Objective
Every employee at **Electcare Solutions**—from Sales Engineers and Design Draftsmen to the Purchase Manager, Storekeeper, QC Inspector, and Field Service Engineers—must have a single, unified, real-time **Action Center / To-Do List** on their dashboard.

### Event-Driven Pipeline
```mermaid
sequenceDiagram
    autonumber
    actor User as Action Trigger (e.g. Sales Engineer)
    participant ERP as ERP Module (e.g. Sales Quotation)
    participant TaskEng as Tasks Engine (NestJS Service)
    participant Redis as Redis Pub/Sub
    participant Gateway as WebSocket Gateway
    actor Target as Assigned User (e.g. Managing Director)

    User->>ERP: Submits Quote with 18% Discount (>15% threshold)
    ERP->>TaskEng: createTask(source: QUOTATION, role: ADMIN, actionUrl)
    TaskEng->>Redis: Publish 'task:assigned' Event
    Redis->>Gateway: Broadcast to user_channel
    Gateway-->>Target: Real-Time WebSocket Toast Notification
    Note over Target: Dashboard To-Do updates instantly with 1-click 'Execute Action'
```

### Automatic To-Do Triggers by Module
| Source Module | Trigger Event | Assigned Role | Auto-Generated Action Description |
| :--- | :--- | :--- | :--- |
| **CRM** | New RFQ with technical specs received | Sales Engineer | *"Prepare technical estimation for RFQ #..."* |
| **Sales** | Quotation submitted with discount $>15\%$ | Managing Director / Admin | *"Approve high-value discount on Quote #..."* |
| **Sales Order** | Customer PO confirmed by Accounts | Production Supervisor | *"Issue Work Order & 5-stage Job Cards for Order #..."* |
| **Purchase** | SO BOM exploded with missing items | Purchase Manager | *"Review & generate PO for Purchase Requisition #..."* |
| **Inventory** | Vendor delivery arrives at factory gate | Storekeeper | *"Conduct physical count & inward inspection for GRN #..."* |
| **Shop Floor** | Stage 5 Control Wiring completed | QC Inspector | *"Execute IS 8623 Megger & HV Dielectric routine test"* |
| **Service** | Emergency breakdown call logged | Field Service Engineer | *"Dispatch to customer plant with replacement spares (SLA: 4h)"* |
| **AMC** | Quarterly scheduled visit due in 3 days | Service Coordinator | *"Confirm AMC site visit appointment for Client XYZ"* |

---

## 3. Pixel-Perfect Document Print Engine

The print engine renders printable documents using **HTML/Tailwind CSS templates converted via Headless Chromium** with CSS Paged Media `@page` specifications:

1. **2-Page Technical & Commercial Quotation:**
   - **Page 1:** ElectCare brand letterhead, customer details, panel technical parameters (Voltage, Fault level, Busbar size, Enclosure IP, Switchgear make), commercial pricing summary, delivery terms, and authorized signatory.
   - **Page 2:** Categorized 13-column Bill of Materials (BOM) with category banner headers (`[CATEGORY: Switchgear]`, `[CATEGORY: Busbar]`) and continuous serial numbering.
2. **Purchase Orders (PO):** Standard supplier purchase contracts with item code `ELC-...`, technical ratings, delivery dates, and GST tax breakdown.
3. **Routine Test Certificates (RTC):** Conforming to IS 8623 / IEC 61439-1&2 with Megger readings, 2.5kV HV withstand test, and functional interlock checklists.
4. **Delivery Challan (DC) & Gate Pass:** E-way bill details, transporter name, panel serial numbers, and transit insurance clauses.
5. **Field Service Visit Reports (FSR):** Site voltage/current measurements, thermal scan status, customer feedback, and digital sign-off.
