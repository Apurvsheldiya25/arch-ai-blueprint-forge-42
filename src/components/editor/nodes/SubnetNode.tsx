
import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { MoreHorizontal, Copy, Trash2, Lock, Shield, Globe } from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

interface SubnetNodeProps {
  data: {
    label: string;
    type?: string; // 'public' or 'private'
  };
  selected: boolean;
}

const SubnetNode = ({ data, selected }: SubnetNodeProps) => {
  const [showActions, setShowActions] = useState(false);
  const isPublic = data.type === 'public';
  const borderColor = isPublic ? 'border-emerald-300' : 'border-indigo-300';
  const bgColor = isPublic ? 'bg-emerald-50/30' : 'bg-indigo-50/30';
  const hoverBgColor = isPublic ? 'hover:bg-emerald-50/40' : 'hover:bg-indigo-50/40';
  const textColor = isPublic ? 'text-emerald-700' : 'text-indigo-700';
  const iconBgColor = isPublic ? 'bg-emerald-100' : 'bg-indigo-100';
  const iconColor = isPublic ? 'text-emerald-600' : 'text-indigo-600';
  const handleBgColor = isPublic ? 'bg-emerald-400' : 'bg-indigo-400';
  const ringColor = isPublic ? 'ring-emerald-500' : 'ring-indigo-500';
  const watermarkColor = isPublic ? 'text-emerald-800/20' : 'text-indigo-800/20';
  
  return (
    <div 
      className={`group p-3 rounded-lg border-2 ${borderColor} border-dashed ${bgColor} min-w-[150px] min-h-[120px] ${
        selected ? `ring-2 ${ringColor}` : ''
      } ${hoverBgColor} transition-all duration-200 relative`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex items-center space-x-2 mb-2">
        <div className={`${iconBgColor} p-1 rounded-md`}>
          {isPublic ? (
            <Globe className={`h-3.5 w-3.5 ${iconColor}`} />
          ) : (
            <Shield className={`h-3.5 w-3.5 ${iconColor}`} />
          )}
        </div>
        <span className={`font-medium text-xs ${textColor}`}>
          {data.label || (isPublic ? 'Public Subnet' : 'Private Subnet')}
        </span>
        
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className={`w-2 h-2 rounded-full ${isPublic ? 'bg-emerald-400' : 'bg-indigo-400'}`}></div>
            </TooltipTrigger>
            <TooltipContent side="top" className="text-xs">
              {isPublic ? 'Public subnet - Internet accessible' : 'Private subnet - Internal only'}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      
      {/* Actions menu */}
      {showActions && (
        <div className="absolute top-2 right-2 z-10">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="h-5 w-5 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center transition-colors border border-gray-200">
                <MoreHorizontal className="h-3 w-3 text-gray-500" />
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
      
      {/* Subnet Label */}
      <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${watermarkColor} text-xl font-bold pointer-events-none`}>
        {isPublic ? 'Public' : 'Private'}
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
