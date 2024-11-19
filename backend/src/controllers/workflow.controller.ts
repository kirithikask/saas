import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Workflow } from '../models/Workflow';

export async function createWorkflow(req: Request, res: Response) {
  const { name, nodes, edges, isActive } = req.body;
  const { organizationId, userId } = req.user!;

  const workflow = await Workflow.create({
    name,
    nodes,
    edges,
    isActive: isActive ?? false,
    organizationId,
    createdBy: userId,
    triggerEndpoint: uuidv4(), // unique slug for this workflow's webhook URL
  });

  res.status(201).json(workflow);
}

export async function getWorkflows(req: Request, res: Response) {
  const workflows = await Workflow.find({ organizationId: req.user!.organizationId })
    .select('-nodes -edges') // keep list view light
    .sort({ createdAt: -1 });

  res.json(workflows);
}

export async function getWorkflow(req: Request, res: Response) {
  const workflow = await Workflow.findOne({
    _id: req.params.id,
    organizationId: req.user!.organizationId,
  });

  if (!workflow) {
    res.status(404).json({ message: 'Workflow not found' });
    return;
  }

  res.json(workflow);
}

export async function updateWorkflow(req: Request, res: Response) {
  const workflow = await Workflow.findOneAndUpdate(
    { _id: req.params.id, organizationId: req.user!.organizationId },
    { $set: req.body },
    { new: true }
  );

  if (!workflow) {
    res.status(404).json({ message: 'Workflow not found' });
    return;
  }

  res.json(workflow);
}

export async function deleteWorkflow(req: Request, res: Response) {
  await Workflow.findOneAndDelete({
    _id: req.params.id,
    organizationId: req.user!.organizationId,
  });

  res.status(204).send();
}
