import clsx from "clsx";
import * as styles from "@/shared/ui/primitives/icon/icon.css";

export type IconProps = {
  src: string;
  alt?: string;
  decorative?: boolean;
  size?: number;
  width?: number;
  height?: number;
  className?: string;
};

export const Icon = ({ src, alt, decorative, size, width, height, className }: IconProps) => {
  const isDecorative = decorative ?? alt === undefined;
  const resolvedWidth = width ?? size;
  const resolvedHeight = height ?? size;

  return (
    <img
      className={clsx(styles.icon, className)}
      src={src}
      width={resolvedWidth}
      height={resolvedHeight}
      alt={isDecorative ? "" : (alt ?? "")}
      aria-hidden={isDecorative}
    />
  );
};
