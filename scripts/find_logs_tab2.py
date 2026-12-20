import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js', 'r', encoding='utf-8') as f:
    text = f.read()

pos_logs2 = text.find("activeSalesSubTab === 'logs'", 300000)
print("pos_logs2:", pos_logs2)
if pos_logs2 != -1:
    print(text[pos_logs2-100:pos_logs2+300])
