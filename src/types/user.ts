/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  passwordHash: string;
}

/**
 * Role of the user which determines permissions.
 */
export type UserRole = 'admin' | 'project_manager' | 'team_member' | 'viewer';