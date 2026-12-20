const fs = require('fs');
const content = fs.readFileSync('C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/server/client_app.js', 'utf8');
const start = content.indexOf("id: 'so-0045'");
console.log(content.slice(start + 700, start + 1500));
