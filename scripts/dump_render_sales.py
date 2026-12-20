with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server\client_app.js', 'r', encoding='utf-8') as f:
    text = f.read()

idx1 = text.find('function renderSales() {')
idx2 = text.find('function renderPurchase() {')

print('renderSales span:', idx1, 'to', idx2)
with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\scripts\current_render_sales.js', 'w', encoding='utf-8') as f:
    f.write(text[idx1:idx2])
print('Saved current renderSales snippet.')
