import { db } from '../src/db';

beforeAll(async () => {
  await db.connect();
});

afterAll(async () => {
  await db.close();
});