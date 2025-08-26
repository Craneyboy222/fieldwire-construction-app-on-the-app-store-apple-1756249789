import { exec } from 'child_process';

class BackupService {
  public async backup(): Promise<void> {
    return new Promise((resolve, reject) => {
      const backupCommand = `pg_dump ${process.env.DATABASE_URL} -F c -b -v -f backup.sql`;
      exec(backupCommand, (error, stdout, stderr) => {
        if (error) {
          console.error('Backup error:', stderr);
          return reject(error);
        }
        console.log('Backup output:', stdout);
        resolve();
      });
    });
  }
}

export default new BackupService();
