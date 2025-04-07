
import React from 'react';
import { Handle, Position } from '@xyflow/react';

interface RegionNodeProps {
  data: {
    label: string;
  };
  selected: boolean;
}

const RegionNode = ({ data, selected }: RegionNodeProps) => {
  return (
    <div className={`p-4 rounded-lg border-2 border-blue-300 border-dashed bg-blue-50/30 min-w-[200px] min-h-[200px] ${
      selected ? 'ring-2 ring-blue-500' : ''
    }`}>
      <div className="flex items-center space-x-2 mb-2">
        <div className="bg-blue-100 p-1 rounded-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
            <path d="M2 12h20" />
          </svg>
        </div>
        <span className="font-medium text-sm text-blue-700">{data.label || 'Region'}</span>
      </div>
      
      {/* Handles */}
      <Handle type="target" position={Position.Top} className="w-3 h-1.5 rounded-sm bg-blue-400 border-0" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-1.5 rounded-sm bg-blue-400 border-0" />
      <Handle type="source" position={Position.Left} className="h-3 w-1.5 rounded-sm bg-blue-400 border-0" />
      <Handle type="source" position={Position.Right} className="h-3 w-1.5 rounded-sm bg-blue-400 border-0" />
    </div>
  );
};

export default RegionNode;
