/* API types */

/**
 * Standard API response structure.
 */
export interface ApiResponse<T> {
  data: T;
  error?: ApiError;
}

/**
 * Represents an error returned by the API.
 */
export interface ApiError {
  message: string;
  code: number;
}