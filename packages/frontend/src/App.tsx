import { theme } from "@/theme.css.ts";
import clsx from "clsx";
import { TasksPage } from "@/pages/tasks/TasksPage.tsx";

function App() {
  return (
    <div className={clsx(theme)}>
      <TasksPage />
    </div>
  );
}

export default App;
