
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, Grid, Database, Server, HardDrive } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

interface Component {
  type: string;
  label: string;
  provider: string;
  icon: React.ReactNode;
  category?: string;
}

interface ComponentsPanelProps {
  title: string;
  color: string;
  components: Component[];
  onDragStart: (e: React.DragEvent, item: any) => void;
  searchTerm?: string;
  onSearchChange?: (term: string) => void;
}

const ComponentsPanel = ({ 
  title, 
  color, 
  components, 
  onDragStart,
  searchTerm = '',
  onSearchChange = () => {}
}: ComponentsPanelProps) => {
  const [isExpanded, setIsExpanded] = useState(true);
  
  const colorVariants = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    orange: "bg-orange-500",
    purple: "bg-purple-500",
    red: "bg-red-500",
    yellow: "bg-yellow-500",
  } as const;
  
  const textColorVariants = {
    blue: "text-blue-500",
    green: "text-green-500",
    orange: "text-orange-500",
    purple: "text-purple-500",
    red: "text-red-500",
    yellow: "text-yellow-500",
  } as const;
  
  const borderColorVariants = {
    blue: "border-blue-200 hover:border-blue-300",
    green: "border-green-200 hover:border-green-300",
    orange: "border-orange-200 hover:border-orange-300",
    purple: "border-purple-200 hover:border-purple-300",
    red: "border-red-200 hover:border-red-300",
    yellow: "border-yellow-200 hover:border-yellow-300",
  } as const;
  
  // Group components by category if available
  const groupedComponents = components.reduce((acc, component) => {
    const category = component.category || 'General';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(component);
    return acc;
  }, {} as Record<string, Component[]>);
  
  const categories = Object.keys(groupedComponents);
  
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 
          className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className={`w-3 h-3 rounded-sm ${colorVariants[color as keyof typeof colorVariants]} mr-2`}></div>
          {title}
        </h3>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-6 text-xs px-2"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
        </Button>
      </div>
      
      {isExpanded && (
        <div>
          {categories.length > 1 ? (
            <Tabs defaultValue={categories[0]} className="w-full">
              <TabsList className="grid grid-cols-3 h-8 mb-3">
                {categories.map(category => (
                  <TabsTrigger 
                    key={category} 
                    value={category}
                    className="text-xs h-full"
                  >
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              {categories.map(category => (
                <TabsContent key={category} value={category} className="mt-0">
                  <div className="grid grid-cols-2 gap-2">
                    {groupedComponents[category]
                      .filter(comp => comp.label.toLowerCase().includes(searchTerm.toLowerCase()))
                      .map((component, idx) => (
                        <Card 
                          key={`${component.label}-${idx}`}
                          className={cn(
                            "border rounded-lg p-2 text-xs cursor-grab hover:shadow-md transition-all duration-200 flex flex-col items-center justify-center h-16",
                            borderColorVariants[color as keyof typeof borderColorVariants]
                          )}
                          draggable
                          onDragStart={(e) => onDragStart(e, component)}
                        >
                          <div className={`mb-1 ${textColorVariants[color as keyof typeof textColorVariants]}`}>
                            {component.icon}
                          </div>
                          <span className="text-center text-gray-700 text-xs font-medium mt-1">{component.label}</span>
                        </Card>
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {components
                .filter(comp => comp.label.toLowerCase().includes(searchTerm.toLowerCase()))
                .slice(0, 8)
                .map((component, idx) => (
                  <Card 
                    key={`${component.label}-${idx}`}
                    className={cn(
                      "border rounded-lg p-2 text-xs cursor-grab hover:shadow-md transition-all duration-200 flex flex-col items-center justify-center h-16",
                      borderColorVariants[color as keyof typeof borderColorVariants]
                    )}
                    draggable
                    onDragStart={(e) => onDragStart(e, component)}
                  >
                    <div className={`mb-1 ${textColorVariants[color as keyof typeof textColorVariants]}`}>
                      {component.icon}
                    </div>
                    <span className="text-center text-gray-700 text-xs font-medium mt-1">{component.label}</span>
                  </Card>
                ))}
            </div>
          )}
          
          {components.length > 8 && (
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-full mt-2 text-xs text-gray-500 hover:text-gray-700"
            >
              Show more {components.length - 8} components
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default ComponentsPanel;
