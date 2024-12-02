import { Handle, Position, NodeProps } from '@xyflow/react';
import { Send } from 'lucide-react';

export function ActionNode({ data }: NodeProps) {
  return (
    <div className="bg-emerald-600 text-white rounded-lg px-4 py-3 min-w-[160px] shadow-lg border border-emerald-400">
      <Handle type="target" position={Position.Top} className="!bg-emerald-300" />
      <div className="flex items-center gap-2 font-semibold text-sm">
        <Send size={14} />
        <span>HTTP Action</span>
      </div>
      {data.url && (
        <p className="text-xs mt-1 text-emerald-200 truncate max-w-[140px]">{String(data.url)}</p>
      )}
      <Handle type="source" position={Position.Bottom} className="!bg-emerald-300" />
    </div>
  );
}
