import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js', 'r', encoding='utf-8') as f:
    text = f.read()

pos = text.find('function renderCRM()')
end = text.find('function renderSales()')
print(text[pos:end])
