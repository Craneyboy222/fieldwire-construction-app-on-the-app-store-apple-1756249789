import { Pool } from 'pg';
import { Task } from '../models/Task';

class OrderRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getOrderById(id: number): Promise<Task | null> {
    try {
      const res = await this.pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
      return res.rows[0] || null;
    } catch (error) {
      console.error('Error fetching task by ID:', error);
      throw new Error('Database error');
    }
  }

  async createOrder(task: Task): Promise<Task> {
    try {
      const res = await this.pool.query(
        'INSERT INTO tasks (project_id, name, description, assigned_to, due_date, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
        [task.project_id, task.name, task.description, task.assigned_to, task.due_date, task.status]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating task:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating, deleting, and fetching tasks
}

export default OrderRepository;