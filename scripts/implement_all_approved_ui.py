# scripts/implement_all_approved_ui.py
import sys
sys.stdout.reconfigure(encoding='utf-8')

client_js_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
with open(client_js_path, 'r', encoding='utf-8') as f:
    code = f.read()

print("Initial code length:", len(code))

# =========================================================================
# 1. Update COMPANY definition
# =========================================================================
old_company = '''const COMPANY = {
  name: 'SVG ELECTRIC & CONTROL PRODUCTS',
  groupName: 'FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED',
  brandTagline: 'FEEL THE EXCELLENCE',
  subtitle: 'Switchgear & Industrial Control Panels | Feel The Excellence',
  regAddress: '# 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri (Dt) - 635201, Tamil Nadu, India.',
  worksAddress: 'Door No.: 5/191/23A, Plot No.136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur - 635126.',
  phones: '+91 88707 19804 / +91 63827 92780',
  emails: 'sales@svgelectric.com / venugopal@svgelectric.com',
  website: 'www.svgelectric.com',
  gstin: '33AAAFS1234F1ZP',
  pan: 'AAAFS1234F',
  cin: 'U31909TZ2024PTC033481',
  bank: 'Indian Bank, Barur Branch | A/C: 6662833298 | IFSC: IDIB000B012',
  md: 'Venugopal S (Managing Director)',
};'''

if old_company not in code:
    old_comp_alt = '''const COMPANY = {
  name: 'FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED',
  subtitle: 'Formerly SVG Electric & Control Products',
  regAddress: '# 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri - 635201, Tamil Nadu, India.',
  worksAddress: 'Door No.: 5/191/23A, Plot No.136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur - 635126.',
  phones: '+91 88707 19804 / +91 63827 92780',
  emails: 'venugopal@svgelectric.com / svgelectric@gmail.com',
  gstin: '33AAGCF3971J1ZH',
  pan: 'AAGCF3971J',
  cin: 'U31909TZ2024PTC033481',
  bank: 'Indian Bank, Barur Branch | A/C: 6662833298 | IFSC: IDIB000B012',
  md: 'Venugopal S (Managing Director)',
};'''
    if old_comp_alt in code:
        code = code.replace(old_comp_alt, old_company, 1)
        print("[OK] Replaced COMPANY definition with SVG Electric & Barur address")
else:
    print("[INFO] COMPANY definition already up-to-date")

# =========================================================================
# 2. Add state variables for Command Palette and Inspection Drawer if not present
# =========================================================================
if 'let isCommandPaletteOpen = false;' not in code:
    code = code.replace("let activeSalesSubTab = 'quotations';", "let activeSalesSubTab = 'quotations';\nlet isCommandPaletteOpen = false;\nlet commandPaletteQuery = '';\nlet inspectedDocument = null;")
    print("[OK] Injected Command Palette and Inspection Drawer state variables")

# =========================================================================
# 3. Inject Drawer and Command Palette functions before Routing logic
# =========================================================================
drawer_and_palette = '''
// =============================================================
// CONCEPTUAL FEATURE 3: SLIDE-OVER INSPECTION DRAWER CONTROLLER
// =============================================================
function openInspectionDrawer(type, id) {
  inspectedDocument = { type, id };
  renderInspectionDrawer();
  if (typeof document !== 'undefined') {
    const overlay = document.getElementById('drawerOverlay');
    const drawer = document.getElementById('documentInspectionDrawer');
    if (overlay && drawer) {
      overlay.classList.remove('hidden');
      setTimeout(() => {
        overlay.classList.remove('opacity-0');
        overlay.classList.add('opacity-100');
        drawer.classList.remove('translate-x-full');
      }, 10);
    }
  }
}

function closeInspectionDrawer() {
  if (typeof document !== 'undefined') {
    const overlay = document.getElementById('drawerOverlay');
    const drawer = document.getElementById('documentInspectionDrawer');
    if (overlay && drawer) {
      overlay.classList.remove('opacity-100');
      overlay.classList.add('opacity-0');
      drawer.classList.add('translate-x-full');
      setTimeout(() => {
        overlay.classList.add('hidden');
        inspectedDocument = null;
      }, 300);
    }
  }
}

function renderInspectionDrawer() {
  if (typeof document === 'undefined') return;
  const drawer = document.getElementById('documentInspectionDrawer');
  if (!drawer || !inspectedDocument) return;

  const { type, id } = inspectedDocument;

  if (type === 'quote') {
    const q = salesQuotations.find(it => it.id === id) || salesQuotations[0];
    drawer.innerHTML = `
      <div class="h-full flex flex-col justify-between bg-white text-slate-800 font-sans">
        <!-- Drawer Header -->
        <div class="p-5 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-lg bg-rose-600/20 text-rose-500 flex items-center justify-center font-bold text-sm border border-rose-500/30">
              <i class="fa-solid fa-file-invoice-dollar"></i>
            </div>
            <div>
              <div class="flex items-center space-x-2">
                <span class="font-mono font-black text-sm text-blue-300">${q.quotationNumber}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  (q.version || 1) > 1 ? 'bg-amber-500/30 text-amber-300 border border-amber-400/40' : 'bg-slate-800 text-slate-300'
                }">V${q.version || 1}</span>
              </div>
              <p class="text-[11px] text-slate-400 mt-0.5">${q.customerName} • ${q.date}</p>
            </div>
          </div>
          <button onclick="closeInspectionDrawer()" class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors">
            <i class="fa-solid fa-xmark text-sm"></i>
          </button>
        </div>

        <!-- Drawer Scrollable Body -->
        <div class="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
          <!-- Status Banner -->
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <span class="text-slate-500 font-semibold">Workflow Status:</span>
            <span class="px-3 py-1 rounded-full text-xs font-black ${
              q.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
              q.status === 'SHARED_WITH_CUSTOMER' ? 'bg-sky-100 text-sky-900 border border-sky-300' :
              q.status === 'REVISION_REQUESTED' ? 'bg-amber-100 text-amber-900 border border-amber-300' :
              q.status === 'CLIENT_PO_RECEIVED' ? 'bg-indigo-100 text-indigo-900 border border-indigo-300' :
              q.status === 'SO_CREATED' ? 'bg-purple-100 text-purple-900 border border-purple-300' :
              'bg-amber-50 text-amber-800 animate-pulse'
            }">
              ● ${q.status.replace(/_/g, ' ')}
            </span>
          </div>

          <!-- Financial Snapshot -->
          <div class="grid grid-cols-2 gap-3 text-xs">
            <div class="p-3 bg-blue-50/70 border border-blue-200 rounded-xl">
              <span class="text-[10px] text-blue-800 font-bold uppercase tracking-wider block">Grand Total</span>
              <span class="text-xl font-black font-mono text-blue-950 mt-1 block">₹${q.grandTotal.toLocaleString('en-IN')}.00</span>
              <span class="text-[10px] text-blue-700">Taxable: ₹${q.subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <span class="text-[10px] text-slate-600 font-bold uppercase tracking-wider block">GST Breakdown</span>
              <span class="text-xs font-bold font-mono text-slate-900 mt-1 block">18% Standard Rate</span>
              <span class="text-[10px] text-slate-500">CGST ₹${(q.cgst || 0).toLocaleString('en-IN')} + SGST ₹${(q.sgst || 0).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <!-- Customer & Works Location -->
          <div class="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
            <h4 class="font-bold text-slate-900 text-xs border-b pb-1.5 flex items-center space-x-1.5">
              <i class="fa-solid fa-building text-slate-500"></i>
              <span>Customer & Delivery Details</span>
            </h4>
            <div class="grid grid-cols-2 gap-2 text-[11px] text-slate-700">
              <div><strong>Company:</strong> ${q.customerName}</div>
              <div><strong>Contact:</strong> ${q.contactPerson}</div>
              <div><strong>Phone:</strong> +91 ${q.phone}</div>
              <div><strong>Email:</strong> ${q.email}</div>
              <div><strong>GSTIN:</strong> <span class="font-mono font-bold">${q.gstin}</span></div>
              <div><strong>Validity:</strong> ${q.validityDays || 30} Days</div>
              <div class="col-span-2"><strong>Works Address:</strong> ${q.siteAddress}</div>
            </div>
          </div>

          <!-- Bill of Materials (BOM) Items -->
          <div class="space-y-2">
            <h4 class="font-bold text-slate-900 text-xs flex items-center justify-between">
              <span>BOM Specifications (${q.items.length} Modules)</span>
              <span class="font-mono text-slate-500 font-bold">HSN: 85372000</span>
            </h4>
            <div class="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden bg-white">
              ${q.items.map(it => `
                <div class="p-3 text-[11px] flex justify-between items-start">
                  <div>
                    <strong class="text-slate-900 block">${it.description}</strong>
                    <span class="text-slate-500 text-[10px] font-mono">Qty: ${it.qty} ${it.uom} • Make: Schneider / L&T</span>
                  </div>
                  <div class="text-right font-mono font-bold text-slate-900">
                    ₹${it.amount.toLocaleString('en-IN')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Client PO Details if present -->
          ${q.clientPo ? `
            <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs space-y-1">
              <span class="text-emerald-900 font-bold flex items-center space-x-1.5">
                <i class="fa-solid fa-file-circle-check text-emerald-600"></i>
                <span>Confirmed Client PO: ${q.clientPo.poNumber}</span>
              </span>
              <p class="text-[11px] text-emerald-800">Date: ${q.clientPo.poDate} • Value: ₹${(q.clientPo.poValue || q.grandTotal).toLocaleString('en-IN')}</p>
              <span class="inline-flex items-center space-x-1 px-2 py-0.5 bg-white text-emerald-900 rounded border border-emerald-300 text-[10px] font-mono font-bold">
                <i class="fa-solid fa-paperclip"></i>
                <span>${q.clientPo.attachedFileName}</span>
              </span>
            </div>
          ` : ''}

          <!-- Lifecycle Audit Trail -->
          <div class="space-y-2">
            <h4 class="font-bold text-slate-900 text-xs flex items-center space-x-1.5">
              <i class="fa-solid fa-clock-rotate-left text-slate-500"></i>
              <span>Quotation Traceability Logs</span>
            </h4>
            <div class="space-y-1.5 max-h-48 overflow-y-auto">
              ${(q.logs || []).map(l => `
                <div class="p-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] space-y-0.5">
                  <div class="flex justify-between items-center text-slate-500 font-mono">
                    <span>${l.timestamp}</span>
                    <strong class="text-slate-700">${l.actor}</strong>
                  </div>
                  <strong class="text-slate-900 block font-medium">${l.stage}</strong>
                  <p class="text-slate-600">${l.notes}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Drawer Action Footer -->
        <div class="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between gap-2">
          <button onclick="openQuotePrintPreview('${q.id}'); closeInspectionDrawer();" class="px-3 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl text-xs flex items-center space-x-1.5 transition-colors">
            <i class="fa-solid fa-print"></i>
            <span>Print Preview</span>
          </button>
          
          <div class="flex items-center space-x-2">
            ${q.status === 'PENDING_SALES_MANAGER_APPROVAL' && (currentRole === 'SALES_MANAGER' || currentRole === 'MD') ? `
              <button onclick="approveQuotationAsManager('${q.id}'); closeInspectionDrawer();" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-xs">
                ✓ Approve
              </button>
            ` : ''}
            ${q.status === 'APPROVED' && (currentRole === 'SALES_USER' || currentRole === 'MD') ? `
              <button onclick="openShareEmailModal('${q.id}'); closeInspectionDrawer();" class="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-xs flex items-center space-x-1.5">
                <i class="fa-solid fa-paper-plane"></i>
                <span>Share Mail</span>
              </button>
            ` : ''}
            ${q.status === 'CLIENT_PO_RECEIVED' ? `
              <button onclick="autoGenerateSalesOrder('${q.id}'); closeInspectionDrawer();" class="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs shadow-xs flex items-center space-x-1.5">
                <i class="fa-solid fa-bolt"></i>
                <span>Auto SO</span>
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  } else if (type === 'so' || type === 'invoice' || type === 'po') {
    const so = salesOrders.find(it => it.id === id) || salesOrders[0];
    drawer.innerHTML = `
      <div class="h-full flex flex-col justify-between bg-white text-slate-800 font-sans">
        <!-- Drawer Header -->
        <div class="p-5 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-lg bg-purple-600/20 text-purple-400 flex items-center justify-center font-bold text-sm border border-purple-500/30">
              <i class="fa-solid fa-file-contract"></i>
            </div>
            <div>
              <div class="flex items-center space-x-2">
                <span class="font-mono font-black text-sm text-purple-300">${so.soNumber}</span>
                <span class="text-[10px] text-slate-400 font-mono">PO: ${so.poNumber}</span>
              </div>
              <p class="text-[11px] text-slate-400 mt-0.5">${so.customerName} • ${so.date}</p>
            </div>
          </div>
          <button onclick="closeInspectionDrawer()" class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors">
            <i class="fa-solid fa-xmark text-sm"></i>
          </button>
        </div>

        <!-- Drawer Scrollable Body -->
        <div class="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
          <!-- Status Banner -->
          <div class="p-3 bg-purple-50/70 rounded-xl border border-purple-200 flex items-center justify-between">
            <span class="text-purple-900 font-bold">Execution Stage:</span>
            <span class="px-3 py-1 rounded-full text-xs font-black bg-purple-600 text-white shadow-xs">
              ${so.status.replace(/_/g, ' ')}
            </span>
          </div>

          <!-- Document Artifacts Cards -->
          <div class="grid grid-cols-2 gap-3 text-xs">
            <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl">
              <span class="text-[10px] text-blue-800 font-bold uppercase tracking-wider block">Proforma Invoice</span>
              ${so.proformaInvoice ? `
                <span class="font-mono font-bold text-blue-900 block mt-1">${so.proformaInvoice.piNumber}</span>
                <span class="text-[10px] text-blue-700">Date: ${so.proformaInvoice.piDate} • ₹${(so.proformaInvoice.grandTotal || so.grandTotal).toLocaleString('en-IN')}</span>
              ` : '<span class="text-slate-400 text-[10px] mt-1 block">Awaiting Coordinator</span>'}
            </div>
            <div class="p-3 bg-teal-50 border border-teal-200 rounded-xl">
              <span class="text-[10px] text-teal-800 font-bold uppercase tracking-wider block">Payment Remittance</span>
              ${so.payment ? `
                <span class="font-mono font-bold text-teal-900 block mt-1">₹${so.payment.amount.toLocaleString('en-IN')}</span>
                <span class="text-[10px] text-teal-700 font-mono">UTR: ${so.payment.utrNumber}</span>
              ` : '<span class="text-slate-400 text-[10px] mt-1 block">Awaiting Payment</span>'}
            </div>
            <div class="p-3 bg-purple-50 border border-purple-200 rounded-xl">
              <span class="text-[10px] text-purple-800 font-bold uppercase tracking-wider block">GST Tax Invoice</span>
              ${so.taxInvoice ? `
                <span class="font-mono font-bold text-purple-900 block mt-1">${so.taxInvoice.invoiceNumber}</span>
                <span class="text-[10px] text-purple-700">Tally F8 Sales Posted (${so.taxInvoice.invoiceDate})</span>
              ` : '<span class="text-slate-400 text-[10px] mt-1 block">Pending Tax Inv</span>'}
            </div>
            <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
              <span class="text-[10px] text-emerald-800 font-bold uppercase tracking-wider block">Logistics & LR</span>
              ${so.logisticsDispatch ? `
                <span class="font-mono font-bold text-emerald-900 block mt-1">LR #${so.logisticsDispatch.lrNumber}</span>
                <span class="text-[10px] text-emerald-700">${so.logisticsDispatch.transporter}</span>
              ` : '<span class="text-slate-400 text-[10px] mt-1 block">Pending Dispatch</span>'}
            </div>
          </div>

          <!-- Attached Document Preview Card -->
          <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <div class="w-9 h-9 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center text-sm font-bold border border-rose-200">
                <i class="fa-solid fa-file-pdf"></i>
              </div>
              <div>
                <strong class="text-slate-900 block font-mono text-[11px]">${so.attachedFileName || 'PO_DOCUMENT.pdf'}</strong>
                <span class="text-slate-500 text-[10px]">Attached Client Purchase Order</span>
              </div>
            </div>
            <span class="px-2.5 py-1 bg-white border border-slate-300 rounded text-[10px] font-bold text-slate-700 shadow-2xs">
              ✓ Attached & Verified
            </span>
          </div>

          <!-- Compliance Sign-off Details -->
          <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <h4 class="font-bold text-slate-900 text-xs border-b pb-1.5 flex items-center space-x-1.5">
              <i class="fa-solid fa-stamp text-emerald-600"></i>
              <span>Finance Compliance Sign-off</span>
            </h4>
            <div class="space-y-1 text-[11px] text-slate-700">
              <div class="flex items-center space-x-1.5">
                <i class="fa-solid fa-circle-check text-emerald-600"></i>
                <span>Customer KYC: <strong>${so.customerName}</strong> (${so.shippingAddress})</span>
              </div>
              <div class="flex items-center space-x-1.5">
                <i class="fa-solid fa-circle-check text-emerald-600"></i>
                <span>Bank: <strong>Indian Bank Barur (A/C: 6662833298, IFSC: IDIB000B012)</strong></span>
              </div>
              <div class="flex items-center space-x-1.5">
                <i class="fa-solid fa-circle-check text-emerald-600"></i>
                <span>GSTIN: <span class="font-mono font-bold text-slate-900">${so.customerGstin}</span></span>
              </div>
              ${so.financeApprovedBy ? `
                <div class="text-[10px] text-slate-500 pt-1 border-t mt-1 font-mono">
                  Signed off by: ${so.financeApprovedBy} (${so.financeApprovedAt || ''})
                </div>
              ` : ''}
            </div>
          </div>

          <!-- Lifecycle Logs -->
          <div class="space-y-2">
            <h4 class="font-bold text-slate-900 text-xs flex items-center space-x-1.5">
              <i class="fa-solid fa-timeline text-slate-500"></i>
              <span>Lifecycle History (${(so.logs || []).length} Events)</span>
            </h4>
            <div class="space-y-1.5 max-h-48 overflow-y-auto">
              ${(so.logs || []).map(l => `
                <div class="p-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] space-y-0.5">
                  <div class="flex justify-between items-center text-slate-500 font-mono">
                    <span>${l.timestamp}</span>
                    <strong class="text-slate-700">${l.actor}</strong>
                  </div>
                  <strong class="text-slate-900 block font-medium">${l.stage}</strong>
                  <p class="text-slate-600">${l.notes}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Drawer Action Footer -->
        <div class="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-end space-x-2">
          <button onclick="closeInspectionDrawer()" class="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl text-xs transition-colors">
            Close
          </button>
        </div>
      </div>
    `;
  } else if (type === 'lead') {
    const l = crmLeads.find(it => it.id === id) || crmLeads[0];
    drawer.innerHTML = `
      <div class="h-full flex flex-col justify-between bg-white text-slate-800 font-sans">
        <!-- Drawer Header -->
        <div class="p-5 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold text-sm border border-blue-500/30">
              <i class="fa-solid fa-address-book"></i>
            </div>
            <div>
              <h3 class="font-bold text-sm text-slate-100">${l.company}</h3>
              <p class="text-[11px] text-slate-400 mt-0.5">${l.contact} • +91 ${l.phone}</p>
            </div>
          </div>
          <button onclick="closeInspectionDrawer()" class="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors">
            <i class="fa-solid fa-xmark text-sm"></i>
          </button>
        </div>

        <!-- Drawer Scrollable Body -->
        <div class="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <span class="text-slate-600 font-semibold">KYC Verification Status:</span>
            <span class="px-3 py-1 rounded-full text-xs font-bold ${
              l.status === 'KYC Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
            }">
              ● ${l.status}
            </span>
          </div>

          <div class="p-4 bg-white border border-slate-200 rounded-xl space-y-2 text-[11px]">
            <div><strong>GSTIN:</strong> <span class="font-mono font-bold text-slate-900">${l.gstin}</span></div>
            <div><strong>Derived PAN:</strong> <span class="font-mono text-slate-700">${l.pan}</span></div>
            <div><strong>Enquiry Category:</strong> ${l.type}</div>
            <div><strong>Mobile (10 Digits):</strong> +91 ${l.phone}</div>
          </div>
        </div>

        <!-- Drawer Footer -->
        <div class="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between">
          ${l.status === 'Pending KYC' ? `
            <button onclick="verifyLeadKyc('${l.id}'); closeInspectionDrawer();" class="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs">
              ✓ Verify KYC
            </button>
          ` : '<span class="text-emerald-700 font-bold text-xs">✓ KYC Verified</span>'}
          <button onclick="openCreateQuoteForLead('${l.id}'); closeInspectionDrawer();" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-xs flex items-center space-x-1.5">
            <i class="fa-solid fa-file-invoice-dollar"></i>
            <span>Convert to Quotation</span>
          </button>
        </div>
      </div>
    `;
  }
}

// =============================================================
// CONCEPTUAL FEATURE 5: UNIVERSAL COMMAND CENTER (Ctrl + K)
// =============================================================
function openCommandPalette() {
  isCommandPaletteOpen = true;
  commandPaletteQuery = '';
  renderCommandPalette();
  if (typeof document !== 'undefined') {
    const modal = document.getElementById('commandPaletteModal');
    if (modal) {
      modal.classList.remove('hidden');
      setTimeout(() => {
        modal.classList.remove('opacity-0');
        modal.classList.add('opacity-100');
        const input = document.getElementById('commandPaletteInput');
        if (input) input.focus();
      }, 10);
    }
  }
}

function closeCommandPalette() {
  if (typeof document !== 'undefined') {
    const modal = document.getElementById('commandPaletteModal');
    if (modal) {
      modal.classList.remove('opacity-100');
      modal.classList.add('opacity-0');
      setTimeout(() => {
        modal.classList.add('hidden');
        isCommandPaletteOpen = false;
      }, 200);
    }
  }
}

function toggleCommandPalette() {
  if (isCommandPaletteOpen) closeCommandPalette();
  else openCommandPalette();
}

function setCommandPaletteQuery(q) {
  commandPaletteQuery = q;
  renderCommandPalette();
}

function renderCommandPalette() {
  if (typeof document === 'undefined') return;
  const container = document.getElementById('commandPaletteContent');
  if (!container) return;

  const query = (commandPaletteQuery || '').toLowerCase().trim();

  // Search matches
  const matchQuotes = salesQuotations.filter(q =>
    !query || q.quotationNumber.toLowerCase().includes(query) || q.customerName.toLowerCase().includes(query) || q.contactPerson.toLowerCase().includes(query)
  ).slice(0, 4);

  const matchSOs = salesOrders.filter(so =>
    !query || so.soNumber.toLowerCase().includes(query) || so.customerName.toLowerCase().includes(query) || so.poNumber.toLowerCase().includes(query)
  ).slice(0, 4);

  const matchLeads = crmLeads.filter(l =>
    !query || l.company.toLowerCase().includes(query) || l.contact.toLowerCase().includes(query) || l.gstin.toLowerCase().includes(query)
  ).slice(0, 3);

  container.innerHTML = `
    <!-- Top Search Input -->
    <div class="p-4 border-b border-slate-800 flex items-center space-x-3 bg-slate-950">
      <i class="fa-solid fa-magnifying-glass text-rose-500 text-sm"></i>
      <input
        type="text"
        id="commandPaletteInput"
        placeholder="Type a customer name, quote #, PO #, lead, or command..."
        value="${commandPaletteQuery}"
        oninput="setCommandPaletteQuery(this.value)"
        class="w-full bg-transparent text-sm font-medium text-white placeholder-slate-500 focus:outline-hidden"
      />
      <button onclick="closeCommandPalette()" class="text-xs text-slate-500 hover:text-white px-2 py-1 rounded bg-slate-800 border border-slate-700">ESC</button>
    </div>

    <!-- Results Container -->
    <div class="max-h-96 overflow-y-auto p-3 space-y-3 text-xs">
      <!-- Quick Navigation Commands (When Query is Short) -->
      ${!query ? `
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 block mb-1.5">Direct Navigation</span>
          <div class="grid grid-cols-2 gap-1.5">
            <button onclick="navigate('dashboard'); closeCommandPalette();" class="p-2 bg-slate-800/60 hover:bg-slate-800 text-left rounded-xl flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
              <i class="fa-solid fa-gauge text-blue-400 w-4"></i>
              <span>Dashboard & Cockpit</span>
            </button>
            <button onclick="navigate('crm'); closeCommandPalette();" class="p-2 bg-slate-800/60 hover:bg-slate-800 text-left rounded-xl flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
              <i class="fa-solid fa-address-book text-emerald-400 w-4"></i>
              <span>CRM & Qualified Leads</span>
            </button>
            <button onclick="navigate('sales'); setSalesSubTab('quotations'); closeCommandPalette();" class="p-2 bg-slate-800/60 hover:bg-slate-800 text-left rounded-xl flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
              <i class="fa-solid fa-file-invoice-dollar text-sky-400 w-4"></i>
              <span>Quotations Pipeline</span>
            </button>
            <button onclick="navigate('sales'); setSalesSubTab('orders'); closeCommandPalette();" class="p-2 bg-slate-800/60 hover:bg-slate-800 text-left rounded-xl flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
              <i class="fa-solid fa-file-contract text-purple-400 w-4"></i>
              <span>Sales Orders Register</span>
            </button>
            <button onclick="navigate('sales'); setSalesSubTab('pos'); closeCommandPalette();" class="p-2 bg-slate-800/60 hover:bg-slate-800 text-left rounded-xl flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
              <i class="fa-solid fa-receipt text-amber-400 w-4"></i>
              <span>Client POs Register</span>
            </button>
            <button onclick="navigate('sales'); setSalesSubTab('invoices'); closeCommandPalette();" class="p-2 bg-slate-800/60 hover:bg-slate-800 text-left rounded-xl flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
              <i class="fa-solid fa-truck-fast text-cyan-400 w-4"></i>
              <span>Invoices & Dispatches</span>
            </button>
          </div>
        </div>
      ` : ''}

      <!-- Matching Quotations -->
      ${matchQuotes.length > 0 ? `
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 block mb-1">Quotations (${matchQuotes.length})</span>
          <div class="space-y-1">
            ${matchQuotes.map(q => `
              <div onclick="navigate('sales'); setSalesSubTab('quotations'); openInspectionDrawer('quote', '${q.id}'); closeCommandPalette();" class="p-2.5 bg-slate-800/50 hover:bg-blue-900/40 rounded-xl cursor-pointer flex items-center justify-between border border-transparent hover:border-blue-700/60 transition-colors">
                <div class="flex items-center space-x-2.5">
                  <i class="fa-solid fa-file-lines text-blue-400"></i>
                  <div>
                    <span class="font-mono font-bold text-slate-200">${q.quotationNumber}</span>
                    <span class="text-[11px] text-slate-400 block">${q.customerName} • ₹${q.grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">${q.status.replace(/_/g, ' ')}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Matching Sales Orders -->
      ${matchSOs.length > 0 ? `
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 block mb-1">Sales Orders & POs (${matchSOs.length})</span>
          <div class="space-y-1">
            ${matchSOs.map(so => `
              <div onclick="navigate('sales'); setSalesSubTab('orders'); openInspectionDrawer('so', '${so.id}'); closeCommandPalette();" class="p-2.5 bg-slate-800/50 hover:bg-purple-900/40 rounded-xl cursor-pointer flex items-center justify-between border border-transparent hover:border-purple-700/60 transition-colors">
                <div class="flex items-center space-x-2.5">
                  <i class="fa-solid fa-file-contract text-purple-400"></i>
                  <div>
                    <span class="font-mono font-bold text-slate-200">${so.soNumber}</span>
                    <span class="text-[11px] text-slate-400 block">${so.customerName} • PO: ${so.poNumber}</span>
                  </div>
                </div>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-900/50 text-purple-200 border border-purple-700/50">${so.status.replace(/_/g, ' ')}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Matching CRM Leads -->
      ${matchLeads.length > 0 ? `
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 block mb-1">Qualified Leads (${matchLeads.length})</span>
          <div class="space-y-1">
            ${matchLeads.map(l => `
              <div onclick="navigate('crm'); openInspectionDrawer('lead', '${l.id}'); closeCommandPalette();" class="p-2.5 bg-slate-800/50 hover:bg-emerald-900/40 rounded-xl cursor-pointer flex items-center justify-between border border-transparent hover:border-emerald-700/60 transition-colors">
                <div class="flex items-center space-x-2.5">
                  <i class="fa-solid fa-building text-emerald-400"></i>
                  <div>
                    <span class="font-bold text-slate-200">${l.company}</span>
                    <span class="text-[11px] text-slate-400 block">${l.contact} • +91 ${l.phone}</span>
                  </div>
                </div>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-900/50 text-emerald-300 border border-emerald-700/50">${l.status}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${matchQuotes.length === 0 && matchSOs.length === 0 && matchLeads.length === 0 && query ? `
        <div class="p-8 text-center text-slate-500">
          <i class="fa-solid fa-magnifying-glass text-2xl text-slate-600 mb-2 block"></i>
          <span>No documents or commands found matching "${query}".</span>
        </div>
      ` : ''}
    </div>

    <!-- Command Palette Footer -->
    <div class="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
      <div class="flex items-center space-x-3">
        <span><kbd class="px-1 py-0.5 bg-slate-800 text-slate-400 rounded">↑↓</kbd> Navigate</span>
        <span><kbd class="px-1 py-0.5 bg-slate-800 text-slate-400 rounded">ESC</kbd> Close</span>
      </div>
      <span class="text-slate-400 font-mono">ElectCare Spotlight v2.0</span>
    </div>
  `;
}
'''

routing_anchor = '// =============================================================\n// ROUTING & CONTROLLER LOGIC'
if routing_anchor in code:
    code = code.replace(routing_anchor, drawer_and_palette + '\n' + routing_anchor, 1)
    print("[OK] Injected Drawer and Command Palette functions before Routing logic")
else:
    print("[FAIL] routing_anchor not found")
    sys.exit(1)

with open(client_js_path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Stage 1 complete! Now updating Dashboard Deal Velocity Radar & table action buttons.")
