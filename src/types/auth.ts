/* Authentication types */

/**
 * Payload required for user login.
 */
export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * Response returned after successful authentication.
 */
export interface AuthResponse {
  token: string;
  user: User;
}