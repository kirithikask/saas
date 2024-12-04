import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Activity, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useWorkflows, useCreateWorkflow, useDeleteWorkflow, useUpdateWorkflow } from '../hooks/useWorkflows';
import { useAuthStore } from '../store/auth.store';
import { Workflow } from '../types';

export default function DashboardPage() {
  const { data: workflows, isLoading } = useWorkflows();
  const createWorkflow = useCreateWorkflow();
  const deleteWorkflow = useDeleteWorkflow();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);

  async function handleCreate() {
    setCreating(true);
    try {
      const wf = await createWorkflow.mutateAsync({
        name: `Workflow ${Date.now()}`,
        nodes: [{ id: 'trigger-1', type: 'trigger', data: { label: 'Incoming webhook' }, position: { x: 250, y: 50 } }],
        edges: [],
        isActive: false,
      });
      navigate(`/workflows/${wf._id}`);
    } catch {
      toast.error('Failed to create workflow');
    } finally {
      setCreating(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this workflow?')) return;
    await deleteWorkflow.mutateAsync(id);
    toast.success('Deleted');
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <h1 className="text-lg font-bold text-brand">FlowSync</h1>
        <div className="flex items-center gap-4">
          <span className="text-slate-400 text-sm">{user?.name}</span>
          <button onClick={logout} className="text-slate-400 hover:text-white text-sm">
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Workflows</h2>
          <button
            onClick={handleCreate}
            disabled={creating}
            className="flex items-center gap-2 bg-brand hover:bg-brand-dark px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50"
          >
            <Plus size={16} />
            New Workflow
          </button>
        </div>

        {isLoading ? (
          <p className="text-slate-400">Loading...</p>
        ) : workflows?.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <p>No workflows yet. Create one to get started.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {workflows?.map((wf: Workflow) => (
              <WorkflowRow
                key={wf._id}
                workflow={wf}
                onOpen={() => navigate(`/workflows/${wf._id}`)}
                onLogs={() => navigate(`/workflows/${wf._id}/logs`)}
                onDelete={() => handleDelete(wf._id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function WorkflowRow({
  workflow,
  onOpen,
  onLogs,
  onDelete,
}: {
  workflow: Workflow;
  onOpen: () => void;
  onLogs: () => void;
  onDelete: () => void;
}) {
  const update = useUpdateWorkflow(workflow._id);

  async function toggleActive() {
    await update.mutateAsync({ ...workflow, isActive: !workflow.isActive });
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl px-5 py-4 flex items-center justify-between hover:border-slate-600 transition-colors">
      <div>
        <button onClick={onOpen} className="font-medium hover:text-brand transition-colors">
          {workflow.name}
        </button>
        <p className="text-xs text-slate-500 mt-0.5">
          Endpoint: /api/webhooks/{workflow.triggerEndpoint}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <span
          className={`text-xs px-2 py-0.5 rounded-full ${
            workflow.isActive ? 'bg-emerald-900 text-emerald-400' : 'bg-slate-800 text-slate-400'
          }`}
        >
          {workflow.isActive ? 'Active' : 'Inactive'}
        </span>
        <button onClick={toggleActive} className="text-slate-400 hover:text-white">
          {workflow.isActive ? <ToggleRight size={20} className="text-emerald-400" /> : <ToggleLeft size={20} />}
        </button>
        <button onClick={onLogs} className="text-slate-400 hover:text-white">
          <Activity size={16} />
        </button>
        <button onClick={onDelete} className="text-slate-400 hover:text-red-400">
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
