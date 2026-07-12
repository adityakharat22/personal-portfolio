import { ReactNode } from "react";
import clsx from "clsx";

export default function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={clsx("tag-pill", className)}>{children}</span>;
}
