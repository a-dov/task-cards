import { fetchGraphQL } from "@/shared/api/fetchGraphQL";
import { Task } from "@/entities/task/model/types";

type TasksConnectionQueryResponse = {
  tasksConnection: {
    edges: Array<{
      cursor: string;
      node: Task;
    }>;
    pageInfo: {
      endCursor: string | null;
      hasNextPage: boolean;
    };
  };
};

export type GetTasksOptions = {
  first: number;
  after?: string | null;
  signal?: AbortSignal;
};

export type GetTasksResult = {
  tasks: Task[];
  endCursor: string | null;
  hasNextPage: boolean;
};

const TASKS_CONNECTION_QUERY = `
  query TasksConnection($first: Int!, $after: String) {
    tasksConnection(first: $first, after: $after) {
      edges {
        cursor
        node {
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
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
`;

export const getTasks = async (options: GetTasksOptions): Promise<GetTasksResult> => {
  const data = await fetchGraphQL<
    TasksConnectionQueryResponse,
    { first: number; after?: string | null }
  >({
    query: TASKS_CONNECTION_QUERY,
    variables: {
      first: options.first,
      after: options.after ?? null,
    },
    signal: options.signal,
  });

  return {
    tasks: data.tasksConnection.edges.map((edge) => edge.node),
    endCursor: data.tasksConnection.pageInfo.endCursor,
    hasNextPage: data.tasksConnection.pageInfo.hasNextPage,
  };
};
