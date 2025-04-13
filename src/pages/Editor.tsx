
import { useState, useRef, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Check, Database, ChevronLeft, Search, Grid, Image } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

// Editor Components
import EditorWorkspace from "@/components/editor/EditorWorkspace";
import CanvasControls from "@/components/editor/CanvasControls";
import MiniMap from "@/components/editor/MiniMap";
import ComponentsPanel from "@/components/editor/ComponentsPanel";
import ComponentsPanelItem from "@/components/editor/ComponentsPanelItem";
import ElementProperties from "@/components/editor/ElementProperties";
import AIAnalysisPanel from "@/components/editor/AIAnalysisPanel"; 
import AIAssistPanel from "@/components/editor/AIAssistPanel";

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
  const [miniMapExpanded, setMiniMapExpanded] = useState(false);
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [historySteps, setHistorySteps] = useState<any[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isAIGenerating, setIsAIGenerating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiAnalysisPanelOpen, setAIAnalysisPanelOpen] = useState(false);
  const [aiAssistPanelOpen, setAIAssistPanelOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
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

  // Navigation
  const handleBackToDashboard = useCallback(() => {
    navigate("/dashboard");
  }, [navigate]);

  // AI functionality
  const handleAIGenerate = useCallback(() => {
    if (!aiPrompt.trim()) {
      toast({
        title: "Empty prompt",
        description: "Please enter a description of the architecture you want to generate.",
        variant: "destructive"
      });
      return;
    }
    
    setIsAIGenerating(true);
    
    setTimeout(() => {
      // This is a simplified example - in a real app, you'd call an API
      const region = {
        id: `element-${Date.now()}`,
        type: "region",
        x: 100,
        y: 100,
        width: 600,
        height: 500,
        label: "AWS Region",
        provider: "AWS"
      };
      
      const vpc = {
        id: `element-${Date.now() + 1}`,
        type: "vpc",
        x: 150,
        y: 150,
        width: 500,
        height: 400,
        label: "VPC",
        provider: "AWS"
      };
      
      const publicSubnet = {
        id: `element-${Date.now() + 2}`,
        type: "subnet",
        x: 200,
        y: 200,
        width: 180,
        height: 300,
        label: "Public Subnet",
        provider: "AWS"
      };
      
      const privateSubnet = {
        id: `element-${Date.now() + 3}`,
        type: "subnet",
        x: 420,
        y: 200,
        width: 180,
        height: 300,
        label: "Private Subnet",
        provider: "AWS"
      };
      
      const ec2 = {
        id: `element-${Date.now() + 4}`,
        type: "compute",
        x: 240,
        y: 250,
        width: 100,
        height: 70,
        label: "EC2 Instance",
        provider: "AWS",
        issues: [{ type: 'performance', severity: 'high' }]
      };
      
      const rds = {
        id: `element-${Date.now() + 5}`,
        type: "database",
        x: 460,
        y: 250,
        width: 100,
        height: 70,
        label: "RDS Database",
        provider: "AWS",
        optimizations: [{ type: 'cost', savings: '$120/month' }]
      };
      
      const s3 = {
        id: `element-${Date.now() + 6}`,
        type: "storage",
        x: 460,
        y: 370,
        width: 100,
        height: 70,
        label: "S3 Bucket",
        provider: "AWS"
      };
      
      const newElements = [region, vpc, publicSubnet, privateSubnet, ec2, rds, s3];
      
      setCanvasElements([...canvasElements, ...newElements]);
      setIsAIGenerating(false);
      
      toast({
        title: "Architecture generated",
        description: "AI has created a diagram based on your description.",
        className: "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-800 border-blue-200",
      });
    }, 2000);
  }, [aiPrompt, canvasElements, toast]);
  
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

  // Cloud component definitions
  const cloudComponents = [
    { type: "region", label: "Region", provider: "AWS", icon: <Grid className="h-6 w-6" />, category: "Infrastructure" },
    { type: "vpc", label: "VPC", provider: "AWS", icon: <Grid className="h-6 w-6" />, category: "Infrastructure" },
    { type: "subnet", label: "Subnet", provider: "AWS", icon: <Grid className="h-6 w-6" />, category: "Infrastructure" },
    { type: "compute", label: "EC2", provider: "AWS", icon: <Grid className="h-6 w-6" />, category: "Compute" },
    { type: "storage", label: "S3", provider: "AWS", icon: <Grid className="h-6 w-6" />, category: "Storage" },
    { type: "function", label: "Lambda", provider: "AWS", icon: <Grid className="h-6 w-6" />, category: "Compute" },
    { type: "database", label: "RDS", provider: "AWS", icon: <Database className="h-6 w-6" />, category: "Database" },
    { type: "database", label: "DynamoDB", provider: "AWS", icon: <Database className="h-6 w-6" />, category: "Database" },
    { type: "container", label: "ECS", provider: "AWS", icon: <Grid className="h-6 w-6" />, category: "Compute" },
    { type: "compute", label: "VM", provider: "Azure", icon: <Grid className="h-6 w-6" />, category: "Compute" },
    { type: "storage", label: "Blob Storage", provider: "Azure", icon: <Grid className="h-6 w-6" />, category: "Storage" },
    { type: "function", label: "Functions", provider: "Azure", icon: <Grid className="h-6 w-6" />, category: "Compute" },
    { type: "database", label: "SQL Database", provider: "Azure", icon: <Database className="h-6 w-6" />, category: "Database" },
    { type: "service", label: "App Service", provider: "Azure", icon: <Grid className="h-6 w-6" />, category: "Compute" },
    { type: "database", label: "CosmosDB", provider: "Azure", icon: <Database className="h-6 w-6" />, category: "Database" },
    { type: "compute", label: "Compute", provider: "GCP", icon: <Grid className="h-6 w-6" />, category: "Compute" },
    { type: "storage", label: "Cloud Storage", provider: "GCP", icon: <Grid className="h-6 w-6" />, category: "Storage" },
    { type: "container", label: "Cloud Run", provider: "GCP", icon: <Grid className="h-6 w-6" />, category: "Compute" },
    { type: "database", label: "BigQuery", provider: "GCP", icon: <Database className="h-6 w-6" />, category: "Database" },
    { type: "container", label: "Kubernetes", provider: "GCP", icon: <Grid className="h-6 w-6" />, category: "Compute" },
    { type: "messaging", label: "Pub/Sub", provider: "GCP", icon: <Grid className="h-6 w-6" />, category: "Messaging" }
  ];

  // Toggle canvas lock
  const toggleCanvasLock = useCallback(() => {
    setIsCanvasLocked(!isCanvasLocked);
    toast({
      title: isCanvasLocked ? "Canvas unlocked" : "Canvas locked",
      description: isCanvasLocked 
        ? "You can now edit and modify elements on the canvas." 
        : "Canvas is now in read-only mode.",
    });
  }, [isCanvasLocked, toast]);

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-2.5 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center">
          <div className="flex items-center">
            <Input
              value={diagramName}
              onChange={(e) => setDiagramName(e.target.value)}
              className="border-0 focus-visible:ring-1 focus-visible:ring-blue-500 text-lg font-medium px-2 max-w-[300px]"
            />
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                  <Check className="h-4 w-4 text-gray-500" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Save name</TooltipContent>
            </Tooltip>
          </div>
          <Badge variant="outline" className="ml-2 bg-blue-50 text-blue-600 hover:bg-blue-100 border-none">
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse mr-2"></div>
            Autosaving
          </Badge>
        </div>
      </div>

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
        <div 
          className={cn(
            "bg-white border-r border-gray-200 transition-all duration-300 ease-in-out z-20",
            leftPanelCollapsed ? "w-0 opacity-0" : "w-72 opacity-100"
          )}
        >
          {!leftPanelCollapsed && (
            <div className="h-full flex flex-col">
              <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
                <h2 className="font-semibold text-sm text-gray-700">Components Library</h2>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setLeftPanelCollapsed(true)} 
                  className="h-6 w-6 rounded-full hover:bg-gray-100"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
              </div>
              
              <Tabs defaultValue="components" className="flex-1 flex flex-col">
                <div className="px-4 pt-4 border-b border-gray-100">
                  <TabsList className="grid grid-cols-2 w-full">
                    <TabsTrigger value="components">Components</TabsTrigger>
                    <TabsTrigger value="ai">AI Generate</TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="components" className="flex-1 overflow-hidden px-4 pt-4">
                  <div className="mb-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input 
                        placeholder="Search components..." 
                        className="pl-10 bg-gray-50 border-gray-200"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <ScrollArea className="h-[calc(100%-3rem)]">
                    <div className="space-y-6 pr-4">
                      <div>
                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Structure Elements</h3>
                        <div className="grid grid-cols-3 gap-2 mb-4">
                          <ComponentsPanelItem 
                            icon={<Grid className="h-5 w-5" />} 
                            label="Region" 
                            active={currentTool === "region"}
                            onClick={() => setCurrentTool("region")}
                          />
                          <ComponentsPanelItem 
                            icon={<Grid className="h-5 w-5" />} 
                            label="VPC" 
                            active={currentTool === "vpc"}
                            onClick={() => setCurrentTool("vpc")}
                          />
                          <ComponentsPanelItem 
                            icon={<Grid className="h-5 w-5" />} 
                            label="Subnet" 
                            active={currentTool === "subnet"}
                            onClick={() => setCurrentTool("subnet")}
                          />
                        </div>

                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Drawing Tools</h3>
                        <div className="grid grid-cols-4 gap-2">
                          <ComponentsPanelItem 
                            icon={<Grid className="h-5 w-5" />} 
                            label="Select" 
                            active={currentTool === "select"}
                            onClick={() => setCurrentTool("select")}
                          />
                          <ComponentsPanelItem 
                            icon={<Grid className="h-5 w-5" />} 
                            label="Pan" 
                            active={currentTool === "hand"}
                            onClick={() => setCurrentTool("hand")}
                          />
                          <ComponentsPanelItem 
                            icon={<Grid className="h-5 w-5" />} 
                            label="Text" 
                            active={currentTool === "text"}
                            onClick={() => setCurrentTool("text")}
                          />
                          <ComponentsPanelItem 
                            icon={<Grid className="h-5 w-5" />} 
                            label="Arrow" 
                            active={currentTool === "arrow"}
                            onClick={() => setCurrentTool("arrow")}
                          />
                        </div>
                      </div>

                      <ComponentsPanel
                        title="AWS"
                        color="orange"
                        components={cloudComponents.filter(component => component.provider === "AWS")}
                        onDragStart={handleDragStart}
                        searchTerm={searchTerm}
                      />

                      <ComponentsPanel
                        title="Azure"
                        color="blue"
                        components={cloudComponents.filter(component => component.provider === "Azure")}
                        onDragStart={handleDragStart}
                        searchTerm={searchTerm}
                      />

                      <ComponentsPanel
                        title="GCP"
                        color="green"
                        components={cloudComponents.filter(component => component.provider === "GCP")}
                        onDragStart={handleDragStart}
                        searchTerm={searchTerm}
                      />
                    </div>
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="ai" className="flex-1 overflow-auto p-4">
                  <div className="bg-white p-4 border border-gray-200 rounded-xl shadow-sm">
                    <h3 className="font-medium mb-2 text-gray-900">Generate with AI</h3>
                    <p className="text-sm text-gray-500 mb-4">
                      Describe your architecture and let AI generate a diagram for you
                    </p>
                    <textarea 
                      className="w-full p-3 border border-gray-300 rounded-lg h-40 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" 
                      placeholder="Describe your architecture (e.g., 'Create a highly available web application with load balancer, 2 EC2 instances, and an RDS database')"
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                    ></textarea>
                    <div className="mt-4">
                      <Button 
                        className="w-full" 
                        size="sm"
                        onClick={handleAIGenerate}
                        disabled={isAIGenerating}
                      >
                        {isAIGenerating ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating...
                          </>
                        ) : (
                          <>
                            Generate Diagram
                          </>
                        )}
                      </Button>
                    </div>
                    
                    <div className="mt-4">
                      <h4 className="text-xs font-medium text-gray-500 mb-2">EXAMPLE PROMPTS</h4>
                      <div className="space-y-2">
                        <div 
                          className="text-sm p-2 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                          onClick={() => setAiPrompt("Create a three-tier web application with load balancer, web servers, and RDS database")}
                        >
                          Three-tier web application with load balancer
                        </div>
                        <div 
                          className="text-sm p-2 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                          onClick={() => setAiPrompt("Serverless data pipeline with Lambda, S3, and DynamoDB")}
                        >
                          Serverless data pipeline with Lambda and S3
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>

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
          
          {miniMapVisible && (
            <MiniMap
              canvasElements={canvasElements}
              viewPosition={viewPosition}
              canvasRef={canvasRef}
              zoomLevel={zoomLevel}
              onClose={() => setMiniMapVisible(false)}
              expanded={miniMapExpanded}
              onToggleExpand={() => setMiniMapExpanded(!miniMapExpanded)}
            />
          )}
          
          <CanvasControls
            currentTool={currentTool}
            setCurrentTool={setCurrentTool}
            zoomLevel={zoomLevel}
            handleZoomIn={handleZoomIn}
            handleZoomOut={handleZoomOut}
            miniMapVisible={miniMapVisible}
            setMiniMapVisible={setMiniMapVisible}
            showGrid={showGrid}
            setShowGrid={setShowGrid}
            onAIAnalyzeClick={() => setAIAnalysisPanelOpen(true)}
            onBackToDashboard={handleBackToDashboard}
            onUndo={handleUndo}
            onRedo={handleRedo}
            canUndo={historyIndex > 0}
            canRedo={historyIndex < historySteps.length - 1}
            onSave={handleSave}
            isLocked={isCanvasLocked}
            toggleLock={toggleCanvasLock}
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
        <div 
          className={cn(
            "bg-white border-l border-gray-200 transition-all duration-300 ease-in-out z-20",
            rightPanelCollapsed ? "w-0 opacity-0" : "w-72 opacity-100"
          )}
        >
          {!rightPanelCollapsed && (
            <div className="h-full flex flex-col">
              <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
                <h2 className="font-semibold text-sm text-gray-700">
                  {selectedElement ? 'Element Properties' : 'Properties'}
                </h2>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setRightPanelCollapsed(true)} 
                  className="h-6 w-6 rounded-full hover:bg-gray-100"
                >
                  <ChevronLeft className="h-4 w-4 transform rotate-180" />
                </Button>
              </div>
              
              <ScrollArea className="flex-1 p-4">
                {selectedElement ? (
                  <ElementProperties 
                    selectedElement={selectedElement}
                    updateSelectedElement={updateSelectedElement}
                    deleteSelectedElement={deleteSelectedElement}
                    duplicateSelectedElement={duplicateSelectedElement}
                  />
                ) : (
                  <div className="text-gray-500 text-sm flex flex-col items-center justify-center h-full">
                    <div className="bg-gray-100 rounded-full p-4 mb-3">
                      <Image className="h-6 w-6 text-gray-400" />
                    </div>
                    <p>Select a component to edit its properties</p>
                  </div>
                )}
              </ScrollArea>
            </div>
          )}
        </div>
      </div>
      
      {/* AI Analysis Panel */}
      <AIAnalysisPanel 
        isOpen={aiAnalysisPanelOpen} 
        onClose={() => setAIAnalysisPanelOpen(false)}
        canvasElements={canvasElements}
        updateElementWithOptimizations={updateElementWithOptimizations}
      />
    </div>
  );
};

export default Editor;
