
import React, { useState, useCallback, useRef } from 'react';
import EditorCanvas from './EditorCanvas';
import { CanvasContextMenu, ElementContextMenu } from './ContextMenu';
import AIAssistPanel from './AIAssistPanel';

interface EditorWorkspaceProps {
  canvasElements: any[];
  setCanvasElements: React.Dispatch<React.SetStateAction<any[]>>;
  selectedElement: any;
  setSelectedElement: React.Dispatch<React.SetStateAction<any | null>>;
  currentTool: string;
  handleCanvasMouseDown: (e: React.MouseEvent) => void;
  handleCanvasMouseMove: (e: React.MouseEvent) => void;
  handleCanvasMouseUp: () => void;
  handleCanvasClick: (e: React.MouseEvent) => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDrop: (e: React.DragEvent) => void;
  handleElementClick: (e: React.MouseEvent, element: any) => void;
  viewPosition: { x: number; y: number };
  zoomLevel: number;
  showGrid: boolean;
  handleZoomIn: () => void;
  handleZoomOut: () => void;
}

const EditorWorkspace = ({
  canvasElements,
  setCanvasElements,
  selectedElement,
  setSelectedElement,
  currentTool,
  handleCanvasMouseDown,
  handleCanvasMouseMove,
  handleCanvasMouseUp,
  handleCanvasClick,
  handleDragOver,
  handleDrop,
  handleElementClick,
  viewPosition,
  zoomLevel,
  showGrid,
  handleZoomIn,
  handleZoomOut
}: EditorWorkspaceProps) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [copiedElements, setCopiedElements] = useState<any[]>([]);
  
  // Set up available regions for context menu
  const availableRegions = [
    'us-east-1 (N. Virginia)',
    'us-east-2 (Ohio)',
    'us-west-1 (N. California)',
    'us-west-2 (Oregon)',
    'eu-west-1 (Ireland)',
    'eu-central-1 (Frankfurt)',
    'ap-southeast-1 (Singapore)',
    'ap-southeast-2 (Sydney)'
  ];

  // Find connectable elements for the selected element
  const getConnectableElements = useCallback(() => {
    if (!selectedElement) return [];
    
    // In a real implementation, you'd filter based on compatibility, distance, etc.
    return canvasElements
      .filter(el => el.id !== selectedElement.id)
      .map(el => ({ id: el.id, label: el.label }));
  }, [canvasElements, selectedElement]);

  // Element context menu handlers
  const handleDeleteElement = useCallback(() => {
    if (selectedElement) {
      setCanvasElements(prev => prev.filter(el => el.id !== selectedElement.id));
      setSelectedElement(null);
    }
  }, [selectedElement, setCanvasElements, setSelectedElement]);

  const handleDuplicateElement = useCallback(() => {
    if (selectedElement) {
      const newElement = {
        ...selectedElement,
        id: `element-${Date.now()}`,
        x: selectedElement.x + 20,
        y: selectedElement.y + 20
      };
      setCanvasElements(prev => [...prev, newElement]);
    }
  }, [selectedElement, setCanvasElements]);

  const handleLockElement = useCallback(() => {
    if (selectedElement) {
      setCanvasElements(prev => 
        prev.map(el => 
          el.id === selectedElement.id 
            ? { ...el, locked: !el.locked } 
            : el
        )
      );
      setSelectedElement(prev => prev ? { ...prev, locked: !prev.locked } : null);
    }
  }, [selectedElement, setCanvasElements, setSelectedElement]);

  const handleSetRegion = useCallback((region: string) => {
    if (selectedElement) {
      setCanvasElements(prev => 
        prev.map(el => 
          el.id === selectedElement.id 
            ? { ...el, region } 
            : el
        )
      );
      setSelectedElement(prev => prev ? { ...prev, region } : null);
    }
  }, [selectedElement, setCanvasElements, setSelectedElement]);

  const handleConnectElement = useCallback((targetId: string) => {
    if (selectedElement) {
      // In a real implementation, you'd create an edge between the elements
      console.log(`Connecting ${selectedElement.id} to ${targetId}`);
    }
  }, [selectedElement]);

  // Canvas context menu handlers
  const handleAddComponent = useCallback((type: string) => {
    if (!canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    let width = 120;
    let height = 80;
    
    if (type === 'region') {
      width = 320;
      height = 240;
    } else if (type === 'vpc') {
      width = 280;
      height = 200;
    } else if (type === 'subnet') {
      width = 200;
      height = 160;
    }
    
    const newElement = {
      id: `element-${Date.now()}`,
      type,
      x: centerX - width / 2,
      y: centerY - height / 2,
      width,
      height,
      label: `New ${type}`,
      provider: 'AWS'
    };
    
    setCanvasElements(prev => [...prev, newElement]);
  }, [setCanvasElements]);

  const handleSelectAll = useCallback(() => {
    // In a real implementation, you'd implement multi-select functionality
    console.log('Select all elements');
  }, []);

  const handleCopyElements = useCallback(() => {
    if (selectedElement) {
      setCopiedElements([selectedElement]);
    }
  }, [selectedElement]);

  const handlePasteElements = useCallback(() => {
    if (copiedElements.length > 0 && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const newElements = copiedElements.map(element => ({
        ...element,
        id: `element-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        x: centerX - element.width / 2,
        y: centerY - element.height / 2
      }));
      
      setCanvasElements(prev => [...prev, ...newElements]);
    }
  }, [copiedElements, setCanvasElements]);

  const handleResetView = useCallback(() => {
    // Reset view position and zoom level logic would go here
    console.log('Reset view');
  }, []);

  const handleApplySuggestion = useCallback((suggestion: any) => {
    // Logic to apply AI suggestion to the diagram
    console.log('Applying suggestion:', suggestion);
    
    // Example logic for applying a cost optimization
    if (suggestion.type === 'cost' && suggestion.applies_to && suggestion.applies_to.length > 0) {
      setCanvasElements(prev => 
        prev.map(el => 
          suggestion.applies_to.includes(el.id)
            ? { 
                ...el, 
                optimizations: el.optimizations 
                  ? [...el.optimizations, { type: 'cost', description: suggestion.title }]
                  : [{ type: 'cost', description: suggestion.title }]
              }
            : el
        )
      );
    }
  }, [setCanvasElements]);

  return (
    <>
      <CanvasContextMenu
        onAddRegion={() => handleAddComponent('region')}
        onAddVPC={() => handleAddComponent('vpc')}
        onAddSubnet={() => handleAddComponent('subnet')}
        onAddService={() => handleAddComponent('compute')}
        onPaste={handlePasteElements}
        hasCopiedElements={copiedElements.length > 0}
        onSelectAll={handleSelectAll}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onResetView={handleResetView}
      >
        <div className="h-full w-full">
          <EditorCanvas
            canvasRef={canvasRef}
            handleCanvasMouseDown={handleCanvasMouseDown}
            handleCanvasMouseMove={handleCanvasMouseMove}
            handleCanvasMouseUp={handleCanvasMouseUp}
            handleCanvasClick={handleCanvasClick}
            handleDragOver={handleDragOver}
            handleDrop={handleDrop}
            handleElementClick={handleElementClick}
            canvasElements={canvasElements}
            viewPosition={viewPosition}
            zoomLevel={zoomLevel}
            selectedElement={selectedElement}
            showGrid={showGrid}
          />
        </div>
      </CanvasContextMenu>
      
      <AIAssistPanel 
        isOpen={aiPanelOpen} 
        onClose={() => setAiPanelOpen(false)}
        onApplySuggestion={handleApplySuggestion}
        canvasElements={canvasElements}
      />
      
      {/* AI Toggle Button */}
      <div className="fixed bottom-24 right-6 z-10">
        <button
          onClick={() => setAiPanelOpen(!aiPanelOpen)}
          className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.5 15.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"></path>
            <path d="M17.5 15.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"></path>
            <path d="M6.5 13.5c0-1.5 2.5-2.5 4-3"></path>
            <path d="M17.5 13.5c0-1.5-2.5-2.5-4-3"></path>
            <path d="M9 6.5a2 2 0 1 1 3 1.77"></path>
            <path d="M12 11.5V9"></path>
            <path d="m8 9 2 2"></path>
            <path d="m14 9-2 2"></path>
          </svg>
        </button>
      </div>
    </>
  );
};

export default EditorWorkspace;
