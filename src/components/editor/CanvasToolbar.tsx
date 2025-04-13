
import React from 'react';
import { 
  Plus, Minus, Maximize, Grid3x3, Download, Share, 
  RotateCcw, RotateCw, Brain, Map, Lock, Unlock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

interface CanvasToolbarProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  onToggleGrid: () => void;
  showGrid: boolean;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onExport: () => void;
  onShare: () => void;
  onAIAnalysis: () => void;
  onToggleMiniMap: () => void;
  showMiniMap: boolean;
  isLocked: boolean;
  onToggleLock: () => void;
  zoomLevel: number;
}

const CanvasToolbar = ({
  onZoomIn,
  onZoomOut,
  onResetView,
  onToggleGrid,
  showGrid,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onExport,
  onShare,
  onAIAnalysis,
  onToggleMiniMap,
  showMiniMap,
  isLocked,
  onToggleLock,
  zoomLevel
}: CanvasToolbarProps) => {
  return (
    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 bg-white rounded-lg shadow-lg border border-gray-200 flex items-center p-1">
      <div className="flex items-center divide-x divide-gray-200">
        <div className="px-1 flex items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onUndo}
                disabled={!canUndo}
                className={cn("h-8 w-8 rounded-md", !canUndo && "opacity-50")}
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Undo</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onRedo}
                disabled={!canRedo}
                className={cn("h-8 w-8 rounded-md", !canRedo && "opacity-50")}
              >
                <RotateCw className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Redo</TooltipContent>
          </Tooltip>
        </div>
        
        <div className="px-1 flex items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onZoomOut}
                className="h-8 w-8 rounded-md"
              >
                <Minus className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom Out</TooltipContent>
          </Tooltip>
          
          <span className="mx-1 text-xs font-medium text-gray-500">{zoomLevel}%</span>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onZoomIn}
                className="h-8 w-8 rounded-md"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom In</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onResetView}
                className="h-8 w-8 rounded-md"
              >
                <Maximize className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Reset View</TooltipContent>
          </Tooltip>
        </div>
        
        <div className="px-1 flex items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant={showGrid ? "secondary" : "ghost"}
                size="icon" 
                onClick={onToggleGrid}
                className="h-8 w-8 rounded-md"
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Toggle Grid</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant={showMiniMap ? "secondary" : "ghost"}
                size="icon" 
                onClick={onToggleMiniMap}
                className="h-8 w-8 rounded-md"
              >
                <Map className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Toggle Mini Map</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant={isLocked ? "secondary" : "ghost"}
                size="icon" 
                onClick={onToggleLock}
                className="h-8 w-8 rounded-md"
              >
                {isLocked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{isLocked ? "Unlock Canvas" : "Lock Canvas"}</TooltipContent>
          </Tooltip>
        </div>
        
        <div className="px-1 flex items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onExport}
                className="h-8 w-8 rounded-md"
              >
                <Download className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Export</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onShare}
                className="h-8 w-8 rounded-md"
              >
                <Share className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Share</TooltipContent>
          </Tooltip>
        </div>
        
        <div className="px-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onAIAnalysis}
                className="h-8 rounded-md bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 hover:from-blue-100 hover:to-indigo-100"
              >
                <Brain className="h-4 w-4 mr-1" />
                <span>AI Analyze</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>AI Architecture Analysis</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  );
};

export default CanvasToolbar;
