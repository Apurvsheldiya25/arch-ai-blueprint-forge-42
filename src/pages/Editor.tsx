
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Save, Settings, Undo, Redo, ZoomIn, ZoomOut, ChevronLeft, 
  MoreVertical, Share, Download, Upload, Play, Github, Grid, 
  CloudLightning, Zap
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

const Editor = () => {
  const { id } = useParams();
  const [zoomLevel, setZoomLevel] = useState(100);
  const [diagramName, setDiagramName] = useState(id === "new" ? "New Diagram" : `Cloud Architecture #${id}`);
  const { toast } = useToast();
  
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
      <div className="flex flex-1 overflow-hidden">
        {/* Component Library Sidebar */}
        <div className="w-72 border-r border-gray-200 bg-white flex flex-col">
          <Tabs defaultValue="components" className="flex-1">
            <div className="px-4 py-3 border-b border-gray-100">
              <TabsList className="grid grid-cols-2 w-full">
                <TabsTrigger value="components">Components</TabsTrigger>
                <TabsTrigger value="ai">AI Generate</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="components" className="flex-1 overflow-auto p-4">
              <div className="space-y-6">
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
                    {['EC2', 'S3', 'Lambda', 'RDS', 'DynamoDB', 'ECS'].map((service) => (
                      <Card 
                        key={service}
                        className="border border-gray-200 rounded p-2 text-xs cursor-move hover:bg-gray-50 flex flex-col items-center justify-center h-16 transition-colors"
                      >
                        <div className="text-orange-500 mb-1">
                          <CloudLightning className="h-6 w-6" />
                        </div>
                        <span>{service}</span>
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
                    {['VM', 'Blob Storage', 'Functions', 'SQL Database', 'App Service', 'CosmosDB'].map((service) => (
                      <Card 
                        key={service}
                        className="border border-gray-200 rounded p-2 text-xs cursor-move hover:bg-gray-50 flex flex-col items-center justify-center h-16 transition-colors"
                      >
                        <div className="text-blue-500 mb-1">
                          <Zap className="h-6 w-6" />
                        </div>
                        <span className="text-center">{service}</span>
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
                    {['Compute', 'Cloud Storage', 'Cloud Run', 'BigQuery', 'Kubernetes', 'Pub/Sub'].map((service) => (
                      <Card 
                        key={service}
                        className="border border-gray-200 rounded p-2 text-xs cursor-move hover:bg-gray-50 flex flex-col items-center justify-center h-16 transition-colors"
                      >
                        <div className="text-green-500 mb-1">
                          <Grid className="h-6 w-6" />
                        </div>
                        <span className="text-center">{service}</span>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="ai" className="p-4">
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
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto bg-gray-50 relative">
          <div className="absolute inset-0 bg-white bg-opacity-60 bg-[radial-gradient(#e0e0e0_1px,transparent_1px)] [background-size:20px_20px]">
            <div className="flex items-center justify-center h-full">
              <div className="bg-white rounded-lg shadow-lg p-8 max-w-md text-center">
                <div className="bg-blue-50 rounded-full p-3 inline-flex mb-4">
                  <CloudLightning className="h-8 w-8 text-blue-500" />
                </div>
                <h2 className="text-xl font-medium mb-2">Start Building Your Architecture</h2>
                <p className="text-gray-500 mb-6">
                  Drag and drop cloud components from the left panel or use AI to generate a complete diagram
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
          </div>
        </div>

        {/* Properties Panel */}
        <div className="w-72 border-l border-gray-200 bg-white overflow-y-auto">
          <div className="p-4 border-b border-gray-200">
            <h2 className="font-medium text-gray-900">Properties</h2>
          </div>
          <div className="p-4">
            <p className="text-gray-500 text-sm">Select a component to edit its properties</p>
            
            <div className="mt-8 opacity-50 pointer-events-none">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <Input placeholder="Component name" disabled />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
                <Input value="EC2 Instance" disabled />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Region</label>
                <Input value="us-east-1" disabled />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Instance Type</label>
                <Input value="t2.micro" disabled />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Cost</label>
                <Input value="$15/month" disabled />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Editor;
