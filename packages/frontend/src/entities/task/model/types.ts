export type TaskStatus = "PROCESSING" | "COMPLETED";

export interface Task {
  id: string;
  title: string;
  imageUrl: string;
  status: TaskStatus;
  resultImageUrl: string | null;
  eta?: string | null;
}
