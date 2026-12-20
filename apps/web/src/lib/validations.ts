import {
  validateMobile,
  validateGSTIN,
  validatePAN,
  validateBankAccount,
  validateIFSC,
  validatePincode,
  validateEmail,
} from '@electcare/shared-types';

export {
  validateMobile,
  validateGSTIN,
  validatePAN,
  validateBankAccount,
  validateIFSC,
  validatePincode,
  validateEmail,
};

// Auto-sanitizers for React onChange handlers
export const sanitizeDigitsOnly = (value: string, maxLength?: number) => {
  const digits = value.replace(/\D/g, '');
  return maxLength ? digits.slice(0, maxLength) : digits;
};

export const sanitizeUppercaseAlphanumeric = (value: string, maxLength?: number) => {
  const clean = value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  return maxLength ? clean.slice(0, maxLength) : clean;
};
