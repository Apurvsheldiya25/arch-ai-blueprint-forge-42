
import React from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Move, Hand, ZoomIn, ZoomOut, Maximize } from 'lucide-react';

interface CanvasControlsProps {
  currentTool: string;
  setCurrentTool: (tool: string) => void;
  zoomLevel: number;
  handleZoomIn: () => void;
  handleZoomOut: () => void;
  miniMapVisible: boolean;
  setMiniMapVisible: (visible: boolean) => void;
}

const CanvasControls = ({
  currentTool,
  setCurrentTool,
  zoomLevel,
  handleZoomIn,
  handleZoomOut,
  miniMapVisible,
  setMiniMapVisible
}: CanvasControlsProps) => {
  return (
    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white border border-gray-200 rounded-full shadow-md flex items-center z-10">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            variant={currentTool === "select" ? "secondary" : "ghost"} 
            size="icon" 
            className="rounded-full h-9 w-9"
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
            className="rounded-full h-9 w-9"
            onClick={() => setCurrentTool("hand")}
          >
            <Hand className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Pan (H)</TooltipContent>
      </Tooltip>
      
      <span className="h-4 w-px bg-gray-200 mx-1"></span>
      
      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full h-9 w-9"
            onClick={handleZoomIn}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Zoom In (Ctrl +)</TooltipContent>
      </Tooltip>
      
      <span className="text-xs font-medium px-2 w-14 text-center">{zoomLevel}%</span>
      
      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full h-9 w-9"
            onClick={handleZoomOut}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Zoom Out (Ctrl -)</TooltipContent>
      </Tooltip>
      
      <span className="h-4 w-px bg-gray-200 mx-1"></span>
      
      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full h-9 w-9"
            onClick={() => setMiniMapVisible(!miniMapVisible)}
          >
            <Maximize className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Toggle Minimap</TooltipContent>
      </Tooltip>
    </div>
  );
};

export default CanvasControls;
