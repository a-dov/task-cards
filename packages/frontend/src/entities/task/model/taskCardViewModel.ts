import { Task } from "@/entities/task/model/types";

export type TaskCardViewModel = {
  title: string;
  infoTitle: string;
  preview:
    | {
        kind: "single";
        imageUrl: string;
      }
    | {
        kind: "split";
        topImageUrl: string;
        bottomImageUrl: string;
      };
  poseImageUrl: string;
  titleTone: "default" | "muted";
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

  const preview: TaskCardViewModel["preview"] = (() => {
    if (hasResult && task.resultImageUrl) {
      return { kind: "single", imageUrl: task.resultImageUrl };
    }

    if (task.config.__typename === "OnModelTaskConfig") {
      return { kind: "single", imageUrl: task.config.image };
    }

    const top = task.config.products.find((p) => p.type === "TOP")?.image;
    const bottom = task.config.products.find((p) => p.type === "BOTTOM")?.image;
    const dress = task.config.products.find((p) => p.type === "DRESS")?.image;

    if (dress) return { kind: "single", imageUrl: dress };
    if (top && bottom) return { kind: "split", topImageUrl: top, bottomImageUrl: bottom };

    const fallback = task.config.products[0]?.image ?? poseImageUrl;
    return { kind: "single", imageUrl: fallback };
  })();

  const etaMs = task.eta ? Date.parse(task.eta) : Number.NaN;
  const nowMs = now.getTime();
  const hasFutureEta = isProcessing && Number.isFinite(etaMs) && etaMs > nowMs;

  const badgeText = hasFutureEta ? `Due in ${formatDueIn(etaMs - nowMs)}` : "In progress";

  return {
    title: task.title,
    infoTitle: isUnsupported ? "Unsupported photo" : task.title,
    preview,
    poseImageUrl,
    titleTone: isDisabled ? "muted" : "default",
    badge: isProcessing ? { text: badgeText } : null,
    unsupported: isUnsupported
      ? { overlayMessage: "Image is not supported.\nrefund of 1 credit was returned to you," }
      : null,
    actions: {
      showDownload: hasResult,
    },
  };
};
