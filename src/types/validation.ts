/* Validation types */

/**
 * Represents a validation error for a specific field.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Standard structure for validation responses.
 */
export interface ValidationResponse {
  isValid: boolean;
  errors: ValidationError[];
}