import { Request, Response } from 'express';
import { Workflow } from '../models/Workflow';
import { ExecutionLog } from '../models/ExecutionLog';
import { workflowQueue } from '../queues/workflow.queue';
import { webhookPayloadSchema } from '../validators/schemas';

// POST /api/webhooks/:endpoint
// this is the hot path — validate, log, enqueue, respond 200 immediately
export async function receiveWebhook(req: Request, res: Response) {
  const { endpoint } = req.params;

  const workflow = await Workflow.findOne({ triggerEndpoint: endpoint, isActive: true });
  if (!workflow) {
    res.status(404).json({ message: 'No active workflow for this endpoint' });
    return;
  }

  const parsed = webhookPayloadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ errors: parsed.error.flatten().fieldErrors });
    return;
  }

  const log = await ExecutionLog.create({
    workflowId: workflow._id,
    organizationId: workflow.organizationId,
    jobId: 'pending',
    status: 'queued',
    payload: parsed.data,
  });

  const job = await workflowQueue.add('execute', {
    workflowId: String(workflow._id),
    organizationId: String(workflow.organizationId),
    executionLogId: String(log._id),
    payload: parsed.data as Record<string, unknown>,
  });

  // update log with the actual BullMQ job id
  await ExecutionLog.findByIdAndUpdate(log._id, { jobId: job.id });

  // respond immediately — worker handles the rest async
  res.status(200).json({ received: true, jobId: job.id });
}
