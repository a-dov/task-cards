import { useCallback, useState } from "react";
import { useTasks } from "@/features/tasks/model/useTasks";
import { Row } from "@/shared/ui/primitives/row/Row.tsx";
import { Text } from "@/shared/ui/primitives/text/Text.tsx";
import { TaskCard } from "@/widgets/task-card/ui/TaskCard.tsx";
import * as styles from "@/pages/tasks/TasksPage.css.ts";
import logo from "@/shared/assets/brand/logo.svg";
import { TaskInputModal } from "@/widgets/task-input-modal/ui/TaskInputModal";
import { Task } from "@/entities/task/model/types";

export const TasksPage = () => {
  const { tasks, loading, error } = useTasks();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const openTask = useCallback((task: Task) => setSelectedTask(task), []);
  const closeTask = useCallback(() => setSelectedTask(null), []);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Row className={styles.headerInner}>
          <img className={styles.logo} src={logo} alt="Logo" />
        </Row>
      </header>

      <main className={styles.content}>
        {loading && (
          <Text size="sm" weight="regular" className={styles.meta}>
            Loading…
          </Text>
        )}

        {error && (
          <Text size="sm" weight="regular" className={styles.meta}>
            Error: {error.message}
          </Text>
        )}

        {!loading && !error && (
          <div className={styles.taskGrid}>
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onOpen={openTask} />
            ))}
          </div>
        )}
      </main>

      <TaskInputModal task={selectedTask} onClose={closeTask} />
    </div>
  );
};
