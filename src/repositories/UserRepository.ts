import { Pool } from 'pg';
import { User } from '../models/User';

class UserRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getUserById(id: number): Promise<User | null> {
    try {
      const res = await this.pool.query('SELECT * FROM users WHERE id = $1', [id]);
      return res.rows[0] || null;
    } catch (error) {
      console.error('Error fetching user by ID:', error);
      throw new Error('Database error');
    }
  }

  async createUser(user: User): Promise<User> {
    try {
      const res = await this.pool.query(
        'INSERT INTO users (name, email, role, password_hash) VALUES ($1, $2, $3, $4) RETURNING *',
        [user.name, user.email, user.role, user.password_hash]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating, deleting, and fetching users
}

export default UserRepository;