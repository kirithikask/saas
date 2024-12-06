import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, ChevronRight } from 'lucide-react';
import { useLogs } from '../hooks/useLogs';
import { ExecutionLog } from '../types';
import clsx from 'clsx';

const statusColors: Record<string, string> = {
  completed: 'bg-emerald-900 text-emerald-400',
  failed: 'bg-red-900 text-red-400',
  dead: 'bg-red-950 text-red-500',
  running: 'bg-blue-900 text-blue-400',
  queued: 'bg-slate-800 text-slate-400',
};

export default function LogsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: logs, isLoading } = useLogs(id!);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-4 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-white">
          <ArrowLeft size={18} />
        </button>
        <h1 className="font-semibold">Execution Logs</h1>
        <span className="text-xs text-slate-500 ml-auto">auto-refreshes every 5s</span>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8 space-y-3">
        {isLoading && <p className="text-slate-400">Loading...</p>}
        {logs?.length === 0 && <p className="text-slate-500 text-center py-20">No executions yet.</p>}
        {logs?.map((log: ExecutionLog) => (
          <LogRow
            key={log._id}
            log={log}
            isExpanded={expanded === log._id}
            onToggle={() => setExpanded(expanded === log._id ? null : log._id)}
          />
        ))}
      </main>
    </div>
  );
}

function LogRow({ log, isExpanded, onToggle }: { log: ExecutionLog; isExpanded: boolean; onToggle: () => void }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-5 py-4 flex items-center gap-4 hover:bg-slate-800 transition-colors text-left"
      >
        {isExpanded ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400" />}
        <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium', statusColors[log.status])}>
          {log.status}
        </span>
        <span className="text-sm text-slate-300 font-mono">{log._id}</span>
        <span className="text-xs text-slate-500 ml-auto">
          {new Date(log.createdAt).toLocaleString()} · attempt {log.attempts}
        </span>
      </button>

      {isExpanded && (
        <div className="border-t border-slate-800 px-5 py-4 space-y-4">
          <div>
            <p className="text-xs text-slate-500 mb-1">Payload</p>
            <pre className="text-xs bg-slate-950 rounded-lg p-3 overflow-auto text-slate-300">
              {JSON.stringify(log.payload, null, 2)}
            </pre>
          </div>
          {log.steps?.length > 0 && (
            <div>
              <p className="text-xs text-slate-500 mb-2">Steps</p>
              <div className="space-y-2">
                {log.steps.map((step, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs">
                    <span
                      className={clsx(
                        'px-1.5 py-0.5 rounded text-xs font-medium',
                        step.status === 'success' ? 'bg-emerald-900 text-emerald-400' :
                        step.status === 'failed' ? 'bg-red-900 text-red-400' :
                        'bg-slate-800 text-slate-400'
                      )}
                    >
                      {step.status}
                    </span>
                    <span className="text-slate-400">{step.nodeType}</span>
                    {step.error && <span className="text-red-400">{step.error}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
          {log.error && (
            <p className="text-xs text-red-400 bg-red-950 rounded-lg px-3 py-2">{log.error}</p>
          )}
        </div>
      )}
    </div>
  );
}
