import { Handle, Position, NodeProps } from '@xyflow/react';
import { Filter } from 'lucide-react';

export function FilterNode({ data }: NodeProps) {
  return (
    <div className="bg-yellow-500 text-white rounded-lg px-4 py-3 min-w-[160px] shadow-lg border border-yellow-300">
      <Handle type="target" position={Position.Top} className="!bg-yellow-200" />
      <div className="flex items-center gap-2 font-semibold text-sm">
        <Filter size={14} />
        <span>Filter</span>
      </div>
      {data.field && (
        <p className="text-xs mt-1 text-yellow-100">
          {String(data.field)} {String(data.operator)} {String(data.value)}
        </p>
      )}
      <Handle type="source" position={Position.Bottom} className="!bg-yellow-200" />
    </div>
  );
}
