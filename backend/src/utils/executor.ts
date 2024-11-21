import { IWorkflow } from '../models/Workflow';

// runs each node in the workflow graph in topological order
export async function executeWorkflowSteps(
  workflow: IWorkflow,
  payload: Record<string, unknown>
): Promise<{ nodeId: string; nodeType: string; status: 'success' | 'failed' | 'skipped'; output?: unknown; error?: string; executedAt: Date }[]> {
  const steps = [];

  // build adjacency map from edges
  const adjacency = new Map<string, string[]>();
  for (const edge of workflow.edges) {
    if (!adjacency.has(edge.source)) adjacency.set(edge.source, []);
    adjacency.get(edge.source)!.push(edge.target);
  }

  // find the trigger node to start traversal
  const triggerNode = workflow.nodes.find((n) => n.type === 'trigger');
  if (!triggerNode) throw new Error('No trigger node found in workflow');

  const visited = new Set<string>();
  const queue = [triggerNode.id];
  let context: Record<string, unknown> = { ...payload };

  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    if (visited.has(nodeId)) continue;
    visited.add(nodeId);

    const node = workflow.nodes.find((n) => n.id === nodeId);
    if (!node) continue;

    try {
      const output = await processNode(node, context);

      // filter nodes can short-circuit the rest of the branch
      if (output === null) {
        steps.push({ nodeId, nodeType: node.type, status: 'skipped' as const, executedAt: new Date() });
        continue;
      }

      context = { ...context, ...((output as Record<string, unknown>) || {}) };
      steps.push({ nodeId, nodeType: node.type, status: 'success' as const, output, executedAt: new Date() });

      const next = adjacency.get(nodeId) || [];
      queue.push(...next);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      steps.push({ nodeId, nodeType: node.type, status: 'failed' as const, error: message, executedAt: new Date() });
      throw err; // bubble up so BullMQ retries the job
    }
  }

  return steps;
}

async function processNode(
  node: { id: string; type: string; data: Record<string, unknown> },
  context: Record<string, unknown>
): Promise<unknown> {
  switch (node.type) {
    case 'trigger':
      return context;

    case 'filter': {
      const { field, operator, value } = node.data as { field: string; operator: string; value: unknown };
      const actual = context[field];
      const pass = evaluateCondition(actual, operator, value);
      return pass ? context : null; // null = skip downstream nodes
    }

    case 'delay': {
      const ms = Number(node.data.delayMs) || 1000;
      await new Promise((r) => setTimeout(r, ms));
      return context;
    }

    case 'action': {
      const { url, method = 'POST', headers = {} } = node.data as {
        url: string;
        method?: string;
        headers?: Record<string, string>;
      };

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(context),
      });

      if (!response.ok) throw new Error(`Action HTTP ${response.status} from ${url}`);
      return { statusCode: response.status };
    }

    default:
      return context;
  }
}

function evaluateCondition(actual: unknown, operator: string, expected: unknown): boolean {
  switch (operator) {
    case 'eq': return actual === expected;
    case 'neq': return actual !== expected;
    case 'gt': return Number(actual) > Number(expected);
    case 'lt': return Number(actual) < Number(expected);
    case 'contains': return String(actual).includes(String(expected));
    default: return true;
  }
}
