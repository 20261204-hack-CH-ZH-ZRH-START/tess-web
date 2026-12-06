"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Tooltip } from "@/components/ui/overlays/Tooltip";
import styles from "./GlassButtonStyles.module.css";

export interface GlassButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: "primary" | "secondary" | "ghost" | "danger";
  readonly size?: "sm" | "md" | "lg";
  readonly tooltip?: string;
  readonly active?: boolean;
  readonly children: ReactNode;
}

export function GlassButton({
  variant = "secondary",
  size = "md",
  tooltip,
  active = false,
  className,
  type = "button",
  children,
  ...rest
}: GlassButtonProps) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    active ? styles.active : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const btn = (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );

  return tooltip ? <Tooltip content={tooltip}>{btn}</Tooltip> : btn;
}
