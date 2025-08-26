import { Pool } from 'pg';
import { Document } from '../models/Document';

class CategoryRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getCategoryById(id: number): Promise<Document | null> {
    try {
      const res = await this.pool.query('SELECT * FROM documents WHERE id = $1', [id]);
      return res.rows[0] || null;
    } catch (error) {
      console.error('Error fetching document by ID:', error);
      throw new Error('Database error');
    }
  }

  async createCategory(document: Document): Promise<Document> {
    try {
      const res = await this.pool.query(
        'INSERT INTO documents (project_id, name, file_path, uploaded_by, upload_date) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [document.project_id, document.name, document.file_path, document.uploaded_by, document.upload_date]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating document:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating, deleting, and fetching documents
}

export default CategoryRepository;