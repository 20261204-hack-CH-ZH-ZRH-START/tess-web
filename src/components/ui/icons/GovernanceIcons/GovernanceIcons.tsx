"use client";

import { forwardRef } from "react";
import {
  AnimatedIcon,
  type AnimatedIconHandle,
  type AnimatedIconProps,
} from "../AnimatedIcon";

export const RuleHexGraphIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function RuleHexGraphIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="pop"
      primary={
        <>
          <path d="M10.4 4.1C11.4 3.5 12.6 3.5 13.6 4.1L18.2 6.8C19.2 7.4 19.8 8.4 19.8 9.6V14.4C19.8 15.6 19.2 16.6 18.2 17.2L13.6 19.9C12.6 20.5 11.4 20.5 10.4 19.9L5.8 17.2C4.8 16.6 4.2 15.6 4.2 14.4V9.6C4.2 8.4 4.8 7.4 5.8 6.8L10.4 4.1Z" />
          <path d="M9.4 13.8L12 9.4L14.6 13.8H9.4Z" />
        </>
      }
      accent={
        <>
          <circle cx="12" cy="9.2" r="1.1" />
          <circle cx="9.2" cy="14" r="1.1" />
          <circle cx="14.8" cy="14" r="1.1" />
        </>
      }
      {...props}
    />
  );
});

export const ShieldGuardIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function ShieldGuardIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="pop"
      primary={
        <path d="M12 3.5C14.8 5.2 17.2 5.8 19.2 6.2C19.7 6.3 20 6.7 20 7.2V11.6C20 16.2 16.6 19.3 12.4 20.5C12.1 20.6 11.9 20.6 11.6 20.5C7.4 19.3 4 16.2 4 11.6V7.2C4 6.7 4.3 6.3 4.8 6.2C6.8 5.8 9.2 5.2 12 3.5Z" />
      }
      accent={<path d="M9.1 12.1L11.1 14.1L15.1 10.1" />}
      {...props}
    />
  );
});

export const CheckVerifiedIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function CheckVerifiedIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="pop"
      primary={
        <path d="M3.5 12C3.5 6.8 6.8 3.5 12 3.5C17.2 3.5 20.5 6.8 20.5 12C20.5 17.2 17.2 20.5 12 20.5C6.8 20.5 3.5 17.2 3.5 12Z" />
      }
      accent={<path d="M8.6 12.3L10.9 14.6L15.6 9.8" />}
      {...props}
    />
  );
});

export const AlertTriangleIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function AlertTriangleIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="shake"
      primary={
        <path d="M10.3 4.8C11.1 3.4 12.9 3.4 13.7 4.8L19.9 15.8C20.7 17.2 19.8 18.8 18.2 18.8H5.8C4.2 18.8 3.3 17.2 4.1 15.8L10.3 4.8Z" />
      }
      accent={<path d="M12 9.4V13.2M12 15.9H12.01" />}
      {...props}
    />
  );
});

export const InfoCircleIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function InfoCircleIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="pop"
        primary={
          <path d="M3.5 12C3.5 6.8 6.8 3.5 12 3.5C17.2 3.5 20.5 6.8 20.5 12C20.5 17.2 17.2 20.5 12 20.5C6.8 20.5 3.5 17.2 3.5 12Z" />
        }
        accent={<path d="M12 11.2V15.8M12 8.4H12.01" />}
        {...props}
      />
    );
  },
);

export const HelpQuestionIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function HelpQuestionIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="tilt"
      primary={
        <path d="M3.5 12C3.5 6.8 6.8 3.5 12 3.5C17.2 3.5 20.5 6.8 20.5 12C20.5 17.2 17.2 20.5 12 20.5C6.8 20.5 3.5 17.2 3.5 12Z" />
      }
      accent={
        <path d="M9.8 9.4C9.8 8.2 10.8 7.4 12.1 7.4C13.4 7.4 14.3 8.2 14.3 9.3C14.3 10.3 13.7 10.8 12.8 11.3C12.2 11.6 12 12.1 12 12.9M12 15.9H12.01" />
      }
      {...props}
    />
  );
});

export const SigmaCalcIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function SigmaCalcIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="pop"
        primary={
          <path d="M4.2 8.2C4.2 5.4 5.7 4 8.4 4H15.6C18.3 4 19.8 5.4 19.8 8.2V15.8C19.8 18.6 18.3 20 15.6 20H8.4C5.7 20 4.2 18.6 4.2 15.8V8.2Z" />
        }
        accent={<path d="M15.2 8.2H9.2L12.6 12L9.2 15.8H15.2" />}
        {...props}
      />
    );
  },
);
