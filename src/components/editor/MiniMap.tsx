
import React from 'react';
import { X, Maximize, Minimize } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface MiniMapProps {
  canvasElements: any[];
  viewPosition: { x: number; y: number };
  canvasRef: React.RefObject<HTMLDivElement>;
  zoomLevel: number;
  onClose: () => void;
  expanded?: boolean;
  onToggleExpand?: () => void;
}

const MiniMap = ({ 
  canvasElements, 
  viewPosition, 
  canvasRef, 
  zoomLevel,
  onClose,
  expanded = false,
  onToggleExpand = () => {}
}: MiniMapProps) => {
  return (
    <div 
      className={`absolute bottom-20 right-4 bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden transition-all duration-300 ease-in-out ${
        expanded ? 'w-64 h-48' : 'w-48 h-32'
      }`}
    >
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-1 bg-gray-50 border-b border-gray-200">
        <span className="text-xs font-medium text-gray-600 ml-2">Overview</span>
        <div className="flex space-x-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onToggleExpand}>
                {expanded ? <Minimize className="h-3 w-3" /> : <Maximize className="h-3 w-3" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{expanded ? 'Minimize' : 'Maximize'}</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onClose}>
                <X className="h-3 w-3" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Close</TooltipContent>
          </Tooltip>
        </div>
      </div>
      
      <div className="w-full h-full pt-7 opacity-80 pointer-events-none">
        {/* Minimap content - enhanced visualization of the canvas */}
        <div className="w-full h-full bg-gray-50 relative">
          {/* Virtual map bounds - using a subtle border to show the canvas limits */}
          <div className="absolute inset-2 border border-dashed border-gray-200 rounded-sm"></div>
          
          {/* Elements on the minimap */}
          {canvasElements.map(element => {
            // Determine color based on element type
            let bgColor = 'bg-blue-300';
            if (element.type === 'vpc') bgColor = 'bg-green-300';
            else if (element.type === 'subnet') bgColor = 'bg-indigo-300';
            else if (element.type === 'region') bgColor = 'bg-purple-300';
            else if (element.type === 'database') bgColor = 'bg-red-300';
            
            // Calculate position based on a 4000x3000 virtual canvas
            const left = `${(element.x / 4000) * 100}%`;
            const top = `${(element.y / 3000) * 100}%`;
            const width = `${(element.width / 4000) * 100}%`;
            const height = `${(element.height / 3000) * 100}%`;
            
            return (
              <div 
                key={`mini-${element.id}`}
                className={`absolute ${bgColor} rounded-sm`}
                style={{
                  left,
                  top,
                  width,
                  height,
                  minWidth: '4px',
                  minHeight: '4px'
                }}
              />
            );
          })}
          
          {/* Viewport indicator */}
          <div 
            className="absolute border-2 border-blue-500 bg-blue-100 bg-opacity-20 shadow-sm"
            style={{
              left: `${(-viewPosition.x / 4000) * 100}%`,
              top: `${(-viewPosition.y / 3000) * 100}%`,
              width: `${(canvasRef.current?.clientWidth || 1000) / (40 * (zoomLevel/100))}%`,
              height: `${(canvasRef.current?.clientHeight || 800) / (30 * (zoomLevel/100))}%`
            }}
          />
        </div>
      </div>
      
      {/* Legend when expanded */}
      {expanded && (
        <div className="absolute bottom-0 left-0 right-0 p-1 bg-gray-50 border-t border-gray-200 flex flex-wrap gap-1">
          <div className="flex items-center text-[10px] ml-1">
            <div className="w-2 h-2 bg-blue-300 mr-1 rounded-sm"></div>
            <span>Services</span>
          </div>
          <div className="flex items-center text-[10px] ml-1">
            <div className="w-2 h-2 bg-green-300 mr-1 rounded-sm"></div>
            <span>VPC</span>
          </div>
          <div className="flex items-center text-[10px] ml-1">
            <div className="w-2 h-2 bg-indigo-300 mr-1 rounded-sm"></div>
            <span>Subnet</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MiniMap;
