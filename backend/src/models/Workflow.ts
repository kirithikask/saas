import { Schema, model, Document, Types } from 'mongoose';

interface WorkflowNode {
  id: string;
  type: 'trigger' | 'filter' | 'action' | 'delay';
  data: Record<string, unknown>;
  position: { x: number; y: number };
}

interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}

export interface IWorkflow extends Document {
  name: string;
  organizationId: Types.ObjectId;
  createdBy: Types.ObjectId;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  isActive: boolean;
  triggerEndpoint: string;
}

const workflowSchema = new Schema<IWorkflow>(
  {
    name: { type: String, required: true },
    organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    nodes: { type: Schema.Types.Mixed, required: true },
    edges: { type: Schema.Types.Mixed, required: true },
    isActive: { type: Boolean, default: false },
    // unique URL slug per workflow for receiving webhooks
    triggerEndpoint: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

export const Workflow = model<IWorkflow>('Workflow', workflowSchema);
