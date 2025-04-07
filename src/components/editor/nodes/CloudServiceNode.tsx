
import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { 
  Square, Circle, CloudLightning, Save, 
  CornerDownRight, Zap, Grid, AlertTriangle, Check, Database 
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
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
      case "square": return <Square {...iconProps} />;
      case "circle": return <Circle {...iconProps} />;
      default: return <CloudLightning {...iconProps} />;
    }
  };
  
  const hasIssues = data.issues && data.issues.length > 0;
  const hasOptimizations = data.optimizations && data.optimizations.length > 0;
  
  return (
    <div className={cn(
      "px-2 py-3 rounded-lg border bg-white shadow-sm flex flex-col items-center justify-center",
      selected ? "ring-2 ring-blue-500" : "hover:shadow-md ring-1 ring-transparent hover:ring-blue-200",
      data.provider === 'AWS' ? 'text-orange-500' : 
      data.provider === 'Azure' ? 'text-blue-500' : 
      'text-green-500'
    )}>
      {/* Top handle */}
      <Handle 
        type="target" 
        position={Position.Top}
        className="w-3 h-1.5 border-0 rounded-sm bg-gray-400"
        id="top"
      />
      
      {renderIcon()}
      <span className="text-xs font-medium mt-1 text-gray-700">{data.label}</span>
      
      {/* Optimization indicators */}
      {(hasIssues || hasOptimizations) && (
        <div className="absolute top-1 right-1 flex space-x-1">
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
