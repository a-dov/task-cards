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

  const isDisabled = taskCardViewModel.titleTone === "muted";

  return (
    <div className={isDisabled ? `${styles.card} ${styles.cardDisabled}` : styles.card}>
      <div className={styles.imageWrapper}>
        <div className={styles.imageFrame}>
          {taskCardViewModel.preview.kind === "split" ? (
            <div className={styles.splitStack}>
              <img
                className={styles.splitStackImage}
                src={taskCardViewModel.preview.topImageUrl}
                alt={taskCardViewModel.title}
              />
              <img
                className={styles.splitStackImage}
                src={taskCardViewModel.preview.bottomImageUrl}
                alt={taskCardViewModel.title}
              />
            </div>
          ) : (
            <img
              className={styles.image}
              src={taskCardViewModel.preview.imageUrl}
              alt={taskCardViewModel.title}
            />
          )}
          {isDisabled && <div className={styles.imageDisabledOverlay} />}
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
          <Text size="sm" weight="medium" className={styles.title}>
            {taskCardViewModel.infoTitle}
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
  );
};
