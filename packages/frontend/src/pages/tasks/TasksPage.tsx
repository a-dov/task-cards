import { useCallback, useState } from "react";
import { useTasks } from "@/features/tasks/model/useTasks";
import { Row } from "@/shared/ui/primitives/row/Row.tsx";
import { Text } from "@/shared/ui/primitives/text/Text.tsx";
import { TaskCard } from "@/widgets/task-card/ui/TaskCard.tsx";
import * as styles from "@/pages/tasks/TasksPage.css.ts";
import logo from "@/shared/assets/brand/logo.svg";
import { TaskInputModal } from "@/widgets/task-input-modal/ui/TaskInputModal";
import { Task } from "@/entities/task/model/types";
import { useInfiniteScroll } from "@/shared/lib/hooks/useInfiniteScroll";

export const TasksPage = () => {
  const { tasks, loading, loadingMore, error, hasMore, loadMore, refetch } = useTasks();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const openTask = useCallback((task: Task) => setSelectedTask(task), []);
  const closeTask = useCallback(() => setSelectedTask(null), []);

  const { setTarget } = useInfiniteScroll({
    enabled: hasMore && !error,
    onLoadMore: loadMore,
    rootMargin: "600px",
  });

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Row className={styles.headerInner}>
          <img className={styles.logo} src={logo} alt="Logo" />
        </Row>
      </header>

      <main className={styles.content}>
        {loading && tasks.length === 0 && (
          <Text size="sm" weight="regular" className={styles.meta}>
            Loading…
          </Text>
        )}

        {error && tasks.length === 0 && (
          <div className={styles.metaRow}>
            <Text size="sm" weight="regular" className={styles.meta}>
              Error: {error.message}
            </Text>
            <button type="button" className={styles.retryButton} onClick={refetch}>
              Retry
            </button>
          </div>
        )}

        {tasks.length > 0 && (
          <>
            <div className={styles.taskGrid}>
              {tasks.map((task) => (
                <TaskCard key={task.id} task={task} onOpen={openTask} />
              ))}
            </div>

            <div ref={setTarget} className={styles.loadMoreSentinel} />

            {loadingMore && (
              <Text size="sm" weight="regular" className={styles.meta}>
                Loading more…
              </Text>
            )}

            {error && (
              <div className={styles.metaRow}>
                <Text size="sm" weight="regular" className={styles.meta}>
                  Error: {error.message}
                </Text>
                <button
                  type="button"
                  className={styles.retryButton}
                  onClick={loadMore}
                  disabled={loadingMore}
                >
                  Retry
                </button>
              </div>
            )}

            {!hasMore && (
              <Text size="sm" weight="regular" className={styles.meta}>
                No more tasks
              </Text>
            )}
          </>
        )}
      </main>

      <TaskInputModal task={selectedTask} onClose={closeTask} />
    </div>
  );
};
