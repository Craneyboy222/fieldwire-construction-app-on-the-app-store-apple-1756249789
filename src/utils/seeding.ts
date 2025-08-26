import { query } from './database';

export const seedDatabase = async () => {
  try {
    await query('INSERT INTO example (name) VALUES ($1)', ['data']);
    console.log('Database seeded successfully.');
  } catch (err) {
    console.error('Error seeding database', err);
    throw err;
  }
};