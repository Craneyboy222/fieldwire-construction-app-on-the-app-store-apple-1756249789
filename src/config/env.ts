import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/enterprise_app';
export const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';
export const AWS_S3_BUCKET = process.env.AWS_S3_BUCKET || 'enterprise-app-bucket';
export const AWS_REGION = process.env.AWS_REGION || 'us-east-1';
export const GOOGLE_ANALYTICS_ID = process.env.GOOGLE_ANALYTICS_ID || '';