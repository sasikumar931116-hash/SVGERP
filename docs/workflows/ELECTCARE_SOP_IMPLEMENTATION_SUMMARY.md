# ELECTCARE ERP — SOP ENHANCEMENTS SUMMARY
## Implemented: Travel & Accommodation, Site Arrival & Safety, and Engineer Expenses & DA

---

### 1. SOP Permanent Master Retention
Per user instruction (*"remember this sop completly. In future if i ask to retriev the sop means you should get all these details"*), the entire **ELECTCARE (SOP) SALES & SERVICE** has been preserved verbatim in two permanent master locations:
- **In-Project Documentation:** [`docs/ELECTCARE_SOP_SALES_AND_SERVICE.md`](file:///C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/docs/ELECTCARE_SOP_SALES_AND_SERVICE.md)
- **Artifact Master:** [`ELECTCARE_SOP_MASTER.md`](file:///C:/Users/LENOVO/.gemini/antigravity/brain/3b7fe490-d810-422a-a587-4ec76e9aee01/ELECTCARE_SOP_MASTER.md)

Whenever you request retrieval of this SOP or any clause/stakeholder/workflow from it, all details are immediately retrievable.

---

### 2. Implementation Overview

#### Feature 1: Travel & Accommodation Requests (SOP Section 4.ix & Schedule Method)
- **Priority Matrix:**
  - **Schedule Priority:** Scheduled based on customer request date.
  - **Top Priority:** Immediate scheduling with emergency flag and pulsing badge.
- **Travel Allocation:**
  - **Domestic Travel:** Train / Cab / Flight based on availability.
  - **International Travel:** Dedicated Visa application tracking (`VISA_APPROVED`, softcopy PDF attachment) and Flight ticketing.
- **Accommodation Management:** Hotel (3-Star Company Std), Electcare Guest House, Client Site Quarters, or Per Diem self-arranged.
- **Workflow & UI Console:**
  - Added **`✈️ Travel & Stay Requests`** tab in [`apps/web/src/app/service/page.tsx`](file:///C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/apps/web/src/app/service/page.tsx).
  - Modal to raise new requests.
  - Action button for HR/Admin Desk to issue tickets, hotel vouchers, and attach travel dockets.

#### Feature 2: Site Arrival Protocol & Safety Check-in (SOP Section 5.iii & Arrived to Site)
- **Mandatory Safety Rule:** *"Attendance with live location AND safety photo."*
- **Live GPS Attendance Stamping:** Captures real-time `latitude`, `longitude`, accuracy, location landmark, and check-in timestamp.
- **PPE Checklist Verification:**
  - Safety Helmet (IS 2925)
  - Steel-Toe Safety Shoes (IS 15298)
  - High-Visibility Reflective Vest
  - Safety Glasses / Face Shield
  - Arc Flash Suit & Insulated Electrical Gloves (11kV/33kV)
  - Lockout / Tagout (LOTO) Kit
  - Site Permit to Work (PTW) Number
- **Safety Photo Upload:** Captures photo of engineer wearing all required PPE on site.
- **7-Step Arrived to Site Sequence:**
  1. *Discussion with Customer:* Meeting notes & key contact persons.
  2. *Problem Identification:* Exact measured values (voltages, currents, 850 RPM trip, bus timeouts).
  3. *Spare Assessment:* Radio toggle (Spares Available vs Spares Required $\rightarrow$ 4-Tier Field PR vs No Spares Needed).
  4. *Solution Execution:* Rewired communication lines, ramp parameters (42s), full load trial results.
  5. *SSR Report & Signoff:* Dual-portion sign-off completed with customer seal.
  6. *Customer Feedback & Rating:* Interactive 5-star rating + customer comments.
  7. *Finance Clearance:* Formal clearance badge allowing invoice preparation.
- **Printable SSR Update:** Updated [`site-service-report-document.tsx`](file:///C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/apps/web/src/components/service/site-service-report-document.tsx) to render the **"🦺 Site Safety Protocol & Mandatory PPE Verification (SOP Sec 5.iii)"** badge block with PTW reference.

#### Feature 3: Engineer Daily Expenses & Daily Allowance (DA) (SOP Section 4.iv, 4.vi & 5.ii/vi/viii/ix)
- **Ticket-Based Expense Logging:** Tracks daily expenses with bill numbers and softcopy attachments on a ticket basis.
- **Daily Allowance (DA) Engine:** Automatic per diem calculation (Standard ₹600/day domestic, ₹2,500/day overseas).
- **Budget & Man-Days Limit Rule (SOP Section 4.vi):**
  - Monitors Allowed Man-Days (PO limit) vs Actual Incurred.
  - Monitors Fixed Lumpsum Budget vs Actual Cost Incurred.
  - Visual Progress Bar and Overrun Alert: If charges exceed fixed limit, alerts client & sales engineer to obtain an approved supplementary work order.
- **4-Tier Approval Progression Stepper:**
  1. **Tier 1 — Engineer Submission:** Claim submitted upon ticket completion.
  2. **Tier 2 — Service Coordinator Approval:** Verifies bills against site visit dates and company travel limits.
  3. **Tier 3 — MD Final Sanction:** Sanctioned by Venugopal S for month-end payroll settlement.
  4. **Tier 4 — Finance Month-End Release:** Releases payment to engineer bank account with Bank UTR / Voucher entry.
- **Interactive Persona Actions:** Active user can approve at Tier 2 (Coordinator), Tier 3 (MD), or Tier 4 (Finance) based on the logged-in role!
