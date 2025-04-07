
import React from 'react';
import { Handle, Position } from '@xyflow/react';

interface SubnetNodeProps {
  data: {
    label: string;
    type: string; // 'public' or 'private'
  };
  selected: boolean;
}

const SubnetNode = ({ data, selected }: SubnetNodeProps) => {
  const isPublic = data.type === 'public';
  const borderColor = isPublic ? 'border-emerald-300' : 'border-indigo-300';
  const bgColor = isPublic ? 'bg-emerald-50/30' : 'bg-indigo-50/30';
  const textColor = isPublic ? 'text-emerald-700' : 'text-indigo-700';
  const iconBgColor = isPublic ? 'bg-emerald-100' : 'bg-indigo-100';
  const iconColor = isPublic ? 'text-emerald-600' : 'text-indigo-600';
  const handleBgColor = isPublic ? 'bg-emerald-400' : 'bg-indigo-400';
  const ringColor = isPublic ? 'ring-emerald-500' : 'ring-indigo-500';
  
  return (
    <div className={`p-3 rounded-lg border-2 ${borderColor} border-dashed ${bgColor} min-w-[150px] min-h-[120px] ${
      selected ? `ring-2 ${ringColor}` : ''
    }`}>
      <div className="flex items-center space-x-2 mb-2">
        <div className={`${iconBgColor} p-1 rounded-md`}>
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-3.5 w-3.5 ${iconColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="16" height="16" x="4" y="4" rx="2" />
            <rect width="8" height="8" x="8" y="8" rx="1" />
          </svg>
        </div>
        <span className={`font-medium text-xs ${textColor}`}>{data.label || (isPublic ? 'Public Subnet' : 'Private Subnet')}</span>
      </div>
      
      {/* Handles */}
      <Handle type="target" position={Position.Top} className={`w-3 h-1.5 rounded-sm ${handleBgColor} border-0`} />
      <Handle type="source" position={Position.Bottom} className={`w-3 h-1.5 rounded-sm ${handleBgColor} border-0`} />
      <Handle type="source" position={Position.Left} className={`h-3 w-1.5 rounded-sm ${handleBgColor} border-0`} />
      <Handle type="source" position={Position.Right} className={`h-3 w-1.5 rounded-sm ${handleBgColor} border-0`} />
    </div>
  );
};

export default SubnetNode;
