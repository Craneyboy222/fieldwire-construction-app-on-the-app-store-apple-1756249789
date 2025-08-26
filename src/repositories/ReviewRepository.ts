import { Pool } from 'pg';
import { RFI } from '../models/RFI';

class ReviewRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getReviewById(id: number): Promise<RFI | null> {
    try {
      const res = await this.pool.query('SELECT * FROM rfis WHERE id = $1', [id]);
      return res.rows[0] || null;
    } catch (error) {
      console.error('Error fetching RFI by ID:', error);
      throw new Error('Database error');
    }
  }

  async createReview(rfi: RFI): Promise<RFI> {
    try {
      const res = await this.pool.query(
        'INSERT INTO rfis (project_id, question, asked_by, status, answer, answered_by, answer_date) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
        [rfi.project_id, rfi.question, rfi.asked_by, rfi.status, rfi.answer, rfi.answered_by, rfi.answer_date]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating RFI:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating, deleting, and fetching RFIs
}

export default ReviewRepository;