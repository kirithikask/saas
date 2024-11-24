import { Request, Response } from 'express';
import { ExecutionLog } from '../models/ExecutionLog';

export async function getLogs(req: Request, res: Response) {
  const { workflowId } = req.params;
  const page = Number(req.query.page) || 1;
  const limit = 20;

  const logs = await ExecutionLog.find({
    workflowId,
    organizationId: req.user!.organizationId,
  })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json(logs);
}

export async function getLogById(req: Request, res: Response) {
  const log = await ExecutionLog.findOne({
    _id: req.params.id,
    organizationId: req.user!.organizationId,
  });

  if (!log) {
    res.status(404).json({ message: 'Log not found' });
    return;
  }

  res.json(log);
}
