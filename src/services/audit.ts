import { Request } from 'express';

export const auditLog = (req: Request) => {
  console.log(`Audit log: ${req.method} ${req.url} by ${req.ip}`);
  // Persist log to database or external monitoring service
};