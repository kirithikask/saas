import { Schema, model, Document, Types } from 'mongoose';

export type ExecutionStatus = 'queued' | 'running' | 'completed' | 'failed' | 'dead';

export interface IExecutionLog extends Document {
  workflowId: Types.ObjectId;
  organizationId: Types.ObjectId;
  jobId: string;
  status: ExecutionStatus;
  payload: Record<string, unknown>;
  steps: {
    nodeId: string;
    nodeType: string;
    status: 'success' | 'failed' | 'skipped';
    output?: unknown;
    error?: string;
    executedAt: Date;
  }[];
  attempts: number;
  completedAt?: Date;
  error?: string;
}

const executionLogSchema = new Schema<IExecutionLog>(
  {
    workflowId: { type: Schema.Types.ObjectId, ref: 'Workflow', required: true, index: true },
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
    jobId: { type: String, required: true },
    status: { type: String, enum: ['queued', 'running', 'completed', 'failed', 'dead'], default: 'queued' },
    payload: { type: Schema.Types.Mixed },
    steps: [
      {
        nodeId: String,
        nodeType: String,
        status: { type: String, enum: ['success', 'failed', 'skipped'] },
        output: Schema.Types.Mixed,
        error: String,
        executedAt: Date,
      },
    ],
    attempts: { type: Number, default: 0 },
    completedAt: Date,
    error: String,
  },
  { timestamps: true }
);

export const ExecutionLog = model<IExecutionLog>('ExecutionLog', executionLogSchema);
