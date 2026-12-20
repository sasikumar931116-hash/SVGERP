import os
import re
import subprocess

def main():
    server_dir = r'C:\Users\LENOVO\.gemini\antigravity\scratch\electcare-erp\server'
    server_path = os.path.join(server_dir, 'local_erp_server.js')
    app_html_path = os.path.join(server_dir, 'app.html')

    with open(server_path, 'r', encoding='utf-8') as f:
        code = f.read()

    start_marker = '<!DOCTYPE html>'
    end_marker = '</html>'
    start_idx = code.find(start_marker)
    end_idx = code.find(end_marker) + len(end_marker)

    if start_idx == -1 or end_idx == -1:
        print("Error: Could not locate HTML markers in local_erp_server.js")
        return

    html = code[start_idx:end_idx]

    # Locate the <script> and </script> tags
    script_start_tag = '<script>'
    script_end_tag = '</script>'
    script_start = html.find(script_start_tag) + len(script_start_tag)
    script_end = html.rfind(script_end_tag)

    html_head = html[:script_start]
    js_code = html[script_start:script_end]
    html_tail = html[script_end:]

    # Replace COMPANY placeholders in static HTML head
    replacements = {
        '${COMPANY.name}': 'FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED',
        '${COMPANY.regAddress}': '# 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri - 635201, Tamil Nadu, India.',
        '${COMPANY.worksAddress}': 'Door No.: 5/191/23A, Plot No.136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur - 635126.',
        '${COMPANY.phones}': '+91 88707 19804 / +91 63827 92780',
        '${COMPANY.emails}': 'venugopal@svgelectric.com / svgelectric@gmail.com',
        '${COMPANY.gstin}': '33AAGCF3971J1ZH',
        '${COMPANY.pan}': 'AAGCF3971J',
        '${PORT}': '3000'
    }
    for k, v in replacements.items():
        html_head = html_head.replace(k, v)

    # In JS code: unescape \` to ` and \${ to ${
    js_code = js_code.replace('\\`', '`').replace('\\${', '${')

    company_def = """
    // Company Master Credentials
    const COMPANY = {
      name: 'FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED',
      subtitle: 'Formerly SVG Electric & Control Products',
      regAddress: '# 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri - 635201, Tamil Nadu, India.',
      worksAddress: 'Door No.: 5/191/23A, Plot No.136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur - 635126.',
      phones: '+91 88707 19804 / +91 63827 92780',
      emails: 'venugopal@svgelectric.com / svgelectric@gmail.com',
      gstin: '33AAGCF3971J1ZH',
      pan: 'AAGCF3971J',
      cin: 'U31909TZ2024PTC033481',
      bank: 'Indian Bank, Barur Branch | A/C: 6662833298 | IFSC: IDIB000B012',
      md: 'Venugopal S (Managing Director)',
    };
"""
    if 'const COMPANY =' not in js_code:
        js_code = company_def + js_code

    # Verify JS code with node --check
    temp_js = os.path.join(server_dir, 'temp_check.js')
    with open(temp_js, 'w', encoding='utf-8') as f:
        f.write(js_code)

    res = subprocess.run(['node', '--check', temp_js], capture_output=True, text=True)
    if res.returncode != 0:
        print("Syntax Error in extracted JS:")
        print(res.stderr)
        return
    else:
        print("[OK] Extracted JS passed Node syntax validation!")
        if os.path.exists(temp_js):
            os.remove(temp_js)

    full_html = html_head + js_code + html_tail
    with open(app_html_path, 'w', encoding='utf-8') as f:
        f.write(full_html)
    print(f"[OK] Saved full application HTML to: {app_html_path} ({len(full_html)} bytes)")

    # Now create clean local_erp_server.js
    clean_server_code = f"""const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Company Credentials
const COMPANY = {{
  name: 'FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED',
  subtitle: 'Formerly SVG Electric & Control Products',
  regAddress: '# 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri - 635201, Tamil Nadu, India.',
  worksAddress: 'Door No.: 5/191/23A, Plot No.136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur - 635126.',
  phones: '+91 88707 19804 / +91 63827 92780',
  emails: 'venugopal@svgelectric.com / svgelectric@gmail.com',
  gstin: '33AAGCF3971J1ZH',
  pan: 'AAGCF3971J',
  cin: 'U31909TZ2024PTC033481',
  bank: 'Indian Bank, Barur Branch | A/C: 6662833298 | IFSC: IDIB000B012',
  md: 'Venugopal S (Managing Director)',
}};

const htmlFilePath = path.join(__dirname, 'app.html');

// Create HTTP server
const server = http.createServer((req, res) => {{
  const url = req.url.split('?')[0];

  // API endpoints
  if (url === '/api/health') {{
    res.writeHead(200, {{ 'Content-Type': 'application/json' }});
    res.end(JSON.stringify({{ status: 'UP', company: COMPANY.name, timestamp: new Date().toISOString() }}));
    return;
  }}

  // Serve Single Page Application for all web routes
  if (fs.existsSync(htmlFilePath)) {{
    res.writeHead(200, {{ 'Content-Type': 'text/html; charset=utf-8' }});
    res.end(fs.readFileSync(htmlFilePath, 'utf-8'));
  }} else {{
    res.writeHead(500, {{ 'Content-Type': 'text/plain' }});
    res.end('Error: app.html not found. Please generate app.html.');
  }}
}});

server.listen(PORT, '0.0.0.0', () => {{
  console.log(`\\n${{'=' * 64}}`);
  console.log(`   ELECTCARE ENTERPRISE ERP — LOCAL SERVER DEPLOYED`);
  console.log(`${{'=' * 64}}`);
  console.log(`  Local URL     : http://localhost:${{PORT}}`);
  console.log(`  Network URL   : http://127.0.0.1:${{PORT}}`);
  console.log(`  Ready Modules : CRM, Sales, Purchase, Inventory, Service, Accounts`);
  console.log(`  RBAC Personas : 14 Roles Active with Strict Module Filtering`);
  console.log(`  SOP Additions : Travel, Site Safety & Protocol, Expenses & DA`);
  console.log(`  Quotation UI  : Interactive 2-Page Quotation Builder Active`);
  console.log(`${{'=' * 64}}\\n`);
}});
"""
    with open(server_path, 'w', encoding='utf-8') as f:
        f.write(clean_server_code)
    print(f"[OK] Updated {server_path} to serve app.html dynamically!")

if __name__ == '__main__':
    main()
