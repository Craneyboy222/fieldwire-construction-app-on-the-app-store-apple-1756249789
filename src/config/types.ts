/* TypeScript types */

export type UserRole = 'admin' | 'project_manager' | 'team_member' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  status: string;
}

export interface Task {
  id: string;
  projectId: string;
  name: string;
  description: string;
  assignedTo: string;
  dueDate: Date;
  status: string;
}
