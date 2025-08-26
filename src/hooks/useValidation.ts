import { useState } from 'react';

interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export const useValidation = <T extends Record<string, any>>(values: T, validate: (values: T) => Record<string, string>) => {
  const [validationState, setValidationState] = useState<ValidationResult>({
    isValid: true,
    errors: {},
  });

  const validateForm = () => {
    const errors = validate(values);
    setValidationState({
      isValid: Object.keys(errors).length === 0,
      errors,
    });
  };

  return { validationState, validateForm };
};