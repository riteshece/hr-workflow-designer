import { Handle, Position, type Node } from "reactflow";

export default function StartNode({ data }: any) {
  return (
    <div className="px-4 py-2 border bg-green-100 rounded-md shadow-sm">
      <div className="font-semibold text-green-700">START</div>
      <div className="text-sm text-slate-700">{data.label}</div>

      <Handle type="source" position={Position.Right} />
    </div>
  );
}export interface NodeConfigPanelProps {
    selectedNode: Node | null;
    onUpdateNode: (id: string, data: any) => void;
}

