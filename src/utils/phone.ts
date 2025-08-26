/* Phone utilities */

import libphonenumber from 'libphonenumber-js';

export const formatPhoneNumber = (phoneNumber: string, country: string): string => {
  try {
    const parsedNumber = libphonenumber.parsePhoneNumber(phoneNumber, country);
    return parsedNumber.formatInternational();
  } catch (error) {
    console.error('Error formatting phone number:', error);
    throw new Error('Invalid phone number');
  }
};

export const isValidPhoneNumber = (phoneNumber: string, country: string): boolean => {
  try {
    const parsedNumber = libphonenumber.parsePhoneNumber(phoneNumber, country);
    return parsedNumber.isValid();
  } catch (error) {
    console.error('Error validating phone number:', error);
    return false;
  }
};