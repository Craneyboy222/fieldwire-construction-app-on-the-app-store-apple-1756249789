import { query } from './database';

export const runMigrations = async () => {
  try {
    // Example migration running
    await query(`CREATE TABLE IF NOT EXISTS example (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL
    );`);
    console.log('Migrations run successfully.');
  } catch (err) {
    console.error('Error running migrations', err);
    throw err;
  }
};