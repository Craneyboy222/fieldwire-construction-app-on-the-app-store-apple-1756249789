import { Queue } from 'bull';
import { Logger } from './logger';

const jobQueue = new Queue('jobQueue');

export const addJobToQueue = async (jobName: string, data: any) => {
  try {
    await jobQueue.add(jobName, data);
  } catch (error) {
    Logger.error('Error adding job to queue:', error);
  }
};

export const processQueue = (jobName: string, handler: Function) => {
  jobQueue.process(jobName, async (job, done) => {
    try {
      await handler(job.data);
      done();
    } catch (error) {
      Logger.error('Error processing job:', error);
      done(error);
    }
  });
};
