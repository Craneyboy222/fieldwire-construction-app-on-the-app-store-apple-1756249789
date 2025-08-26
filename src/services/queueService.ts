import { Queue, Worker } from 'bull';

export class QueueService {
  private queue: Queue;

  constructor() {
    this.queue = new Queue('job-queue');
  }

  async addJob(data: any): Promise<void> {
    try {
      await this.queue.add(data);
    } catch (error) {
      console.error('Error adding job to queue:', error);
      throw new Error('Failed to add job');
    }
  }

  processJobs(): void {
    const worker = new Worker('job-queue', async (job) => {
      try {
        // Process job data
        console.log('Processing job:', job.data);
        // Insert business logic here
      } catch (error) {
        console.error('Error processing job:', error);
      }
    });

    worker.on('completed', (job) => {
      console.log(`Job completed with result ${job.returnvalue}`);
    });

    worker.on('failed', (job, err) => {
      console.error(`Job failed with error ${err.message}`);
    });
  }
}
