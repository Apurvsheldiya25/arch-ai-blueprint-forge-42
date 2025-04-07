
import React, { useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface Component {
  type: string;
  label: string;
  provider: string;
  icon: React.ReactNode;
}

interface ComponentsPanelProps {
  title: string;
  color: string;
  components: Component[];
  onDragStart: (e: React.DragEvent, item: any) => void;
}

const ComponentsPanel = ({ title, color, components, onDragStart }: ComponentsPanelProps) => {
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
  
  return (
    <div>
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
          {isExpanded ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
        </Button>
      </div>
      
      {isExpanded && (
        <div className="grid grid-cols-2 gap-2">
          {components.slice(0, 6).map((component) => (
            <Card 
              key={component.label}
              className="border border-gray-200 rounded-lg p-2 text-xs cursor-grab hover:shadow-md hover:border-gray-300 transition-all duration-200 flex flex-col items-center justify-center h-16"
              draggable
              onDragStart={(e) => onDragStart(e, component)}
            >
              <div className={`mb-1 ${textColorVariants[color as keyof typeof textColorVariants]}`}>
                {component.icon}
              </div>
              <span className="text-center text-gray-700">{component.label}</span>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComponentsPanel;
