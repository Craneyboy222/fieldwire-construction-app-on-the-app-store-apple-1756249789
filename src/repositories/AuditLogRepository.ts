import { Pool } from 'pg';
import { Video } from '../models/Video';

class AuditLogRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getAuditLogById(id: number): Promise<Video | null> {
    try {
      const res = await this.pool.query('SELECT * FROM videos WHERE id = $1', [id]);
      return res.rows[0] || null;
    } catch (error) {
      console.error('Error fetching video by ID:', error);
      throw new Error('Database error');
    }
  }

  async createAuditLog(video: Video): Promise<Video> {
    try {
      const res = await this.pool.query(
        'INSERT INTO videos (project_id, video_path, uploaded_by, upload_date) VALUES ($1, $2, $3, $4) RETURNING *',
        [video.project_id, video.video_path, video.uploaded_by, video.upload_date]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating video:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating, deleting, and fetching videos
}

export default AuditLogRepository;