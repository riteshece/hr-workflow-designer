// src/mocks/simulate.ts
export interface SimulateRequest {
  nodes: any[];
  edges: any[];
}

export interface SimulateStep {
  id: string;
  label: string;
  type: string;
  message: string;
}

export interface SimulateResponse {
  ok: boolean;
  issues: string[];
  steps: SimulateStep[];
}

export async function mockSimulate(payload: SimulateRequest): Promise<SimulateResponse> {
  const { nodes, edges } = payload;
  const issues: string[] = [];
  const steps: SimulateStep[] = [];

  const startNodes = nodes.filter((n: any) => n.type === "start");
  const endNodes = nodes.filter((n: any) => n.type === "end");

  if (startNodes.length === 0) {
    issues.push("No Start node found.");
  } else if (startNodes.length > 1) {
    issues.push("Multiple Start nodes found. There should be exactly one.");
  }

  if (endNodes.length === 0) {
    issues.push("No End node found.");
  }

  // adjacency list build
  const adjacency: Record<string, string[]> = {};
  edges.forEach((e: any) => {
    if (!adjacency[e.source]) adjacency[e.source] = [];
    adjacency[e.source].push(e.target);
  });

  // simple BFS from first start node (if exists)
  const visited = new Set<string>();
  const queue: string[] = [];

  if (startNodes[0]) {
    queue.push(startNodes[0].id);
    visited.add(startNodes[0].id);
  }

  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    const node = nodes.find((n: any) => n.id === nodeId);
    if (!node) continue;

    const baseLabel = node.data?.label || nodeId;
    let msg = "";

    switch (node.type) {
      case "start":
        msg = `Workflow started: ${baseLabel}`;
        break;
      case "task":
        msg = `Task assigned to ${node.data?.assignee || "user"}`;
        break;
      case "approval":
        msg = `Approval step for role ${node.data?.approverRole || "Approver"}`;
        break;
      case "autoStep":
        msg = `Automated action: ${node.data?.actionId || "unknown"} executed.`;
        break;
      case "end":
        msg = `Workflow ended: ${node.data?.endMessage || baseLabel}`;
        break;
      default:
        msg = `Visited node: ${baseLabel}`;
    }

    steps.push({
      id: node.id,
      label: baseLabel,
      type: node.type,
      message: msg,
    });

    const neighbors = adjacency[nodeId] || [];
    neighbors.forEach((nextId) => {
      if (!visited.has(nextId)) {
        visited.add(nextId);
        queue.push(nextId);
      }
    });
  }

  // simple cycle check (if some nodes never visited but are connected)
  const connectedNodeIds = new Set<string>();
  edges.forEach((e: any) => {
    connectedNodeIds.add(e.source);
    connectedNodeIds.add(e.target);
  });

  const unvisited = nodes
    .filter((n: any) => connectedNodeIds.has(n.id) && !visited.has(n.id))
    .map((n: any) => n.id);

  if (unvisited.length > 0) {
    issues.push(`Some connected nodes were not reachable from Start: ${unvisited.join(", ")}`);
  }

  return new Promise((resolve) => {
    setTimeout(
      () =>
        resolve({
          ok: issues.length === 0,
          issues,
          steps,
        }),
      500
    );
  });
}
