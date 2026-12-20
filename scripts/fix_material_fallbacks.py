import sys
sys.stdout.reconfigure(encoding='utf-8')

client_js_path = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js'
with open(client_js_path, 'r', encoding='utf-8') as f:
    text = f.read()

# Fix submitMaterialInTransit
old_transit = '''  const carrier = document.getElementById('matTransitCarrier') ? document.getElementById('matTransitCarrier').value.trim() : 'VRL Logistics Limited';
  const lrRef = document.getElementById('matTransitLr') ? document.getElementById('matTransitLr').value.trim() : 'TRK-IN-88910';
  const expDate = document.getElementById('matTransitDate') ? document.getElementById('matTransitDate').value : new Date().toISOString().slice(0, 10);'''

new_transit = '''  const carrierElem = document.getElementById('matTransitCarrier');
  const carrier = (carrierElem && carrierElem.value.trim()) ? carrierElem.value.trim() : 'VRL Logistics Limited';
  const lrElem = document.getElementById('matTransitLr');
  const lrRef = (lrElem && lrElem.value.trim()) ? lrElem.value.trim() : 'TRK-IN-88910';
  const dateElem = document.getElementById('matTransitDate');
  const expDate = (dateElem && dateElem.value) ? dateElem.value : new Date().toISOString().slice(0, 10);'''

if old_transit in text:
    text = text.replace(old_transit, new_transit, 1)
    print("[OK] Fixed submitMaterialInTransit fallbacks")
else:
    print("[FAIL] old_transit not found")

# Fix submitMaterialPurchaseIndent
old_indent = '''  const indentNo = document.getElementById('matIndentNo') ? document.getElementById('matIndentNo').value.trim() : ('IND-2026-' + so.soNumber.split('/').pop());
  const reqItem = document.getElementById('matIndentItem') ? document.getElementById('matIndentItem').value.trim() : (so.items[0] ? so.items[0].description : 'BOM Switchgear');
  const reqQty = document.getElementById('matIndentQty') ? (parseInt(document.getElementById('matIndentQty').value) || 1) : 1;
  const priority = document.getElementById('matIndentPriority') ? document.getElementById('matIndentPriority').value : 'CRITICAL';'''

new_indent = '''  const noElem = document.getElementById('matIndentNo');
  const indentNo = (noElem && noElem.value.trim()) ? noElem.value.trim() : ('IND-2026-' + so.soNumber.split('/').pop());
  const itemElem = document.getElementById('matIndentItem');
  const reqItem = (itemElem && itemElem.value.trim()) ? itemElem.value.trim() : (so.items[0] ? so.items[0].description : 'BOM Switchgear');
  const qtyElem = document.getElementById('matIndentQty');
  const reqQty = (qtyElem && parseInt(qtyElem.value)) ? parseInt(qtyElem.value) : 1;
  const priElem = document.getElementById('matIndentPriority');
  const priority = (priElem && priElem.value) ? priElem.value : 'CRITICAL';'''

if old_indent in text:
    text = text.replace(old_indent, new_indent, 1)
    print("[OK] Fixed submitMaterialPurchaseIndent fallbacks")
else:
    print("[FAIL] old_indent not found")

with open(client_js_path, 'w', encoding='utf-8') as f:
    f.write(text)
