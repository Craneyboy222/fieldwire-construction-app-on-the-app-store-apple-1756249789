import { User, Project, Task } from './models';

export interface IUserRepository {
  createUser(user: User): Promise<User>;
  getUserById(id: number): Promise<User | null>;
}

export interface IProjectRepository {
  createProject(project: Project): Promise<Project>;
  getProjectById(id: number): Promise<Project | null>;
}

export interface ITaskRepository {
  createTask(task: Task): Promise<Task>;
  getTasksByProjectId(projectId: number): Promise<Task[]>;
}

// Continue with other repository interfaces for other models.