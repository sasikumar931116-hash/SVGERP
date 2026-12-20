import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js', 'r', encoding='utf-8') as f:
    text = f.read()

pos3 = text.find('<!-- TAB 2: SALES ORDERS REGISTER -->')
pos4 = text.find('function renderPurchase()')
if pos4 == -1:
    pos4 = text.find('function renderInventory()')

sub = text[pos3:pos4]
for line in sub.splitlines():
    if 'activeSalesSubTab' in line or 'TAB ' in line or 'function ' in line:
        print(line)
