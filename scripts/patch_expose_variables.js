const fs = require('fs');
const path = require('path');

const clientAppPath = path.join(__dirname, '..', 'server', 'client_app.js');
let code = fs.readFileSync(clientAppPath, 'utf8');

// 1. Change let quoteModalBOM = to var quoteModalBOM =
code = code.replace('let quoteModalBOM = [', 'var quoteModalBOM = [');

// 2. Change let salesQuotations = to var salesQuotations =
code = code.replace('let salesQuotations = [', 'var salesQuotations = [');

// 3. Change let createQuoteFormData = { to var createQuoteFormData = {
code = code.replace('let createQuoteFormData = {', 'var createQuoteFormData = {');

// 4. Attach to window if defined right after createQuoteFormData declaration
if (!code.includes('window.createQuoteFormData = createQuoteFormData')) {
  code = code.replace(
    'isInterstate: false,\r\n};',
    'isInterstate: false,\r\n};\r\nif (typeof window !== \'undefined\') {\r\n  window.createQuoteFormData = createQuoteFormData;\r\n  window.quoteModalBOM = quoteModalBOM;\r\n  window.salesQuotations = salesQuotations;\r\n}\r\nfunction getCreateQuoteFormData() {\r\n  return createQuoteFormData;\r\n}'
  );
}

// 5. In onQuotationCompanySelected, ensure window.createQuoteFormData is updated
if (!code.includes('window.createQuoteFormData = createQuoteFormData;') && code.includes('renderModals();')) {
  code = code.replace(
    'renderModals();\r\n\r\n  setTimeout(() => {\r\n    const notice = document.getElementById(\'qAutofillNotice\');',
    'if (typeof window !== \'undefined\') {\r\n    window.createQuoteFormData = createQuoteFormData;\r\n    window.quoteModalBOM = quoteModalBOM;\r\n  }\r\n  renderModals();\r\n\r\n  setTimeout(() => {\r\n    const notice = document.getElementById(\'qAutofillNotice\');'
  );
}

fs.writeFileSync(clientAppPath, code, 'utf8');
console.log('Successfully patched variable exposures in client_app.js');
