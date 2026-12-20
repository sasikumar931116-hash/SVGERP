const fs = require('fs');
const content = fs.readFileSync('C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.js', 'utf8');
const match = content.match(/let salesOrders = \[([\s\S]*?)\];/);
if (match) {
  const ids = match[1].match(/id:\s*['"][^'"]+['"]/g);
  console.log('SO IDs:', ids);
}
