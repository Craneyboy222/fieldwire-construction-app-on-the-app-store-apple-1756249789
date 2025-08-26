import { Pool } from 'pg';
import { Logger } from '../utils/logger';

const pool = new Pool();

export class CategoryService {
  async getCategories() {
    try {
      const client = await pool.connect();
      const result = await client.query('SELECT * FROM Categories');
      client.release();
      return result.rows;
    } catch (error) {
      Logger.error('Error fetching categories', error);
      throw new Error('Failed to fetch categories');
    }
  }

  async createCategory(name: string) {
    try {
      const client = await pool.connect();
      const result = await client.query('INSERT INTO Categories (name) VALUES ($1) RETURNING id', [name]);
      client.release();
      return result.rows[0].id;
    } catch (error) {
      Logger.error('Error creating category', error);
      throw new Error('Category creation failed');
    }
  }
}