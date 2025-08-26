import { Pool } from 'pg';

const pool = new Pool({
  max: 20,
  connectionTimeoutMillis: 0,
  idleTimeoutMillis: 30000
});

export const getConnection = async () => {
  try {
    const client = await pool.connect();
    return client;
  } catch (error) {
    throw new Error('Error acquiring client from pool: ' + error.message);
  }
};