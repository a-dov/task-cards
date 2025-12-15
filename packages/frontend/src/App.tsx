import { getTaskCardState } from "@/entities/task/model/taskCardState";
import { theme } from "@/theme.css.ts";
import { Row } from "@/shared/ui/primitives/row/Row.tsx";
import { Text } from "@/shared/ui/primitives/text/Text.tsx";
import { useTasks } from "@/features/tasks/model/useTasks";
import clsx from "clsx";
import * as styles from "@/App.css.ts";

function App() {
  const { tasks, loading, error } = useTasks();

  return (
    <div className={clsx(theme, styles.page)}>
      <Row className={styles.header}>
        <Text size="lg" weight="semibold">
          Tasks
        </Text>
      </Row>

      <div className={styles.panel}>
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
          <div className={styles.taskList}>
            {tasks.map((task) => {
              const state = getTaskCardState(task);
              const etaText = task.eta ? new Date(task.eta).toLocaleString() : "—";

              return (
                <Row key={task.id} className={styles.taskRow}>
                  <div>
                    <Text size="sm" weight="semibold">
                      {task.title}
                    </Text>
                    <Text size="xs" weight="regular" className={styles.meta}>
                      {task.status} • {state} • ETA: {etaText}
                    </Text>
                  </div>
                </Row>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
