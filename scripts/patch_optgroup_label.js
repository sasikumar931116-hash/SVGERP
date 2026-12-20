const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, '..', 'server', 'client_app.js');
let c = fs.readFileSync(appPath, 'utf8');

c = c.replace(
  '<optgroup label="🏭 Registered Companies & Active Leads">',
  '<optgroup label="🏭 Registered Industrial Customers & Leads">'
);
c = c.replace(
  '>✏️ Enter Custom Details Manually<',
  '>+ Enter New / Custom Company Manually<'
);

fs.writeFileSync(appPath, c, 'utf8');
console.log('Successfully updated optgroup and manual option labels!');
