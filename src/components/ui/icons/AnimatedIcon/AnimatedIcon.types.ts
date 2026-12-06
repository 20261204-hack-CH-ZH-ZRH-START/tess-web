import type { ReactNode, SVGProps } from "react";

export type IconSizeToken = "xs" | "sm" | "md" | "lg" | "xl";

export type IconMotionPreset =
  | "pop"
  | "pulse"
  | "scan"
  | "wave"
  | "spin"
  | "spinCcw"
  | "spinLoop"
  | "tilt"
  | "shake"
  | "sparkle"
  | "nudgeRight"
  | "nudgeLeft"
  | "nudgeUp"
  | "nudgeDown"
  | "nudgeDiag"
  | "expand";

export interface AnimatedIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

export interface AnimatedIconProps
  extends Omit<SVGProps<SVGSVGElement>, "children"> {
  size?: IconSizeToken;
  strokeWidth?: number;
  isAnimated?: boolean;
  active?: boolean;
  title?: string;
}

export interface AnimatedSvgShellProps extends AnimatedIconProps {
  motion?: IconMotionPreset;
  primary: ReactNode;
  accent?: ReactNode;
}
