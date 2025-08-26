import { Pool } from 'pg';

class BaseRepository {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  protected async query(queryText: string, params: any[]): Promise<any> {
    try {
      const res = await this.pool.query(queryText, params);
      return res.rows;
    } catch (error) {
      console.error('Database query error:', error);
      throw new Error('Database error');
    }
  }
}

export default BaseRepository;