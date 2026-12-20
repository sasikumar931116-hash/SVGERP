/**
 * ELECTCARE SOLUTIONS ENTERPRISE ERP
 * Universal Data Validation & Formatting Engine
 * Strictly enforces field nature rules across CRM, Sales, Purchase & Finance
 */

// 1. Mobile Number: Exactly 10 Numerical Digits (Indian Mobile Standard)
export const MOBILE_REGEX = /^[6-9]\d{9}$/;

export function validateMobile(mobile: string): { isValid: boolean; error?: string; cleanValue: string } {
  if (!mobile) {
    return { isValid: false, error: 'Mobile number is required', cleanValue: '' };
  }
  // Strip spaces, dashes, +91, or leading 0
  let clean = mobile.replace(/[\s\-\(\)]/g, '');
  if (clean.startsWith('+91')) clean = clean.slice(3);
  else if (clean.startsWith('91') && clean.length === 12) clean = clean.slice(2);
  else if (clean.startsWith('0') && clean.length === 11) clean = clean.slice(1);

  if (!/^\d+$/.test(clean)) {
    return { isValid: false, error: 'Mobile number must contain digits only', cleanValue: clean };
  }
  if (clean.length !== 10) {
    return { isValid: false, error: `Mobile number must be exactly 10 digits (currently ${clean.length})`, cleanValue: clean };
  }
  if (!MOBILE_REGEX.test(clean)) {
    return { isValid: false, error: 'Mobile number must begin with 6, 7, 8, or 9', cleanValue: clean };
  }
  return { isValid: true, cleanValue: clean };
}

// 2. GSTIN: Exact 15-character Indian Standard GST Format
// Structure: 2 State Digits + 10 PAN Characters + 1 Entity Number + 1 'Z' + 1 Checksum Digit/Letter
export const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

export function validateGSTIN(gstin: string): { isValid: boolean; error?: string; cleanValue: string; derivedPAN?: string } {
  if (!gstin) {
    return { isValid: false, error: 'GSTIN is required', cleanValue: '' };
  }
  const clean = gstin.trim().toUpperCase().replace(/[\s\-]/g, '');

  if (clean.length !== 15) {
    return { isValid: false, error: `GSTIN must be exactly 15 characters (currently ${clean.length})`, cleanValue: clean };
  }
  if (!GSTIN_REGEX.test(clean)) {
    return {
      isValid: false,
      error: 'Invalid GSTIN format. Expected: 2 state digits + 10 PAN chars + entity code + Z + checksum (e.g. 33AABCE1234F1Z5)',
      cleanValue: clean,
    };
  }

  // Derive PAN from characters 3 to 12
  const derivedPAN = clean.substring(2, 12);
  return { isValid: true, cleanValue: clean, derivedPAN };
}

// 3. PAN: Exact 10-character Indian Income Tax PAN Format
// Structure: 5 uppercase letters + 4 digits + 1 uppercase letter
export const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

export function validatePAN(pan: string): { isValid: boolean; error?: string; cleanValue: string } {
  if (!pan) {
    return { isValid: false, error: 'PAN is required', cleanValue: '' };
  }
  const clean = pan.trim().toUpperCase().replace(/[\s\-]/g, '');
  if (clean.length !== 10) {
    return { isValid: false, error: `PAN must be exactly 10 characters (currently ${clean.length})`, cleanValue: clean };
  }
  if (!PAN_REGEX.test(clean)) {
    return { isValid: false, error: 'Invalid PAN format. Expected: 5 letters + 4 digits + 1 letter (e.g. AABCE1234F)', cleanValue: clean };
  }
  return { isValid: true, cleanValue: clean };
}

// 4. Bank Account Number: 9 to 18 Digits only
export const BANK_ACCOUNT_REGEX = /^\d{9,18}$/;

export function validateBankAccount(accountNo: string): { isValid: boolean; error?: string; cleanValue: string } {
  if (!accountNo) {
    return { isValid: false, error: 'Bank Account Number is required', cleanValue: '' };
  }
  const clean = accountNo.trim().replace(/[\s\-]/g, '');
  if (!/^\d+$/.test(clean)) {
    return { isValid: false, error: 'Account number must contain numbers only', cleanValue: clean };
  }
  if (clean.length < 9 || clean.length > 18) {
    return { isValid: false, error: `Account number must be between 9 and 18 digits (currently ${clean.length})`, cleanValue: clean };
  }
  return { isValid: true, cleanValue: clean };
}

// 5. Bank IFSC Code: 11 Characters, 5th Character must be '0'
// Structure: 4 Bank Alpha Letters + '0' + 6 Branch Alphanumeric Characters
export const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;

export function validateIFSC(ifsc: string): { isValid: boolean; error?: string; cleanValue: string } {
  if (!ifsc) {
    return { isValid: false, error: 'IFSC Code is required', cleanValue: '' };
  }
  const clean = ifsc.trim().toUpperCase().replace(/[\s\-]/g, '');
  if (clean.length !== 11) {
    return { isValid: false, error: `IFSC must be exactly 11 characters (currently ${clean.length})`, cleanValue: clean };
  }
  if (clean.charAt(4) !== '0') {
    return { isValid: false, error: '5th character of IFSC must always be zero (0)', cleanValue: clean };
  }
  if (!IFSC_REGEX.test(clean)) {
    return { isValid: false, error: 'Invalid IFSC format. Expected: 4 letters + 0 + 6 alphanumeric characters (e.g. SBIN0004123)', cleanValue: clean };
  }
  return { isValid: true, cleanValue: clean };
}

// 6. Indian PIN Code: Exactly 6 Digits
export const PINCODE_REGEX = /^[1-9][0-9]{5}$/;

export function validatePincode(pincode: string): { isValid: boolean; error?: string; cleanValue: string } {
  if (!pincode) {
    return { isValid: false, error: 'Pincode is required', cleanValue: '' };
  }
  const clean = pincode.trim().replace(/[\s\-]/g, '');
  if (!PINCODE_REGEX.test(clean)) {
    return { isValid: false, error: 'Invalid 6-digit Pincode (must not start with 0)', cleanValue: clean };
  }
  return { isValid: true, cleanValue: clean };
}

// 7. Email Address
export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function validateEmail(email: string): { isValid: boolean; error?: string; cleanValue: string } {
  if (!email) {
    return { isValid: false, error: 'Email is required', cleanValue: '' };
  }
  const clean = email.trim().toLowerCase();
  if (!EMAIL_REGEX.test(clean)) {
    return { isValid: false, error: 'Invalid email address format', cleanValue: clean };
  }
  return { isValid: true, cleanValue: clean };
}
