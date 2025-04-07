
import React from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Move, Hand, ZoomIn, ZoomOut, Maximize, Grid3X3, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CanvasControlsProps {
  currentTool: string;
  setCurrentTool: (tool: string) => void;
  zoomLevel: number;
  handleZoomIn: () => void;
  handleZoomOut: () => void;
  miniMapVisible: boolean;
  setMiniMapVisible: (visible: boolean) => void;
  showGrid: boolean;
  setShowGrid: (show: boolean) => void;
}

const CanvasControls = ({
  currentTool,
  setCurrentTool,
  zoomLevel,
  handleZoomIn,
  handleZoomOut,
  miniMapVisible,
  setMiniMapVisible,
  showGrid,
  setShowGrid
}: CanvasControlsProps) => {
  return (
    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white border border-gray-200 rounded-full shadow-lg flex items-center z-10 p-1.5">
      <div className="flex items-center rounded-full bg-gray-50">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant={currentTool === "select" ? "secondary" : "ghost"} 
              size="icon" 
              className={cn(
                "rounded-full h-8 w-8",
                currentTool === "select" ? "bg-white shadow-sm" : ""
              )}
              onClick={() => setCurrentTool("select")}
            >
              <Move className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Select (V)</TooltipContent>
        </Tooltip>
        
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant={currentTool === "hand" ? "secondary" : "ghost"} 
              size="icon" 
              className={cn(
                "rounded-full h-8 w-8",
                currentTool === "hand" ? "bg-white shadow-sm" : ""
              )}
              onClick={() => setCurrentTool("hand")}
            >
              <Hand className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Pan (H)</TooltipContent>
        </Tooltip>
      </div>
      
      <span className="h-4 w-px bg-gray-200 mx-2"></span>
      
      <div className="flex items-center">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full h-8 w-8"
              onClick={handleZoomOut}
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Zoom Out (Ctrl -)</TooltipContent>
        </Tooltip>
        
        <span className="text-xs font-medium px-2 w-16 text-center">{zoomLevel}%</span>
        
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full h-8 w-8"
              onClick={handleZoomIn}
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Zoom In (Ctrl +)</TooltipContent>
        </Tooltip>
      </div>
      
      <span className="h-4 w-px bg-gray-200 mx-2"></span>
      
      <div className="flex items-center">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant={showGrid ? "secondary" : "ghost"}
              size="icon" 
              className={cn(
                "rounded-full h-8 w-8",
                showGrid ? "bg-white shadow-sm" : ""
              )}
              onClick={() => setShowGrid(!showGrid)}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Toggle Grid</TooltipContent>
        </Tooltip>
        
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant={miniMapVisible ? "secondary" : "ghost"} 
              size="icon" 
              className={cn(
                "rounded-full h-8 w-8",
                miniMapVisible ? "bg-white shadow-sm" : ""
              )}
              onClick={() => setMiniMapVisible(!miniMapVisible)}
            >
              <Maximize className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Toggle Minimap</TooltipContent>
        </Tooltip>
        
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full h-8 w-8"
            >
              <Layers className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Layers</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
};

export default CanvasControls;
