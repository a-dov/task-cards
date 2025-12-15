import { fetchGraphQL } from "@/shared/api/fetchGraphQL";
import { Task } from "@/entities/task/model/types";

type TasksQueryResponse = {
  tasks: Task[];
};

const TASKS_QUERY = `
  query Tasks {
    tasks {
      id
      title
      status
      resultImageUrl
      eta
      config {
        __typename
        ... on OnModelTaskConfig {
          image
        }
        ... on FlatLayTaskConfig {
          pose {
            id
            image
          }
          products {
            type
            image
          }
        }
      }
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
