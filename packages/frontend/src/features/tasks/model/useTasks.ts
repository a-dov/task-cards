import { getTasks } from "@/entities/task/api/getTasks";
import { Task } from "@/entities/task/model/types";
import { useCallback, useEffect, useRef, useState } from "react";

type UseTasksState = {
  tasks: Task[];
  loading: boolean;
  loadingMore: boolean;
  error: Error | null;
  hasMore: boolean;
};

export const useTasks = (
  options: { pageSize?: number } = {},
): UseTasksState & { refetch: () => void; loadMore: () => void } => {
  const abortControllerRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(0);
  const inFlightRef = useRef(false);
  const endCursorRef = useRef<string | null>(null);
  const seenTaskIdsRef = useRef<Set<string>>(new Set());
  const pageSize = options.pageSize ?? 24;
  const [state, setState] = useState<UseTasksState>({
    tasks: [],
    loading: true,
    loadingMore: false,
    error: null,
    hasMore: true,
  });

  const fetchPage = useCallback(
    ({ after, replace }: { after: string | null; replace: boolean }) => {
      if (inFlightRef.current && !replace) return;

      abortControllerRef.current?.abort();
      const abortController = new AbortController();
      abortControllerRef.current = abortController;
      const requestId = ++requestIdRef.current;
      inFlightRef.current = true;

      setState((prev) =>
        replace
          ? { ...prev, loading: true, loadingMore: false, error: null }
          : { ...prev, loadingMore: true, error: null },
      );

      getTasks({
        first: pageSize,
        after,
        signal: abortController.signal,
      })
        .then((result) => {
          if (requestId !== requestIdRef.current) return;

          endCursorRef.current = result.endCursor;

          if (replace) {
            seenTaskIdsRef.current = new Set(result.tasks.map((task) => task.id));

            setState({
              tasks: result.tasks,
              loading: false,
              loadingMore: false,
              error: null,
              hasMore: result.hasNextPage,
            });
            return;
          }

          const deduped = result.tasks.filter((task) => !seenTaskIdsRef.current.has(task.id));
          deduped.forEach((task) => seenTaskIdsRef.current.add(task.id));

          setState((prev) => ({
            ...prev,
            tasks: prev.tasks.concat(deduped),
            loadingMore: false,
            hasMore: result.hasNextPage,
          }));
        })
        .catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "AbortError") return;
          if (requestId !== requestIdRef.current) return;

          setState((prev) => ({
            ...prev,
            loading: false,
            loadingMore: false,
            error: error instanceof Error ? error : new Error("Unknown error"),
          }));
        })
        .finally(() => {
          if (requestId === requestIdRef.current) {
            inFlightRef.current = false;
          }
        });
    },
    [pageSize],
  );

  useEffect(() => {
    fetchPage({ after: null, replace: true });
    return () => abortControllerRef.current?.abort();
  }, [fetchPage]);

  const loadMore = useCallback(() => {
    if (inFlightRef.current || !state.hasMore) return;
    fetchPage({ after: endCursorRef.current, replace: false });
  }, [fetchPage, state.hasMore]);

  const refetch = useCallback(() => {
    endCursorRef.current = null;
    seenTaskIdsRef.current.clear();
    fetchPage({ after: null, replace: true });
  }, [fetchPage]);

  return { ...state, refetch, loadMore };
};
