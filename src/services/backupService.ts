import fs from 'fs';
import path from 'path';
import schedule from 'node-schedule';

export class BackupService {
  private backupDirectory: string;

  constructor() {
    this.backupDirectory = path.resolve(__dirname, '../../backups');
    if (!fs.existsSync(this.backupDirectory)) {
      fs.mkdirSync(this.backupDirectory);
    }
  }

  scheduleBackup(cronExpression: string): void {
    schedule.scheduleJob(cronExpression, this.performBackup);
  }

  private performBackup(): void {
    try {
      const timestamp = new Date().toISOString();
      const backupFile = path.join(this.backupDirectory, `backup-${timestamp}.sql`);
      // Assume we have a shell script or command to backup the database
      const backupCommand = `pg_dump -U postgres -d mydatabase > ${backupFile}`;
      require('child_process').execSync(backupCommand);
      console.log('Backup completed successfully');
    } catch (error) {
      console.error('Error performing backup:', error);
    }
  }
}
