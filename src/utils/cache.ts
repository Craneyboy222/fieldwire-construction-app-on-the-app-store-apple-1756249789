import NodeCache from 'node-cache';
import { Logger } from './logger';

const cache = new NodeCache();

export const setCache = (key: string, value: any, ttl: number = 3600) => {
  try {
    cache.set(key, value, ttl);
  } catch (error) {
    Logger.error('Cache set error:', error);
  }
};

export const getCache = (key: string) => {
  try {
    return cache.get(key);
  } catch (error) {
    Logger.error('Cache get error:', error);
    return null;
  }
};

export const deleteCache = (key: string) => {
  try {
    cache.del(key);
  } catch (error) {
    Logger.error('Cache delete error:', error);
  }
};
