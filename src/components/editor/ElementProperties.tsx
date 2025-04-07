
import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Copy, Trash2, Layers, Lock, Github } from 'lucide-react';

interface ElementPropertiesProps {
  selectedElement: any;
  updateSelectedElement: (field: string, value: any) => void;
  deleteSelectedElement: () => void;
  duplicateSelectedElement: () => void;
}

const ElementProperties = ({ 
  selectedElement, 
  updateSelectedElement,
  deleteSelectedElement,
  duplicateSelectedElement 
}: ElementPropertiesProps) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
        <Input 
          value={selectedElement.label} 
          onChange={(e) => updateSelectedElement('label', e.target.value)}
          className="bg-gray-50 border-gray-200 focus:border-blue-500"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
        <div className="text-sm bg-gray-50 p-2 rounded border border-gray-200">{selectedElement.type}</div>
      </div>
      
      {selectedElement.provider && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Provider</label>
          <div className="text-sm bg-gray-50 p-2 rounded border border-gray-200">{selectedElement.provider}</div>
        </div>
      )}
      
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Width</label>
          <Input 
            type="number"
            value={selectedElement.width} 
            onChange={(e) => updateSelectedElement('width', Number(e.target.value))}
            min={20}
            max={500}
            className="bg-gray-50 border-gray-200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Height</label>
          <Input 
            type="number"
            value={selectedElement.height} 
            onChange={(e) => updateSelectedElement('height', Number(e.target.value))}
            min={20}
            max={500}
            className="bg-gray-50 border-gray-200"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">X Position</label>
          <Input 
            type="number"
            value={Math.round(selectedElement.x)} 
            onChange={(e) => updateSelectedElement('x', Number(e.target.value))}
            className="bg-gray-50 border-gray-200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Y Position</label>
          <Input 
            type="number"
            value={Math.round(selectedElement.y)} 
            onChange={(e) => updateSelectedElement('y', Number(e.target.value))}
            className="bg-gray-50 border-gray-200"
          />
        </div>
      </div>
      
      <div className="border-t border-gray-200 pt-4 mt-4">
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" className="w-full hover:bg-gray-50" onClick={duplicateSelectedElement}>
            <Copy className="h-4 w-4 mr-2" /> Duplicate
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full text-red-500 hover:text-red-600 hover:bg-red-50" 
            onClick={deleteSelectedElement}
          >
            <Trash2 className="h-4 w-4 mr-2" /> Delete
          </Button>
        </div>
      </div>
      
      <div className="mt-6">
        <h3 className="font-medium text-sm mb-2 text-gray-700">Layer Controls</h3>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" className="w-full hover:bg-blue-50">
            <Layers className="h-4 w-4 mr-1" /> Bring Forward
          </Button>
          <Button variant="outline" size="sm" className="w-full hover:bg-blue-50">
            <Layers className="h-4 w-4 mr-1 transform rotate-180" /> Send Back
          </Button>
        </div>
      </div>
      
      <div className="mt-6">
        <h3 className="font-medium text-sm mb-2 text-gray-700">Element Actions</h3>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" className="w-full hover:bg-gray-50">
            <Lock className="h-4 w-4 mr-1" /> Lock
          </Button>
          <Button variant="outline" size="sm" className="w-full hover:bg-gray-50">
            <Github className="h-4 w-4 mr-1" /> IaC Preview
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ElementProperties;
