
import React from 'react';
import { 
  Plus, Minus, Maximize, Grid3x3, Download, Share, 
  RotateCcw, RotateCw, Brain, Map, Lock, Unlock,
  ZoomIn, ZoomOut, Undo, Redo, Layers, Save
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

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
    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex items-center">
      <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 flex items-center p-1.5">
        <div className="flex items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onUndo}
                disabled={!canUndo}
                className={cn("h-8 w-8 rounded-md", !canUndo && "opacity-50")}
              >
                <Undo className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Undo (Ctrl+Z)</TooltipContent>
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
                <Redo className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Redo (Ctrl+Y)</TooltipContent>
          </Tooltip>
          
          <Separator orientation="vertical" className="h-6 mx-1.5" />
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onZoomOut}
                className="h-8 w-8 rounded-md"
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom Out</TooltipContent>
          </Tooltip>
          
          <div className="w-14 text-center">
            <span className="text-xs font-medium">{zoomLevel}%</span>
          </div>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onZoomIn}
                className="h-8 w-8 rounded-md"
              >
                <ZoomIn className="h-4 w-4" />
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
          
          <Separator orientation="vertical" className="h-6 mx-1.5" />
          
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
          
          <Separator orientation="vertical" className="h-6 mx-1.5" />
          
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
      </div>
      
      <Button 
        onClick={onAIAnalysis}
        className="ml-3 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg transition-all rounded-xl"
      >
        <Brain className="h-4 w-4 mr-2" />
        <span>AI Analyze</span>
      </Button>
    </div>
  );
};

export default CanvasToolbar;
