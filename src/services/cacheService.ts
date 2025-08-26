import redis from 'redis';

export class CacheService {
  private client: redis.RedisClient;

  constructor() {
    this.client = redis.createClient();
    this.client.on('error', (error) => console.error('Redis client error:', error));
  }

  set(key: string, value: string, expiration: number): Promise<void> {
    return new Promise((resolve, reject) => {
      this.client.set(key, value, 'EX', expiration, (err) => {
        if (err) {
          console.error('Error setting cache:', err);
          return reject('Failed to set cache');
        }
        resolve();
      });
    });
  }

  get(key: string): Promise<string | null> {
    return new Promise((resolve, reject) => {
      this.client.get(key, (err, value) => {
        if (err) {
          console.error('Error getting cache:', err);
          return reject('Failed to get cache');
        }
        resolve(value);
      });
    });
  }
}
