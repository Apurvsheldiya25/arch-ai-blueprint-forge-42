
import { useState, useRef, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

// Editor Components
import EditorWorkspace from "@/components/editor/EditorWorkspace";
import EditorHeader from "@/components/editor/EditorHeader";
import LeftSidebar from "@/components/editor/LeftSidebar";
import RightSidebar from "@/components/editor/RightSidebar";
import CanvasToolbar from "@/components/editor/CanvasToolbar";
import AIAnalysisPanel from "@/components/editor/AIAnalysisPanel";

const Editor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [zoomLevel, setZoomLevel] = useState(100);
  const [diagramName, setDiagramName] = useState(id === "new" ? "New Architecture" : `Cloud Architecture #${id}`);
  const { toast } = useToast();
  const [currentTool, setCurrentTool] = useState("select");
  const canvasRef = useRef<HTMLDivElement>(null);
  const [canvasElements, setCanvasElements] = useState<any[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [startPoint, setStartPoint] = useState({ x: 0, y: 0 });
  const [viewPosition, setViewPosition] = useState({ x: 0, y: 0 });
  const [selectedElement, setSelectedElement] = useState<any>(null);
  const [miniMapVisible, setMiniMapVisible] = useState(true);
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [historySteps, setHistorySteps] = useState<any[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isAIAnalysisPanelOpen, setIsAIAnalysisPanelOpen] = useState(false);
  const [isCanvasLocked, setIsCanvasLocked] = useState(false);
  
  // Track history for undo/redo
  useEffect(() => {
    if (canvasElements.length > 0 && (historySteps.length === 0 || JSON.stringify(canvasElements) !== JSON.stringify(historySteps[historyIndex]))) {
      const newHistory = historyIndex >= 0 
        ? [...historySteps.slice(0, historyIndex + 1), [...canvasElements]] 
        : [[...canvasElements]];
      setHistorySteps(newHistory);
      setHistoryIndex(newHistory.length - 1);
    }
  }, [canvasElements, historyIndex, historySteps]);

  // Zoom handlers
  const handleZoomIn = useCallback(() => {
    setZoomLevel(prev => Math.min(prev + 10, 200));
  }, []);
  
  const handleZoomOut = useCallback(() => {
    setZoomLevel(prev => Math.max(prev - 10, 50));
  }, []);

  // Save handler
  const handleSave = useCallback(() => {
    toast({
      title: "Diagram saved",
      description: "Your architecture diagram has been saved successfully.",
      className: "bg-gradient-to-r from-green-50 to-emerald-50 text-green-800 border-green-200",
    });
  }, [toast]);

  // Export handler
  const handleExport = useCallback(() => {
    toast({
      title: "Diagram exported",
      description: "Your architecture diagram has been exported successfully.",
    });
  }, [toast]);

  // Share handler
  const handleShare = useCallback(() => {
    toast({
      title: "Share link created",
      description: "A shareable link has been created and copied to clipboard.",
    });
  }, [toast]);

  // History handlers
  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setCanvasElements([...historySteps[historyIndex - 1]]);
    }
  }, [historyIndex, historySteps]);

  const handleRedo = useCallback(() => {
    if (historyIndex < historySteps.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setCanvasElements([...historySteps[historyIndex + 1]]);
    }
  }, [historyIndex, historySteps]);

  // Canvas interaction handlers
  const handleCanvasMouseDown = useCallback((e: React.MouseEvent) => {
    if (currentTool === "hand" && canvasRef.current) {
      setIsDragging(true);
      setStartPoint({ x: e.clientX, y: e.clientY });
    }
  }, [currentTool]);

  const handleCanvasMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging && currentTool === "hand") {
      const dx = e.clientX - startPoint.x;
      const dy = e.clientY - startPoint.y;
      
      setViewPosition(prev => ({
        x: prev.x + dx,
        y: prev.y + dy
      }));
      
      setStartPoint({ x: e.clientX, y: e.clientY });
    }
  }, [isDragging, currentTool, startPoint]);

  const handleCanvasMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleCanvasClick = useCallback((e: React.MouseEvent) => {
    if (isCanvasLocked) return;
    
    if (currentTool !== "select" && currentTool !== "hand" && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - viewPosition.x) / (zoomLevel / 100);
      const y = (e.clientY - rect.top - viewPosition.y) / (zoomLevel / 100);

      let newElement;
      if (currentTool === "region") {
        newElement = {
          id: `element-${Date.now()}`,
          type: currentTool,
          x,
          y,
          width: 320,
          height: 240,
          label: "Region",
          provider: "AWS"
        };
      } else if (currentTool === "vpc") {
        newElement = {
          id: `element-${Date.now()}`,
          type: currentTool,
          x,
          y,
          width: 280,
          height: 200,
          label: "VPC",
          provider: "AWS"
        };
      } else if (currentTool === "subnet") {
        newElement = {
          id: `element-${Date.now()}`,
          type: currentTool,
          x,
          y,
          width: 200,
          height: 160,
          label: "Subnet",
          provider: "AWS"
        };
      } else {
        newElement = {
          id: `element-${Date.now()}`,
          type: currentTool,
          x,
          y,
          width: 120,
          height: 80,
          label: `New ${currentTool}`,
          provider: "AWS"
        };
      }

      setCanvasElements([...canvasElements, newElement]);
      setCurrentTool("select"); // Reset to select tool after placement
      
      toast({
        title: "Element added",
        description: `Added a new ${currentTool} element to your diagram.`,
      });
    }
  }, [canvasElements, currentTool, isCanvasLocked, toast, viewPosition.x, viewPosition.y, zoomLevel]);

  // Drag and drop handlers
  const handleDragStart = useCallback((e: React.DragEvent, item: any) => {
    if (isCanvasLocked) return;
    
    e.dataTransfer.setData("application/json", JSON.stringify({
      type: item.type,
      provider: item.provider,
      label: item.label
    }));
    e.dataTransfer.effectAllowed = "copy";
  }, [isCanvasLocked]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    
    if (isCanvasLocked || !canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) - viewPosition.x) / (zoomLevel / 100);
    const y = ((e.clientY - rect.top) - viewPosition.y) / (zoomLevel / 100);
    
    try {
      const data = JSON.parse(e.dataTransfer.getData("application/json"));
      
      let width = 120;
      let height = 80;
      
      if (data.type === 'region') {
        width = 320;
        height = 240;
      } else if (data.type === 'vpc') {
        width = 280;
        height = 200;
      } else if (data.type === 'subnet') {
        width = 200;
        height = 160;
      }
      
      const newElement = {
        id: `element-${Date.now()}`,
        type: data.type,
        x,
        y,
        width,
        height,
        label: data.label,
        provider: data.provider
      };

      setCanvasElements([...canvasElements, newElement]);
      
      toast({
        title: "Element added",
        description: `Added ${data.label} to your diagram.`,
      });
    } catch (error) {
      console.error("Failed to parse dragged data", error);
    }
  }, [canvasElements, isCanvasLocked, toast, viewPosition.x, viewPosition.y, zoomLevel]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  }, []);

  // Element selection and modification
  const handleElementClick = useCallback((e: React.MouseEvent, element: any) => {
    if (isCanvasLocked) return;
    
    e.stopPropagation();
    setSelectedElement(element);
  }, [isCanvasLocked]);

  const updateSelectedElement = useCallback((field: string, value: any) => {
    if (!selectedElement || isCanvasLocked) return;
    
    setCanvasElements(elements => 
      elements.map(el => 
        el.id === selectedElement.id 
          ? { ...el, [field]: value } 
          : el
      )
    );
    
    setSelectedElement(prev => ({ ...prev, [field]: value }));
  }, [selectedElement, isCanvasLocked]);

  const deleteSelectedElement = useCallback(() => {
    if (!selectedElement || isCanvasLocked) return;
    
    setCanvasElements(elements => 
      elements.filter(el => el.id !== selectedElement.id)
    );
    
    setSelectedElement(null);
    
    toast({
      title: "Element deleted",
      description: "The selected element has been removed from your diagram.",
    });
  }, [selectedElement, isCanvasLocked, toast]);

  const duplicateSelectedElement = useCallback(() => {
    if (!selectedElement || isCanvasLocked) return;
    
    const newElement = {
      ...selectedElement,
      id: `element-${Date.now()}`,
      x: selectedElement.x + 20,
      y: selectedElement.y + 20
    };
    
    setCanvasElements([...canvasElements, newElement]);
    setSelectedElement(newElement);
    
    toast({
      title: "Element duplicated",
      description: "A copy of the selected element has been created.",
    });
  }, [selectedElement, canvasElements, isCanvasLocked, toast]);

  const handleResetView = useCallback(() => {
    setViewPosition({ x: 0, y: 0 });
    setZoomLevel(100);
  }, []);

  const updateElementWithOptimizations = useCallback((elementId: string, optimizations: any) => {
    setCanvasElements(elements =>
      elements.map(el => 
        el.id === elementId 
          ? { 
              ...el, 
              optimizations: el.optimizations ? [...el.optimizations, optimizations] : [optimizations],
              issues: el.issues ? el.issues.filter((i: any) => i.type !== optimizations.type) : []
            }
          : el
      )
    );
    
    if (selectedElement && selectedElement.id === elementId) {
      setSelectedElement(prev => ({
        ...prev,
        optimizations: prev.optimizations ? [...prev.optimizations, optimizations] : [optimizations],
        issues: prev.issues ? prev.issues.filter((i: any) => i.type !== optimizations.type) : []
      }));
    }
    
    toast({
      title: "Optimization applied",
      description: `The recommended changes have been applied to the element.`,
      className: "bg-gradient-to-r from-green-50 to-emerald-50 text-green-800 border-green-200",
    });
  }, [selectedElement, toast]);

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <EditorHeader 
        diagramName={diagramName}
        onNameChange={setDiagramName}
        onSave={handleSave}
        onExport={handleExport}
      />

      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Panel Toggle */}
        {leftPanelCollapsed && (
          <div
            className="absolute top-1/2 left-2 z-10 transform -translate-y-1/2 bg-white rounded-full shadow-lg cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setLeftPanelCollapsed(false)}
          >
            <ChevronLeft className="h-9 w-9 p-2 text-gray-700 transform rotate-180" />
          </div>
        )}

        {/* Left Panel - Components Library */}
        <LeftSidebar 
          onDragStart={handleDragStart}
          currentTool={currentTool}
          setCurrentTool={setCurrentTool}
          collapsed={leftPanelCollapsed}
          onToggleCollapse={() => setLeftPanelCollapsed(true)}
        />

        {/* Main Canvas Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <EditorWorkspace
            canvasElements={canvasElements}
            setCanvasElements={setCanvasElements}
            selectedElement={selectedElement}
            setSelectedElement={setSelectedElement}
            currentTool={currentTool}
            handleCanvasMouseDown={handleCanvasMouseDown}
            handleCanvasMouseMove={handleCanvasMouseMove}
            handleCanvasMouseUp={handleCanvasMouseUp}
            handleCanvasClick={handleCanvasClick}
            handleDragOver={handleDragOver}
            handleDrop={handleDrop}
            handleElementClick={handleElementClick}
            viewPosition={viewPosition}
            zoomLevel={zoomLevel}
            showGrid={showGrid}
            handleZoomIn={handleZoomIn}
            handleZoomOut={handleZoomOut}
          />
          
          <CanvasToolbar 
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onResetView={handleResetView}
            onToggleGrid={() => setShowGrid(!showGrid)}
            showGrid={showGrid}
            onUndo={handleUndo}
            onRedo={handleRedo}
            canUndo={historyIndex > 0}
            canRedo={historyIndex < historySteps.length - 1}
            onExport={handleExport}
            onShare={handleShare}
            onAIAnalysis={() => setIsAIAnalysisPanelOpen(true)}
            onToggleMiniMap={() => setMiniMapVisible(!miniMapVisible)}
            showMiniMap={miniMapVisible}
            isLocked={isCanvasLocked}
            onToggleLock={() => setIsCanvasLocked(!isCanvasLocked)}
            zoomLevel={zoomLevel}
          />
        </div>

        {/* Right Panel Toggle */}
        {rightPanelCollapsed && (
          <div
            className="absolute top-1/2 right-2 z-10 transform -translate-y-1/2 bg-white rounded-full shadow-lg cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setRightPanelCollapsed(false)}
          >
            <ChevronLeft className="h-9 w-9 p-2 text-gray-700" />
          </div>
        )}

        {/* Right Panel - Properties */}
        <RightSidebar 
          selectedElement={selectedElement}
          updateSelectedElement={updateSelectedElement}
          deleteSelectedElement={deleteSelectedElement}
          duplicateSelectedElement={duplicateSelectedElement}
          collapsed={rightPanelCollapsed}
          onToggleCollapse={() => setRightPanelCollapsed(true)}
        />
      </div>
      
      {/* AI Analysis Panel */}
      <AIAnalysisPanel 
        isOpen={isAIAnalysisPanelOpen} 
        onClose={() => setIsAIAnalysisPanelOpen(false)}
        canvasElements={canvasElements}
        updateElementWithOptimizations={updateElementWithOptimizations}
      />
    </div>
  );
};

export default Editor;
