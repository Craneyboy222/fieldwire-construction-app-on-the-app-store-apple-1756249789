export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  password_hash: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  start_date: Date;
  end_date: Date;
  status: string;
}

// Define other types similar to the above