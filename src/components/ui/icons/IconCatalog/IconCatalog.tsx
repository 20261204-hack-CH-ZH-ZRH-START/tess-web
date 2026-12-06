"use client";

import { forwardRef } from "react";
import type { AnimatedIconHandle, AnimatedIconProps } from "../AnimatedIcon";
import {
  GearTraceIcon,
  MinusZoomIcon,
  PlusZoomIcon,
  RotateCcwResetIcon,
  RotateCwIcon,
  SpinnerOrbitIcon,
} from "../CanvasViewportIcons";
import {
  BookletRelaySwapIcon,
  BookletScanIcon,
  CameraCaptureIcon,
  CounterCrossIcon,
  DoctorStethoscopeIcon,
  DoseEditPenIcon,
  PatientHandoutIcon,
  SyringeVaccineIcon,
} from "../ClinicalIcons";
import {
  BoltSteerIcon,
  CoPilotChatIcon,
  SpeakerWaveIcon,
  StopSessionIcon,
  TelemetryPulseIcon,
  VoiceMicIcon,
  VoiceMicOffIcon,
} from "../CommunicationIcons";
import {
  AlertTriangleIcon,
  CheckVerifiedIcon,
  HelpQuestionIcon,
  InfoCircleIcon,
  RuleHexGraphIcon,
  ShieldGuardIcon,
  SigmaCalcIcon,
} from "../GovernanceIcons";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ArrowUpSendIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  DeckSlidesIcon,
  OrbSparklesIcon,
} from "../NavigationIcons";
import {
  CloseCrossIcon,
  FullscreenExpandIcon,
  MoonDarkIcon,
  PlayReelIcon,
  PrinterSheetIcon,
  SunLightIcon,
  WipeRamIcon,
} from "../UtilityIcons";

export const TESS_ICON_REGISTRY = {
  "counter-cross": CounterCrossIcon,
  "syringe-vaccine": SyringeVaccineIcon,
  "booklet-scan": BookletScanIcon,
  "booklet-relay": BookletRelaySwapIcon,
  "dose-edit": DoseEditPenIcon,
  "camera-capture": CameraCaptureIcon,
  "patient-handout": PatientHandoutIcon,
  "doctor-stethoscope": DoctorStethoscopeIcon,
  "orb-sparkles": OrbSparklesIcon,
  "deck-slides": DeckSlidesIcon,
  "arrow-right": ArrowRightIcon,
  "arrow-left": ArrowLeftIcon,
  "arrow-up-send": ArrowUpSendIcon,
  "arrow-up-right": ArrowUpRightIcon,
  "chevron-right": ChevronRightIcon,
  "chevron-down": ChevronDownIcon,
  "copilot-chat": CoPilotChatIcon,
  "voice-mic": VoiceMicIcon,
  "voice-mic-off": VoiceMicOffIcon,
  "stop-session": StopSessionIcon,
  "speaker-wave": SpeakerWaveIcon,
  "bolt-steer": BoltSteerIcon,
  "telemetry-pulse": TelemetryPulseIcon,
  "rule-hex-graph": RuleHexGraphIcon,
  "shield-guard": ShieldGuardIcon,
  "check-verified": CheckVerifiedIcon,
  "alert-triangle": AlertTriangleIcon,
  "info-circle": InfoCircleIcon,
  "help-question": HelpQuestionIcon,
  "sigma-calc": SigmaCalcIcon,
  "sun-light": SunLightIcon,
  "moon-dark": MoonDarkIcon,
  "wipe-ram": WipeRamIcon,
  "printer-sheet": PrinterSheetIcon,
  "close-cross": CloseCrossIcon,
  "fullscreen-expand": FullscreenExpandIcon,
  "play-reel": PlayReelIcon,
  "plus-zoom": PlusZoomIcon,
  "minus-zoom": MinusZoomIcon,
  "rotate-ccw": RotateCcwResetIcon,
  "rotate-cw": RotateCwIcon,
  "gear-trace": GearTraceIcon,
  "spinner-orbit": SpinnerOrbitIcon,
} as const;

export type TessIconName = keyof typeof TESS_ICON_REGISTRY;

export interface TessIconCatalogEntry {
  readonly name: TessIconName;
  readonly label: string;
  readonly domain:
    | "clinical"
    | "navigation"
    | "communication"
    | "governance"
    | "utility"
    | "canvas";
}

export const TESS_ICON_CATALOG: readonly TessIconCatalogEntry[] = [
  { name: "counter-cross", label: "Counter Triage", domain: "clinical" },
  { name: "syringe-vaccine", label: "Vaccine Syringe", domain: "clinical" },
  { name: "booklet-scan", label: "Booklet Scan", domain: "clinical" },
  { name: "booklet-relay", label: "Booklet Relay", domain: "clinical" },
  { name: "dose-edit", label: "Dose Edit", domain: "clinical" },
  { name: "camera-capture", label: "Camera Capture", domain: "clinical" },
  { name: "patient-handout", label: "Patient Handout", domain: "clinical" },
  { name: "doctor-stethoscope", label: "Doctor Gate", domain: "clinical" },
  { name: "orb-sparkles", label: "Tess AI Orb", domain: "navigation" },
  { name: "deck-slides", label: "Pitch Deck", domain: "navigation" },
  { name: "arrow-right", label: "Forward", domain: "navigation" },
  { name: "arrow-left", label: "Back", domain: "navigation" },
  { name: "arrow-up-send", label: "Dispatch", domain: "navigation" },
  { name: "arrow-up-right", label: "External Source", domain: "navigation" },
  { name: "chevron-right", label: "Expand Row", domain: "navigation" },
  { name: "chevron-down", label: "Collapse Row", domain: "navigation" },
  { name: "copilot-chat", label: "GenUI Co-Pilot", domain: "communication" },
  { name: "voice-mic", label: "Live Mic", domain: "communication" },
  { name: "voice-mic-off", label: "Mic Muted", domain: "communication" },
  { name: "stop-session", label: "Stop Session", domain: "communication" },
  { name: "speaker-wave", label: "Diarized Audio", domain: "communication" },
  { name: "bolt-steer", label: "Live Steer", domain: "communication" },
  { name: "telemetry-pulse", label: "Pace Telemetry", domain: "communication" },
  { name: "rule-hex-graph", label: "Rule Graph", domain: "governance" },
  { name: "shield-guard", label: "Guardrail Shield", domain: "governance" },
  { name: "check-verified", label: "Verified Check", domain: "governance" },
  { name: "alert-triangle", label: "Statutory Alert", domain: "governance" },
  { name: "info-circle", label: "Clinical Note", domain: "governance" },
  { name: "help-question", label: "Follow-Up Gate", domain: "governance" },
  { name: "sigma-calc", label: "Date Calculation", domain: "governance" },
  { name: "sun-light", label: "Porcelain Light", domain: "utility" },
  { name: "moon-dark", label: "Obsidian Dark", domain: "utility" },
  { name: "wipe-ram", label: "Wipe RAM", domain: "utility" },
  { name: "printer-sheet", label: "Print Handout", domain: "utility" },
  { name: "close-cross", label: "Close", domain: "utility" },
  { name: "fullscreen-expand", label: "Fullscreen", domain: "utility" },
  { name: "play-reel", label: "Play Showcase", domain: "utility" },
  { name: "plus-zoom", label: "Zoom In", domain: "canvas" },
  { name: "minus-zoom", label: "Zoom Out", domain: "canvas" },
  { name: "rotate-ccw", label: "Orbit Left / Reset", domain: "canvas" },
  { name: "rotate-cw", label: "Orbit Right", domain: "canvas" },
  { name: "gear-trace", label: "Tool Step", domain: "canvas" },
  { name: "spinner-orbit", label: "Running Trace", domain: "canvas" },
];

export interface TessIconProps extends AnimatedIconProps {
  readonly name: TessIconName;
}

export const TessIcon = forwardRef<AnimatedIconHandle, TessIconProps>(
  function TessIcon({ name, ...rest }, ref) {
    const Component = TESS_ICON_REGISTRY[name];
    return <Component ref={ref} {...rest} />;
  },
);
