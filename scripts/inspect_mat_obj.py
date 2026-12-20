import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js', 'r', encoding='utf-8') as f:
    text = f.read()

idx1 = text.find('so.materialAvailability = {', text.find('function submitMaterialInTransit'))
print("In Transit mat obj:")
print(text[idx1:idx1+300])

idx2 = text.find('so.materialAvailability = {', text.find('function submitMaterialPurchaseIndent'))
print("\nPurchase Indent mat obj:")
print(text[idx2:idx2+300])
