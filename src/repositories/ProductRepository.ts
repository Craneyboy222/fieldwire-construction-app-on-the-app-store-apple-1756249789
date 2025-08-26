import { Pool } from 'pg';
import { Project } from '../models/Project';

class ProductRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getProductById(id: number): Promise<Project | null> {
    try {
      const res = await this.pool.query('SELECT * FROM projects WHERE id = $1', [id]);
      return res.rows[0] || null;
    } catch (error) {
      console.error('Error fetching project by ID:', error);
      throw new Error('Database error');
    }
  }

  async createProduct(project: Project): Promise<Project> {
    try {
      const res = await this.pool.query(
        'INSERT INTO projects (name, description, start_date, end_date, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [project.name, project.description, project.start_date, project.end_date, project.status]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating project:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating, deleting, and fetching projects
}

export default ProductRepository;