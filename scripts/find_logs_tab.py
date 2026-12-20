import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js', 'r', encoding='utf-8') as f:
    text = f.read()

pos_logs = text.find("activeSalesSubTab === 'logs'")
print("pos_logs:", pos_logs)
if pos_logs != -1:
    print(text[pos_logs-100:pos_logs+300])
