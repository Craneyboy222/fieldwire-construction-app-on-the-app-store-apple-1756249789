import { createTestUser, createTestProject } from './helpers';

beforeEach(async () => {
  await createTestUser();
  await createTestProject();
});

afterEach(async () => {
  // Cleanup code
});