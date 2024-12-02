import { Handle, Position, NodeProps } from '@xyflow/react';
import { Zap } from 'lucide-react';

export function TriggerNode({ data }: NodeProps) {
  return (
    <div className="bg-indigo-600 text-white rounded-lg px-4 py-3 min-w-[160px] shadow-lg border border-indigo-400">
      <div className="flex items-center gap-2 font-semibold text-sm">
        <Zap size={14} />
        <span>Webhook Trigger</span>
      </div>
      {data.label && <p className="text-xs mt-1 text-indigo-200">{String(data.label)}</p>}
      <Handle type="source" position={Position.Bottom} className="!bg-indigo-300" />
    </div>
  );
}
