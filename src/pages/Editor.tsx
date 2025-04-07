
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Save, Settings, Undo, Redo, ZoomIn, ZoomOut, ChevronLeft, 
  MoreVertical, Share, Download, Upload, Play, Github, Grid, 
  CloudLightning, Zap, Maximize, Move, Square, Circle, CornerDownRight,
  Type, Image, Lock, Unlock, Hand, Copy, Layers, Trash2, Search,
  PanelLeft, Eye, EyeOff, Sidebar, X, Check, ArrowUp, ArrowDown, Plus,
  AlertTriangle, LayoutGrid
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { Toggle } from "@/components/ui/toggle";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import EditorCanvas from "@/components/editor/EditorCanvas";
import ComponentsPanelItem from "@/components/editor/ComponentsPanelItem";
import ElementProperties from "@/components/editor/ElementProperties";
import ComponentsPanel from "@/components/editor/ComponentsPanel";
import CanvasControls from "@/components/editor/CanvasControls";
import MiniMap from "@/components/editor/MiniMap";
import AIAnalysisPanel from "@/components/editor/AIAnalysisPanel"; 
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

const Editor = () => {
  const { id } = useParams();
  const [zoomLevel, setZoomLevel] = useState(100);
  const [diagramName, setDiagramName] = useState(id === "new" ? "New Diagram" : `Cloud Architecture #${id}`);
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
  const [isPanelDragging, setIsPanelDragging] = useState(false);
  const [isAIGenerating, setIsAIGenerating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiAnalysisPanelOpen, setAIAnalysisPanelOpen] = useState(false);
  
  useEffect(() => {
    if (canvasElements.length > 0 && (historySteps.length === 0 || JSON.stringify(canvasElements) !== JSON.stringify(historySteps[historyIndex]))) {
      const newHistory = historyIndex >= 0 
        ? [...historySteps.slice(0, historyIndex + 1), [...canvasElements]] 
        : [[...canvasElements]];
      setHistorySteps(newHistory);
      setHistoryIndex(newHistory.length - 1);
    }
  }, [canvasElements]);

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 10, 200));
  };
  
  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 10, 50));
  };

  const handleSave = () => {
    toast({
      title: "Diagram saved",
      description: "Your architecture diagram has been saved successfully.",
      className: "bg-gradient-to-r from-green-50 to-emerald-50 text-green-800 border-green-200",
    });
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setCanvasElements([...historySteps[historyIndex - 1]]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < historySteps.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setCanvasElements([...historySteps[historyIndex + 1]]);
    }
  };

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (currentTool === "hand" && canvasRef.current) {
      setIsDragging(true);
      setStartPoint({ x: e.clientX, y: e.clientY });
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (isDragging && currentTool === "hand") {
      const dx = e.clientX - startPoint.x;
      const dy = e.clientY - startPoint.y;
      
      setViewPosition(prev => ({
        x: prev.x + dx,
        y: prev.y + dy
      }));
      
      setStartPoint({ x: e.clientX, y: e.clientY });
    }
  };

  const handleCanvasMouseUp = () => {
    setIsDragging(false);
  };

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (currentTool !== "select" && currentTool !== "hand" && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - viewPosition.x) / (zoomLevel / 100);
      const y = (e.clientY - rect.top - viewPosition.y) / (zoomLevel / 100);

      const newElement = {
        id: `element-${Date.now()}`,
        type: currentTool,
        x,
        y,
        width: 120,
        height: 80,
        label: `New ${currentTool}`,
        provider: "AWS"
      };

      setCanvasElements([...canvasElements, newElement]);
      setCurrentTool("select"); // Reset to select tool after placement
      
      toast({
        title: "Element added",
        description: `Added a new ${currentTool} element to your diagram.`,
      });
    }
  };

  const handleDragStart = (e: React.DragEvent, item: any) => {
    e.dataTransfer.setData("application/json", JSON.stringify({
      type: item.type,
      provider: item.provider,
      label: item.label
    }));
    e.dataTransfer.effectAllowed = "copy";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) - viewPosition.x) / (zoomLevel / 100);
      const y = ((e.clientY - rect.top) - viewPosition.y) / (zoomLevel / 100);
      
      try {
        const data = JSON.parse(e.dataTransfer.getData("application/json"));
        
        const newElement = {
          id: `element-${Date.now()}`,
          type: data.type,
          x,
          y,
          width: 120,
          height: 80,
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
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const handleElementClick = (e: React.MouseEvent, element: any) => {
    e.stopPropagation();
    setSelectedElement(element);
  };

  const updateSelectedElement = (field: string, value: any) => {
    if (!selectedElement) return;
    
    setCanvasElements(elements => 
      elements.map(el => 
        el.id === selectedElement.id 
          ? { ...el, [field]: value } 
          : el
      )
    );
    
    setSelectedElement(prev => ({ ...prev, [field]: value }));
  };

  const deleteSelectedElement = () => {
    if (!selectedElement) return;
    
    setCanvasElements(elements => 
      elements.filter(el => el.id !== selectedElement.id)
    );
    
    setSelectedElement(null);
    
    toast({
      title: "Element deleted",
      description: "The selected element has been removed from your diagram.",
    });
  };

  const duplicateSelectedElement = () => {
    if (!selectedElement) return;
    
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
  };

  const handleAIGenerate = () => {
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
      const newElements = [
        {
          id: `element-${Date.now()}`,
          type: "compute",
          x: 200,
          y: 150,
          width: 120,
          height: 80,
          label: "EC2 Instance",
          provider: "AWS"
        },
        {
          id: `element-${Date.now() + 1}`,
          type: "database",
          x: 400,
          y: 150,
          width: 120,
          height: 80,
          label: "RDS Database",
          provider: "AWS"
        },
        {
          id: `element-${Date.now() + 2}`,
          type: "storage",
          x: 300,
          y: 300,
          width: 120,
          height: 80,
          label: "S3 Bucket",
          provider: "AWS"
        }
      ];
      
      setCanvasElements([...canvasElements, ...newElements]);
      setIsAIGenerating(false);
      
      toast({
        title: "Architecture generated",
        description: "AI has created a diagram based on your description.",
      });
    }, 2000);
  };
  
  const updateElementWithOptimizations = (elementId: string, optimizations: any) => {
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
  };

  const cloudComponents = [
    { type: "compute", label: "EC2", provider: "AWS", icon: <CloudLightning className="h-6 w-6" /> },
    { type: "storage", label: "S3", provider: "AWS", icon: <CloudLightning className="h-6 w-6" /> },
    { type: "function", label: "Lambda", provider: "AWS", icon: <CloudLightning className="h-6 w-6" /> },
    { type: "database", label: "RDS", provider: "AWS", icon: <CloudLightning className="h-6 w-6" /> },
    { type: "database", label: "DynamoDB", provider: "AWS", icon: <CloudLightning className="h-6 w-6" /> },
    { type: "container", label: "ECS", provider: "AWS", icon: <CloudLightning className="h-6 w-6" /> },
    { type: "compute", label: "VM", provider: "Azure", icon: <Zap className="h-6 w-6" /> },
    { type: "storage", label: "Blob Storage", provider: "Azure", icon: <Zap className="h-6 w-6" /> },
    { type: "function", label: "Functions", provider: "Azure", icon: <Zap className="h-6 w-6" /> },
    { type: "database", label: "SQL Database", provider: "Azure", icon: <Zap className="h-6 w-6" /> },
    { type: "service", label: "App Service", provider: "Azure", icon: <Zap className="h-6 w-6" /> },
    { type: "database", label: "CosmosDB", provider: "Azure", icon: <Zap className="h-6 w-6" /> },
    { type: "compute", label: "Compute", provider: "GCP", icon: <Grid className="h-6 w-6" /> },
    { type: "storage", label: "Cloud Storage", provider: "GCP", icon: <Grid className="h-6 w-6" /> },
    { type: "container", label: "Cloud Run", provider: "GCP", icon: <Grid className="h-6 w-6" /> },
    { type: "database", label: "BigQuery", provider: "GCP", icon: <Grid className="h-6 w-6" /> },
    { type: "container", label: "Kubernetes", provider: "GCP", icon: <Grid className="h-6 w-6" /> },
    { type: "messaging", label: "Pub/Sub", provider: "GCP", icon: <Grid className="h-6 w-6" /> }
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" asChild className="text-gray-500 hover:bg-gray-100">
            <a href="/dashboard">
              <ChevronLeft className="h-4 w-4 mr-1" /> Back
            </a>
          </Button>
          <div className="h-6 w-px bg-gray-200"></div>
          <div className="flex items-center">
            <Input
              value={diagramName}
              onChange={(e) => setDiagramName(e.target.value)}
              className="border-0 focus-visible:ring-1 focus-visible:ring-blue-500 text-lg font-medium px-2 max-w-[240px]"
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

        <div className="flex items-center space-x-3">
          <div className="flex items-center border rounded-full bg-gray-50 h-9">
            <Button variant="ghost" size="icon" onClick={handleZoomOut} className="px-2 rounded-l-full h-full">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm px-2 w-16 text-center">{zoomLevel}%</span>
            <Button variant="ghost" size="icon" onClick={handleZoomIn} className="px-2 rounded-r-full h-full">
              <ZoomIn className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex bg-gray-50 rounded-full border h-9">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={cn("rounded-l-full h-full", 
                    historyIndex <= 0 ? "opacity-50 cursor-not-allowed" : "")}
                  onClick={handleUndo}
                  disabled={historyIndex <= 0}
                >
                  <Undo className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Undo (Ctrl+Z)</TooltipContent>
            </Tooltip>
            <Separator orientation="vertical" className="h-5 my-auto" />
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={cn("rounded-r-full h-full", 
                    historyIndex >= historySteps.length - 1 ? "opacity-50 cursor-not-allowed" : "")}
                  onClick={handleRedo}
                  disabled={historyIndex >= historySteps.length - 1}
                >
                  <Redo className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Redo (Ctrl+Y)</TooltipContent>
            </Tooltip>
          </div>

          <Button 
            variant="ghost" 
            size="sm" 
            className="h-9 rounded-full border"
            onClick={() => setShowGrid(!showGrid)}
          >
            {showGrid ? <Eye className="h-4 w-4 mr-2" /> : <EyeOff className="h-4 w-4 mr-2" />}
            Grid
          </Button>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-9 rounded-full border px-3 flex items-center gap-1.5"
                onClick={() => setAIAnalysisPanelOpen(true)}
              >
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <span className="font-medium">3</span> <span className="text-gray-500">Issues</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>View AI-detected issues</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full h-9 w-9 border">
                <Share className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Share diagram</TooltipContent>
          </Tooltip>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full h-9 w-9 border">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52 rounded-xl p-2">
              <DropdownMenuItem className="rounded-lg cursor-pointer">
                <Download className="h-4 w-4 mr-2" /> Export as PNG
              </DropdownMenuItem>
              <DropdownMenuItem className="rounded-lg cursor-pointer">
                <Github className="h-4 w-4 mr-2" /> Export as Terraform
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="rounded-lg cursor-pointer">
                <Settings className="h-4 w-4 mr-2" /> Settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button onClick={handleSave} className="h-9 rounded-full px-5">
            <Save className="h-4 w-4 mr-2" /> Save
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
        {leftPanelCollapsed && (
          <div
            className="absolute top-1/2 left-2 z-10 transform -translate-y-1/2 bg-white rounded-full shadow-lg cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setLeftPanelCollapsed(false)}
          >
            <Sidebar className="h-9 w-9 p-2 text-gray-700" />
          </div>
        )}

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
                  <PanelLeft className="h-4 w-4" />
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
                      <Input placeholder="Search components..." className="pl-10 bg-gray-50 border-gray-200" />
                    </div>
                  </div>
                  
                  <ScrollArea className="h-[calc(100%-3rem)]">
                    <div className="space-y-6 pr-4">
                      <div>
                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Drawing Tools</h3>
                        <div className="grid grid-cols-4 gap-2">
                          <ComponentsPanelItem 
                            icon={<Move className="h-5 w-5" />} 
                            label="Select" 
                            active={currentTool === "select"}
                            onClick={() => setCurrentTool("select")}
                          />
                          <ComponentsPanelItem 
                            icon={<Hand className="h-5 w-5" />} 
                            label="Pan" 
                            active={currentTool === "hand"}
                            onClick={() => setCurrentTool("hand")}
                          />
                          <ComponentsPanelItem 
                            icon={<Square className="h-5 w-5" />} 
                            label="Square" 
                            active={currentTool === "square"}
                            onClick={() => setCurrentTool("square")}
                          />
                          <ComponentsPanelItem 
                            icon={<Circle className="h-5 w-5" />} 
                            label="Circle" 
                            active={currentTool === "circle"}
                            onClick={() => setCurrentTool("circle")}
                          />
                          <ComponentsPanelItem 
                            icon={<CornerDownRight className="h-5 w-5" />} 
                            label="Arrow" 
                            active={currentTool === "arrow"}
                            onClick={() => setCurrentTool("arrow")}
                          />
                          <ComponentsPanelItem 
                            icon={<Type className="h-5 w-5" />} 
                            label="Text" 
                            active={currentTool === "text"}
                            onClick={() => setCurrentTool("text")}
                          />
                          <ComponentsPanelItem 
                            icon={<Image className="h-5 w-5" />} 
                            label="Image" 
                            active={currentTool === "image"}
                            onClick={() => setCurrentTool("image")}
                          />
                          <ComponentsPanelItem 
                            icon={<LayoutGrid className="h-5 w-5" />} 
                            label="Group" 
                            active={currentTool === "group"}
                            onClick={() => setCurrentTool("group")}
                          />
                        </div>
                      </div>

                      <ComponentsPanel
                        title="AWS"
                        color="orange"
                        components={cloudComponents.filter(component => component.provider === "AWS")}
                        onDragStart={handleDragStart}
                      />

                      <ComponentsPanel
                        title="Azure"
                        color="blue"
                        components={cloudComponents.filter(component => component.provider === "Azure")}
                        onDragStart={handleDragStart}
                      />

                      <ComponentsPanel
                        title="GCP"
                        color="green"
                        components={cloudComponents.filter(component => component.provider === "GCP")}
                        onDragStart={handleDragStart}
                      />
                    </div>
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="ai" className="flex-1 overflow-auto p-4">
                  <Card className="p-4 border border-gray-200">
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
                            <Play className="h-4 w-4 mr-2" /> Generate Diagram
                          </>
                        )}
                      </Button>
                    </div>
                    
                    <div className="mt-4">
                      <h4 className="text-xs font-medium text-gray-500 mb-2">RECENT PROMPTS</h4>
                      <div className="space-y-2">
                        <div className="text-sm p-2 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                          Serverless data pipeline with Lambda and S3
                        </div>
                        <div className="text-sm p-2 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                          Microservices with Kubernetes and API Gateway
                        </div>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col overflow-hidden">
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
          
          {miniMapVisible && (
            <MiniMap
              canvasElements={canvasElements}
              viewPosition={viewPosition}
              canvasRef={canvasRef}
              zoomLevel={zoomLevel}
              onClose={() => setMiniMapVisible(false)}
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
          />
        </div>

        {rightPanelCollapsed && (
          <div
            className="absolute top-1/2 right-2 z-10 transform -translate-y-1/2 bg-white rounded-full shadow-lg cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setRightPanelCollapsed(false)}
          >
            <Sidebar className="h-9 w-9 p-2 text-gray-700 transform rotate-180" />
          </div>
        )}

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
                  <PanelLeft className="h-4 w-4 transform rotate-180" />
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
                      <Square className="h-6 w-6 text-gray-400" />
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
