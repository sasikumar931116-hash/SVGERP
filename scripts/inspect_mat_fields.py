import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js', 'r', encoding='utf-8') as f:
    text = f.read()

idx1 = text.find('function submitMaterialInTransit')
print("submitMaterialInTransit:")
print(text[idx1:idx1+800])

idx2 = text.find('function submitMaterialPurchaseIndent')
print("\nsubmitMaterialPurchaseIndent:")
print(text[idx2:idx2+800])
