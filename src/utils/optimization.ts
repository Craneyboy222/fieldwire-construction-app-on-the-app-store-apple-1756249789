import { Pool, PoolConfig } from 'pg';

export const createDbPool = (config: PoolConfig) => {
  return new Pool({
    ...config,
    max: 20, // Increase max connections
    idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
    connectionTimeoutMillis: 2000 // Return an error after 2 seconds if connection could not be established
  });
};

export const optimizeQueries = () => {
  // Implement query optimization strategies, such as using indexes and analyzing slow queries
  console.log('Optimizing database queries...');
};