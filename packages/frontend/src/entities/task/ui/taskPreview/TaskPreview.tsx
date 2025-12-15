import { ReactNode } from "react";
import clsx from "clsx";
import { TaskPreviewModel } from "@/entities/task/model/taskPreviewModel";
import * as styles from "@/entities/task/ui/taskPreview/TaskPreview.css.ts";

export type TaskPreviewProps = {
  preview: TaskPreviewModel;
  alt: string;
  overlay?: ReactNode;
  size?: TaskPreviewSize;
};

export type TaskPreviewSize = "card" | "modal";

export const TaskPreview = ({ preview, alt, overlay, size = "card" }: TaskPreviewProps) => {
  return (
    <div className={clsx(styles.frame, styles.frameSize[size])}>
      {preview.kind === "single" && (
        <img className={styles.fullImage} src={preview.imageUrl} alt={alt} />
      )}

      {preview.kind === "split" && (
        <div className={clsx(styles.splitStack, styles.splitStackSize[size])}>
          <img
            className={clsx(styles.stackImage, styles.stackImageSize[size])}
            src={preview.topImageUrl}
            alt={alt}
          />
          <img
            className={clsx(styles.stackImage, styles.stackImageSize[size])}
            src={preview.bottomImageUrl}
            alt={alt}
          />
        </div>
      )}

      {preview.kind === "product" && (
        <img
          className={clsx(styles.stackImage, styles.stackImageSize[size])}
          src={preview.imageUrl}
          alt={alt}
        />
      )}

      {overlay}
    </div>
  );
};
