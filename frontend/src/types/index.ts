export interface WorkflowNode {
  id: string;
  type: 'trigger' | 'filter' | 'action' | 'delay';
  data: Record<string, unknown>;
  position: { x: number; y: number };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}

export interface Workflow {
  _id: string;
  name: string;
  isActive: boolean;
  triggerEndpoint: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: string;
}

export interface ExecutionStep {
  nodeId: string;
  nodeType: string;
  status: 'success' | 'failed' | 'skipped';
  output?: unknown;
  error?: string;
  executedAt: string;
}

export interface ExecutionLog {
  _id: string;
  workflowId: string;
  status: 'queued' | 'running' | 'completed' | 'failed' | 'dead';
  payload: Record<string, unknown>;
  steps: ExecutionStep[];
  attempts: number;
  createdAt: string;
  completedAt?: string;
  error?: string;
}
