"use client";

import { forwardRef } from "react";
import {
  AnimatedIcon,
  type AnimatedIconHandle,
  type AnimatedIconProps,
} from "../AnimatedIcon";

export const PlusZoomIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function PlusZoomIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="pop"
        primary={<path d="M5.8 12H18.2" />}
        accent={<path d="M12 5.8V18.2" />}
        {...props}
      />
    );
  },
);

export const MinusZoomIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function MinusZoomIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="pop"
        primary={<path d="M5.8 12H18.2" />}
        {...props}
      />
    );
  },
);

export const RotateCcwResetIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function RotateCcwResetIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="spinCcw"
      primary={
        <path d="M5.2 9.4C6.3 6.2 9.3 4.2 12.8 4.4C16.9 4.7 20 8.1 19.8 12.3C19.6 16.5 16.1 19.7 11.9 19.6C8.6 19.5 5.9 17.5 4.8 14.6" />
      }
      accent={<path d="M4.6 5.6V9.8H8.8" />}
      {...props}
    />
  );
});

export const RotateCwIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function RotateCwIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="spin"
        primary={
          <path d="M18.8 9.4C17.7 6.2 14.7 4.2 11.2 4.4C7.1 4.7 4 8.1 4.2 12.3C4.4 16.5 7.9 19.7 12.1 19.6C15.4 19.5 18.1 17.5 19.2 14.6" />
        }
        accent={<path d="M19.4 5.6V9.8H15.2" />}
        {...props}
      />
    );
  },
);

export const GearTraceIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function GearTraceIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="spin"
        primary={<circle cx="12" cy="12" r="3" />}
        accent={
          <path d="M12 3.8V5.6M12 18.4V20.2M3.8 12H5.6M18.4 12H20.2M6.2 6.2L7.5 7.5M16.5 16.5L17.8 17.8M17.8 6.2L16.5 7.5M7.5 16.5L6.2 17.8" />
        }
        {...props}
      />
    );
  },
);

export const SpinnerOrbitIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function SpinnerOrbitIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="spinLoop"
      primary={
        <circle cx="12" cy="12" r="7.5" strokeDasharray="3 3" opacity="0.45" />
      }
      accent={<path d="M12 4.5C16.1 4.5 19.5 7.9 19.5 12" />}
      {...props}
    />
  );
});
