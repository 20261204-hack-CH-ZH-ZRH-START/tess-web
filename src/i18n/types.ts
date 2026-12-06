import type {
  ActionVerdict,
  DueStatus,
  Locale,
  OkpCoverageStatus,
  RedFlagGates,
  VaccineId,
} from "@/domain/types";

export interface UiDictionary {
  readonly locale: Locale;
  readonly localeLabel: string;
  readonly brandTitle: string;
  readonly brandTagline: string;
  readonly demoPharmacistBadge: string;
  readonly oneClickDemoLogin: string;
  readonly openWorkspaceCta: string;
  readonly openPitchDeckCta: string;
  readonly heroLeadQuestion: string;
  readonly heroSubtitle: string;
  readonly kpiCounterSpeed: string;
  readonly kpiCantons: string;
  readonly kpiCoreVaccines: string;
  readonly kpiZeroPii: string;
  readonly loginTitle: string;
  readonly loginSubtitle: string;
  readonly loginEmailLabel: string;
  readonly loginFphLabel: string;
  readonly loginSubmit: string;
  readonly nav: {
    readonly counter: string;
    readonly booklet: string;
    readonly patient: string;
    readonly chat: string;
    readonly canvas: string;
    readonly deck: string;
  };
  readonly topBar: {
    readonly cantonLabel: string;
    readonly unspecifiedCanton: string;
    readonly cantonTooltip: string;
    readonly clocksTooltip: string;
    readonly packClock: string;
    readonly evalClock: string;
    readonly klvClock: string;
    readonly themeDark: string;
    readonly themeLight: string;
    readonly wipeRam: string;
    readonly wipeRamTooltip: string;
    readonly wipedBanner: string;
  };
  readonly vaccines: Readonly<Record<VaccineId, string>>;
  readonly dueStatus: Readonly<Record<DueStatus, string>>;
  readonly actionVerdict: Readonly<Record<ActionVerdict, string>>;
  readonly okpStatus: Readonly<Record<OkpCoverageStatus, string>>;
  readonly gates: Readonly<Record<keyof RedFlagGates, string>>;
  readonly followUpPrompts: Readonly<Record<string, string>>;
  readonly counter: {
    readonly intakeTitle: string;
    readonly dobLabel: string;
    readonly sexLabel: string;
    readonly allergyLabel: string;
    readonly pregnancyWeeksLabel: string;
    readonly followUpTitle: string;
    readonly coreMatrixTitle: string;
    readonly bonusMatrixTitle: string;
    readonly axisBag: string;
    readonly axisCanton: string;
    readonly axisOkp: string;
    readonly showCalculation: string;
    readonly hideCalculation: string;
    readonly cantonalOverrideAlert: string;
    readonly noIpvAlert: string;
    readonly followUpDosesOnlyAlert: string;
    readonly proofFormula: string;
    readonly proofSteps: string;
    readonly proofVerbatim: string;
    readonly proofOfficialLinks: string;
  };
  readonly booklet: {
    readonly title: string;
    readonly subtitle: string;
    readonly uploadLabel: string;
    readonly uploadHint: string;
    readonly analyzingScan: string;
    readonly relayTitle: string;
    readonly relaySubtitle: string;
    readonly extractedTableTitle: string;
    readonly addDoseRow: string;
    readonly colDate: string;
    readonly colVaccine: string;
    readonly colRawEvidence: string;
    readonly colConfidence: string;
    readonly syncToCounter: string;
  };
  readonly patient: {
    readonly title: string;
    readonly subtitle: string;
    readonly qrTitle: string;
    readonly qrCaption: string;
    readonly printButton: string;
    readonly dueNowSection: string;
    readonly upToDateSection: string;
    readonly sideEffectsLabel: string;
    readonly nextStepPharmacy: string;
    readonly nextStepDoctor: string;
    readonly nonDiagnosticNotice: string;
  };
  readonly chat: {
    readonly title: string;
    readonly subtitle: string;
    readonly inputPlaceholder: string;
    readonly sendButton: string;
    readonly exampleQuestion: string;
    readonly requestFailed: string;
    readonly loadingAnswer: string;
    readonly reviewRequired: string;
    readonly retry: string;
    readonly speakerLabels: string;
    readonly steerButton: string;
    readonly steeredBadge: string;
    readonly tracesHeader: string;
    readonly triggerHint: string;
    readonly voiceStart: string;
    readonly voiceStop: string;
    readonly micMute: string;
    readonly micUnmute: string;
    readonly simulateNoisyTurn: string;
    readonly you: string;
    readonly speakerPharmacist: string;
    readonly speakerPatient: string;
    readonly speakerInterference: string;
  };
  readonly canvas: {
    readonly title: string;
    readonly subtitle: string;
    readonly governanceTitle: string;
    readonly companionTitle: string;
    readonly runVerifierAudit: string;
  };
  readonly deckUi: {
    readonly prevSlide: string;
    readonly nextSlide: string;
    readonly fullscreenEnter: string;
    readonly fullscreenExit: string;
    readonly backToWorkspace: string;
    readonly videoShowcaseTitle: string;
    readonly openVimeoExternal: string;
  };
}
