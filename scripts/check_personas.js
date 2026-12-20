const fs = require('fs');
const content = fs.readFileSync('C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.js', 'utf8');
const match = content.match(/const DEMO_PERSONAS = \[([\s\S]*?)\];/);
if (match) {
  console.log(match[1]);
}
