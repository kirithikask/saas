import { useCallback, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';
import { ArrowLeft, Save, Plus } from 'lucide-react';
import { useWorkflow, useUpdateWorkflow } from '../hooks/useWorkflows';
import { TriggerNode } from '../components/nodes/TriggerNode';
import { FilterNode } from '../components/nodes/FilterNode';
import { ActionNode } from '../components/nodes/ActionNode';
import { DelayNode } from '../components/nodes/DelayNode';

const nodeTypes = {
  trigger: TriggerNode,
  filter: FilterNode,
  action: ActionNode,
  delay: DelayNode,
};

export default function WorkflowEditorPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: workflow, isLoading } = useWorkflow(id!);
  const updateWorkflow = useUpdateWorkflow(id!);

  const [nodes, setNodes, onNodesChange] = useNodesState(workflow?.nodes ?? []);
  const [edges, setEdges, onEdgesChange] = useEdgesState(workflow?.edges ?? []);
  const [saving, setSaving] = useState(false);

  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  // sync canvas when workflow loads
  if (workflow && nodes.length === 0 && workflow.nodes.length > 0) {
    setNodes(workflow.nodes);
    setEdges(workflow.edges);
  }

  function addNode(type: 'filter' | 'action' | 'delay') {
    const defaults: Record<string, Record<string, unknown>> = {
      filter: { field: 'event', operator: 'eq', value: 'payment' },
      action: { url: 'https://webhook.site/your-url', method: 'POST' },
      delay: { delayMs: 3000 },
    };

    setNodes((nds) => [
      ...nds,
      {
        id: uuidv4(),
        type,
        data: defaults[type],
        position: { x: 200 + Math.random() * 200, y: 200 + Math.random() * 100 },
      },
    ]);
  }

  async function handleSave() {
    setSaving(true);
    try {
      await updateWorkflow.mutateAsync({
        ...workflow!,
        nodes: nodes as typeof workflow.nodes,
        edges: edges as typeof workflow.edges,
      });
      toast.success('Saved');
    } catch {
      toast.error('Save failed');
    } finally {
      setSaving(false);
    }
  }

  if (isLoading) return <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">Loading...</div>;

  return (
    <div className="h-screen bg-slate-950 flex flex-col">
      <header className="border-b border-slate-800 px-4 py-3 flex items-center gap-4 z-10">
        <button onClick={() => navigate('/')} className="text-slate-400 hover:text-white">
          <ArrowLeft size={18} />
        </button>
        <span className="text-white font-medium">{workflow?.name}</span>
        <div className="flex items-center gap-2 ml-auto">
          {(['filter', 'action', 'delay'] as const).map((type) => (
            <button
              key={type}
              onClick={() => addNode(type)}
              className="flex items-center gap-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg"
            >
              <Plus size={12} />
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-brand hover:bg-brand-dark text-white px-4 py-1.5 rounded-lg text-sm font-medium disabled:opacity-50"
          >
            <Save size={14} />
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </header>

      <div className="flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background variant={BackgroundVariant.Dots} color="#334155" />
          <Controls className="!bg-slate-800 !border-slate-700" />
          <MiniMap className="!bg-slate-900" nodeColor="#6366f1" />
        </ReactFlow>
      </div>
    </div>
  );
}
