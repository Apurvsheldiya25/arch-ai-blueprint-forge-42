
import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { MoreHorizontal, Copy, Trash2, Lock, MapPin } from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { Badge } from '@/components/ui/badge';

interface RegionNodeProps {
  data: {
    label: string;
    provider?: string;
  };
  selected: boolean;
}

const RegionNode = ({ data, selected }: RegionNodeProps) => {
  const [showActions, setShowActions] = useState(false);
  
  return (
    <div 
      className={`group p-4 rounded-lg border-2 border-blue-300 border-dashed bg-blue-50/30 min-w-[200px] min-h-[200px] ${
        selected ? 'ring-2 ring-blue-500' : ''
      } hover:bg-blue-50/40 transition-all duration-200 relative`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-100 p-1 rounded-md">
            <MapPin className="h-4 w-4 text-blue-600" />
          </div>
          <span className="font-medium text-sm text-blue-700">{data.label || 'Region'}</span>
        </div>
        
        {data.provider && (
          <Badge variant="outline" className="bg-white text-[10px] px-2">
            {data.provider}
          </Badge>
        )}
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
      
      {/* Region Label */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-blue-800/20 text-2xl font-bold pointer-events-none">
        Region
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
