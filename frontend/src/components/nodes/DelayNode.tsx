import { Handle, Position, NodeProps } from '@xyflow/react';
import { Clock } from 'lucide-react';

export function DelayNode({ data }: NodeProps) {
  return (
    <div className="bg-slate-600 text-white rounded-lg px-4 py-3 min-w-[160px] shadow-lg border border-slate-400">
      <Handle type="target" position={Position.Top} className="!bg-slate-300" />
      <div className="flex items-center gap-2 font-semibold text-sm">
        <Clock size={14} />
        <span>Delay</span>
      </div>
      {data.delayMs && (
        <p className="text-xs mt-1 text-slate-300">{Number(data.delayMs) / 1000}s wait</p>
      )}
      <Handle type="source" position={Position.Bottom} className="!bg-slate-300" />
    </div>
  );
}
