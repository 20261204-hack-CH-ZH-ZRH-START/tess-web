"use client";

import { forwardRef } from "react";
import {
  AnimatedIcon,
  type AnimatedIconHandle,
  type AnimatedIconProps,
} from "../AnimatedIcon";

export const SunLightIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function SunLightIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="spin"
        primary={<circle cx="12" cy="12" r="3.8" />}
        accent={
          <path d="M12 3.5V5.2M12 18.8V20.5M3.5 12H5.2M18.8 12H20.5M6 6L7.2 7.2M16.8 16.8L18 18M18 6L16.8 7.2M7.2 16.8L6 18" />
        }
        {...props}
      />
    );
  },
);

export const MoonDarkIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function MoonDarkIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="tilt"
        primary={
          <path d="M18.8 14.6C17.7 15.1 16.5 15.3 15.2 15.3C10.6 15.3 7.2 11.9 7.2 7.3C7.2 6 7.5 4.8 8.1 3.8C5.4 4.9 3.6 7.7 3.6 11.1C3.6 15.9 7.4 19.6 12.2 19.6C15.4 19.6 18 17.6 18.8 14.6Z" />
        }
        accent={<path d="M16.8 5.2V7.6M15.6 6.4H18" />}
        {...props}
      />
    );
  },
);

export const WipeRamIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function WipeRamIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="shake"
        primary={
          <path d="M9.4 5.5H16.5C18.8 5.5 20.2 6.9 20.2 9.2V14.8C20.2 17.1 18.8 18.5 16.5 18.5H9.4C8.3 18.5 7.4 18 6.7 17.1L3.9 13.3C3.3 12.5 3.3 11.5 3.9 10.7L6.7 6.9C7.4 6 8.3 5.5 9.4 5.5Z" />
        }
        accent={<path d="M11.2 9.8L15.6 14.2M15.6 9.8L11.2 14.2" />}
        {...props}
      />
    );
  },
);

export const PrinterSheetIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function PrinterSheetIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="nudgeDown"
      primary={
        <>
          <path d="M7.5 8V5.6C7.5 4.5 8.3 3.8 9.4 3.8H14.6C15.7 3.8 16.5 4.5 16.5 5.6V8" />
          <path d="M4 11.2C4 9.1 5.3 8 7.4 8H16.6C18.7 8 20 9.1 20 11.2V14.4C20 16.1 19 17 17.3 17H16.5M7.5 17H6.7C5 17 4 16.1 4 14.4V11.2Z" />
        </>
      }
      accent={
        <path d="M7.5 14H16.5V18.6C16.5 19.6 15.8 20.2 14.8 20.2H9.2C8.2 20.2 7.5 19.6 7.5 18.6V14Z" />
      }
      {...props}
    />
  );
});

export const CloseCrossIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function CloseCrossIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="pop"
        primary={<path d="M7.2 7.2L16.8 16.8" />}
        accent={<path d="M16.8 7.2L7.2 16.8" />}
        {...props}
      />
    );
  },
);

export const FullscreenExpandIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function FullscreenExpandIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="expand"
      primary={
        <path d="M4.5 9.2V6.4C4.5 5.2 5.2 4.5 6.4 4.5H9.2M19.5 14.8V17.6C19.5 18.8 18.8 19.5 17.6 19.5H14.8" />
      }
      accent={
        <path d="M14.8 4.5H17.6C18.8 4.5 19.5 5.2 19.5 6.4V9.2M9.2 19.5H6.4C5.2 19.5 4.5 18.8 4.5 17.6V14.8" />
      }
      {...props}
    />
  );
});

export const PlayReelIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function PlayReelIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="pop"
        primary={
          <path d="M3.5 12C3.5 6.8 6.8 3.5 12 3.5C17.2 3.5 20.5 6.8 20.5 12C20.5 17.2 17.2 20.5 12 20.5C6.8 20.5 3.5 17.2 3.5 12Z" />
        }
        accent={<path d="M10.4 9.1L15.1 12L10.4 14.9V9.1Z" />}
        {...props}
      />
    );
  },
);
