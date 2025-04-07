
import React from 'react';
import { Square, Circle, CloudLightning, Zap, Grid, Save, CornerDownRight, Database } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditorCanvasProps {
  canvasRef: React.RefObject<HTMLDivElement>;
  handleCanvasMouseDown: (e: React.MouseEvent) => void;
  handleCanvasMouseMove: (e: React.MouseEvent) => void;
  handleCanvasMouseUp: () => void;
  handleCanvasClick: (e: React.MouseEvent) => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDrop: (e: React.DragEvent) => void;
  handleElementClick: (e: React.MouseEvent, element: any) => void;
  canvasElements: any[];
  viewPosition: { x: number; y: number };
  zoomLevel: number;
  selectedElement: any;
  showGrid: boolean;
}

const EditorCanvas = ({
  canvasRef,
  handleCanvasMouseDown,
  handleCanvasMouseMove,
  handleCanvasMouseUp,
  handleCanvasClick,
  handleDragOver,
  handleDrop,
  handleElementClick,
  canvasElements,
  viewPosition,
  zoomLevel,
  selectedElement,
  showGrid
}: EditorCanvasProps) => {
  
  return (
    <div 
      className={cn(
        "flex-1 relative overflow-hidden transition-colors duration-300",
        showGrid 
          ? "bg-white bg-[radial-gradient(#e0e0e0_1px,transparent_1px)] [background-size:20px_20px]" 
          : "bg-white"
      )}
      onMouseDown={handleCanvasMouseDown}
      onMouseMove={handleCanvasMouseMove}
      onMouseUp={handleCanvasMouseUp}
      onMouseLeave={handleCanvasMouseUp}
      onClick={handleCanvasClick}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      ref={canvasRef}
    >
      {/* Canvas Elements */}
      <div 
        className="absolute transform-gpu transition-transform duration-75 ease-out"
        style={{ 
          transform: `translate(${viewPosition.x}px, ${viewPosition.y}px)`,
          transformOrigin: 'center center',
          scale: zoomLevel / 100,
        }}
      >
        {/* Rendered Elements */}
        {canvasElements.map(element => (
          <div 
            key={element.id}
            className={cn(
              "absolute border shadow-sm rounded-md bg-white cursor-move transform transition-all duration-200 ease-in-out",
              selectedElement?.id === element.id 
                ? 'ring-2 ring-blue-500 shadow-md' 
                : 'hover:shadow-md hover:ring-1 hover:ring-blue-200 hover:scale-[1.02]'
            )}
            style={{
              left: `${element.x}px`,
              top: `${element.y}px`,
              width: `${element.width}px`,
              height: `${element.height}px`,
            }}
            onClick={(e) => handleElementClick(e, element)}
          >
            <div className={`w-full h-full flex flex-col items-center justify-center p-2 ${
              element.provider === 'AWS' ? 'text-orange-500' : 
              element.provider === 'Azure' ? 'text-blue-500' : 
              'text-green-500'
            }`}>
              {element.type === "square" && <Square className="h-8 w-8 mb-1" />}
              {element.type === "circle" && <Circle className="h-8 w-8 mb-1" />}
              {element.type === "database" && <Database className="h-8 w-8 mb-1" />}
              {element.type === "compute" && <CloudLightning className="h-8 w-8 mb-1" />}
              {element.type === "storage" && <Save className="h-8 w-8 mb-1" />}
              {element.type === "function" && <Zap className="h-8 w-8 mb-1" />}
              {element.type === "container" && <Grid className="h-8 w-8 mb-1" />}
              {element.type === "service" && <Grid className="h-8 w-8 mb-1" />}
              {element.type === "messaging" && <CornerDownRight className="h-8 w-8 mb-1" />}
              {element.type === "text" && <span className="text-black text-center">{element.label}</span>}
              {element.type !== "text" && <span className="text-xs text-gray-700 font-medium mt-1">{element.label}</span>}
              
              {selectedElement?.id === element.id && (
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex gap-1 bg-white shadow-md rounded-md px-1.5 py-1 border border-gray-100 animate-fade-in">
                  <button className="p-1 rounded-md hover:bg-gray-100">
                    <Square className="h-3 w-3 text-gray-500" />
                  </button>
                  <button className="p-1 rounded-md hover:bg-gray-100">
                    <Circle className="h-3 w-3 text-gray-500" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {/* Empty Canvas State */}
        {canvasElements.length === 0 && (
          <div className="flex items-center justify-center h-screen w-screen">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center border border-gray-100">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-full p-4 inline-flex mb-4">
                <CloudLightning className="h-8 w-8 text-blue-500" />
              </div>
              <h2 className="text-xl font-medium mb-2">Start Building Your Architecture</h2>
              <p className="text-gray-500 mb-6">
                Drag and drop cloud components from the left panel or use the drawing tools
              </p>
              <div className="flex flex-col md:flex-row justify-center gap-4">
                <button className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 transition-colors flex items-center justify-center">
                  <Grid className="h-4 w-4 mr-2" /> Use Template
                </button>
                <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 transition-colors flex items-center justify-center">
                  <Zap className="h-4 w-4 mr-2" /> Generate with AI
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditorCanvas;
