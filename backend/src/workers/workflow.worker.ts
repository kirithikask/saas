import 'dotenv/config';
import { Worker } from 'bullmq';
import mongoose from 'mongoose';
import { redis } from '../config/redis';
import { WorkflowJobData } from '../queues/workflow.queue';
import { Workflow } from '../models/Workflow';
import { ExecutionLog } from '../models/ExecutionLog';
import { executeWorkflowSteps } from '../utils/executor';

async function start() {
  await mongoose.connect(process.env.MONGO_URI!);
  console.log('Worker: MongoDB connected');

  const worker = new Worker<WorkflowJobData>(
    'workflow-execution',
    async (job) => {
      const { workflowId, executionLogId, payload } = job.data;

      await ExecutionLog.findByIdAndUpdate(executionLogId, { status: 'running', attempts: job.attemptsMade });

      const workflow = await Workflow.findById(workflowId);
      if (!workflow) throw new Error(`Workflow ${workflowId} not found`);

      const steps = await executeWorkflowSteps(workflow, payload);

      await ExecutionLog.findByIdAndUpdate(executionLogId, {
        status: 'completed',
        steps,
        completedAt: new Date(),
      });
    },
    {
      connection: redis,
      concurrency: 10, // process up to 10 jobs in parallel
    }
  );

  worker.on('failed', async (job, err) => {
    if (!job) return;
    const isFinalAttempt = job.attemptsMade >= (job.opts.attempts ?? 1);
    await ExecutionLog.findByIdAndUpdate(job.data.executionLogId, {
      status: isFinalAttempt ? 'dead' : 'failed',
      error: err.message,
    });
    console.error(`Job ${job.id} failed (attempt ${job.attemptsMade}):`, err.message);
  });

  console.log('Worker listening on queue: workflow-execution');
}

start().catch(console.error);
