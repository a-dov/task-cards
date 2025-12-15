import { getTaskCardViewModel } from "@/entities/task/model/taskCardViewModel";
import { Task } from "@/entities/task/model/types";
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
};

export const TaskCard = ({ task }: TaskCardProps) => {
  const taskCardViewModel = getTaskCardViewModel(task);

  return (
    <div
      className={
        taskCardViewModel.titleTone === "muted"
          ? `${styles.card} ${styles.cardDisabled}`
          : styles.card
      }
    >
      <div className={styles.wrapper}>
        <div className={styles.image}>
          <img
            className={styles.imageImg}
            src={taskCardViewModel.imageUrl}
            alt={taskCardViewModel.title}
          />
          {taskCardViewModel.titleTone === "muted" && (
            <div className={styles.imageDisabledOverlay} />
          )}
          <div className={styles.imageOverlay} />
        </div>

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
            <Text size="xs" weight="bold" className={styles.unsupportedText}>
              {taskCardViewModel.unsupported.message}
            </Text>
          </div>
        )}

        <div className={styles.textRow}>
          <div className={styles.textWrapper}>
            <Text
              size="md"
              weight="medium"
              className={
                taskCardViewModel.titleTone === "muted"
                  ? `${styles.title} ${styles.titleDisabled}`
                  : styles.title
              }
            >
              {taskCardViewModel.title}
            </Text>
          </div>
          {taskCardViewModel.actions.showDownload && (
            <IconButton
              label="Download"
              iconSrc={downloadIcon}
              iconWidth={18}
              iconHeight={18}
              className={styles.actionButton}
              iconClassName={styles.actionIcon}
            />
          )}
        </div>
      </div>
    </div>
  );
};
