import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js', 'r', encoding='utf-8') as f:
    text = f.read()

pos1 = text.find('<!-- SUB-NAVIGATION TABS -->')
pos2 = text.find('<!-- TAB 1: QUOTATIONS PIPELINE -->')
pos3 = text.find('<!-- TAB 2: SALES ORDERS REGISTER -->')
pos4 = text.find('<!-- ============================================================= -->')
if pos4 == -1 or pos4 < pos3:
    pos4 = text.find('function renderPurchase()')
    if pos4 == -1:
        pos4 = text.find('function renderInventory()')

print(f"Tabs at {pos1}, Tab 1 at {pos2}, Tab 2 at {pos3}, End at {pos4}")
