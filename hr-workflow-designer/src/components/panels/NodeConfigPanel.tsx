import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import type { Node } from "reactflow";
import { fetchAutomations } from "../../api/automations";

interface NodeConfigPanelProps {
  selectedNode: Node | null;
  onUpdateNode: (id: string, data: any) => void;
}

interface FormValues {
  label: string;

  description?: string;
  assignee?: string;
  dueDate?: string;

  approverRole?: string;
  autoApproveThreshold?: number;

  actionId?: string;
  param1?: string;
  param2?: string;

  endMessage?: string;
  summary?: boolean;
}

const NodeConfigPanel: React.FC<NodeConfigPanelProps> = ({
  selectedNode,
  onUpdateNode,
}) => {
  const [actions, setActions] = useState<any[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<FormValues>({
    defaultValues: {
      label: "",
    },
  });

  // 🔥 Load automation actions from mock API
  useEffect(() => {
    fetchAutomations().then((res: any) => {
      setActions(res);
    });
  }, []);

  // Load selected node data into form
  useEffect(() => {
    if (!selectedNode) {
      reset({ label: "" });
      return;
    }

    const data: any = selectedNode.data || {};

    reset({
      label: data.label || "",
      description: data.description || "",
      assignee: data.assignee || "",
      dueDate: data.dueDate || "",
      approverRole: data.approverRole || "",
      autoApproveThreshold: data.autoApproveThreshold ?? undefined,
      actionId: data.actionId || "",
      param1: data.params?.param1 || "",
      param2: data.params?.param2 || "",
      endMessage: data.endMessage || "",
      summary: data.summary ?? false,
    });
  }, [selectedNode, reset]);

  if (!selectedNode) {
    return (
      <div className="h-full w-80 border-l border-slate-200 bg-white p-4 text-sm text-slate-500">
        Koi node select karo configuration dekhne ke liye.
      </div>
    );
  }

  const nodeType = selectedNode.type;

  const onSubmit = (values: FormValues) => {
    const base: any = { label: values.label };

    if (nodeType === "task") {
      base.description = values.description;
      base.assignee = values.assignee;
      base.dueDate = values.dueDate;
    }

    if (nodeType === "approval") {
      base.approverRole = values.approverRole;
      base.autoApproveThreshold = values.autoApproveThreshold;
    }

    if (nodeType === "autoStep") {
      base.actionId = values.actionId;
      base.params = {
        param1: values.param1,
        param2: values.param2,
      };
    }

    if (nodeType === "end") {
      base.endMessage = values.endMessage;
      base.summary = values.summary ?? false;
    }

    onUpdateNode(selectedNode.id, base);
  };

  return (
    <div className="h-full w-80 border-l border-slate-200 bg-white p-4 text-sm">
      <h2 className="text-base font-semibold mb-3">Configure Node</h2>

      <div className="mb-3 space-y-1">
        <div className="text-xs text-slate-500">Node ID</div>
        <div className="font-mono text-xs">{selectedNode.id}</div>

        <div className="text-xs text-slate-500 mt-2">Type</div>
        <div className="font-medium">{selectedNode.type}</div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        {/* Common field */}
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Title / Label
          </label>
          <input
            className="w-full rounded border border-slate-300 px-2 py-1 text-sm"
            {...register("label", { required: true })}
          />
        </div>

        {/* Task Node */}
        {nodeType === "task" && (
          <>
            <div>
              <label className="block text-xs font-medium">Description</label>
              <textarea
                rows={2}
                className="w-full rounded border px-2 py-1 text-sm"
                {...register("description")}
              />
            </div>

            <div>
              <label className="block text-xs font-medium">Assignee</label>
              <input
                className="w-full rounded border px-2 py-1 text-sm"
                {...register("assignee")}
              />
            </div>

            <div>
              <label className="block text-xs font-medium">Due Date</label>
              <input
                type="date"
                className="w-full rounded border px-2 py-1 text-sm"
                {...register("dueDate")}
              />
            </div>
          </>
        )}

        {/* Approval Node */}
        {nodeType === "approval" && (
          <>
            <div>
              <label className="block text-xs font-medium">Approver Role</label>
              <input
                className="w-full rounded border px-2 py-1 text-sm"
                placeholder="Manager / HRBP / Director"
                {...register("approverRole")}
              />
            </div>

            <div>
              <label className="block text-xs font-medium">
                Auto-approve Threshold
              </label>
              <input
                type="number"
                className="w-full rounded border px-2 py-1 text-sm"
                {...register("autoApproveThreshold", { valueAsNumber: true })}
              />
            </div>
          </>
        )}

        {/* Auto Step Node */}
        {nodeType === "autoStep" && (
          <>
            <div>
              <label className="block text-xs font-medium">Action</label>

              {/* 🔥 Dynamic options from API */}
              <select
                className="w-full rounded border px-2 py-1 text-sm"
                {...register("actionId")}
              >
                <option value="">Select action</option>

                {actions.map((a) => (
                  <option value={a.id} key={a.id}>
                    {a.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium">Param 1</label>
              <input
                className="w-full rounded border px-2 py-1 text-sm"
                {...register("param1")}
              />
            </div>

            <div>
              <label className="block text-xs font-medium">Param 2</label>
              <input
                className="w-full rounded border px-2 py-1 text-sm"
                {...register("param2")}
              />
            </div>
          </>
        )}

        {/* End Node */}
        {nodeType === "end" && (
          <>
            <div>
              <label className="block text-xs font-medium">End Message</label>
              <textarea
                rows={2}
                className="w-full rounded border px-2 py-1 text-sm"
                {...register("endMessage")}
              />
            </div>

            <label className="flex items-center gap-2 text-xs">
              <input type="checkbox" className="h-3 w-3" {...register("summary")} />
              Show summary at end
            </label>
          </>
        )}

        <button
          type="submit"
          disabled={!isDirty}
          className="mt-2 w-full rounded bg-slate-900 text-white text-xs py-1.5 disabled:bg-slate-400"
        >
          Save Node
        </button>
      </form>
    </div>
  );
};

export default NodeConfigPanel;
