import { Handle, Position } from "reactflow";

export default function EndNode({ data }: any) {
  return (
    <div className="px-4 py-2 border bg-red-100 rounded-md shadow-sm">
      <div className="text-xs font-semibold text-red-700">END</div>
      <div className="text-sm text-slate-800">{data.label}</div>

      <Handle type="target" position={Position.Left} />
    </div>
  );
}
