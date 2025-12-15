import { useTasks } from "@/features/tasks/model/useTasks";
import { Row } from "@/shared/ui/primitives/row/Row.tsx";
import { Text } from "@/shared/ui/primitives/text/Text.tsx";
import { TaskCard } from "@/widgets/task-card/ui/TaskCard.tsx";
import * as styles from "@/pages/tasks/TasksPage.css.ts";
import logo from "@/shared/assets/brand/logo.svg";

export const TasksPage = () => {
  const { tasks, loading, error } = useTasks();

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
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
