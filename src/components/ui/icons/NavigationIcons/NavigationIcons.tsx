"use client";

import { forwardRef } from "react";
import {
  AnimatedIcon,
  type AnimatedIconHandle,
  type AnimatedIconProps,
} from "../AnimatedIcon";

export const OrbSparklesIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function OrbSparklesIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="sparkle"
      primary={
        <path d="M11 3.8C11.3 7.3 12.7 8.7 16.2 9C12.7 9.3 11.3 10.7 11 14.2C10.7 10.7 9.3 9.3 5.8 9C9.3 8.7 10.7 7.3 11 3.8Z" />
      }
      accent={
        <path d="M17.5 14.2C17.7 16 18.5 16.8 20.2 17C18.5 17.2 17.7 18 17.5 19.8C17.3 18 16.5 17.2 14.8 17C16.5 16.8 17.3 16 17.5 14.2Z" />
      }
      {...props}
    />
  );
});

export const DeckSlidesIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function DeckSlidesIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="pop"
        primary={
          <>
            <path d="M3.5 8.2C3.5 5.6 5 4.2 7.6 4.2H16.4C19 4.2 20.5 5.6 20.5 8.2V13.3C20.5 15.9 19 17.3 16.4 17.3H7.6C5 17.3 3.5 15.9 3.5 13.3V8.2Z" />
            <path d="M12 17.3V20.2M8.8 20.2H15.2" />
          </>
        }
        accent={<path d="M10.4 8.6L14.3 10.8L10.4 13V8.6Z" />}
        {...props}
      />
    );
  },
);

export const ArrowRightIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function ArrowRightIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="nudgeRight"
        primary={<path d="M4.8 12H18.6" />}
        accent={<path d="M13.6 6.8L19 12L13.6 17.2" />}
        {...props}
      />
    );
  },
);

export const ArrowLeftIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function ArrowLeftIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="nudgeLeft"
        primary={<path d="M19.2 12H5.4" />}
        accent={<path d="M10.4 6.8L5 12L10.4 17.2" />}
        {...props}
      />
    );
  },
);

export const ArrowUpSendIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function ArrowUpSendIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="nudgeUp"
      primary={<path d="M12 19V5.5" />}
      accent={<path d="M6.8 10.6L12 5.2L17.2 10.6" />}
      {...props}
    />
  );
});

export const ArrowUpRightIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function ArrowUpRightIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="nudgeDiag"
      primary={<path d="M6.8 17.2L17.2 6.8" />}
      accent={<path d="M9.5 6.5H17.5V14.5" />}
      {...props}
    />
  );
});

export const ChevronRightIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function ChevronRightIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="nudgeRight"
      primary={<path d="M9.2 6.5L14.8 12L9.2 17.5" />}
      {...props}
    />
  );
});

export const ChevronDownIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function ChevronDownIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="nudgeDown"
      primary={<path d="M6.5 9.2L12 14.8L17.5 9.2" />}
      {...props}
    />
  );
});
