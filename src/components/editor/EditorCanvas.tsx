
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
  PanelPosition,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import './editor-flow.css';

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
      case 'vpc':
        return 'vpc';
      case 'circle':
      case 'subnet':
        return 'subnet';
      case 'region':
        return 'region';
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
          <Panel position={PanelPosition.Center} className="pointer-events-none h-full w-full flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-8 max-w-md text-center border border-gray-100 pointer-events-auto">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-full p-5 inline-block mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="7" height="7" x="3" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="14" rx="1" />
                  <rect width="7" height="7" x="3" y="14" rx="1" />
                </svg>
              </div>
              <h2 className="text-xl font-medium mb-2">Start Building Your Architecture</h2>
              <p className="text-gray-500 mb-6">
                Drag and drop cloud components from the left panel to create your cloud architecture
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 transition-colors flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M9 21V9" />
                  </svg>
                  Use Template
                </button>
                <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 transition-colors flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6.5 15.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"></path>
                    <path d="M17.5 15.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"></path>
                    <path d="M6.5 13.5c0-1.5 2.5-2.5 4-3"></path>
                    <path d="M17.5 13.5c0-1.5-2.5-2.5-4-3"></path>
                    <path d="M9 6.5a2 2 0 1 1 3 1.77"></path>
                    <path d="M12 11.5V9"></path>
                    <path d="m8 9 2 2"></path>
                    <path d="m14 9-2 2"></path>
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
          className="m-4 bg-white shadow-md border border-gray-200 rounded-lg hidden"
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
