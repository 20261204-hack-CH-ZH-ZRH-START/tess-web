"use client";

import {
  forwardRef,
  type ReactNode,
  type SVGProps,
  useId,
  useImperativeHandle,
  useState,
} from "react";
import type {
  AnimatedIconHandle,
  AnimatedSvgShellProps,
  IconMotionPreset,
  IconSizeToken,
} from "./AnimatedIcon.types";
import motionStyles from "./AnimatedIconMotion.module.css";
import styles from "./AnimatedIconStyles.module.css";

const SIZE_CLASS_MAP: Record<IconSizeToken, string> = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
};

function joinClasses(...parts: Array<string | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

interface InternalSvgFrameProps extends SVGProps<SVGSVGElement> {
  strokeWidth: number;
  isAnimated: boolean;
  isAnimating: boolean;
  motion: IconMotionPreset;
  sharedClass: string;
  layers: ReactNode;
}

function LabeledSvgFrame({
  titleText,
  titleId,
  strokeWidth,
  isAnimated,
  isAnimating,
  motion,
  sharedClass,
  layers,
  ...rest
}: InternalSvgFrameProps & { titleText: string; titleId: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      role="img"
      aria-labelledby={titleId}
      data-animated={isAnimated ? "true" : "false"}
      data-animating={isAnimating ? "true" : "false"}
      data-motion={motion}
      className={sharedClass}
      {...rest}
    >
      <title id={titleId}>{titleText}</title>
      {layers}
    </svg>
  );
}

function DecorativeSvgFrame({
  strokeWidth,
  isAnimated,
  isAnimating,
  motion,
  sharedClass,
  layers,
  ...rest
}: InternalSvgFrameProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      aria-hidden="true"
      data-animated={isAnimated ? "true" : "false"}
      data-animating={isAnimating ? "true" : "false"}
      data-motion={motion}
      className={sharedClass}
      {...rest}
    >
      {layers}
    </svg>
  );
}

export const AnimatedIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedSvgShellProps
>(function AnimatedIcon(
  {
    size = "md",
    strokeWidth = 1.5,
    isAnimated = true,
    active = false,
    motion = "pop",
    title,
    primary,
    accent,
    className,
    ...rest
  },
  ref,
) {
  const titleId = useId();
  const [manualAnimating, setManualAnimating] = useState(false);

  useImperativeHandle(
    ref,
    () => ({
      startAnimation: () => setManualAnimating(true),
      stopAnimation: () => setManualAnimating(false),
    }),
    [],
  );

  const isAnimating = isAnimated && (active || manualAnimating);
  const sharedClass = joinClasses(
    styles.iconRoot,
    motionStyles.motionHost,
    SIZE_CLASS_MAP[size],
    className,
  );
  const layers = (
    <>
      <g
        data-layer="primary"
        className={joinClasses(styles.primaryLayer, motionStyles.motionPrimary)}
      >
        {primary}
      </g>
      {accent ? (
        <g
          data-layer="accent"
          className={joinClasses(styles.accentLayer, motionStyles.motionAccent)}
        >
          {accent}
        </g>
      ) : null}
    </>
  );

  if (title) {
    return (
      <LabeledSvgFrame
        titleText={title}
        titleId={titleId}
        strokeWidth={strokeWidth}
        isAnimated={isAnimated}
        isAnimating={isAnimating}
        motion={motion}
        sharedClass={sharedClass}
        layers={layers}
        {...rest}
      />
    );
  }

  return (
    <DecorativeSvgFrame
      strokeWidth={strokeWidth}
      isAnimated={isAnimated}
      isAnimating={isAnimating}
      motion={motion}
      sharedClass={sharedClass}
      layers={layers}
      {...rest}
    />
  );
});
