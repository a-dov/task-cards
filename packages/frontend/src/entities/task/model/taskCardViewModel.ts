import { Task } from "@/entities/task/model/types";
import { getTaskPreviewModel, TaskPreviewModel } from "@/entities/task/model/taskPreviewModel";

export type TaskCardViewModel = {
  title: string;
  infoTitle: string;
  preview: TaskPreviewModel;
  poseImageUrl: string;
  isDisabled: boolean;
  badge: null | {
    text: string;
  };
  unsupported: null | {
    overlayMessage: string;
  };
  actions: {
    showDownload: boolean;
  };
};

const formatDueIn = (msUntilEta: number): string => {
  const totalMinutes = Math.max(1, Math.round(msUntilEta / 60000));
  if (totalMinutes < 60) return `${totalMinutes} min`;

  const totalHours = Math.round(totalMinutes / 60);
  if (totalHours < 24) return `${totalHours} hour${totalHours === 1 ? "" : "s"}`;

  const totalDays = Math.round(totalHours / 24);
  return `${totalDays} day${totalDays === 1 ? "" : "s"}`;
};

export const getTaskCardViewModel = (task: Task, now: Date = new Date()): TaskCardViewModel => {
  const isProcessing = task.status === "PROCESSING";
  const isCompleted = task.status === "COMPLETED";
  const hasResult = isCompleted && Boolean(task.resultImageUrl);
  const isUnsupported = isCompleted && !task.resultImageUrl;

  const isDisabled = isProcessing || isUnsupported;

  const poseImageUrl =
    task.config.__typename === "FlatLayTaskConfig" ? task.config.pose.image : task.config.image;

  const preview = getTaskPreviewModel(task);

  const etaMs = task.eta ? Date.parse(task.eta) : Number.NaN;
  const nowMs = now.getTime();
  const hasFutureEta = isProcessing && Number.isFinite(etaMs) && etaMs > nowMs;

  const badgeText = hasFutureEta ? `Due in ${formatDueIn(etaMs - nowMs)}` : "In progress";

  return {
    title: task.title,
    infoTitle: isUnsupported ? "Unsupported photo" : task.title,
    preview,
    poseImageUrl,
    isDisabled,
    badge: isProcessing ? { text: badgeText } : null,
    unsupported: isUnsupported
      ? { overlayMessage: "Image is not supported.\nrefund of 1 credit was returned to you," }
      : null,
    actions: {
      showDownload: hasResult,
    },
  };
};
