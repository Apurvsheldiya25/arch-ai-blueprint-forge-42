
import React from 'react';
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface ComponentsPanelItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const ComponentsPanelItem = ({ icon, label, active = false, onClick }: ComponentsPanelItemProps) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div 
          className={cn(
            "flex flex-col items-center justify-center py-2 px-1 rounded-lg cursor-pointer transition-all duration-200",
            active 
              ? "bg-blue-50 text-blue-600 shadow-sm" 
              : "hover:bg-gray-100"
          )}
          onClick={onClick}
        >
          <div className="mb-1">
            {icon}
          </div>
          <span className="text-xs">{label}</span>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  );
};

export default ComponentsPanelItem;
