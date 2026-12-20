const fs = require('fs');
const path = require('path');

const clientAppPath = path.join(__dirname, '..', 'server', 'client_app.js');
let content = fs.readFileSync(clientAppPath, 'utf8');

// 1. MODALS INJECTION
const accountsModalsMarkup = `
  // 9.1 Record Customer Payment Receipt Modal (Tally F6)
  if (isRecordReceiptModalOpen) {
    const inv = customerInvoices.find(i => i.id === activeReceiptInvoiceId) || customerInvoices[0];
    modalHtml += \`
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-arrow-down-left text-emerald-600"></i>
              <span>Record Customer Payment Receipt (F6 Voucher)</span>
            </h3>
            <button onclick="closeRecordCustomerReceiptModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveRecordCustomerReceiptSubmit(event)" class="space-y-3 text-xs">
            <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl space-y-1">
              <div class="flex justify-between font-bold text-slate-800">
                <span>Customer: \${inv.customerName}</span>
                <span class="text-blue-700 font-mono">\${inv.invoiceNo}</span>
              </div>
              <div class="flex justify-between text-[11px] text-slate-600">
                <span>Total Invoice: ₹\${inv.grandTotal.toLocaleString('en-IN')}.00</span>
                <span>Already Paid: ₹\${inv.paidAmount.toLocaleString('en-IN')}.00</span>
                <span class="font-bold text-rose-600">Balance Due: ₹\${inv.balanceDue.toLocaleString('en-IN')}.00</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Receipt Amount (₹) *</label>
                <input id="rcptAmount" type="number" required value="\${inv.balanceDue || 50000}" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold text-emerald-700 text-right" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Receipt Date *</label>
                <input id="rcptDate" type="date" required value="\${new Date().toISOString().split('T')[0]}" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold" />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Payment Mode *</label>
                <select id="rcptMode" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="NEFT">NEFT Bank Transfer</option>
                  <option value="RTGS">RTGS High-Value Transfer</option>
                  <option value="IMPS">IMPS Immediate Payment</option>
                  <option value="Cheque">Bank Cheque / DD</option>
                  <option value="Cash">Cash Imprest</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Deposit To Account *</label>
                <select id="rcptAccount" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Indian Bank Barur Current A/C (6841009821)">Indian Bank Barur A/C (6841009821)</option>
                  <option value="Factory Petty Cash - Hosur Works Safe">Factory Petty Cash - Hosur</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">UTR / Ref Number *</label>
                <input id="rcptUtr" type="text" required placeholder="e.g. UTR-889104721" value="NEFT-\${Date.now().toString().slice(-6)}" class="w-full border rounded px-2.5 py-1.5 font-mono" />
              </div>
              <div>
                <label class="block font-semibold mb-1">TDS Deducted (₹) (if any)</label>
                <input id="rcptTds" type="number" value="0" class="w-full border rounded px-2.5 py-1.5 font-mono text-right" />
              </div>
            </div>

            <div class="p-2.5 bg-slate-50 border rounded text-[11px] text-slate-600">
              Posting this receipt will automatically credit <strong>Indian Bank Barur Current A/C</strong>, update customer balance to <strong>PAID</strong>, and record a balanced <strong>Tally F6 Receipt Voucher</strong> in Day Book.
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeRecordCustomerReceiptModal()" class="px-4 py-2 border rounded font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded shadow-xs">Post F6 Receipt</button>
            </div>
          </form>
        </div>
      </div>
    \`;
  }

  // 9.2 Record Vendor Payment Modal (Tally F5)
  if (isRecordVendorPaymentModalOpen) {
    const bill = vendorBills.find(b => b.id === activePaymentBillId) || vendorBills[0];
    modalHtml += \`
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-arrow-up-right text-rose-600"></i>
              <span>Disburse Vendor Payment (F5 Payment Voucher)</span>
            </h3>
            <button onclick="closeRecordVendorPaymentModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveRecordVendorPaymentSubmit(event)" class="space-y-3 text-xs">
            <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl space-y-1">
              <div class="flex justify-between font-bold text-slate-800">
                <span>Vendor: \${bill.vendorName}</span>
                <span class="text-amber-700 font-mono">\${bill.billNo}</span>
              </div>
              <div class="flex justify-between text-[11px] text-slate-600">
                <span>PO: \${bill.poNumber}</span>
                <span>Bill Total: ₹\${bill.grandTotal.toLocaleString('en-IN')}.00</span>
                <span class="font-bold text-rose-600">Payable: ₹\${bill.balanceDue.toLocaleString('en-IN')}.00</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Disbursement Amount (₹) *</label>
                <input id="pmtAmount" type="number" required value="\${bill.balanceDue || 50000}" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold text-rose-700 text-right" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Disbursement Date *</label>
                <input id="pmtDate" type="date" required value="\${new Date().toISOString().split('T')[0]}" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold" />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Payment Channel *</label>
                <select id="pmtMode" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="RTGS">RTGS Real-Time Transfer</option>
                  <option value="NEFT">NEFT National Clearing</option>
                  <option value="Cheque">Corporate Account Payee Cheque</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Remit From Bank A/C *</label>
                <select id="pmtAccount" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Indian Bank Barur Current A/C (6841009821)">Indian Bank Barur A/C (6841009821)</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block font-semibold mb-1">Bank UTR Reference *</label>
              <input id="pmtUtr" type="text" required placeholder="e.g. UTR-RTGS-99120" value="RTGS-\${Date.now().toString().slice(-6)}" class="w-full border rounded px-2.5 py-1.5 font-mono" />
            </div>

            <div class="p-2.5 bg-slate-50 border rounded text-[11px] text-slate-600">
              Debits <strong>Indian Bank Barur A/C</strong>, updates supplier bill status, reconciles eligible ITC (₹\${bill.itcAmount.toLocaleString('en-IN')}), and creates a balanced <strong>Tally F5 Payment Voucher</strong>.
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeRecordVendorPaymentModal()" class="px-4 py-2 border rounded font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded shadow-xs">Remit Payment (F5)</button>
            </div>
          </form>
        </div>
      </div>
    \`;
  }

  // 9.3 Contra Voucher Modal (Tally F4)
  if (isContraModalOpen) {
    modalHtml += \`
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-arrow-right-arrow-left text-blue-600"></i>
              <span>Post Contra Voucher (F4 Bank / Cash Transfer)</span>
            </h3>
            <button onclick="closeRecordContraModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveRecordContraSubmit(event)" class="space-y-3 text-xs">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Source Account (Debit/Credit) *</label>
                <select id="contraFrom" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Indian Bank Barur Current A/C (6841009821)">Indian Bank Barur A/C</option>
                  <option value="Factory Petty Cash - Hosur Works Safe">Factory Petty Cash Hosur</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Destination Account *</label>
                <select id="contraTo" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Factory Petty Cash - Hosur Works Safe">Factory Petty Cash Hosur</option>
                  <option value="Indian Bank Barur Current A/C (6841009821)">Indian Bank Barur A/C</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Transfer Amount (₹) *</label>
                <input id="contraAmount" type="number" required value="15000" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold text-right" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Transfer Date *</label>
                <input id="contraDate" type="date" required value="\${new Date().toISOString().split('T')[0]}" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold" />
              </div>
            </div>

            <div>
              <label class="block font-semibold mb-1">Self-Cheque / Transfer Ref *</label>
              <input id="contraChq" type="text" placeholder="e.g. Self Cheque #CHQ-004128" value="CHQ-\${Date.now().toString().slice(-5)}" class="w-full border rounded px-2.5 py-1.5 font-mono" />
            </div>

            <div class="p-2.5 bg-blue-50 border border-blue-200 rounded text-[11px] text-blue-900">
              Contra rules enforce zero net change to overall liquidity: one liquid asset decreases while another liquid asset increases by the exact same amount.
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeRecordContraModal()" class="px-4 py-2 border rounded font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded shadow-xs">Post F4 Contra</button>
            </div>
          </form>
        </div>
      </div>
    \`;
  }

  // 9.4 Add General Ledger Account Modal (Finance Head / MD)
  if (isAddAccountModalOpen) {
    modalHtml += \`
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200">
          <div class="flex justify-between items-center border-b pb-3">
            <h3 class="text-base font-black text-slate-900 flex items-center space-x-2">
              <i class="fa-solid fa-sitemap text-indigo-600"></i>
              <span>Add General Ledger Account Head</span>
            </h3>
            <button onclick="closeAddAccountModal()" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
          </div>
          <form onsubmit="saveAddAccountSubmit(event)" class="space-y-3 text-xs">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Account Code *</label>
                <input id="coaCode" type="text" required placeholder="e.g. 1135" class="w-full border rounded px-2.5 py-1.5 font-mono font-bold" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Account Type *</label>
                <select id="coaType" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Asset">Asset (1000)</option>
                  <option value="Liability">Liability (2000)</option>
                  <option value="Equity">Equity (3000)</option>
                  <option value="Revenue">Revenue (4000)</option>
                  <option value="Expense">Expense (5000)</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block font-semibold mb-1">Account Title / Ledger Name *</label>
              <input id="coaName" type="text" required placeholder="e.g. Sundry Debtors - BHEL Ranipet" class="w-full border rounded px-2.5 py-1.5 font-bold" />
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold mb-1">Parent Group *</label>
                <input id="coaParent" type="text" required value="1130 Accounts Receivable" class="w-full border rounded px-2.5 py-1.5" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Normal Balance *</label>
                <select id="coaDrCr" class="w-full border rounded px-2.5 py-1.5 font-bold">
                  <option value="Dr">Dr (Debit Nature)</option>
                  <option value="Cr">Cr (Credit Nature)</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block font-semibold mb-1">Opening Balance (₹)</label>
              <input id="coaBal" type="number" value="0" class="w-full border rounded px-2.5 py-1.5 font-mono text-right" />
            </div>

            <div class="flex justify-end space-x-2 pt-2 border-t">
              <button type="button" onclick="closeAddAccountModal()" class="px-4 py-2 border rounded font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded shadow-xs">Save Account Head</button>
            </div>
          </form>
        </div>
      </div>
    \`;
  }
`;

// Insert modals into renderModals right after isPostVoucherModalOpen block
const postVoucherBlockEnd = `        </div>\r\n      </div>\r\n    \`;\r\n  }\r\n\r\n  // 10. Travel & Stay Request Modal`;
const postVoucherBlockEndLF = `        </div>\n      </div>\n    \`;\n  }\n\n  // 10. Travel & Stay Request Modal`;

if (content.includes(postVoucherBlockEnd)) {
  content = content.replace(postVoucherBlockEnd, `        </div>\r\n      </div>\r\n    \`;\r\n  }\r\n` + accountsModalsMarkup + `\r\n  // 10. Travel & Stay Request Modal`);
  console.log('Injected accountsModalsMarkup into renderModals (CRLF)');
} else if (content.includes(postVoucherBlockEndLF)) {
  content = content.replace(postVoucherBlockEndLF, `        </div>\n      </div>\n    \`;\n  }\n` + accountsModalsMarkup + `\n  // 10. Travel & Stay Request Modal`);
  console.log('Injected accountsModalsMarkup into renderModals (LF)');
} else {
  console.error('Could not find postVoucherBlockEnd anchor in renderModals!');
  process.exit(1);
}

fs.writeFileSync(clientAppPath, content, 'utf8');
console.log('Modals injected successfully into client_app.js!');
