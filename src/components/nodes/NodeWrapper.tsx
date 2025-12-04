import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import clsx from 'clsx';
import type { LucideIcon } from 'lucide-react';

interface NodeWrapperProps {
  label: string;
  icon: LucideIcon;
  type: string;
  selected?: boolean;
  colorClass: string;
  isStart?: boolean;
  isEnd?: boolean;
}

const NodeWrapper: React.FC<NodeWrapperProps> = ({ 
  label, icon: Icon, type, selected, colorClass, isStart, isEnd 
}) => {
  return (
    <div className={clsx(
      "px-4 py-3 rounded-lg shadow-md border-2 bg-white min-w-[180px]",
      selected ? "border-blue-500 ring-2 ring-blue-200" : "border-gray-200",
    )}>
      {!isStart && <Handle type="target" position={Position.Top} className="!bg-gray-400" />}
      
      <div className="flex items-center gap-3">
        <div className={clsx("p-2 rounded-md text-white", colorClass)}>
          <Icon size={16} />
        </div>
        <div>
          <p className="text-sm font-bold text-gray-800">{label}</p>
          <p className="text-[10px] uppercase tracking-wider text-gray-500">{type}</p>
        </div>
      </div>

      {!isEnd && <Handle type="source" position={Position.Bottom} className="!bg-gray-400" />}
    </div>
  );
};

export default memo(NodeWrapper);