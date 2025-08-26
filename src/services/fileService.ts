import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';

export class FileService {
  private s3: AWS.S3;

  constructor() {
    this.s3 = new AWS.S3({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    });
  }

  upload(): multer.Multer {
    return multer({
      storage: multerS3({
        s3: this.s3,
        bucket: process.env.S3_BUCKET_NAME,
        metadata: (req, file, cb) => {
          cb(null, { fieldName: file.fieldname });
        },
        key: (req, file, cb) => {
          cb(null, Date.now().toString() + '-' + file.originalname);
        },
      }),
    });
  }

  async deleteFile(key: string): Promise<void> {
    try {
      await this.s3.deleteObject({ Bucket: process.env.S3_BUCKET_NAME, Key: key }).promise();
    } catch (error) {
      console.error('Error deleting file from S3:', error);
      throw new Error('Failed to delete file');
    }
  }
}
