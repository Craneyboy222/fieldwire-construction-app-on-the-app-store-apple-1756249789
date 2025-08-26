export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  password_hash: string;
};

export type Project = {
  id: number;
  name: string;
  description: string;
  start_date: Date;
  end_date: Date;
  status: string;
};

export type Task = {
  id: number;
  project_id: number;
  name: string;
  description: string;
  assigned_to: number;
  due_date: Date;
  status: string;
};

// Continue with other model types as defined in the specification.