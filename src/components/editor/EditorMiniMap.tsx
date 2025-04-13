
import React, { useState } from 'react';
import { X, Maximize, Minimize, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface EditorMiniMapProps {
  canvasElements: any[];
  viewPosition: { x: number; y: number };
  canvasRef: React.RefObject<HTMLDivElement>;
  zoomLevel: number;
  onClose: () => void;
  onZoomTo?: (elementId: string) => void;
}

const EditorMiniMap = ({ 
  canvasElements, 
  viewPosition, 
  canvasRef, 
  zoomLevel,
  onClose,
  onZoomTo
}: EditorMiniMapProps) => {
  const [expanded, setExpanded] = useState(false);
  const [view, setView] = useState<'map' | 'elements'>('map');
  
  // Group elements by type
  const groupedElements = canvasElements.reduce((acc, element) => {
    const type = element.type || 'other';
    if (!acc[type]) {
      acc[type] = [];
    }
    acc[type].push(element);
    return acc;
  }, {} as Record<string, any[]>);
  
  return (
    <div 
      className={`fixed bottom-20 right-4 bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden transition-all duration-300 ease-in-out z-10 ${
        expanded ? 'w-64 h-64' : 'w-48 h-36'
      }`}
    >
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-1 bg-gray-50 border-b border-gray-200 z-10">
        <Tabs value={view} onValueChange={(v) => setView(v as 'map' | 'elements')} className="h-7">
          <TabsList className="h-6 p-0 bg-transparent">
            <TabsTrigger value="map" className="px-2 py-0.5 h-6 text-[10px] data-[state=active]:bg-white">Map</TabsTrigger>
            <TabsTrigger value="elements" className="px-2 py-0.5 h-6 text-[10px] data-[state=active]:bg-white">Elements</TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div className="flex space-x-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => setExpanded(!expanded)}>
                {expanded ? <Minimize className="h-3 w-3" /> : <Maximize className="h-3 w-3" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left" className="text-xs">{expanded ? 'Minimize' : 'Maximize'}</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-5 w-5" onClick={onClose}>
                <X className="h-3 w-3" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left" className="text-xs">Close</TooltipContent>
          </Tooltip>
        </div>
      </div>
      
      {view === 'map' && (
        <div className="w-full h-full pt-7 opacity-90 pointer-events-none">
          <div className="w-full h-full bg-gray-50 relative">
            {/* Virtual map bounds */}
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
      )}
      
      {view === 'elements' && (
        <div className="w-full h-full pt-7 overflow-auto scrollbar-thin">
          {Object.entries(groupedElements).map(([type, elements]) => (
            <div key={type} className="px-2 py-1">
              <div className="text-xs font-medium text-gray-500 mb-1 flex items-center">
                <Layers className="h-3 w-3 mr-1" />
                {type.charAt(0).toUpperCase() + type.slice(1)}s ({elements.length})
              </div>
              {elements.map(element => (
                <div 
                  key={element.id}
                  className="text-[11px] py-1 px-2 rounded hover:bg-gray-100 flex items-center justify-between cursor-pointer"
                  onClick={() => onZoomTo && onZoomTo(element.id)}
                >
                  <span className="truncate">{element.label}</span>
                  {element.provider && (
                    <span className="text-[9px] bg-gray-100 px-1 rounded">
                      {element.provider}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
      
      {/* Legend when expanded and in map view */}
      {expanded && view === 'map' && (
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
          <div className="flex items-center text-[10px] ml-1">
            <div className="w-2 h-2 bg-purple-300 mr-1 rounded-sm"></div>
            <span>Region</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorMiniMap;
