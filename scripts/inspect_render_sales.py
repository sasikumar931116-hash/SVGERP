import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js', 'r', encoding='utf-8') as f:
    text = f.read()

pos = text.find('function renderSales()')
end = text.find('function renderPurchase()')
if end == -1:
    end = text.find('function renderInventory()')
print(f"Sales length: {end - pos}")
print("Sales start:")
print(text[pos:pos+1500])
print("\n... and Sales end (last 1500 chars):")
print(text[end-1500:end])
