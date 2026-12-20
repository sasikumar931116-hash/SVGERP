import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if 'function renderPurchase' in l or 'function renderInventory' in l:
        print(f"Next function at line {i+1}: {l.strip()}")
        # print previous 25 lines
        for j in range(max(0, i-25), i+1):
            print(f"{j+1}: {lines[j]}", end="")
        break
