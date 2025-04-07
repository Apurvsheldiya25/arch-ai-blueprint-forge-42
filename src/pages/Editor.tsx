
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Save, Settings, Undo, Redo, ZoomIn, ZoomOut, ChevronLeft, 
  MoreVertical, Share, Download, Upload, Play, Github, Grid, 
  CloudLightning, Zap, Maximize, Move, Square, Circle, CornerDownRight,
  Type, Image, Lock, Unlock, Hand, Copy, Layers, Trash2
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
    });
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
      const x = (e.clientX - rect.left) - viewPosition.x;
      const y = (e.clientY - rect.top) - viewPosition.y;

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
      const x = (e.clientX - rect.left) - viewPosition.x;
      const y = (e.clientY - rect.top) - viewPosition.y;
      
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
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top Navigation */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" asChild className="text-gray-500">
            <a href="/dashboard">
              <ChevronLeft className="h-4 w-4 mr-1" /> Back
            </a>
          </Button>
          <div className="h-6 w-px bg-gray-200"></div>
          <div className="flex items-center">
            <Input
              value={diagramName}
              onChange={(e) => setDiagramName(e.target.value)}
              className="border-0 focus-visible:ring-0 text-lg font-medium px-2 max-w-[240px]"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center border rounded-md bg-gray-50">
            <Button variant="ghost" size="sm" onClick={handleZoomOut} className="px-2 h-8">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm px-2">{zoomLevel}%</span>
            <Button variant="ghost" size="sm" onClick={handleZoomIn} className="px-2 h-8">
              <ZoomIn className="h-4 w-4" />
            </Button>
          </div>

          <Button variant="ghost" size="sm" className="h-8 px-2">
            <Undo className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 px-2">
            <Redo className="h-4 w-4" />
          </Button>

          <div className="h-6 w-px bg-gray-200"></div>
          
          <Button variant="ghost" size="sm" className="h-8 px-2">
            <Share className="h-4 w-4" />
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Download className="h-4 w-4 mr-2" /> Export as PNG
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Github className="h-4 w-4 mr-2" /> Export as Terraform
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Settings className="h-4 w-4 mr-2" /> Settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button size="sm" onClick={handleSave} className="h-9">
            <Save className="h-4 w-4 mr-2" /> Save
          </Button>
        </div>
      </div>

      {/* Main Editor Area */}
      <ResizablePanelGroup direction="horizontal" className="flex-1">
        {/* Component Library Sidebar */}
        <ResizablePanel defaultSize={20} minSize={15} maxSize={30} className="bg-white">
          <Tabs defaultValue="components" className="h-full flex flex-col">
            <div className="px-4 py-3 border-b border-gray-100">
              <TabsList className="grid grid-cols-2 w-full">
                <TabsTrigger value="components">Components</TabsTrigger>
                <TabsTrigger value="ai">AI Generate</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="components" className="flex-1 overflow-hidden">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-6">
                  {/* Drawing Tools */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Drawing Tools</h3>
                    <div className="grid grid-cols-4 gap-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Toggle 
                            className="flex flex-col items-center justify-center h-14 p-1 data-[state=on]:bg-blue-50"
                            pressed={currentTool === "select"}
                            onPressedChange={() => setCurrentTool("select")}
                          >
                            <Move className="h-5 w-5 mb-1" />
                            <span className="text-xs">Select</span>
                          </Toggle>
                        </TooltipTrigger>
                        <TooltipContent>Select Tool</TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Toggle 
                            className="flex flex-col items-center justify-center h-14 p-1 data-[state=on]:bg-blue-50"
                            pressed={currentTool === "hand"}
                            onPressedChange={() => setCurrentTool("hand")}
                          >
                            <Hand className="h-5 w-5 mb-1" />
                            <span className="text-xs">Pan</span>
                          </Toggle>
                        </TooltipTrigger>
                        <TooltipContent>Hand Tool</TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Toggle 
                            className="flex flex-col items-center justify-center h-14 p-1 data-[state=on]:bg-blue-50"
                            pressed={currentTool === "square"}
                            onPressedChange={() => setCurrentTool("square")}
                          >
                            <Square className="h-5 w-5 mb-1" />
                            <span className="text-xs">Square</span>
                          </Toggle>
                        </TooltipTrigger>
                        <TooltipContent>Square Tool</TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Toggle 
                            className="flex flex-col items-center justify-center h-14 p-1 data-[state=on]:bg-blue-50"
                            pressed={currentTool === "circle"}
                            onPressedChange={() => setCurrentTool("circle")}
                          >
                            <Circle className="h-5 w-5 mb-1" />
                            <span className="text-xs">Circle</span>
                          </Toggle>
                        </TooltipTrigger>
                        <TooltipContent>Circle Tool</TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Toggle 
                            className="flex flex-col items-center justify-center h-14 p-1 data-[state=on]:bg-blue-50"
                            pressed={currentTool === "arrow"}
                            onPressedChange={() => setCurrentTool("arrow")}
                          >
                            <CornerDownRight className="h-5 w-5 mb-1" />
                            <span className="text-xs">Arrow</span>
                          </Toggle>
                        </TooltipTrigger>
                        <TooltipContent>Arrow Tool</TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Toggle 
                            className="flex flex-col items-center justify-center h-14 p-1 data-[state=on]:bg-blue-50"
                            pressed={currentTool === "text"}
                            onPressedChange={() => setCurrentTool("text")}
                          >
                            <Type className="h-5 w-5 mb-1" />
                            <span className="text-xs">Text</span>
                          </Toggle>
                        </TooltipTrigger>
                        <TooltipContent>Text Tool</TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Toggle 
                            className="flex flex-col items-center justify-center h-14 p-1 data-[state=on]:bg-blue-50"
                            pressed={currentTool === "image"}
                            onPressedChange={() => setCurrentTool("image")}
                          >
                            <Image className="h-5 w-5 mb-1" />
                            <span className="text-xs">Image</span>
                          </Toggle>
                        </TooltipTrigger>
                        <TooltipContent>Image Tool</TooltipContent>
                      </Tooltip>
                    </div>
                  </div>

                  {/* AWS Components */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold text-gray-900 flex items-center">
                        <div className="w-4 h-4 rounded-sm bg-orange-500 mr-2"></div>
                        AWS
                      </h3>
                      <Button variant="ghost" size="sm" className="h-6 text-xs px-2">
                        View all
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {cloudComponents
                        .filter(component => component.provider === "AWS")
                        .slice(0, 6)
                        .map((component) => (
                        <Card 
                          key={component.label}
                          className="border border-gray-200 rounded p-2 text-xs cursor-move hover:bg-gray-50 flex flex-col items-center justify-center h-16 transition-colors"
                          draggable
                          onDragStart={(e) => handleDragStart(e, component)}
                        >
                          <div className="text-orange-500 mb-1">
                            {component.icon}
                          </div>
                          <span>{component.label}</span>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Azure Components */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold text-gray-900 flex items-center">
                        <div className="w-4 h-4 rounded-sm bg-blue-500 mr-2"></div>
                        Azure
                      </h3>
                      <Button variant="ghost" size="sm" className="h-6 text-xs px-2">
                        View all
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {cloudComponents
                        .filter(component => component.provider === "Azure")
                        .slice(0, 6)
                        .map((component) => (
                        <Card 
                          key={component.label}
                          className="border border-gray-200 rounded p-2 text-xs cursor-move hover:bg-gray-50 flex flex-col items-center justify-center h-16 transition-colors"
                          draggable
                          onDragStart={(e) => handleDragStart(e, component)}
                        >
                          <div className="text-blue-500 mb-1">
                            {component.icon}
                          </div>
                          <span className="text-center">{component.label}</span>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* GCP Components */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold text-gray-900 flex items-center">
                        <div className="w-4 h-4 rounded-sm bg-green-500 mr-2"></div>
                        GCP
                      </h3>
                      <Button variant="ghost" size="sm" className="h-6 text-xs px-2">
                        View all
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {cloudComponents
                        .filter(component => component.provider === "GCP")
                        .slice(0, 6)
                        .map((component) => (
                        <Card 
                          key={component.label}
                          className="border border-gray-200 rounded p-2 text-xs cursor-move hover:bg-gray-50 flex flex-col items-center justify-center h-16 transition-colors"
                          draggable
                          onDragStart={(e) => handleDragStart(e, component)}
                        >
                          <div className="text-green-500 mb-1">
                            {component.icon}
                          </div>
                          <span className="text-center">{component.label}</span>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="ai" className="p-4 flex-1 overflow-auto">
              <Card className="p-4 border border-gray-200">
                <h3 className="font-medium mb-2">Generate with AI</h3>
                <p className="text-sm text-gray-500 mb-4">
                  Describe your architecture and let AI generate a diagram for you
                </p>
                <textarea 
                  className="w-full p-3 border border-gray-300 rounded-md h-40 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" 
                  placeholder="Describe your architecture (e.g., 'Create a highly available web application with load balancer, 2 EC2 instances, and an RDS database')"
                ></textarea>
                <div className="mt-4 flex">
                  <Button className="w-full" size="sm">
                    <Play className="h-4 w-4 mr-2" /> Generate Diagram
                  </Button>
                </div>
                
                <div className="mt-4">
                  <h4 className="text-xs font-medium text-gray-500 mb-2">RECENT PROMPTS</h4>
                  <div className="space-y-2">
                    <div className="text-sm p-2 bg-gray-50 rounded hover:bg-gray-100 cursor-pointer">
                      Serverless data pipeline with Lambda and S3
                    </div>
                    <div className="text-sm p-2 bg-gray-50 rounded hover:bg-gray-100 cursor-pointer">
                      Microservices with Kubernetes and API Gateway
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </ResizablePanel>

        <ResizableHandle withHandle />

        {/* Canvas Area */}
        <ResizablePanel defaultSize={60} className="flex-1 flex flex-col">
          <div 
            className="flex-1 relative overflow-hidden bg-[#f0f2f5] bg-opacity-60 bg-[radial-gradient(#e0e0e0_1px,transparent_1px)] [background-size:20px_20px]"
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
                  className={`absolute border shadow-sm rounded-md bg-white cursor-move transform duration-75 hover:shadow-md ${selectedElement?.id === element.id ? 'ring-2 ring-blue-500' : ''}`}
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
                    {element.type !== "text" && <span className="text-xs text-gray-700">{element.label}</span>}
                  </div>
                </div>
              ))}
              
              {/* Empty Canvas State */}
              {canvasElements.length === 0 && (
                <div className="flex items-center justify-center h-full">
                  <div className="bg-white rounded-lg shadow-lg p-8 max-w-md text-center">
                    <div className="bg-blue-50 rounded-full p-3 inline-flex mb-4">
                      <CloudLightning className="h-8 w-8 text-blue-500" />
                    </div>
                    <h2 className="text-xl font-medium mb-2">Start Building Your Architecture</h2>
                    <p className="text-gray-500 mb-6">
                      Drag and drop cloud components from the left panel or use the drawing tools above
                    </p>
                    <div className="flex justify-center space-x-4">
                      <Button variant="outline" size="sm">
                        <Upload className="h-4 w-4 mr-2" /> Import Diagram
                      </Button>
                      <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600">
                        <Zap className="h-4 w-4 mr-2" /> Generate with AI
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Minimap */}
            {miniMapVisible && (
              <div className="absolute bottom-4 right-4 w-48 h-32 bg-white border border-gray-200 rounded-md shadow-md overflow-hidden">
                <div className="absolute top-1 right-1">
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setMiniMapVisible(false)}>
                    <X className="h-3 w-3" />
                  </Button>
                </div>
                <div className="w-full h-full p-2 opacity-70 pointer-events-none">
                  {/* Minimap content - simplified view of the canvas */}
                  <div className="w-full h-full bg-gray-50">
                    {canvasElements.map(element => (
                      <div 
                        key={`mini-${element.id}`}
                        className="absolute bg-gray-300"
                        style={{
                          left: `${(element.x / 4000) * 100}%`,
                          top: `${(element.y / 3000) * 100}%`,
                          width: `${(element.width / 4000) * 100}%`, 
                          height: `${(element.height / 3000) * 100}%`,
                          minWidth: '2px',
                          minHeight: '2px'
                        }}
                      />
                    ))}
                    {/* Viewport indicator */}
                    <div 
                      className="absolute border border-blue-500 bg-blue-100 bg-opacity-20"
                      style={{
                        left: `${(-viewPosition.x / 4000) * 100}%`,
                        top: `${(-viewPosition.y / 3000) * 100}%`,
                        width: `${(canvasRef.current?.clientWidth || 1000) / (40 * (zoomLevel/100))}%`,
                        height: `${(canvasRef.current?.clientHeight || 800) / (30 * (zoomLevel/100))}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
            
            {/* Canvas Controls */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white border border-gray-200 rounded-full shadow-md flex items-center">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setCurrentTool("select")}>
                    <Move className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Select</TooltipContent>
              </Tooltip>
              
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setCurrentTool("hand")}>
                    <Hand className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Pan</TooltipContent>
              </Tooltip>
              
              <span className="h-4 w-px bg-gray-200"></span>
              
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full" onClick={handleZoomIn}>
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Zoom In</TooltipContent>
              </Tooltip>
              
              <span className="text-xs px-2">{zoomLevel}%</span>
              
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full" onClick={handleZoomOut}>
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Zoom Out</TooltipContent>
              </Tooltip>
              
              <span className="h-4 w-px bg-gray-200"></span>
              
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setMiniMapVisible(!miniMapVisible)}>
                    <Maximize className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Toggle Minimap</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        {/* Properties Panel */}
        <ResizablePanel defaultSize={20} minSize={15} maxSize={30} className="bg-white">
          <div className="p-4 border-b border-gray-200">
            <h2 className="font-medium text-gray-900">Properties</h2>
          </div>
          
          <ScrollArea className="h-full pr-3 pl-4 py-4">
            {selectedElement ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <Input 
                    value={selectedElement.label} 
                    onChange={(e) => updateSelectedElement('label', e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <div className="text-sm bg-gray-100 p-2 rounded">{selectedElement.type}</div>
                </div>
                
                {selectedElement.provider && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Provider</label>
                    <div className="text-sm bg-gray-100 p-2 rounded">{selectedElement.provider}</div>
                  </div>
                )}
                
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Width</label>
                    <Input 
                      type="number"
                      value={selectedElement.width} 
                      onChange={(e) => updateSelectedElement('width', Number(e.target.value))}
                      min={20}
                      max={500}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Height</label>
                    <Input 
                      type="number"
                      value={selectedElement.height} 
                      onChange={(e) => updateSelectedElement('height', Number(e.target.value))}
                      min={20}
                      max={500}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">X Position</label>
                    <Input 
                      type="number"
                      value={Math.round(selectedElement.x)} 
                      onChange={(e) => updateSelectedElement('x', Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Y Position</label>
                    <Input 
                      type="number"
                      value={Math.round(selectedElement.y)} 
                      onChange={(e) => updateSelectedElement('y', Number(e.target.value))}
                    />
                  </div>
                </div>
                
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="w-full" onClick={duplicateSelectedElement}>
                      <Copy className="h-4 w-4 mr-2" /> Duplicate
                    </Button>
                    <Button variant="outline" size="sm" className="w-full text-red-500 hover:text-red-600" onClick={deleteSelectedElement}>
                      <Trash2 className="h-4 w-4 mr-2" /> Delete
                    </Button>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h3 className="font-medium text-sm mb-2">Layer Controls</h3>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="w-full">
                      <Layers className="h-4 w-4 mr-1" /> Bring Forward
                    </Button>
                    <Button variant="outline" size="sm" className="w-full">
                      <Layers className="h-4 w-4 mr-1 transform rotate-180" /> Send Back
                    </Button>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h3 className="font-medium text-sm mb-2">Element Actions</h3>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="w-full">
                      <Lock className="h-4 w-4 mr-1" /> Lock
                    </Button>
                    <Button variant="outline" size="sm" className="w-full">
                      <Github className="h-4 w-4 mr-1" /> IaC Preview
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 text-sm">Select a component to edit its properties</p>
            )}
          </ScrollArea>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
};

export default Editor;
