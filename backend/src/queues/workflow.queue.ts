import { Queue } from 'bullmq';
import { redis } from '../config/redis';

export interface WorkflowJobData {
  workflowId: string;
  organizationId: string;
  executionLogId: string;
  payload: Record<string, unknown>;
}

// all workflow executions go through this queue
export const workflowQueue = new Queue<WorkflowJobData>('workflow-execution', {
  connection: redis,
  defaultJobOptions: {
    attempts: 5,
    backoff: {
      type: 'exponential',
      delay: 2000, // starts at 2s, doubles each retry
    },
    removeOnComplete: { count: 100 },
    removeOnFail: { count: 50 },
  },
});
