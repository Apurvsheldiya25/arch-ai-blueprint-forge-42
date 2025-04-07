
import React from 'react';
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface ComponentsPanelItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
  provider?: string;
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent) => void;
}

const ComponentsPanelItem = ({ 
  icon, 
  label, 
  active = false, 
  onClick, 
  provider,
  draggable = false,
  onDragStart
}: ComponentsPanelItemProps) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div 
          className={cn(
            "flex flex-col items-center justify-center py-2.5 px-1.5 rounded-lg cursor-pointer transition-all duration-200",
            active 
              ? "bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 shadow-sm border border-blue-100" 
              : "hover:bg-gray-50 hover:scale-105 hover:shadow-sm",
            provider === "AWS" && "text-orange-500",
            provider === "Azure" && "text-blue-500",
            provider === "GCP" && "text-green-500"
          )}
          onClick={onClick}
          draggable={draggable}
          onDragStart={onDragStart}
        >
          <div className={cn(
            "mb-1.5 transition-transform duration-200", 
            active ? "scale-110" : "",
            active ? "text-blue-600" : provider ? "" : "text-gray-600"
          )}>
            {icon}
          </div>
          <span className={cn(
            "text-xs font-medium", 
            active ? "text-blue-600" : provider ? "" : "text-gray-600"
          )}>
            {label}
          </span>
        </div>
      </TooltipTrigger>
      <TooltipContent side="right" className="bg-gray-900 text-white border-none shadow-lg">
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  );
};

export default ComponentsPanelItem;
