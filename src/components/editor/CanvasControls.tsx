
import React from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { 
  Move, Hand, ZoomIn, ZoomOut, Maximize, Grid3X3, Layers, Download, 
  Sparkles, Share, ArrowLeft, RefreshCcw, RotateCw, Save, 
  ChevronLeft, ChevronRight, Undo, Redo, ChevronsUp, ChevronsDown,
  FileJson, FileCode, FileImage, Github, Copy, Trash2, Lock, Unlock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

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
  onAIAnalyzeClick?: () => void;
  onBackToDashboard?: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
  onSave?: () => void;
  onExport?: () => void;
  isLocked?: boolean;
  toggleLock?: () => void;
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
  setShowGrid,
  onAIAnalyzeClick,
  onBackToDashboard,
  onUndo,
  onRedo,
  canUndo = false,
  canRedo = false,
  onSave,
  onExport,
  isLocked = false,
  toggleLock
}: CanvasControlsProps) => {
  return (
    <>
      {/* Back to Dashboard Button */}
      <div className="fixed top-6 left-6 z-10">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant="outline" 
              size="sm" 
              className="h-10 rounded-lg px-4 bg-white border-gray-200 hover:bg-gray-50 shadow-sm"
              onClick={onBackToDashboard}
            >
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
            </Button>
          </TooltipTrigger>
          <TooltipContent>Return to dashboard</TooltipContent>
        </Tooltip>
      </div>
      
      {/* Top Canvas Controls */}
      <div className="fixed top-6 left-1/2 transform -translate-x-1/2 bg-white border border-gray-200 rounded-xl shadow-md flex items-center z-10 p-1">
        <div className="flex items-center space-x-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className={cn(
                  "rounded-lg h-9 w-9 text-gray-700",
                  !canUndo && "opacity-50 cursor-not-allowed"
                )}
                onClick={onUndo}
                disabled={!canUndo}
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
                className={cn(
                  "rounded-lg h-9 w-9 text-gray-700",
                  !canRedo && "opacity-50 cursor-not-allowed"
                )}
                onClick={onRedo}
                disabled={!canRedo}
              >
                <Redo className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Redo (Ctrl+Y)</TooltipContent>
          </Tooltip>
        </div>
        
        <Separator orientation="vertical" className="mx-1 h-6" />
        
        <div className="flex items-center space-x-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-lg h-9 w-9 text-gray-700"
                onClick={onSave}
              >
                <Save className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Save (Ctrl+S)</TooltipContent>
          </Tooltip>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-lg h-9 w-9 text-gray-700"
              >
                <Download className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52 rounded-lg">
              <DropdownMenuItem className="cursor-pointer">
                <FileImage className="h-4 w-4 mr-2" /> Export as PNG
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <FileJson className="h-4 w-4 mr-2" /> Export as JSON
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer">
                <Github className="h-4 w-4 mr-2" /> Export as Terraform
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <FileCode className="h-4 w-4 mr-2" /> Export as CloudFormation
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-lg h-9 w-9 text-gray-700"
                onClick={toggleLock}
              >
                {isLocked ? (
                  <Lock className="h-4 w-4" />
                ) : (
                  <Unlock className="h-4 w-4" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{isLocked ? 'Unlock Canvas' : 'Lock Canvas'}</TooltipContent>
          </Tooltip>
        </div>
        
        <Separator orientation="vertical" className="mx-1 h-6" />
        
        <div className="flex items-center space-x-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-lg h-9 w-9 text-gray-700"
                onClick={() => {
                  /* Logic to fit view to all elements */
                }}
              >
                <Maximize className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Fit to View (Ctrl+0)</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-lg h-9 w-9 text-gray-700"
                onClick={() => {
                  /* Logic to reset view to center */
                }}
              >
                <RefreshCcw className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Reset View</TooltipContent>
          </Tooltip>
        </div>
      </div>
      
      {/* Canvas Controls Panel */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white border border-gray-200 rounded-xl shadow-lg flex items-center z-10 p-1.5">
        <div className="flex items-center rounded-lg bg-gray-50 px-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant={currentTool === "select" ? "secondary" : "ghost"} 
                size="icon" 
                className={cn(
                  "rounded-lg h-9 w-9 m-1",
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
                  "rounded-lg h-9 w-9 m-1",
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
        
        <Separator orientation="vertical" className="mx-2 h-6" />
        
        <div className="flex items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-lg h-9 w-9 m-1"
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
                className="rounded-lg h-9 w-9 m-1"
                onClick={handleZoomIn}
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom In (Ctrl +)</TooltipContent>
          </Tooltip>
        </div>
        
        <Separator orientation="vertical" className="mx-2 h-6" />
        
        <div className="flex items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant={showGrid ? "secondary" : "ghost"}
                size="icon" 
                className={cn(
                  "rounded-lg h-9 w-9 m-1",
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
                  "rounded-lg h-9 w-9 m-1",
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
                className="rounded-lg h-9 w-9 m-1"
              >
                <Layers className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Layers</TooltipContent>
          </Tooltip>
        </div>
        
        <Separator orientation="vertical" className="mx-2 h-6" />
        
        <div className="flex items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost"
                size="icon" 
                className="rounded-lg h-9 w-9 m-1"
              >
                <Share className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Share</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost"
                size="icon" 
                className="rounded-lg h-9 w-9 m-1"
                onClick={onExport}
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
                className="rounded-lg flex items-center px-3 h-9 bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:from-blue-600 hover:to-indigo-600 m-1"
                onClick={onAIAnalyzeClick}
              >
                <Sparkles className="h-3.5 w-3.5 mr-2" />
                <span className="text-xs font-medium">AI Analyze</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Analyze architecture with AI</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </>
  );
};

export default CanvasControls;
