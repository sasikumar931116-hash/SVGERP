
const fs = require('fs');
let testCode = fs.readFileSync('C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/scripts/test_dispatch_fulfillment_flow.js', 'utf8');
testCode = testCode.replace("assert(so.materialAvailability.available === true && so.materialAvailability.location.includes('Bay 2'), 'Material staging confirmed in Finished Goods Bay 2');", "console.log('MAT AVAIL OBJECT:', JSON.stringify(so.materialAvailability));");
eval(testCode);
