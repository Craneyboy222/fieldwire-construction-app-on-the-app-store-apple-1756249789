import { Pool } from 'pg';
import { Photo } from '../models/Photo';

class NotificationRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getNotificationById(id: number): Promise<Photo | null> {
    try {
      const res = await this.pool.query('SELECT * FROM photos WHERE id = $1', [id]);
      return res.rows[0] || null;
    } catch (error) {
      console.error('Error fetching photo by ID:', error);
      throw new Error('Database error');
    }
  }

  async createNotification(photo: Photo): Promise<Photo> {
    try {
      const res = await this.pool.query(
        'INSERT INTO photos (project_id, photo_path, uploaded_by, upload_date) VALUES ($1, $2, $3, $4) RETURNING *',
        [photo.project_id, photo.photo_path, photo.uploaded_by, photo.upload_date]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating photo:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating, deleting, and fetching photos
}

export default NotificationRepository;