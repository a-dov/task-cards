import { fetchGraphQL } from "@/shared/api/fetchGraphQL";
import { Task, TaskStatus } from "@/entities/task/model/types";

type TasksQueryResponse = {
  tasks: Array<{
    id: string;
    title: string;
    imageUrl: string;
    status: TaskStatus;
    resultImageUrl: string | null;
    eta?: string | null;
  }>;
};

const TASKS_QUERY = `
  query Tasks {
    tasks {
      id
      title
      imageUrl
      status
      resultImageUrl
      eta
    }
  }
`;

export const getTasks = async (options?: { signal?: AbortSignal }): Promise<Task[]> => {
  const data = await fetchGraphQL<TasksQueryResponse>({
    query: TASKS_QUERY,
    signal: options?.signal,
  });

  return data.tasks;
};
