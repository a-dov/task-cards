import { useMemo } from "react";
import { Task } from "@/entities/task/model/types";
import { getTaskPreviewModel } from "@/entities/task/model/taskPreviewModel";
import { TaskPreview } from "@/entities/task/ui/taskPreview/TaskPreview";
import { Modal } from "@/shared/ui/primitives/modal/Modal";
import * as styles from "@/widgets/task-input-modal/ui/TaskInputModal.css.ts";

export type TaskInputModalProps = {
  task: Task | null;
  onClose: () => void;
};

export const TaskInputModal = ({ task, onClose }: TaskInputModalProps) => {
  const previewModel = useMemo(() => {
    if (!task) return null;
    return getTaskPreviewModel(task);
  }, [task]);

  return (
    <Modal isOpen={Boolean(task)} ariaLabel="Task input" onClose={onClose}>
      {task && previewModel && (
        <>
          <div className={styles.content}>
            <TaskPreview size="modal" preview={previewModel} alt={`${task.title} input`} />
          </div>

          <div className={styles.actions}>
            <button type="button" className={styles.primaryButton} onClick={onClose} autoFocus>
              Continue
            </button>
          </div>
        </>
      )}
    </Modal>
  );
};
