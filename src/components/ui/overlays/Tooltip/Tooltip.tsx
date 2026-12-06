import type { ReactNode } from "react";
import { useId } from "react";
import styles from "./TooltipStyles.module.css";

export interface TooltipProps {
  readonly content: string;
  readonly children: ReactNode;
  readonly position?: "top" | "bottom";
}

export function Tooltip({ content, children, position = "top" }: TooltipProps) {
  const tooltipId = useId();

  if (!content) {
    return <>{children}</>;
  }

  return (
    <span className={styles.wrapper} aria-describedby={tooltipId}>
      {children}
      <span
        id={tooltipId}
        role="tooltip"
        className={`${styles.bubble} ${position === "bottom" ? styles.bottom : styles.top}`}
      >
        {content}
      </span>
    </span>
  );
}
