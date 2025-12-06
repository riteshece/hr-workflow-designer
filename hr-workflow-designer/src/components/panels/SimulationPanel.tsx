// src/components/panels/SimulationPanel.tsx
import React, { useState } from "react";
import type { Node, Edge } from "reactflow";
import { simulateWorkflow } from "../../api/simulate";

interface SimulationPanelProps {
  nodes: Node[];
  edges: Edge[];
}

const SimulationPanel: React.FC<SimulationPanelProps> = ({ nodes, edges }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [issues, setIssues] = useState<string[]>([]);
  const [steps, setSteps] = useState<
    { id: string; label: string; type: string; message: string }[]
  >([]);

  const handleRun = async () => {
    setIsRunning(true);
    setIssues([]);
    setSteps([]);

    try {
      const result = await simulateWorkflow({
        nodes,
        edges,
      });

      setIssues(result.issues);
      setSteps(result.steps);
    } catch (err) {
      setIssues(["Simulation failed."]);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="w-full border-t border-slate-200 bg-slate-50 px-3 py-2 text-xs">
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold text-slate-700">Workflow Simulation</div>
        <button
          onClick={handleRun}
          disabled={isRunning}
          className="rounded bg-slate-900 text-white px-3 py-1 text-xs disabled:bg-slate-400"
        >
          {isRunning ? "Running..." : "Run Simulation"}
        </button>
      </div>

      {issues.length > 0 && (
        <div className="mb-2 text-red-600">
          <div className="font-semibold">Issues:</div>
          <ul className="list-disc pl-4">
            {issues.map((i, idx) => (
              <li key={idx}>{i}</li>
            ))}
          </ul>
        </div>
      )}

      {steps.length > 0 && (
        <div className="max-h-40 overflow-auto border-t border-slate-200 pt-2 mt-2">
          <div className="font-semibold text-slate-700 mb-1">Execution Log:</div>
          <ol className="space-y-1">
            {steps.map((s, idx) => (
              <li key={s.id} className="flex gap-2">
                <span className="text-slate-500">{idx + 1}.</span>
                <div>
                  <div className="font-medium">
                    [{s.type}] {s.label}
                  </div>
                  <div className="text-slate-600">{s.message}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {issues.length === 0 && steps.length === 0 && !isRunning && (
        <div className="text-slate-500">Click "Run Simulation" to test this workflow.</div>
      )}
    </div>
  );
};

export default SimulationPanel;
