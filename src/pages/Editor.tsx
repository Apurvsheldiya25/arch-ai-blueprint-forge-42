
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Save, Settings, Undo, Redo, ZoomIn, ZoomOut } from "lucide-react";

const Editor = () => {
  const { id } = useParams();
  const [zoomLevel, setZoomLevel] = useState(100);
  
  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 10, 200));
  };
  
  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 10, 50));
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Editor Toolbar */}
      <div className="bg-white border-b border-gray-200 p-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <h1 className="font-medium text-lg">{id === "new" ? "New Diagram" : `Diagram #${id}`}</h1>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Undo className="h-4 w-4 mr-1" /> Undo
          </Button>
          <Button variant="outline" size="sm">
            <Redo className="h-4 w-4 mr-1" /> Redo
          </Button>
          <div className="flex items-center border rounded-md">
            <Button variant="ghost" size="sm" onClick={handleZoomOut} className="px-2">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm px-2">{zoomLevel}%</span>
            <Button variant="ghost" size="sm" onClick={handleZoomIn} className="px-2">
              <ZoomIn className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-1" /> Settings
          </Button>
          <Button size="sm">
            <Save className="h-4 w-4 mr-1" /> Save
          </Button>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Component Library Sidebar */}
        <div className="w-64 border-r border-gray-200 bg-white p-4 overflow-y-auto">
          <h2 className="font-medium mb-4">Cloud Components</h2>
          
          {/* AWS Components */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-2">AWS</h3>
            <div className="grid grid-cols-2 gap-2">
              {['EC2', 'S3', 'Lambda', 'RDS'].map((service) => (
                <div 
                  key={service}
                  className="border border-gray-200 rounded p-2 text-xs text-center cursor-move hover:bg-gray-50"
                >
                  {service}
                </div>
              ))}
            </div>
          </div>

          {/* Azure Components */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-2">Azure</h3>
            <div className="grid grid-cols-2 gap-2">
              {['VM', 'Blob', 'Functions', 'SQL'].map((service) => (
                <div 
                  key={service}
                  className="border border-gray-200 rounded p-2 text-xs text-center cursor-move hover:bg-gray-50"
                >
                  {service}
                </div>
              ))}
            </div>
          </div>

          {/* GCP Components */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-2">GCP</h3>
            <div className="grid grid-cols-2 gap-2">
              {['Compute', 'Storage', 'Cloud Run', 'BigQuery'].map((service) => (
                <div 
                  key={service}
                  className="border border-gray-200 rounded p-2 text-xs text-center cursor-move hover:bg-gray-50"
                >
                  {service}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto bg-gray-100 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-gray-400 flex flex-col items-center">
              <p className="mb-4">Drag and drop cloud components to start your architecture diagram</p>
              <p>Or use AI to generate a diagram from a text description:</p>
              <div className="mt-4 max-w-lg w-full">
                <textarea 
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                  placeholder="Describe your architecture (e.g., 'Create a highly available web application with load balancer, 2 EC2 instances, and an RDS database')"
                  rows={4}
                ></textarea>
                <Button className="mt-2 w-full">Generate Diagram</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Properties Panel */}
        <div className="w-64 border-l border-gray-200 bg-white p-4 overflow-y-auto">
          <h2 className="font-medium mb-4">Properties</h2>
          <p className="text-gray-500 text-sm">Select a component to edit its properties</p>
        </div>
      </div>
    </div>
  );
};

export default Editor;
