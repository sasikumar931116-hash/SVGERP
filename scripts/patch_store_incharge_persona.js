const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'server', 'client_app.js');
let c = fs.readFileSync(filePath, 'utf8');

c = c.replace("name: 'Store In-charge',", "name: 'Rajendran M',");
c = c.replace("initials: 'SI',", "initials: 'RM',");
c = c.replace("designation: 'Stores & Inventory Manager',", "designation: 'Store In-charge (Stores & Inventory)',");
c = c.replace("email: 'stores.incharge@svgelectric.com',", "email: 'rajendran.m@svgelectric.com',");

fs.writeFileSync(filePath, c, 'utf8');
console.log('Successfully updated Store In-charge persona to Rajendran M!');
