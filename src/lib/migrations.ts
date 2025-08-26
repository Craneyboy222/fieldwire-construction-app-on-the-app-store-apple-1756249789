import { exec } from 'child_process';

export const runMigrations = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    exec('npx knex migrate:latest', (error, stdout, stderr) => {
      if (error) {
        console.error('Migration error:', stderr);
        return reject(error);
      }
      console.log('Migration output:', stdout);
      resolve();
    });
  });
};

export const rollbackMigrations = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    exec('npx knex migrate:rollback', (error, stdout, stderr) => {
      if (error) {
        console.error('Rollback error:', stderr);
        return reject(error);
      }
      console.log('Rollback output:', stdout);
      resolve();
    });
  });
};
