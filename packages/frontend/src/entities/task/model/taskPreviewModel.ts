import { Task } from "@/entities/task/model/types";

export type TaskPreviewModel =
  | {
      kind: "single";
      imageUrl: string;
    }
  | {
      kind: "split";
      topImageUrl: string;
      bottomImageUrl: string;
    }
  | {
      kind: "product";
      imageUrl: string;
    };

export const getTaskPreviewModel = (task: Task): TaskPreviewModel => {
  const hasResult = task.status === "COMPLETED" && Boolean(task.resultImageUrl);
  if (hasResult && task.resultImageUrl) {
    return { kind: "single", imageUrl: task.resultImageUrl };
  }

  if (task.config.__typename === "OnModelTaskConfig") {
    return { kind: "single", imageUrl: task.config.image };
  }

  const top = task.config.products.find((p) => p.type === "TOP")?.image;
  const bottom = task.config.products.find((p) => p.type === "BOTTOM")?.image;
  const dress = task.config.products.find((p) => p.type === "DRESS")?.image;

  if (dress) return { kind: "product", imageUrl: dress };
  if (top && bottom) return { kind: "split", topImageUrl: top, bottomImageUrl: bottom };

  const fallback = task.config.products[0]?.image ?? task.config.pose.image;
  return { kind: "product", imageUrl: fallback };
};
