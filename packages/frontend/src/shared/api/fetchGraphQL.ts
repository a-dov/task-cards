export type GraphQLErrorLocation = {
  line: number;
  column: number;
};

export type GraphQLError = {
  message: string;
  locations?: GraphQLErrorLocation[];
  path?: Array<string | number>;
  extensions?: Record<string, unknown>;
};

export type GraphQLResponse<TData> = {
  data?: TData;
  errors?: GraphQLError[];
};

export class GraphQLRequestError extends Error {
  override name = "GraphQLRequestError";

  constructor(
    message: string,
    public readonly errors: GraphQLError[],
  ) {
    super(message);
  }
}

export type FetchGraphQLOptions<TVariables> = {
  endpoint?: string;
  query: string;
  variables?: TVariables;
  signal?: AbortSignal;
  headers?: Record<string, string>;
};

export const fetchGraphQL = async <TData, TVariables = Record<string, never>>(
  options: FetchGraphQLOptions<TVariables>,
): Promise<TData> => {
  const response = await fetch(options.endpoint ?? "/graphql", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...options.headers,
    },
    body: JSON.stringify({
      query: options.query,
      variables: options.variables,
    }),
    signal: options.signal,
  });

  if (!response.ok) {
    throw new Error(`GraphQL request failed with HTTP ${response.status}`);
  }

  const json = (await response.json()) as GraphQLResponse<TData>;

  if (json.errors?.length) {
    throw new GraphQLRequestError(json.errors.map((e) => e.message).join("\n"), json.errors);
  }

  if (json.data === undefined) {
    throw new Error("GraphQL response is missing `data`");
  }

  return json.data;
};
