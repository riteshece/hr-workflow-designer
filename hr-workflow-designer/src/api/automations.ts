import { mockAutomations } from "../mock/automation";

export async function fetchAutomations() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockAutomations), 400); // simulate delay
  });
}