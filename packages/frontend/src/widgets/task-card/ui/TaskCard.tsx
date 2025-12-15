import { memo } from "react";
import clsx from "clsx";
import { getTaskCardViewModel } from "@/entities/task/model/taskCardViewModel";
import { Task } from "@/entities/task/model/types";
import { TaskPreview } from "@/entities/task/ui/taskPreview/TaskPreview";
import { Badge } from "@/shared/ui/primitives/badge/Badge.tsx";
import { Icon } from "@/shared/ui/primitives/icon/Icon";
import { IconButton } from "@/shared/ui/primitives/iconButton/IconButton";
import { Text } from "@/shared/ui/primitives/text/Text.tsx";
import * as styles from "@/widgets/task-card/ui/TaskCard.css.ts";
import clockIcon from "@/shared/assets/icons/clock.svg";
import downloadIcon from "@/shared/assets/icons/download.svg";
import badImageIcon from "@/shared/assets/icons/badImage.svg";

export type TaskCardProps = {
  task: Task;
  onOpen?: (task: Task) => void;
};

export const TaskCard = memo(({ task, onOpen }: TaskCardProps) => {
  const taskCardViewModel = getTaskCardViewModel(task);

  const isDisabled = taskCardViewModel.isDisabled;

  return (
    <div
      className={clsx(styles.card, onOpen && styles.cardInteractive)}
      role={onOpen ? "button" : undefined}
      tabIndex={onOpen ? 0 : undefined}
      onClick={onOpen ? () => onOpen(task) : undefined}
      onKeyDown={
        onOpen
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpen(task);
              }
            }
          : undefined
      }
    >
      <div className={styles.imageWrapper}>
        <TaskPreview
          preview={taskCardViewModel.preview}
          alt={taskCardViewModel.title}
          overlay={isDisabled ? <div className={styles.imageDisabledOverlay} /> : null}
        />

        {taskCardViewModel.badge && (
          <div className={styles.badge}>
            <Badge
              text={taskCardViewModel.badge.text}
              variant="gray"
              size="sm"
              before={
                <Icon
                  src={clockIcon}
                  decorative
                  width={12}
                  height={12}
                  className={styles.badgeIcon}
                />
              }
            />
          </div>
        )}

        {taskCardViewModel.unsupported && (
          <div className={styles.unsupportedOverlay}>
            <Icon
              src={badImageIcon}
              decorative
              width={16}
              height={16}
              className={styles.unsupportedIcon}
            />
            <Text size="ms" weight="medium" className={styles.unsupportedText}>
              {taskCardViewModel.unsupported.overlayMessage}
            </Text>
          </div>
        )}
      </div>

      <div className={styles.infoRow}>
        <div className={styles.pose}>
          <img className={styles.poseImage} src={taskCardViewModel.poseImageUrl} alt="" />
          <div className={styles.poseOverlay} />
        </div>

        <div className={styles.textWrapper}>
          <Text
            size="sm"
            weight="medium"
            className={clsx(styles.title, isDisabled && styles.titleDisabled)}
          >
            {taskCardViewModel.infoTitle}
          </Text>
        </div>

        {taskCardViewModel.actions.showDownload && (
          <IconButton
            label="Download"
            iconSrc={downloadIcon}
            iconWidth={18}
            iconHeight={18}
            iconClassName={styles.actionIcon}
            onClick={(event) => event.stopPropagation()}
          />
        )}
      </div>
    </div>
  );
});
