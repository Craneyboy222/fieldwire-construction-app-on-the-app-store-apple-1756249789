import { Request, Response, NextFunction } from 'express';

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  console.log(`${req.method} ${req.url}`);
  next();
}

export function responseLogger(req: Request, res: Response, next: NextFunction): void {
  res.on('finish', () => {
    console.log(`Response: ${res.statusCode} ${res.statusMessage}`);
  });
  next();
}