
import React from 'react';
import { ChevronRight, Image, Layers, Settings, Sliders, PenLine, Tag, DollarSign, Server, HardDrive, Database, Clock } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import ElementProperties from './ElementProperties';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from '@/components/ui/separator';

interface RightSidebarProps {
  selectedElement: any;
  updateSelectedElement: (field: string, value: any) => void;
  deleteSelectedElement: () => void;
  duplicateSelectedElement: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const RightSidebar = ({
  selectedElement,
  updateSelectedElement,
  deleteSelectedElement,
  duplicateSelectedElement,
  collapsed,
  onToggleCollapse
}: RightSidebarProps) => {
  const getElementIcon = () => {
    if (!selectedElement) return <Settings className="h-5 w-5 text-gray-400" />;
    
    switch (selectedElement.type) {
      case 'compute':
        return <Server className="h-5 w-5 text-blue-500" />;
      case 'storage':
        return <HardDrive className="h-5 w-5 text-orange-500" />;
      case 'database':
        return <Database className="h-5 w-5 text-green-500" />;
      default:
        return <Layers className="h-5 w-5 text-purple-500" />;
    }
  };
  
  return (
    <div 
      className={cn(
        "bg-white border-l border-gray-200 transition-all duration-300 ease-in-out z-20",
        collapsed ? "w-0 opacity-0" : "w-80 opacity-100"
      )}
    >
      {!collapsed && (
        <div className="h-full flex flex-col">
          <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
            <h2 className="font-semibold text-sm text-gray-700 flex items-center gap-2">
              <span className="p-1 rounded-md bg-gray-50">
                {getElementIcon()}
              </span>
              {selectedElement ? selectedElement.label : 'Properties'}
            </h2>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onToggleCollapse} 
              className="h-6 w-6 rounded-full hover:bg-gray-100"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {selectedElement ? (
            <Tabs defaultValue="properties" className="flex-1 flex flex-col">
              <div className="px-4 pt-3 border-b border-gray-100">
                <TabsList className="grid grid-cols-3 w-full">
                  <TabsTrigger value="properties">Properties</TabsTrigger>
                  <TabsTrigger value="style">Style</TabsTrigger>
                  <TabsTrigger value="advanced">Advanced</TabsTrigger>
                </TabsList>
              </div>
              
              <TabsContent value="properties" className="flex-1 p-0">
                <ScrollArea className="flex-1 p-4 h-[calc(100vh-10rem)]">
                  <ElementProperties 
                    selectedElement={selectedElement}
                    updateSelectedElement={updateSelectedElement}
                    deleteSelectedElement={deleteSelectedElement}
                    duplicateSelectedElement={duplicateSelectedElement}
                  />
                </ScrollArea>
              </TabsContent>
              
              <TabsContent value="style" className="flex-1 p-0">
                <ScrollArea className="flex-1 p-4 h-[calc(100vh-10rem)]">
                  <div className="space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium flex items-center gap-2">
                          <PenLine className="h-4 w-4 text-gray-500" />
                          Appearance
                        </h3>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <div className="h-8 w-full bg-white border border-gray-300 rounded-md cursor-pointer hover:border-blue-500 flex items-center justify-center">
                          <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                        </div>
                        <div className="h-8 w-full bg-blue-50 border border-gray-300 rounded-md cursor-pointer hover:border-blue-500"></div>
                        <div className="h-8 w-full bg-green-50 border border-gray-300 rounded-md cursor-pointer hover:border-blue-500"></div>
                        <div className="h-8 w-full bg-orange-50 border border-gray-300 rounded-md cursor-pointer hover:border-blue-500"></div>
                        <div className="h-8 w-full bg-purple-50 border border-gray-300 rounded-md cursor-pointer hover:border-blue-500"></div>
                        <div className="h-8 w-full bg-red-50 border border-gray-300 rounded-md cursor-pointer hover:border-blue-500"></div>
                        <div className="h-8 w-full bg-gray-50 border border-gray-300 rounded-md cursor-pointer hover:border-blue-500"></div>
                        <div className="h-8 w-full bg-white border border-gray-300 rounded-md cursor-pointer hover:border-blue-500 flex items-center justify-center text-gray-400">
                          +
                        </div>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-3">
                      <h3 className="text-sm font-medium flex items-center gap-2">
                        <Sliders className="h-4 w-4 text-gray-500" />
                        Dimensions
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-gray-500 mb-1 block">Width</label>
                          <div className="flex">
                            <input 
                              type="number"
                              className="w-full border border-gray-300 rounded-md px-3 py-1 text-sm"
                              value={selectedElement.width}
                              onChange={(e) => updateSelectedElement('width', parseInt(e.target.value))}
                            />
                            <span className="text-xs text-gray-500 flex items-center ml-2">px</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-xs text-gray-500 mb-1 block">Height</label>
                          <div className="flex">
                            <input 
                              type="number"
                              className="w-full border border-gray-300 rounded-md px-3 py-1 text-sm"
                              value={selectedElement.height}
                              onChange={(e) => updateSelectedElement('height', parseInt(e.target.value))}
                            />
                            <span className="text-xs text-gray-500 flex items-center ml-2">px</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </TabsContent>
              
              <TabsContent value="advanced" className="flex-1 p-0">
                <ScrollArea className="flex-1 p-4 h-[calc(100vh-10rem)]">
                  <div className="space-y-5">
                    <div className="space-y-3">
                      <h3 className="text-sm font-medium flex items-center gap-2">
                        <Tag className="h-4 w-4 text-gray-500" />
                        Tags
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs py-1 px-2 bg-blue-50 text-blue-700 rounded-full">Production</span>
                        <span className="text-xs py-1 px-2 bg-gray-100 text-gray-800 rounded-full">High Availability</span>
                        <span className="text-xs py-1 px-2 bg-gray-100 text-gray-800 rounded-full">+ Add Tag</span>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-3">
                      <h3 className="text-sm font-medium flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-gray-500" />
                        Cost Estimation
                      </h3>
                      <div className="bg-green-50 p-3 rounded-md border border-green-100">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-green-800">Estimated Monthly</span>
                          <span className="font-semibold text-green-800">$24.50</span>
                        </div>
                        <div className="mt-2 text-xs text-green-700">
                          Based on AWS pricing for us-east-1
                        </div>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-3">
                      <h3 className="text-sm font-medium flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        Changelog
                      </h3>
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <div className="h-6 w-6 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-600">
                            JD
                          </div>
                          <div className="text-xs">
                            <p className="text-gray-900">Modified properties</p>
                            <p className="text-gray-500">2 minutes ago</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="h-6 w-6 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-600">
                            JD
                          </div>
                          <div className="text-xs">
                            <p className="text-gray-900">Created element</p>
                            <p className="text-gray-500">10 minutes ago</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          ) : (
            <ScrollArea className="flex-1 p-4">
              <div className="text-gray-500 text-sm flex flex-col items-center justify-center h-full py-12">
                <div className="bg-gray-100 rounded-full p-6 mb-4">
                  <Image className="h-8 w-8 text-gray-400" />
                </div>
                <p className="font-medium text-gray-700 mb-2">No Element Selected</p>
                <p className="text-center text-gray-500 max-w-[200px]">
                  Select a component on the canvas to edit its properties
                </p>
              </div>
            </ScrollArea>
          )}
        </div>
      )}
    </div>
  );
};

export default RightSidebar;
