import { Handle, Position } from "reactflow";

export default function ApprovalNode({ data }: any) {
  return (
    <div className="px-4 py-2 border bg-yellow-100 rounded-md shadow-sm">
      <div className="text-xs font-semibold text-yellow-700">APPROVAL</div>
      <div className="text-sm text-slate-800">{data.label}</div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
