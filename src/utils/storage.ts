import AWS from 'aws-sdk';
import { Logger } from './logger';

const s3 = new AWS.S3();

export const uploadFile = async (bucket: string, key: string, body: Buffer | string) => {
  try {
    await s3.upload({ Bucket: bucket, Key: key, Body: body }).promise();
    Logger.info(`File uploaded successfully to ${bucket}/${key}`);
  } catch (error) {
    Logger.error('Error uploading file:', error);
  }
};

export const getFile = async (bucket: string, key: string) => {
  try {
    const data = await s3.getObject({ Bucket: bucket, Key: key }).promise();
    return data.Body;
  } catch (error) {
    Logger.error('Error getting file:', error);
    return null;
  }
};
