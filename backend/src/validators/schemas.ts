import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  orgName: z.string().min(2),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const workflowSchema = z.object({
  name: z.string().min(1),
  nodes: z.array(
    z.object({
      id: z.string(),
      type: z.enum(['trigger', 'filter', 'action', 'delay']),
      data: z.record(z.unknown()),
      position: z.object({ x: z.number(), y: z.number() }),
    })
  ),
  edges: z.array(
    z.object({
      id: z.string(),
      source: z.string(),
      target: z.string(),
    })
  ),
  isActive: z.boolean().optional(),
});

export const webhookPayloadSchema = z.object({
  event: z.string(),
  data: z.record(z.unknown()),
  timestamp: z.string().optional(),
});
