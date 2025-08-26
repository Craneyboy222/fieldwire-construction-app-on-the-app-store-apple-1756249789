import { Pool } from 'pg';
import { Logger } from '../utils/logger';

const pool = new Pool();

export class ReviewService {
  async getReviews(productId: string) {
    try {
      const client = await pool.connect();
      const result = await client.query('SELECT * FROM Reviews WHERE product_id = $1', [productId]);
      client.release();
      return result.rows;
    } catch (error) {
      Logger.error('Error fetching reviews', error);
      throw new Error('Failed to fetch reviews');
    }
  }

  async addReview(productId: string, userId: string, rating: number, comment: string) {
    try {
      const client = await pool.connect();
      const result = await client.query('INSERT INTO Reviews (product_id, user_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING id', [productId, userId, rating, comment]);
      client.release();
      return result.rows[0].id;
    } catch (error) {
      Logger.error('Error adding review', error);
      throw new Error('Review addition failed');
    }
  }
}