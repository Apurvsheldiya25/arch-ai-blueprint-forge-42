
import React from 'react';
import { ChevronLeft, Image } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import ElementProperties from './ElementProperties';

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
  return (
    <div 
      className={cn(
        "bg-white border-l border-gray-200 transition-all duration-300 ease-in-out z-20",
        collapsed ? "w-0 opacity-0" : "w-72 opacity-100"
      )}
    >
      {!collapsed && (
        <div className="h-full flex flex-col">
          <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
            <h2 className="font-semibold text-sm text-gray-700">
              {selectedElement ? 'Element Properties' : 'Properties'}
            </h2>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onToggleCollapse} 
              className="h-6 w-6 rounded-full hover:bg-gray-100"
            >
              <ChevronLeft className="h-4 w-4 transform rotate-180" />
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
                  <Image className="h-6 w-6 text-gray-400" />
                </div>
                <p>Select a component to edit its properties</p>
              </div>
            )}
          </ScrollArea>
        </div>
      )}
    </div>
  );
};

export default RightSidebar;
