import { exec } from 'child_process';

class MigrationService {
  public async migrate(): Promise<void> {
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
  }

  public async rollback(): Promise<void> {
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
  }
}

export default new MigrationService();
