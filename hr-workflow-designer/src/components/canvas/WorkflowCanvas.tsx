import React, { useCallback, useState } from "react";
import SimulationPanel from "../panels/SimulationPanel";

import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  type Connection,
  type Edge,
  type Node,
  useEdgesState,
  useNodesState,
} from "reactflow";

import "reactflow/dist/style.css";

import StartNode from "../nodes/StartNode";
import TaskNode from "../nodes/TaskNode";
import ApprovalNode from "../nodes/ApprovalNode";
import AutoStepNode from "../nodes/AutoStepNode";
import EndNode from "../nodes/EndNode";
import NodeConfigPanel from "../panels/NodeConfigPanel";
type CustomNodeType = "start" | "task" | "approval" | "autoStep" | "end";

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  autoStep: AutoStepNode,
  end: EndNode,
};

const initialNodes: Node[] = [
  {
    id: "start-1",
    position: { x: 250, y: 150 },
    data: { label: "Start Node" },
    type: "start",
  },
];

const initialEdges: Edge[] = [];

const WorkflowCanvas: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge(connection, eds));
    },
    [setEdges]
  );

  const addNode = (type: CustomNodeType) => {
    setNodes((nds) => {
      const id = `${type}-${nds.length + 1}`;
      return [
        ...nds,
        {
          id,
          type,
          position: {
            x: 150 + nds.length * 30,
            y: 100 + nds.length * 30,
          },
          data: { label: `${type.toUpperCase()} node` },
        },
      ];
    });
  };

  const handleUpdateNodeData = (id: string, data: any) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === id
          ? {
              ...n,
              data: {
                ...n.data,
                ...data,
              },
            }
          : n
      )
    );

    // agar selected node edit hua hai to local selectedNode bhi update kar do
    setSelectedNode((prev) =>
      prev && prev.id === id
        ? { ...prev, data: { ...prev.data, ...data } }
        : prev
    );
  };

  return (
  <div className="w-full h-full flex">
    {/* Left: Canvas + Simulation */}
    <div className="flex-1 flex flex-col relative">
      {/* Toolbar - Add Node Buttons */}
      <div className="absolute top-4 right-4 z-10 flex gap-2 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-md px-3 py-2 shadow-sm">
        <button
          className="text-xs px-2 py-1 rounded bg-green-100 text-green-700"
          onClick={() => addNode("start")}
        >
          + Start
        </button>
        <button
          className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700"
          onClick={() => addNode("task")}
        >
          + Task
        </button>
        <button
          className="text-xs px-2 py-1 rounded bg-yellow-100 text-yellow-700"
          onClick={() => addNode("approval")}
        >
          + Approval
        </button>
        <button
          className="text-xs px-2 py-1 rounded bg-purple-100 text-purple-700"
          onClick={() => addNode("autoStep")}
        >
          + Auto
        </button>
        <button
          className="text-xs px-2 py-1 rounded bg-red-100 text-red-700"
          onClick={() => addNode("end")}
        >
          + End
        </button>
      </div>

      {/* Canvas */}
      <div className="flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(_, node) => setSelectedNode(node)}
          fitView
          nodeTypes={nodeTypes}
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>

      {/* Simulation Panel */}
      <SimulationPanel nodes={nodes} edges={edges} />
    </div>

    {/* Right: Node config panel */}
    <NodeConfigPanel
      selectedNode={selectedNode}
      onUpdateNode={handleUpdateNodeData}
    />
  </div>
);

};

export default WorkflowCanvas;
