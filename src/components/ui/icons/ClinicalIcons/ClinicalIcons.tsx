"use client";

import { forwardRef } from "react";
import {
  AnimatedIcon,
  type AnimatedIconHandle,
  type AnimatedIconProps,
} from "../AnimatedIcon";

export const CounterCrossIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function CounterCrossIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="pop"
      primary={
        <path d="M3.5 12C3.5 6.8 6.8 3.5 12 3.5C17.2 3.5 20.5 6.8 20.5 12C20.5 17.2 17.2 20.5 12 20.5C6.8 20.5 3.5 17.2 3.5 12Z" />
      }
      accent={<path d="M12 8.25V15.75M8.25 12H15.75" />}
      {...props}
    />
  );
});

export const SyringeVaccineIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function SyringeVaccineIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="nudgeDiag"
      primary={
        <>
          <path d="M6.5 14.2L14.2 6.5C14.9 5.8 16 5.8 16.7 6.5L17.5 7.3C18.2 8 18.2 9.1 17.5 9.8L9.8 17.5C9.1 18.2 8 18.2 7.3 17.5L6.5 16.7C5.8 16 5.8 14.9 6.5 14.2Z" />
          <path d="M10.2 10.5L11.8 12.1M12.4 8.3L14 9.9M7.2 16.8L4 20" />
        </>
      }
      accent={<path d="M16.9 7.1L19.6 4.4M18.2 3.2L20.8 5.8" />}
      {...props}
    />
  );
});

export const BookletScanIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function BookletScanIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="scan"
      primary={
        <>
          <path d="M5.5 7.5C5.5 4.9 7.1 3.5 9.8 3.5H15.2C17.9 3.5 19.5 4.9 19.5 7.5V16.5C19.5 19.1 17.9 20.5 15.2 20.5H9.8C7.1 20.5 5.5 19.1 5.5 16.5V7.5Z" />
          <path d="M8.5 3.8V20.2M13.5 8.5V11.5M12 10H15" />
        </>
      }
      accent={<path d="M3.5 14.8H20.5" />}
      {...props}
    />
  );
});

export const BookletRelaySwapIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function BookletRelaySwapIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="tilt"
      primary={
        <>
          <path d="M4.5 9H18.5C19.4 9 19.8 8.3 19.2 7.7L16.2 4.8" />
          <path d="M19.5 15H5.5C4.6 15 4.2 15.7 4.8 16.3L7.8 19.2" />
        </>
      }
      accent={<circle cx="12" cy="12" r="1.6" />}
      {...props}
    />
  );
});

export const DoseEditPenIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function DoseEditPenIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="nudgeDiag"
      primary={
        <path d="M11 4H8.5C5.5 4 4 5.5 4 8.5V15.5C4 18.5 5.5 20 8.5 20H15.5C18.5 20 20 18.5 20 15.5V13" />
      }
      accent={
        <path d="M15.8 4.4C16.6 3.6 17.9 3.6 18.7 4.4L19.6 5.3C20.4 6.1 20.4 7.4 19.6 8.2L12.6 15.2L9.2 15.8L9.8 12.4L15.8 4.4Z" />
      }
      {...props}
    />
  );
});

export const CameraCaptureIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function CameraCaptureIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="pop"
      primary={
        <path d="M3.5 10.8C3.5 8.3 5 7 7.5 7H8.3C8.9 7 9.4 6.6 9.7 6L10.3 4.9C10.7 4.2 11.3 3.8 12.1 3.8H13.9C14.7 3.8 15.3 4.2 15.7 4.9L16.3 6C16.6 6.6 17.1 7 17.7 7H18C19.6 7 20.5 8.3 20.5 10.8V15.8C20.5 18.5 19 20 16.3 20H7.7C5 20 3.5 18.5 3.5 15.8V10.8Z" />
      }
      accent={
        <>
          <circle cx="12" cy="13.2" r="3.2" />
          <path d="M17.2 10.2H17.21" />
        </>
      }
      {...props}
    />
  );
});

export const PatientHandoutIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function PatientHandoutIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="pop"
      primary={
        <>
          <path d="M5 8C5 5 6.7 3.5 9.6 3.5H14.4C17.3 3.5 19 5 19 8V16C19 19 17.3 20.5 14.4 20.5H9.6C6.7 20.5 5 19 5 16V8Z" />
          <path d="M8.8 15.8H15.2" />
        </>
      }
      accent={
        <path d="M12 12.6C12 12.6 9.3 10.9 9.3 9.1C9.3 8.1 10.1 7.4 11 7.4C11.5 7.4 11.8 7.7 12 8.1C12.2 7.7 12.5 7.4 13 7.4C13.9 7.4 14.7 8.1 14.7 9.1C14.7 10.9 12 12.6 12 12.6Z" />
      }
      {...props}
    />
  );
});

export const DoctorStethoscopeIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function DoctorStethoscopeIcon(props, ref) {
  return (
    <AnimatedIcon
      ref={ref}
      motion="pulse"
      primary={
        <>
          <path d="M6 4.5V9.2C6 12.1 8.1 14.2 11 14.2C13.9 14.2 16 12.1 16 9.2V4.5" />
          <path d="M4.8 4.5H7.2M14.8 4.5H17.2" />
          <path d="M11 14.2V16.8C11 18.8 12.6 20.2 14.6 20.2C16.6 20.2 18.2 18.8 18.2 16.8V14.8" />
        </>
      }
      accent={<circle cx="18.2" cy="13" r="1.8" />}
      {...props}
    />
  );
});
