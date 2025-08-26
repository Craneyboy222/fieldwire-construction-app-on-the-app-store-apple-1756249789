/* Error types */

/**
 * Represents an application-level error.
 */
export class AppError extends Error {
  public code: number;
  constructor(message: string, code: number) {
    super(message);
    this.code = code;
  }
}

/**
 * Enumeration of common error codes.
 */
export enum ErrorCode {
  UNKNOWN_ERROR = 1000,
  VALIDATION_ERROR = 1001,
  AUTHENTICATION_ERROR = 1002,
  AUTHORIZATION_ERROR = 1003,
  NOT_FOUND = 1004
}