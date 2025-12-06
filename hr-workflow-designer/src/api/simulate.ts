// src/api/simulate.ts
import { mockSimulate, type SimulateRequest, type SimulateResponse } from "../mock/simulate";

export async function simulateWorkflow(payload: SimulateRequest): Promise<SimulateResponse> {
  // yaha baad me actual POST /simulate call bhi kar sakta hai
  return mockSimulate(payload);
}
