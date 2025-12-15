import React, { PropsWithChildren } from "react";
import { row } from "@/shared/ui/primitives/row/row.css.ts";
import clsx from "clsx";

export type RowProps = PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>;

export const Row = React.forwardRef<HTMLDivElement, RowProps>(({ className, ...rest }, ref) => {
  return <div ref={ref} className={clsx(row, className)} {...rest} />;
});
