import helmet from 'helmet';
import express, { Request, Response, NextFunction } from 'express';
import { auditLog } from '../services/audit';

export const securityMiddleware = (app: express.Application) => {
  app.use(helmet());
  app.use((req: Request, res: Response, next: NextFunction) => {
    auditLog(req);
    next();
  });
};