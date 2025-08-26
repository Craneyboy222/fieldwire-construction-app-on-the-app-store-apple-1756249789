import Redis from 'ioredis';

const redis = new Redis();

export const cacheData = async (key: string, value: any, expiry: number) => {
  try {
    await redis.set(key, JSON.stringify(value), 'EX', expiry);
  } catch (err) {
    console.error('Error caching data:', err);
  }
};

export const getCachedData = async (key: string) => {
  try {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  } catch (err) {
    console.error('Error retrieving cached data:', err);
    return null;
  }
};

export default redis;