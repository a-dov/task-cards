import clsx from "clsx";
import { ButtonHTMLAttributes } from "react";
import { Icon } from "@/shared/ui/primitives/icon/Icon";
import * as styles from "@/shared/ui/primitives/iconButton/IconButton.css";

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "type"> & {
  label: string;
  iconSrc: string;
  iconSize?: number;
  iconWidth?: number;
  iconHeight?: number;
  iconClassName?: string;
};

export const IconButton = ({
  label,
  iconSrc,
  iconSize,
  iconWidth,
  iconHeight,
  iconClassName,
  className,
  ...buttonProps
}: IconButtonProps) => {
  return (
    <button
      type="button"
      aria-label={label}
      className={clsx(styles.button, className)}
      {...buttonProps}
    >
      <Icon
        src={iconSrc}
        decorative
        size={iconSize}
        width={iconWidth}
        height={iconHeight}
        className={iconClassName}
      />
    </button>
  );
};
