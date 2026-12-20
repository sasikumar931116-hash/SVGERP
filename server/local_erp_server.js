const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Company Credentials
const COMPANY = {
  name: 'SVG ELECTRIC & CONTROL PRODUCTS',
  groupName: 'FQ ELECTCARE GLOBAL SOLUTIONS PRIVATE LIMITED',
  brandTagline: 'FEEL THE EXCELLENCE',
  subtitle: 'Switchgear & Industrial Control Panels | Feel The Excellence',
  regAddress: '# 1/22 Perumal Kovil Street, Barur (Po), Pochampalli (Tk), Krishnagiri (Dt) - 635201, Tamil Nadu, India.',
  worksAddress: 'Door No.: 5/191/23A, Plot No.136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri, Sipcot, Hosur - 635126.',
  phones: '+91 88707 19804 / +91 63827 92780',
  emails: 'sales@svgelectric.com / venugopal@svgelectric.com',
  website: 'www.svgelectric.com',
  gstin: '33AAAFS1234F1ZP',
  pan: 'AAAFS1234F',
  cin: 'U31909TZ2024PTC033481',
  bank: 'Indian Bank, Barur Branch | A/C: 6662833298 | IFSC: IDIB000B012',
  md: 'Venugopal S (Managing Director)',
};

const htmlFilePath = path.join(__dirname, 'app.html');

// Create HTTP server
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];

  // API endpoints
    // Serve client_app.js
  const clientJsPath = path.join(__dirname, 'client_app.js');
  if (url === '/client_app.js' && fs.existsSync(clientJsPath)) {
    res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
    res.end(fs.readFileSync(clientJsPath, 'utf-8'));
    return;
  }

  // Serve sample dark obsidian theme preview
  const sampleThemePath = path.join(__dirname, 'sample_dashboard.html');
  if ((url === '/sample' || url === '/sample-dashboard') && fs.existsSync(sampleThemePath)) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(sampleThemePath, 'utf-8'));
    return;
  }

  if (url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'UP', company: COMPANY.name, timestamp: new Date().toISOString() }));
    return;
  }

  // Serve Single Page Application for all web routes
  if (fs.existsSync(htmlFilePath)) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(htmlFilePath, 'utf-8'));
  } else {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Error: app.html not found. Please generate app.html.');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n${'=' * 64}`);
  console.log(`   ELECTCARE ENTERPRISE ERP — LOCAL SERVER DEPLOYED`);
  console.log(`${'=' * 64}`);
  console.log(`  Local URL     : http://localhost:${PORT}`);
  console.log(`  Network URL   : http://127.0.0.1:${PORT}`);
  console.log(`  Ready Modules : CRM, Sales, Purchase, Inventory, Service, Accounts`);
  console.log(`  RBAC Personas : 14 Roles Active with Strict Module Filtering`);
  console.log(`  SOP Additions : Travel, Site Safety & Protocol, Expenses & DA`);
  console.log(`  Quotation UI  : Interactive 2-Page Quotation Builder Active`);
  console.log(`${'=' * 64}\n`);
});
