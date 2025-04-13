
import React from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Panel,
  useNodesState,
  useEdgesState,
  addEdge,
  Node,
  Edge,
  Connection,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { cn } from '@/lib/utils';

// Custom node types
import CloudServiceNode from './nodes/CloudServiceNode';
import RegionNode from './nodes/RegionNode';
import VPCNode from './nodes/VPCNode';
import SubnetNode from './nodes/SubnetNode';

interface EditorCanvasProps {
  canvasRef: React.RefObject<HTMLDivElement>;
  handleCanvasMouseDown: (e: React.MouseEvent) => void;
  handleCanvasMouseMove: (e: React.MouseEvent) => void;
  handleCanvasMouseUp: () => void;
  handleCanvasClick: (e: React.MouseEvent) => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDrop: (e: React.DragEvent) => void;
  handleElementClick: (e: React.MouseEvent, element: any) => void;
  canvasElements: any[];
  viewPosition: { x: number; y: number };
  zoomLevel: number;
  selectedElement: any;
  showGrid: boolean;
}

const nodeTypes = {
  cloudService: CloudServiceNode,
  region: RegionNode,
  vpc: VPCNode,
  subnet: SubnetNode,
};

const EditorCanvas = ({
  canvasRef,
  handleDragOver,
  handleDrop,
  canvasElements,
  showGrid,
  zoomLevel
}: EditorCanvasProps) => {
  
  // Transform canvas elements to ReactFlow nodes and edges
  const initialNodes: Node[] = canvasElements.map((element) => ({
    id: element.id,
    type: mapElementTypeToNodeType(element.type),
    position: { x: element.x, y: element.y },
    data: {
      label: element.label,
      provider: element.provider,
      type: element.type,
      issues: element.issues || [],
      optimizations: element.optimizations || [],
    },
    style: {
      width: element.width,
      height: element.height,
    },
  }));
  
  // Generate edges if relationships exist in the data
  const initialEdges: Edge[] = [];
  
  // Setup ReactFlow states
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  
  // Handle connections
  const onConnect = React.useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );
  
  // Map application element types to ReactFlow node types
  function mapElementTypeToNodeType(type: string): string {
    switch (type) {
      case 'database':
      case 'compute':
      case 'storage':
      case 'function':
      case 'messaging':
      case 'container':
      case 'service':
        return 'cloudService';
      case 'square':
        return 'vpc';
      case 'circle':
        return 'subnet';
      default:
        return 'cloudService';
    }
  }
  
  return (
    <div
      className={cn(
        "h-full w-full overflow-hidden",
        showGrid ? "bg-[rgba(250,250,253,0.8)]" : "bg-white"
      )}
      ref={canvasRef}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        snapToGrid={showGrid}
        defaultViewport={{ x: 0, y: 0, zoom: zoomLevel / 100 }}
        maxZoom={5}
        minZoom={0.1}
        proOptions={{ hideAttribution: true }}
        className="bg-transparent"
      >
        {showGrid && <Background gap={20} color="#e0e0e0" variant={BackgroundVariant.Dots} />}
        
        {canvasElements.length === 0 && (
          <Panel position="top-center" className="pointer-events-none h-full w-full flex items-center justify-center">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center border border-gray-100 pointer-events-auto">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-full p-4 inline-flex mb-4">
                <div className="h-8 w-8 text-blue-500 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.479m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0z" />
                  </svg>
                </div>
              </div>
              <h2 className="text-xl font-medium mb-2">Start Building Your Architecture</h2>
              <p className="text-gray-500 mb-6">
                Drag and drop cloud components from the left panel to create your cloud architecture
              </p>
              <div className="flex flex-col md:flex-row justify-center gap-4">
                <button className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 transition-colors flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M9 21V9" />
                  </svg>
                  Use Template
                </button>
                <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 transition-colors flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v10.3a5 5 0 0 1-3.16-1.87" />
                    <path d="M8.38 13.72A9.8 9.8 0 0 1 12 13a9.5 9.5 0 0 1 5 1.42" />
                    <path d="M22 20v-8h-8" />
                    <path d="M18 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                    <path d="M22 14.5a7 7 0 0 0-11.7-4.8" />
                    <path d="M8.4 16.6a7 7 0 0 0 5.5 3.9" />
                    <path d="M6.8 12.5A7 7 0 0 0 5 17.5" />
                    <path d="M10.5 7.5A7 7 0 0 0 2 6a7 7 0 0 0 3 13" />
                  </svg>
                  Generate with AI
                </button>
              </div>
            </div>
          </Panel>
        )}
        
        <Controls 
          position="bottom-right"
          showInteractive={false}
          className="m-4 bg-white shadow-md border border-gray-200 rounded-lg"
        />
        
        <MiniMap 
          nodeStrokeWidth={3}
          zoomable
          pannable
          position="bottom-left"
          className="m-4 border border-gray-200 rounded-lg overflow-hidden"
          nodeColor={(node) => {
            switch (node.type) {
              case 'cloudService': return '#3b82f6';
              case 'vpc': return '#10b981';
              case 'subnet': return '#6366f1';
              default: return '#94a3b8';
            }
          }}
        />
      </ReactFlow>
    </div>
  );
};

export default EditorCanvas;
