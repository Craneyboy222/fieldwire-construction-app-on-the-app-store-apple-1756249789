/* Backup configuration */

export const BACKUP_CONFIG = {
  frequency: 'daily',
  time: '02:00',
  retentionPeriod: 30, // in days
  storageLocation: 's3://enterprise-app-backups/',
  encryption: true,
  alertOnFailure: true
};
