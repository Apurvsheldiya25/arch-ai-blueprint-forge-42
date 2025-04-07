
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Copy, Trash2, Layers, Lock, Github, ChevronDown, ChevronRight, AlertTriangle, TrendingDown, DollarSign, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';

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
  const [showPerformance, setShowPerformance] = useState(true);
  const [showCost, setShowCost] = useState(true);
  const [showScaling, setShowScaling] = useState(true);
  
  const mockOptimizations = [
    {
      type: 'cost',
      title: 'Cost Optimization',
      description: 'Consider using reserved instances to reduce costs by up to 75%',
      icon: <DollarSign className="h-4 w-4 text-amber-500" />,
      severity: 'medium',
      savings: '$120/month'
    },
    {
      type: 'performance',
      title: 'Performance Issue',
      description: 'Instance type may be undersized for your workload patterns',
      icon: <AlertTriangle className="h-4 w-4 text-red-500" />,
      severity: 'high'
    },
    {
      type: 'scaling',
      title: 'Scaling Suggestion',
      description: 'Enable auto-scaling to handle traffic peaks more efficiently',
      icon: <TrendingDown className="h-4 w-4 text-blue-500" />,
      severity: 'low'
    }
  ];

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
      
      <Separator className="my-2" />
      
      <div>
        <h3 className="font-medium text-sm flex items-center justify-between mb-2 text-gray-700">
          <span>AI Optimizations</span>
          <Badge variant="outline" className="bg-blue-50 border-blue-100 text-blue-600 font-normal">
            <Zap className="h-3 w-3 mr-1" /> 3 suggestions
          </Badge>
        </h3>
        
        <div className="space-y-2 mb-4">
          <div
            className="cursor-pointer"
            onClick={() => setShowPerformance(!showPerformance)}
          >
            <Card className="overflow-hidden">
              <div className="p-2 flex items-center justify-between bg-red-50 border-b border-red-100">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className="text-sm font-medium text-red-700">Performance Issue</span>
                </div>
                <div>
                  {showPerformance ? (
                    <ChevronDown className="h-4 w-4 text-gray-500" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-gray-500" />
                  )}
                </div>
              </div>
              {showPerformance && (
                <div className="p-3 text-xs text-gray-600">
                  <p className="mb-2">Instance type may be undersized for your workload patterns.</p>
                  <Button variant="outline" size="sm" className="w-full text-xs h-7 mt-1">
                    Apply Recommendation
                  </Button>
                </div>
              )}
            </Card>
          </div>
          
          <div
            className="cursor-pointer"
            onClick={() => setShowCost(!showCost)}
          >
            <Card className="overflow-hidden">
              <div className="p-2 flex items-center justify-between bg-amber-50 border-b border-amber-100">
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-amber-500" />
                  <span className="text-sm font-medium text-amber-700">Cost Optimization</span>
                </div>
                <div>
                  {showCost ? (
                    <ChevronDown className="h-4 w-4 text-gray-500" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-gray-500" />
                  )}
                </div>
              </div>
              {showCost && (
                <div className="p-3 text-xs text-gray-600">
                  <p className="mb-2">Consider using reserved instances to reduce costs by up to 75%.</p>
                  <div className="bg-amber-50 p-1.5 rounded text-amber-700 font-medium text-center mb-2">
                    Potential Savings: $120/month
                  </div>
                  <Button variant="outline" size="sm" className="w-full text-xs h-7">
                    Apply Recommendation
                  </Button>
                </div>
              )}
            </Card>
          </div>
          
          <div
            className="cursor-pointer"
            onClick={() => setShowScaling(!showScaling)}
          >
            <Card className="overflow-hidden">
              <div className="p-2 flex items-center justify-between bg-blue-50 border-b border-blue-100">
                <div className="flex items-center space-x-2">
                  <TrendingDown className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium text-blue-700">Scaling Suggestion</span>
                </div>
                <div>
                  {showScaling ? (
                    <ChevronDown className="h-4 w-4 text-gray-500" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-gray-500" />
                  )}
                </div>
              </div>
              {showScaling && (
                <div className="p-3 text-xs text-gray-600">
                  <p className="mb-2">Enable auto-scaling to handle traffic peaks more efficiently.</p>
                  <Button variant="outline" size="sm" className="w-full text-xs h-7 mt-1">
                    Apply Recommendation
                  </Button>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
      
      <Separator className="my-2" />
      
      <div>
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
      
      <div className="mt-4">
        <h3 className="font-medium text-sm mb-2 text-gray-700">Layer Controls</h3>
        <div className="flex space-x-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" className="w-full hover:bg-blue-50">
                <Layers className="h-4 w-4 mr-1" /> Bring Forward
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">Bring element to front</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" className="w-full hover:bg-blue-50">
                <Layers className="h-4 w-4 mr-1 transform rotate-180" /> Send Back
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">Send element to back</TooltipContent>
          </Tooltip>
        </div>
      </div>
      
      <div className="mt-4">
        <h3 className="font-medium text-sm mb-2 text-gray-700">Element Actions</h3>
        <div className="flex space-x-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" className="w-full hover:bg-gray-50">
                <Lock className="h-4 w-4 mr-1" /> Lock
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">Lock element position</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" className="w-full hover:bg-gray-50">
                <Github className="h-4 w-4 mr-1" /> IaC Preview
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">View as infrastructure code</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  );
};

export default ElementProperties;
