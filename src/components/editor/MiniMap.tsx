
import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MiniMapProps {
  canvasElements: any[];
  viewPosition: { x: number; y: number };
  canvasRef: React.RefObject<HTMLDivElement>;
  zoomLevel: number;
  onClose: () => void;
}

const MiniMap = ({ 
  canvasElements, 
  viewPosition, 
  canvasRef, 
  zoomLevel,
  onClose
}: MiniMapProps) => {
  return (
    <div className="absolute bottom-4 right-4 w-48 h-32 bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden">
      <div className="absolute top-1 right-1">
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onClose}>
          <X className="h-3 w-3" />
        </Button>
      </div>
      <div className="w-full h-full p-2 opacity-70 pointer-events-none">
        {/* Minimap content - simplified view of the canvas */}
        <div className="w-full h-full bg-gray-50 rounded-md relative">
          {/* Total virtual map size is 4000x3000 */}
          {canvasElements.map(element => (
            <div 
              key={`mini-${element.id}`}
              className="absolute bg-gray-300"
              style={{
                left: `${(element.x / 4000) * 100}%`,
                top: `${(element.y / 3000) * 100}%`,
                width: `${(element.width / 4000) * 100}%`, 
                height: `${(element.height / 3000) * 100}%`,
                minWidth: '2px',
                minHeight: '2px'
              }}
            />
          ))}
          {/* Viewport indicator */}
          <div 
            className="absolute border-2 border-blue-500 bg-blue-100 bg-opacity-20"
            style={{
              left: `${(-viewPosition.x / 4000) * 100}%`,
              top: `${(-viewPosition.y / 3000) * 100}%`,
              width: `${(canvasRef.current?.clientWidth || 1000) / (40 * (zoomLevel/100))}%`,
              height: `${(canvasRef.current?.clientHeight || 800) / (30 * (zoomLevel/100))}%`
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default MiniMap;
