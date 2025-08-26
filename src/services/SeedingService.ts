import { exec } from 'child_process';

class SeedingService {
  public async seed(): Promise<void> {
    return new Promise((resolve, reject) => {
      exec('npx knex seed:run', (error, stdout, stderr) => {
        if (error) {
          console.error('Seeding error:', stderr);
          return reject(error);
        }
        console.log('Seeding output:', stdout);
        resolve();
      });
    });
  }
}

export default new SeedingService();
