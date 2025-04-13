
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Search, Grid, Database, Server, HardDrive, Layers } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import ComponentsPanel from './ComponentsPanel';
import ComponentsPanelItem from './ComponentsPanelItem';

interface LeftSidebarProps {
  onDragStart: (e: React.DragEvent, item: any) => void;
  currentTool: string;
  setCurrentTool: (tool: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const LeftSidebar = ({
  onDragStart,
  currentTool,
  setCurrentTool,
  collapsed,
  onToggleCollapse
}: LeftSidebarProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Cloud component definitions
  const cloudComponents = [
    { type: "region", label: "Region", provider: "AWS", icon: <Grid className="h-6 w-6" />, category: "Infrastructure" },
    { type: "vpc", label: "VPC", provider: "AWS", icon: <Grid className="h-6 w-6" />, category: "Infrastructure" },
    { type: "subnet", label: "Subnet", provider: "AWS", icon: <Grid className="h-6 w-6" />, category: "Infrastructure" },
    { type: "compute", label: "EC2", provider: "AWS", icon: <Server className="h-6 w-6" />, category: "Compute" },
    { type: "storage", label: "S3", provider: "AWS", icon: <HardDrive className="h-6 w-6" />, category: "Storage" },
    { type: "function", label: "Lambda", provider: "AWS", icon: <Layers className="h-6 w-6" />, category: "Compute" },
    { type: "database", label: "RDS", provider: "AWS", icon: <Database className="h-6 w-6" />, category: "Database" },
    { type: "database", label: "DynamoDB", provider: "AWS", icon: <Database className="h-6 w-6" />, category: "Database" },
  ];

  const azureComponents = [
    { type: "compute", label: "VM", provider: "Azure", icon: <Server className="h-6 w-6" />, category: "Compute" },
    { type: "storage", label: "Blob Storage", provider: "Azure", icon: <HardDrive className="h-6 w-6" />, category: "Storage" },
    { type: "function", label: "Functions", provider: "Azure", icon: <Layers className="h-6 w-6" />, category: "Compute" },
    { type: "database", label: "SQL Database", provider: "Azure", icon: <Database className="h-6 w-6" />, category: "Database" },
  ];

  const gcpComponents = [
    { type: "compute", label: "Compute", provider: "GCP", icon: <Server className="h-6 w-6" />, category: "Compute" },
    { type: "storage", label: "Cloud Storage", provider: "GCP", icon: <HardDrive className="h-6 w-6" />, category: "Storage" },
    { type: "database", label: "BigQuery", provider: "GCP", icon: <Database className="h-6 w-6" />, category: "Database" },
  ];

  return (
    <div 
      className={cn(
        "bg-white border-r border-gray-200 transition-all duration-300 ease-in-out z-20",
        collapsed ? "w-0 opacity-0" : "w-72 opacity-100"
      )}
    >
      {!collapsed && (
        <div className="h-full flex flex-col">
          <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
            <h2 className="font-semibold text-sm text-gray-700">Components Library</h2>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onToggleCollapse} 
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
                    components={cloudComponents}
                    onDragStart={onDragStart}
                    searchTerm={searchTerm}
                  />

                  <ComponentsPanel
                    title="Azure"
                    color="blue"
                    components={azureComponents}
                    onDragStart={onDragStart}
                    searchTerm={searchTerm}
                  />

                  <ComponentsPanel
                    title="GCP"
                    color="green"
                    components={gcpComponents}
                    onDragStart={onDragStart}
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
                ></textarea>
                <div className="mt-4">
                  <Button className="w-full" size="sm">
                    Generate Diagram
                  </Button>
                </div>
                
                <div className="mt-4">
                  <h4 className="text-xs font-medium text-gray-500 mb-2">EXAMPLE PROMPTS</h4>
                  <div className="space-y-2">
                    <div className="text-sm p-2 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                      Three-tier web application with load balancer
                    </div>
                    <div className="text-sm p-2 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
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
  );
};

export default LeftSidebar;
