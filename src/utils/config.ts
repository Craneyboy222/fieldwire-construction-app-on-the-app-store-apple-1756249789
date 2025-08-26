/* Configuration */

export const config = {
  jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret',
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER || 'user',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'database'
  },
  aws: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'your_access_key_id',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'your_secret_access_key',
    region: process.env.AWS_REGION || 'us-east-1'
  },
  analytics: {
    writeKey: process.env.ANALYTICS_WRITE_KEY || 'your_analytics_write_key'
  }
};