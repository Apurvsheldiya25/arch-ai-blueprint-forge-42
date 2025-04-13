
import React, { useState } from 'react';
import { ChevronLeft, Search, Grid, Database, Server, HardDrive, Layers, Package, Cpu, MessageSquare, MessageCircle, Sparkles } from 'lucide-react';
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
  const awsComponents = [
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
            <h2 className="font-semibold text-sm text-gray-700">Components</h2>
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
                <div className="space-y-6 pr-4 pb-6">
                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Drawing Tools</h3>
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      <ComponentsPanelItem 
                        icon={<Cursor className="h-5 w-5" />} 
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
                        icon={<Type className="h-5 w-5" />} 
                        label="Text" 
                        active={currentTool === "text"}
                        onClick={() => setCurrentTool("text")}
                      />
                      <ComponentsPanelItem 
                        icon={<ArrowUpRight className="h-5 w-5" />} 
                        label="Line" 
                        active={currentTool === "arrow"}
                        onClick={() => setCurrentTool("arrow")}
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Structure Elements</h3>
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      <ComponentsPanelItem 
                        icon={<LayoutGrid className="h-5 w-5" />} 
                        label="Region" 
                        active={currentTool === "region"}
                        onClick={() => setCurrentTool("region")}
                      />
                      <ComponentsPanelItem 
                        icon={<Square className="h-5 w-5" />} 
                        label="VPC" 
                        active={currentTool === "vpc"}
                        onClick={() => setCurrentTool("vpc")}
                      />
                      <ComponentsPanelItem 
                        icon={<LayoutTemplate className="h-5 w-5" />} 
                        label="Subnet" 
                        active={currentTool === "subnet"}
                        onClick={() => setCurrentTool("subnet")}
                      />
                    </div>
                  </div>

                  <ComponentsPanel
                    title="AWS"
                    color="orange"
                    components={awsComponents}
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
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-100 mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 bg-blue-500 rounded-lg">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="font-medium text-blue-700">Generate with AI</h3>
                </div>
                <p className="text-sm text-blue-800 mb-3">
                  Describe your architecture and let AI generate a diagram for you
                </p>
                <textarea 
                  className="w-full p-3 border border-blue-200 rounded-lg h-40 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white/80" 
                  placeholder="Describe your architecture (e.g., 'Create a highly available web application with load balancer, 2 EC2 instances, and an RDS database')"
                ></textarea>
                <div className="mt-4">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate Diagram
                  </Button>
                </div>
                
                <div className="mt-6">
                  <h4 className="text-xs font-semibold text-blue-700 mb-2">EXAMPLE PROMPTS</h4>
                  <div className="space-y-2">
                    <div className="text-sm p-2.5 bg-white/70 rounded-lg hover:bg-white cursor-pointer transition-colors border border-blue-100">
                      Three-tier web application with load balancer
                    </div>
                    <div className="text-sm p-2.5 bg-white/70 rounded-lg hover:bg-white cursor-pointer transition-colors border border-blue-100">
                      Serverless data pipeline with Lambda and S3
                    </div>
                    <div className="text-sm p-2.5 bg-white/70 rounded-lg hover:bg-white cursor-pointer transition-colors border border-blue-100">
                      Multi-region disaster recovery setup
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <MessageCircle className="h-4 w-4 text-gray-600" />
                  </div>
                  <h3 className="font-medium text-gray-700">Arch AI Assistant</h3>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg mb-3 text-sm text-gray-600">
                  Ask me anything about cloud architectures
                </div>
                <div className="relative">
                  <Input 
                    placeholder="Ask a question..."
                    className="pr-10"
                  />
                  <Button variant="ghost" size="icon" className="absolute right-0 top-0 h-full text-gray-400">
                    <MessageSquare className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
};

// Custom icons for the toolbar
const Cursor = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m4 4 16 16" />
    <path d="M9 4V1" />
    <path d="M4 9H1" />
    <path d="M11 4h10v10" />
    <path d="m4 20 5-5" />
    <path d="m20 4-5 5" />
  </svg>
);

const Hand = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
    <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
    <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
    <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
  </svg>
);

const Type = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="4 7 4 4 20 4 20 7" />
    <line x1="9" x2="15" y1="20" y2="20" />
    <line x1="12" x2="12" y1="4" y2="20" />
  </svg>
);

const ArrowUpRight = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M7 17l10-10" />
    <path d="M8 7h9v9" />
  </svg>
);

const LayoutGrid = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="7" height="7" x="3" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="14" rx="1" />
    <rect width="7" height="7" x="3" y="14" rx="1" />
  </svg>
);

const Square = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
  </svg>
);

const LayoutTemplate = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="18" height="7" x="3" y="3" rx="1" />
    <rect width="9" height="7" x="3" y="14" rx="1" />
    <rect width="5" height="7" x="16" y="14" rx="1" />
  </svg>
);

export default LeftSidebar;
