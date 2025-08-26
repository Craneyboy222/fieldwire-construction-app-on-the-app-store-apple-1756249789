import { seedDatabase } from '../utils/seeding';

(async () => {
  try {
    await seedDatabase();
  } catch (err) {
    console.error('Error during seeding process', err);
  }
})();