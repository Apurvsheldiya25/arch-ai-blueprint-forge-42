
import React from 'react';
import { 
  Copy, Trash2, Edit, Lock, Unlock, ZoomIn, ArrowRight, 
  CornerDownRight, List, Palette, Layers
} from 'lucide-react';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

interface ElementContextMenuProps {
  children: React.ReactNode;
  onDelete?: () => void;
  onDuplicate?: () => void;
  onEdit?: () => void;
  onLock?: () => void;
  isLocked?: boolean;
  availableRegions?: string[];
  onSetRegion?: (region: string) => void;
  onConnect?: (targetId: string) => void;
  hasConnectableElements?: boolean;
  connectableElements?: { id: string; label: string }[];
}

const ElementContextMenu = ({
  children,
  onDelete,
  onDuplicate,
  onEdit,
  onLock,
  isLocked = false,
  availableRegions = [],
  onSetRegion,
  onConnect,
  hasConnectableElements = false,
  connectableElements = []
}: ElementContextMenuProps) => {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        {children}
      </ContextMenuTrigger>
      <ContextMenuContent className="w-64 rounded-lg">
        <ContextMenuItem onClick={onEdit} className="cursor-pointer">
          <Edit className="h-4 w-4 mr-2" />
          <span>Edit Properties</span>
        </ContextMenuItem>
        
        <ContextMenuItem onClick={onDuplicate} className="cursor-pointer">
          <Copy className="h-4 w-4 mr-2" />
          <span>Duplicate</span>
        </ContextMenuItem>
        
        <ContextMenuSeparator />
        
        <ContextMenuItem onClick={onLock} className="cursor-pointer">
          {isLocked ? (
            <>
              <Unlock className="h-4 w-4 mr-2" />
              <span>Unlock Element</span>
            </>
          ) : (
            <>
              <Lock className="h-4 w-4 mr-2" />
              <span>Lock Element</span>
            </>
          )}
        </ContextMenuItem>
        
        {availableRegions.length > 0 && (
          <ContextMenuSub>
            <ContextMenuSubTrigger className="cursor-pointer">
              <List className="h-4 w-4 mr-2" />
              <span>Set Region</span>
            </ContextMenuSubTrigger>
            <ContextMenuSubContent className="w-48 rounded-lg">
              {availableRegions.map((region) => (
                <ContextMenuItem 
                  key={region} 
                  onClick={() => onSetRegion && onSetRegion(region)}
                  className="cursor-pointer"
                >
                  <span>{region}</span>
                </ContextMenuItem>
              ))}
            </ContextMenuSubContent>
          </ContextMenuSub>
        )}
        
        {hasConnectableElements && (
          <ContextMenuSub>
            <ContextMenuSubTrigger className="cursor-pointer">
              <CornerDownRight className="h-4 w-4 mr-2" />
              <span>Connect to</span>
            </ContextMenuSubTrigger>
            <ContextMenuSubContent className="w-48 rounded-lg">
              {connectableElements.map((element) => (
                <ContextMenuItem 
                  key={element.id} 
                  onClick={() => onConnect && onConnect(element.id)}
                  className="cursor-pointer"
                >
                  <ArrowRight className="h-3 w-3 mr-2" />
                  <span className="truncate">{element.label}</span>
                </ContextMenuItem>
              ))}
              {connectableElements.length === 0 && (
                <ContextMenuItem disabled>
                  <span className="text-gray-500">No connectable elements</span>
                </ContextMenuItem>
              )}
            </ContextMenuSubContent>
          </ContextMenuSub>
        )}
        
        <ContextMenuSeparator />
        
        <ContextMenuItem 
          onClick={onDelete} 
          className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          <span>Delete</span>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
};

interface CanvasContextMenuProps {
  children: React.ReactNode;
  onAddRegion?: () => void;
  onAddVPC?: () => void;
  onAddSubnet?: () => void;
  onAddService?: () => void;
  onPaste?: () => void;
  hasCopiedElements?: boolean;
  onSelectAll?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onResetView?: () => void;
}

const CanvasContextMenu = ({
  children,
  onAddRegion,
  onAddVPC,
  onAddSubnet,
  onAddService,
  onPaste,
  hasCopiedElements = false,
  onSelectAll,
  onZoomIn,
  onZoomOut,
  onResetView
}: CanvasContextMenuProps) => {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        {children}
      </ContextMenuTrigger>
      <ContextMenuContent className="w-64 rounded-lg">
        <ContextMenuItem onClick={onZoomIn} className="cursor-pointer">
          <ZoomIn className="h-4 w-4 mr-2" />
          <span>Zoom In</span>
        </ContextMenuItem>
        
        <ContextMenuItem onClick={onZoomOut} className="cursor-pointer">
          <ZoomIn className="h-4 w-4 mr-2 transform rotate-180" />
          <span>Zoom Out</span>
        </ContextMenuItem>
        
        <ContextMenuItem onClick={onResetView} className="cursor-pointer">
          <Palette className="h-4 w-4 mr-2" />
          <span>Reset View</span>
        </ContextMenuItem>
        
        <ContextMenuSeparator />
        
        <ContextMenuItem onClick={onSelectAll} className="cursor-pointer">
          <Layers className="h-4 w-4 mr-2" />
          <span>Select All</span>
        </ContextMenuItem>
        
        <ContextMenuItem 
          onClick={onPaste} 
          disabled={!hasCopiedElements}
          className={`${!hasCopiedElements ? 'opacity-50' : 'cursor-pointer'}`}
        >
          <Copy className="h-4 w-4 mr-2" />
          <span>Paste</span>
        </ContextMenuItem>
        
        <ContextMenuSeparator />
        
        <ContextMenuSub>
          <ContextMenuSubTrigger className="cursor-pointer">
            <List className="h-4 w-4 mr-2" />
            <span>Add Cloud Component</span>
          </ContextMenuSubTrigger>
          <ContextMenuSubContent className="w-48 rounded-lg">
            <ContextMenuItem onClick={onAddRegion} className="cursor-pointer">
              <span>Add Region</span>
            </ContextMenuItem>
            <ContextMenuItem onClick={onAddVPC} className="cursor-pointer">
              <span>Add VPC</span>
            </ContextMenuItem>
            <ContextMenuItem onClick={onAddSubnet} className="cursor-pointer">
              <span>Add Subnet</span>
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem onClick={onAddService} className="cursor-pointer">
              <span>Add Cloud Service</span>
            </ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuContent>
    </ContextMenu>
  );
};

export { ElementContextMenu, CanvasContextMenu };
