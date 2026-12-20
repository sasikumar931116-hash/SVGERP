const fs = require('fs');
const vm = require('vm');
const content = fs.readFileSync('C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.js', 'utf8');

const ctx = vm.createContext({
  window: {},
  document: { getElementById: () => ({ innerHTML: '' }), createElement: () => ({ innerHTML: '' }), addEventListener: () => {} },
  localStorage: { getItem: () => null, setItem: () => {} },
  console: console
});
ctx.window = ctx;
vm.runInContext(content, ctx);

['MD', 'SALES_MANAGER', 'SALES_USER', 'SALES_COORDINATOR', 'FINANCE_USER', 'ACCOUNTS_USER', 'INVENTORY_USER', 'PURCHASE_USER', 'LOGISTICS_USER', 'MAINTENANCE_USER'].forEach(r => {
  ctx.switchPersona(r);
  const todos = ctx.getPersonaTodoList(r);
  console.log(r, '->', todos.map(t => ({ id: t.id, priority: t.priority, badge: t.badge })));
});
