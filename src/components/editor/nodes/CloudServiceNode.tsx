
import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { 
  Database, CloudLightning, Save, 
  CornerDownRight, Zap, Grid, AlertTriangle, Check, 
  MoreHorizontal, Copy, Trash2, Lock
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { cn } from '@/lib/utils';

interface CloudServiceNodeProps {
  data: {
    label: string;
    provider: string;
    type: string;
    issues?: Array<any>;
    optimizations?: Array<any>;
  };
  selected: boolean;
}

const CloudServiceNode = ({ data, selected }: CloudServiceNodeProps) => {
  const [showActions, setShowActions] = useState(false);
  
  const renderIcon = () => {
    const iconProps = { className: "h-8 w-8 mb-1", strokeWidth: 1.5 };
    
    switch (data.type) {
      case "compute": return <CloudLightning {...iconProps} />;
      case "database": return <Database {...iconProps} />;
      case "storage": return <Save {...iconProps} />;
      case "function": return <Zap {...iconProps} />;
      case "container": return <Grid {...iconProps} />;
      case "service": return <Grid {...iconProps} />;
      case "messaging": return <CornerDownRight {...iconProps} />;
      default: return <CloudLightning {...iconProps} />;
    }
  };
  
  const providerColor = 
    data.provider === 'AWS' ? 'text-orange-500 group-hover:text-orange-600' : 
    data.provider === 'Azure' ? 'text-blue-500 group-hover:text-blue-600' : 
    'text-green-500 group-hover:text-green-600';
  
  const hasIssues = data.issues && data.issues.length > 0;
  const hasOptimizations = data.optimizations && data.optimizations.length > 0;
  
  return (
    <div 
      className={cn(
        "group px-2 py-3 rounded-lg border bg-white shadow-sm flex flex-col items-center justify-center relative",
        "hover:shadow-md transition-all duration-200",
        selected ? "ring-2 ring-blue-500" : "hover:border-blue-200",
        providerColor
      )}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {/* Service label tooltip */}
      <div className="node-tooltip">{data.label}</div>
      
      {/* Actions menu */}
      {showActions && (
        <div className="absolute top-0 right-0 z-10 m-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="h-5 w-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <MoreHorizontal className="h-3 w-3 text-gray-500" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-40 text-xs" align="end">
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
      
      {/* Top handle */}
      <Handle 
        type="target" 
        position={Position.Top}
        className="w-3 h-1.5 border-0 rounded-sm bg-gray-400"
        id="top"
      />
      
      {renderIcon()}
      <span className="text-xs font-medium mt-1 text-gray-700">{data.label}</span>
      
      {/* Provider badge */}
      <Badge 
        variant="outline" 
        className="mt-2 text-[10px] px-2 py-0.5 font-normal"
      >
        {data.provider}
      </Badge>
      
      {/* Optimization indicators */}
      {(hasIssues || hasOptimizations) && (
        <div className="absolute top-1 left-1 flex space-x-1">
          {hasIssues && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="outline" className="h-5 w-5 p-0 flex items-center justify-center bg-red-50 border-red-200">
                  <AlertTriangle className="h-3 w-3 text-red-500" />
                </Badge>
              </TooltipTrigger>
              <TooltipContent side="top" className="bg-white border border-gray-200 text-gray-800">
                <p className="text-xs font-medium">Performance issues detected</p>
              </TooltipContent>
            </Tooltip>
          )}
          
          {hasOptimizations && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="outline" className="h-5 w-5 p-0 flex items-center justify-center bg-green-50 border-green-200">
                  <Check className="h-3 w-3 text-green-500" />
                </Badge>
              </TooltipTrigger>
              <TooltipContent side="top" className="bg-white border border-gray-200 text-gray-800">
                <p className="text-xs font-medium">Optimization suggestions available</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      )}
      
      {/* Bottom handle */}
      <Handle 
        type="source" 
        position={Position.Bottom}
        className="w-3 h-1.5 border-0 rounded-sm bg-gray-400"
        id="bottom"
      />
      
      {/* Left handle */}
      <Handle 
        type="source" 
        position={Position.Left}
        className="h-3 w-1.5 border-0 rounded-sm bg-gray-400"
        id="left"
      />
      
      {/* Right handle */}
      <Handle 
        type="source" 
        position={Position.Right}
        className="h-3 w-1.5 border-0 rounded-sm bg-gray-400"
        id="right"
      />
    </div>
  );
};

export default CloudServiceNode;
