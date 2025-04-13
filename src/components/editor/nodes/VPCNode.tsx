
import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { MoreHorizontal, Copy, Trash2, Lock } from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";

interface VPCNodeProps {
  data: {
    label: string;
  };
  selected: boolean;
}

const VPCNode = ({ data, selected }: VPCNodeProps) => {
  const [showActions, setShowActions] = useState(false);
  
  return (
    <div 
      className={`group p-4 rounded-lg border-2 border-green-300 border-dashed bg-green-50/30 min-w-[180px] min-h-[150px] ${
        selected ? 'ring-2 ring-green-500' : ''
      } hover:bg-green-50/40 transition-all duration-200 relative`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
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
      
      {/* Actions menu */}
      {showActions && (
        <div className="absolute top-2 right-2 z-10">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="h-6 w-6 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center transition-colors border border-gray-200">
                <MoreHorizontal className="h-3.5 w-3.5 text-gray-500" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-40 text-xs">
              <DropdownMenuItem className="cursor-pointer flex items-center gap-2">
                <Copy className="h-3.5 w-3.5" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer flex items-center gap-2">
                <Lock className="h-3.5 w-3.5" />
                Lock Position
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer text-red-500 flex items-center gap-2">
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
      
      {/* VPC Label */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-green-800/20 text-2xl font-bold pointer-events-none">
        VPC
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
