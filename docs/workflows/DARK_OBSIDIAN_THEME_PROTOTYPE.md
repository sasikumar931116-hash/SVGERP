# ElectCare ERP — Dark Obsidian & Rose-Violet Concept Dashboard

> [!NOTE]
> **Sample Output Preview**: This prototype translates the reference UI design into a live, interactive dashboard for ElectCare Enterprise ERP without modifying or replacing your current production dashboard.
> **Guaranteed 1-Click Restore**: Your current version is preserved untouched. You can toggle between them or restore at any time.

---

## 1. Visual Comparison & Color Architecture

| Element | Reference Design Palette | ElectCare ERP Prototype Mapping | Hex / RGB Code |
| :--- | :--- | :--- | :--- |
| **Backdrop Atmosphere** | Muted dusty plum / charcoal outer frame | Deep radial dark violet-plum backdrop | `#383042` &rarr; `#161420` |
| **Card Surfaces** | Elevated dark charcoal obsidian | Neumorphic dark cards with subtle borders | `#1e1b29` (Border: `#292538`) |
| **Primary Accent** | Hot Berry / Neon Rose Pink | Revenue wave, 90% donut gauge, and active tabs | `#ff5d7d` (`rgba(255, 93, 125, 0.4)`) |
| **Secondary Accent** | Periwinkle / Lavender / Soft Violet | Procurement curve, 25% donut gauge, asset bars | `#8685ef` & `#b085ff` |
| **Corporate Wallet Card** | Diagonal liquid gradient mesh | Indian Bank Barur Corporate Card & balance | Gradient: `#f06292` &rarr; `#ba68c8` &rarr; `#7986cb` |

---

## 2. Implemented Features in Sample Output

```mermaid
flowchart LR
    A["Dark Obsidian Canvas (#161420)"] --> B["Left Icon Rail (Home, CRM, Quotes, Stores)"]
    A --> C["Top Bar (Title, Pill Search, Profile VS)"]
    A --> D["3 Donut Circular Gauges (90%, 25%, 68%)"]
    A --> E["Dual Undulating Spline Area Wave Chart"]
    A --> F["Asset & Deposit Quick Progress Bars"]
    A --> G["Floating Gradient Corporate Card (₹1,35,640)"]
    A --> H["Recent Transactions Operational Feed"]
```

1. **Left Minimalist Rail**:
   - Vertical navigation bar with active hot-pink indicator bar (`#ff5d7d`), home, CRM, quotes, and stores shortcuts.
2. **Top Header Bar**:
   - Bold "Dashboard" title with `Executive Cockpit` badge, rounded pill search input with magnifying glass, notification bell with glowing pink dot, and avatar badge.
3. **Circular Donut Gauges (Top Row)**:
   - **Total Invoiced**: `₹2,10,000` (90% circular pink progress ring).
   - **Procurement Expense**: `₹74,000` (25% circular periwinkle progress ring).
   - **Gross Margin**: `₹60,000` (68% circular violet progress ring).
4. **Dual Spline Area Graph (Middle Row)**:
   - Undulating smooth cubic bezier curves representing **Revenue Inflow** (`#ff5d7d` with glowing drop shadow) and **Stores & Purchases** (`#8685ef`).
   - Dashed horizontal gridlines, peak interactive node on Thursday high, and weekly day-of-week labels.
5. **Quick Metric Cards (Bottom Row)**:
   - **Inventory Asset Value**: `₹1,20,000` (`+5%`) with lavender progress bar.
   - **Customer Advance Pool**: `₹1,96,000` (`14%`) with hot pink progress bar.
6. **Corporate Card & Operational Stream (Right Column)**:
   - Floating diagonal liquid-mesh gradient corporate card (`₹1,35,640.00`) with contactless waves, microchip emblem, and masked digits `•••• •••• 2376`.
   - Live operational activity feed (JSW Steel, Schneider Electric, Ikea Infra, VRL Logistics LR, and Stores Bay 2).

---

## 3. How to View and Restore

- **To View the Sample Dashboard**:
  Open: **`http://localhost:3000/sample`** in your browser.
- **To Return to Your Current Version**:
  Click the top-right button **`[↺ Restore Current Enterprise Version]`** on the page or navigate to **`http://localhost:3000`**.
- **In Your Current Version**:
  A new badge **`[🎨 Sample Theme]`** in the header allows you to switch to this concept preview at any time.
