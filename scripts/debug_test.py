import sys
sys.stdout.reconfigure(encoding='utf-8')
import subprocess

script = """
const fs = require('fs');
let testCode = fs.readFileSync('C:/Users/LENOVO/.gemini/antigravity/scratch/electcare-erp/scripts/test_dispatch_fulfillment_flow.js', 'utf8');
testCode = testCode.replace("assert(so.materialAvailability.available === true && so.materialAvailability.location.includes('Bay 2'), 'Material staging confirmed in Finished Goods Bay 2');", "console.log('MAT AVAIL OBJECT:', JSON.stringify(so.materialAvailability));");
eval(testCode);
"""

with open(r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\scripts\temp_debug.js', 'w', encoding='utf-8') as f:
    f.write(script)

res = subprocess.run(['node', r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\scripts\temp_debug.js'], capture_output=True, text=True, encoding='utf-8')
print("STDOUT:\n", res.stdout)
print("STDERR:\n", res.stderr)
