"use client";

import type { ReactNode } from "react";
import { Tooltip } from "@/components/ui/overlays/Tooltip";
import styles from "./StatusBadgeStyles.module.css";

export type BadgeTone =
  | "mint"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral";

export interface StatusBadgeProps {
  readonly tone?: BadgeTone;
  readonly tooltip?: string;
  readonly dot?: boolean;
  readonly mono?: boolean;
  readonly children: ReactNode;
}

export function StatusBadge({
  tone = "neutral",
  tooltip,
  dot = true,
  mono = false,
  children,
}: StatusBadgeProps) {
  const pill = (
    <span
      className={`${styles.badge} ${styles[tone]} ${mono ? styles.mono : ""}`}
    >
      {dot && <span className={styles.dot} aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );

  return tooltip ? <Tooltip content={tooltip}>{pill}</Tooltip> : pill;
}
