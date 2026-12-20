# ELECTCARE SOLUTIONS – ENTERPRISE ERP

> **Industrial Control Panel Manufacturing & Service Enterprise Resource Planning System**  
> Developed for **ELECTCARE SOLUTIONS** (Reference: [svgelectric.com](https://svgelectric.com))  
> Type-Tested Switchgear & Control Panels (IS 8623 / IEC 61439-1&2)

---

## 🏗️ Architecture Overview (Option 1: Modern Enterprise TypeScript)

* **Frontend:** Next.js 15 (React 19) + Tailwind CSS + shadcn/ui + TanStack Table / Query
* **Backend API:** NestJS (TypeScript) with Modular Clean Architecture & Swagger Documentation
* **Database:** PostgreSQL 16 + Prisma ORM (ACID-compliant relational ledgers & JSONB telemetry)
* **Real-Time To-Do Engine:** Redis 7 + Socket.io (WebSockets) for instant dashboard task dispatch
* **Document Print Engine:** Headless Chromium with HTML/Tailwind CSS Paged Media (`@page`)

---

## 📁 Monorepo Layout

```
electcare-erp/
├── apps/
│   ├── api/                       # NestJS Backend API Engine
│   │   ├── src/
│   │   │   ├── modules/
│   │   │   │   ├── tasks/         # Universal Dashboard To-Do Engine + Socket.io Gateway
│   │   │   │   ├── auth/          # JWT & Role-Based Access Control (RBAC)
│   │   │   │   ├── crm/           # Leads, Enquiries & Technical RFQ intake
│   │   │   │   ├── sales/         # 8-Stage Panel Costing & Quotation Engine
│   │   │   │   ├── purchase/      # PR, Vendor Quotes, POs & Inward GRN
│   │   │   │   ├── inventory/     # 10-Field Item Master, Warehouses & Stock Ledgers
│   │   │   │   ├── manufacturing/ # Work Orders, 5-Stage Job Cards & Routine QC Testing
│   │   │   │   ├── service/       # Field Service Tickets, AMC & Site Reports
│   │   │   │   └── print-engine/  # Pixel-Perfect 2-Page Quotation & Cert Generator
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── web/                       # Next.js 15 / React 19 Frontend
│       ├── src/
│       │   ├── app/
│       │   │   ├── layout.tsx     # Unified Enterprise Layout with Persistent Navigation
│       │   │   ├── page.tsx       # Executive Dashboard with Live To-Do Center & KPIs
│       │   │   └── globals.css
│       │   ├── components/
│       │   │   ├── dashboard/
│       │   │   │   └── todo-list.tsx # Interactive Universal To-Do List Widget
│       │   │   └── layout/
│       │   │       ├── header.tsx # Real-time Status, Search & Profile Bar
│       │   │       └── sidebar.tsx# Module Navigation & Quality Standard Badge
│       │   └── lib/utils.ts
│       ├── package.json
│       ├── tailwind.config.js
│       └── tsconfig.json
├── packages/
│   ├── database/                  # Prisma Database Package
│   │   ├── prisma/
│   │   │   └── schema.prisma      # Comprehensive Data Models for all 5 Modules
│   │   └── package.json
│   └── shared-types/              # Shared TypeScript Enums, DTOs & Contracts
│       ├── src/index.ts
│       ├── package.json
│       └── tsconfig.json
├── docs/
│   ├── PRODUCT_LIFECYCLE_AND_MILESTONES.md # Full 7-Milestone Roadmap with Tenures
│   └── ARCHITECTURE_BLUEPRINT.md           # Deep Architectural Design & Workflow Matrix
├── docker-compose.yml             # PostgreSQL 16 & Redis 7 Infrastructure
├── package.json                   # Root Workspace Manager
└── README.md
```

---

## ⚡ Quick Start

### 1. Launch Infrastructure (PostgreSQL & Redis)
```bash
docker-compose up -d
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Generate Database Client & Migrations
```bash
npm run db:generate
npm run db:migrate
```

### 4. Run Both API and Web in Development Mode
```bash
npm run dev
```
* **Frontend Web Application:** `http://localhost:3000`
* **Backend API & Swagger Docs:** `http://localhost:4000/api/docs`

---

## 🎯 Universal Dashboard To-Do List Engine

All user roles have access to an aggregated **Action Center & To-Do List** on their dashboard. It automatically tracks:
* **Sales:** RFQs needing technical estimations, quote revisions.
* **Management:** Discount authorizations ($>15\%$) and PO approvals.
* **Purchase:** Automated Purchase Requisitions (PR) from confirmed sales BOMs.
* **Storekeeper:** Pending GRN inward inspections and low-stock alerts.
* **Production & QC:** Job card stage progression and IS 8623 Routine Test Certificates.
* **Service:** Critical breakdown tickets and upcoming AMC preventive maintenance visits.
