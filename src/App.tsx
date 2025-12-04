


import React, { useState, useCallback, useRef } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  Panel,
} from 'reactflow';
// Import types separately
import type {
  Connection,
  Edge,
  Node,
  ReactFlowInstance
} from 'reactflow';

import 'reactflow/dist/style.css';
import { v4 as uuidv4 } from 'uuid';
import { Play } from 'lucide-react';

import { nodeTypes } from './components/nodes';
import ConfigPanel from './components/panels/ConfigPanel';
import SandboxPanel from './components/panels/SandboxPanel';
import type { AppNode, SimulationLog, WorkflowNodeType } from './types';
import { mockApi } from './api/mockApi';

// Sidebar Item Component
const SidebarItem = ({ type, label, color }: { type: WorkflowNodeType, label: string, color: string }) => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div 
      className={`p-3 mb-2 rounded border-l-4 ${color} bg-white shadow-sm cursor-grab active:cursor-grabbing hover:bg-gray-50 transition-colors text-sm font-medium`}
      onDragStart={(event) => onDragStart(event, type)}
      draggable
    >
      {label}
    </div>
  );
};

const initialNodes: Node[] = [
  { id: '1', type: 'start', position: { x: 250, y: 50 }, data: { label: 'Start Workflow' } },
];

const App = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  
  // Simulation State
  const [isSimulating, setIsSimulating] = useState(false);
  const [showSandbox, setShowSandbox] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState<SimulationLog[]>([]);

  const onConnect = useCallback((params: Connection) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (typeof type === 'undefined' || !type) return;

      const position = reactFlowInstance?.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: AppNode = {
        id: uuidv4(),
        type: type as any,
        position: position || { x: 0, y: 0 },
        data: { label: `New ${type.charAt(0).toUpperCase() + type.slice(1)}` },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const onNodeClick = (_: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id);
  };

  const onPaneClick = () => {
    setSelectedNodeId(null);
  };

  const handleUpdateNode = (id: string, newData: any) => {
    setNodes((nds) => nds.map((node) => (node.id === id ? { ...node, data: newData } : node)));
  };

  const runSimulation = async () => {
    setIsSimulating(true);
    setShowSandbox(true);
    try {
      // Cast nodes to AppNode[] for API compatibility
      const logs = await mockApi.simulateWorkflow(nodes as AppNode[], edges);
      setSimulationLogs(logs);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSimulating(false);
    }
  };

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) as AppNode | null;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-50 text-gray-800 font-sans">
      <SandboxPanel 
        isOpen={showSandbox} 
        onClose={() => setShowSandbox(false)} 
        logs={simulationLogs} 
        isLoading={isSimulating}
      />

      {/* Sidebar */}
      <aside className="w-64 bg-slate-100 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200 bg-white">
          <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
            HR Flow <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">Beta</span>
          </h1>
        </div>
        
        <div className="p-4 flex-1 overflow-y-auto">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-4 tracking-wider">Nodes</p>
          <div className="space-y-1">
            <SidebarItem type="start" label="Start Trigger" color="border-emerald-500" />
            <SidebarItem type="task" label="Human Task" color="border-blue-500" />
            <SidebarItem type="approval" label="Approval Step" color="border-purple-500" />
            <SidebarItem type="automated" label="Automated Action" color="border-orange-500" />
            <SidebarItem type="end" label="End Workflow" color="border-red-500" />
          </div>
        </div>
      </aside>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col h-full relative" ref={reactFlowWrapper}>
        <div className="absolute top-4 right-4 z-10">
          <button 
            onClick={runSimulation}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition shadow-lg font-medium"
          >
            <Play size={16} fill="currentColor" /> Test Workflow
          </button>
        </div>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background color="#e2e8f0" gap={16} />
          <Controls />
          <Panel position="bottom-center" className="bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow border text-xs text-gray-500">
            Drag nodes from left • Select node to edit • Click "Test Workflow" to simulate
          </Panel>
        </ReactFlow>
      </div>

      {/* Config Panel */}
      {selectedNode && (
        <ConfigPanel selectedNode={selectedNode} onChange={handleUpdateNode} />
      )}
    </div>
  );
};

export default () => (
  <ReactFlowProvider>
    <App />
  </ReactFlowProvider>
);