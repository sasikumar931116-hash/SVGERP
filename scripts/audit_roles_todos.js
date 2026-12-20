
const path = require('path');
const vm = require('vm');
const fs = require('fs');

const appJsPath = path.join(__dirname, '..', 'server', 'client_app.js');
const fileCode = fs.readFileSync(appJsPath, 'utf8');

const context = {
  console: console,
  document: { addEventListener: () => {}, getElementById: () => ({ value: '', checked: true }) },
  window: { print: () => {} },
  alert: () => {},
  setTimeout: () => {},
  clearTimeout: () => {},
  Date: Date,
  JSON: JSON,
  Number: Number,
  String: String,
  Array: Array,
  Object: Object,
  parseFloat: parseFloat,
  parseInt: parseInt,
};

vm.createContext(context);
const wrapped = fileCode + '; this.getPersonaTodoList = getPersonaTodoList; this.ROLE_PERMISSIONS = ROLE_PERMISSIONS;';
vm.runInContext(wrapped, context);

const roles = Object.keys(context.ROLE_PERMISSIONS);
roles.forEach(r => {
  const todos = context.getPersonaTodoList(r);
  console.log('=== ROLE: ' + r + ' (' + todos.length + ' tasks) ===');
  todos.forEach(t => {
    console.log('  [' + t.badge + '] ' + t.title + ' -> Action: ' + t.actionLabel);
  });
  console.log('');
});
