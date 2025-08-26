import { Request, Response, NextFunction } from 'express';
import { cacheData, getCachedData } from '../services/cache';

export const apiCache = (duration: number) => async (req: Request, res: Response, next: NextFunction) => {
  const key = `__express__${req.originalUrl}`;
  const cachedData = await getCachedData(key);
  if (cachedData) {
    res.send(cachedData);
  } else {
    res.sendResponse = res.send;
    res.send = (body) => {
      cacheData(key, body, duration);
      res.sendResponse(body);
    };
    next();
  }
};

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.url}`);
  next();
};