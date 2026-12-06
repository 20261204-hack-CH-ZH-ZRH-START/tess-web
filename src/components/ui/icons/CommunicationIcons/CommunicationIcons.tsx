"use client";

import { forwardRef } from "react";
import {
  AnimatedIcon,
  type AnimatedIconHandle,
  type AnimatedIconProps,
} from "../AnimatedIcon";

export const CoPilotChatIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function CoPilotChatIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="pop"
      primary={
        <path d="M4 11.4C4 6.9 7.2 4 12 4C16.8 4 20 6.9 20 11.4C20 15.9 16.8 18.8 12 18.8C10.6 18.8 9.3 18.5 8.1 18L4.8 19.6L5.6 16.4C4.5 15 4 13.3 4 11.4Z" />
      }
      accent={<path d="M8.8 11.4V11.5M12 9.8V13M15.2 11.4V11.5" />}
      {...props}
    />
  );
});

export const VoiceMicIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function VoiceMicIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="wave"
        primary={
          <>
            <path d="M9 7.2C9 5.3 10.3 4 12 4C13.7 4 15 5.3 15 7.2V11.6C15 13.5 13.7 14.8 12 14.8C10.3 14.8 9 13.5 9 11.6V7.2Z" />
            <path d="M6.2 11.4C6.2 14.7 8.8 17.3 12 17.3C15.2 17.3 17.8 14.7 17.8 11.4M12 17.3V20.2M9.2 20.2H14.8" />
          </>
        }
        accent={<path d="M4 9.6V12.8M20 9.6V12.8" />}
        {...props}
      />
    );
  },
);

export const VoiceMicOffIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function VoiceMicOffIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="shake"
      primary={
        <>
          <path d="M9 7.2C9 5.3 10.3 4 12 4C13.7 4 15 5.3 15 7.2V10.4" />
          <path d="M6.3 11.5C6.3 14.7 8.8 17.2 12 17.2C13.4 17.2 14.7 16.7 15.7 15.9M12 17.2V20.2M9.2 20.2H14.8" />
        </>
      }
      accent={<path d="M4.2 4.2L19.8 19.8" />}
      {...props}
    />
  );
});

export const StopSessionIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function StopSessionIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="pop"
      primary={
        <path d="M3.5 12C3.5 6.8 6.8 3.5 12 3.5C17.2 3.5 20.5 6.8 20.5 12C20.5 17.2 17.2 20.5 12 20.5C6.8 20.5 3.5 17.2 3.5 12Z" />
      }
      accent={
        <path d="M9.2 10.4C9.2 9.5 9.5 9.2 10.4 9.2H13.6C14.5 9.2 14.8 9.5 14.8 10.4V13.6C14.8 14.5 14.5 14.8 13.6 14.8H10.4C9.5 14.8 9.2 14.5 9.2 13.6V10.4Z" />
      }
      {...props}
    />
  );
});

export const SpeakerWaveIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function SpeakerWaveIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="wave"
      primary={
        <path d="M4.2 10.2C4.2 9.3 4.8 8.8 5.7 8.8H8L12.1 5.5C12.9 4.9 13.8 5.3 13.8 6.4V17.6C13.8 18.7 12.9 19.1 12.1 18.5L8 15.2H5.7C4.8 15.2 4.2 14.7 4.2 13.8V10.2Z" />
      }
      accent={
        <path d="M16.6 9.3C17.6 10.8 17.6 13.2 16.6 14.7M19.2 7.2C20.9 10 20.9 14 19.2 16.8" />
      }
      {...props}
    />
  );
});

export const BoltSteerIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  function BoltSteerIcon(props, ref) {
    return (
      <AnimatedIcon
        ref={ref}
        motion="sparkle"
        primary={
          <path d="M13.2 3.6L5.8 13.1C5.3 13.7 5.7 14.5 6.5 14.5H11.5L10.8 20.4L18.2 10.9C18.7 10.3 18.3 9.5 17.5 9.5H12.5L13.2 3.6Z" />
        }
        accent={<path d="M18.6 4.8L19.8 3.6" />}
        {...props}
      />
    );
  },
);

export const TelemetryPulseIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function TelemetryPulseIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="wave"
      primary={
        <path d="M3.5 12H6.8L9.2 6.5L12.8 17.5L15.4 10.2L17.2 12H20.5" />
      }
      accent={<circle cx="12.8" cy="17.5" r="1" />}
      {...props}
    />
  );
});
