import { exec } from 'child_process';

export const backupDatabase = () => {
  const backupCommand = `pg_dump -U ${process.env.DB_USER} -h ${process.env.DB_HOST} ${process.env.DB_NAME} > backup.sql`;
  exec(backupCommand, (error, stdout, stderr) => {
    if (error) {
      console.error('Error creating database backup', error);
      return;
    }
    console.log('Database backup created successfully.');
  });
};