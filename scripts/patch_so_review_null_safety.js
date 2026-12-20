const fs = require('fs');
const path = 'C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.js';
let content = fs.readFileSync(path, 'utf8');

const isCRLF = content.includes('\r\n');
let norm = content.replace(/\r\n/g, '\n');

norm = norm.replace(
  '₹${(so.poValue || so.grandTotal).toLocaleString(\'en-IN\')}.00',
  '₹${(so.poValue || so.grandTotal || 0).toLocaleString(\'en-IN\')}.00'
);

norm = norm.replace(
  '<h4 class="font-bold text-slate-900 text-sm mt-1">${so.customerName}</h4>',
  '<h4 class="font-bold text-slate-900 text-sm mt-1">${so.customerName || \'Customer Enterprise\'}</h4>'
);

norm = norm.replace(
  '<p><strong>Billed/Shipped To:</strong> ${so.shippingAddress}</p>',
  '<p><strong>Billed/Shipped To:</strong> ${so.shippingAddress || so.billingAddress || \'Client Works\'}</p>'
);

norm = norm.replace(
  '<p><strong>Customer GSTIN:</strong> <span class="font-mono font-bold">${so.customerGstin}</span></p>',
  '<p><strong>Customer GSTIN:</strong> <span class="font-mono font-bold">${so.customerGstin || \'33AAACD9999P1Z8\'}</span></p>'
);

norm = norm.replace(
  '<p><strong>Payment Terms:</strong> ${so.paymentTerms}</p>',
  '<p><strong>Payment Terms:</strong> ${so.paymentTerms || \'30% Advance, 70% against Proforma\'}</p>'
);

if (isCRLF) {
  norm = norm.replace(/\n/g, '\r\n');
}

fs.writeFileSync(path, norm, 'utf8');
console.log('Added null-safe guards to SO review split view');
