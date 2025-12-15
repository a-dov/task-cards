import { getTasks } from "@/entities/task/api/getTasks";
import { Task } from "@/entities/task/model/types";
import { useCallback, useEffect, useRef, useState } from "react";

type UseTasksState = {
  tasks: Task[];
  loading: boolean;
  error: Error | null;
};

export const useTasks = (): UseTasksState & { refetch: () => void } => {
  const abortControllerRef = useRef<AbortController | null>(null);
  const [state, setState] = useState<UseTasksState>({
    tasks: [],
    loading: true,
    error: null,
  });

  const fetchTasks = useCallback(() => {
    abortControllerRef.current?.abort();
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setState((prev) => ({ ...prev, loading: true, error: null }));

    getTasks({ signal: abortController.signal })
      .then((tasks) => {
        setState({ tasks, loading: false, error: null });
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setState((prev) => ({
          ...prev,
          loading: false,
          error: error instanceof Error ? error : new Error("Unknown error"),
        }));
      });
  }, []);

  useEffect(() => {
    fetchTasks();
    return () => abortControllerRef.current?.abort();
  }, [fetchTasks]);

  return { ...state, refetch: fetchTasks };
};
