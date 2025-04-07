
import React from 'react';
import { Handle, Position } from '@xyflow/react';

interface VPCNodeProps {
  data: {
    label: string;
  };
  selected: boolean;
}

const VPCNode = ({ data, selected }: VPCNodeProps) => {
  return (
    <div className={`p-4 rounded-lg border-2 border-green-300 border-dashed bg-green-50/30 min-w-[180px] min-h-[150px] ${
      selected ? 'ring-2 ring-green-500' : ''
    }`}>
      <div className="flex items-center space-x-2 mb-2">
        <div className="bg-green-100 p-1 rounded-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M3 9h18" />
            <path d="M9 21V9" />
          </svg>
        </div>
        <span className="font-medium text-sm text-green-700">{data.label || 'VPC'}</span>
      </div>
      
      {/* Handles */}
      <Handle type="target" position={Position.Top} className="w-3 h-1.5 rounded-sm bg-green-400 border-0" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-1.5 rounded-sm bg-green-400 border-0" />
      <Handle type="source" position={Position.Left} className="h-3 w-1.5 rounded-sm bg-green-400 border-0" />
      <Handle type="source" position={Position.Right} className="h-3 w-1.5 rounded-sm bg-green-400 border-0" />
    </div>
  );
};

export default VPCNode;
