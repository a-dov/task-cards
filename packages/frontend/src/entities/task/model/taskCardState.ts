import { Task } from "@/entities/task/model/types";

export type TaskCardState =
  | "completedWithResult"
  | "completedUnsupported"
  | "processingTimed"
  | "processingOverdue";

const getEtaDate = (task: Task): Date | null => {
  if (!task.eta) return null;
  const ms = Date.parse(task.eta);
  if (Number.isNaN(ms)) return null;
  return new Date(ms);
};

export const getTaskCardState = (task: Task, now: Date = new Date()): TaskCardState => {
  if (task.status === "COMPLETED") {
    return task.resultImageUrl ? "completedWithResult" : "completedUnsupported";
  }

  const eta = getEtaDate(task);
  if (!eta) return "processingOverdue";

  return eta.getTime() > now.getTime() ? "processingTimed" : "processingOverdue";
};
