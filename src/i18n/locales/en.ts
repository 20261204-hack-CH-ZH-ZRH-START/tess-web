import type { UiDictionary } from "@/i18n/types";

export const EN_DICTIONARY: UiDictionary = {
  locale: "en",
  localeLabel: "EN",
  brandTitle: "Tess — The Trusted Vaccine Navigator",
  brandTagline: "Vaccination guidance for Swiss pharmacies",
  demoPharmacistBadge:
    "Dr. sc. ETH Elena Vogt · Apotheke am Paradeplatz · Fictional Sandbox",
  oneClickDemoLogin: "1-Click Login with Demo Pharmacist Account",
  openWorkspaceCta: "Launch Pharmacy Workspace",
  openPitchDeckCta: "Interactive Pitch Deck",
  heroLeadQuestion:
    "How can Swiss pharmacists navigate vaccines, rules, and patient needs with trust?",
  heroSubtitle:
    "Under-30-second deterministic vaccination checks separating BAG Impfplan 2026 clinical schedules, all 26 cantonal pharmacy laws, and KLV Art. 12a insurance rules from 01.01.2027.",
  kpiCounterSpeed: "<30s Counter Verdict",
  kpiCantons: "26 Cantons · 208 T01 Rules",
  kpiCoreVaccines: "8 Core + 6 Bonus Vaccines",
  kpiZeroPii: "Patient records in persistent browser storage",
  loginTitle: "Pharmacist Counter Authentication",
  loginSubtitle:
    "Sign in with FPH Vaccination Certificate credentials or launch the zero-typing fictional sandbox session.",
  loginEmailLabel: "Pharmacy HIN / Institutional Email",
  loginFphLabel: "FPH Certificate ID (Impfen und Blutentnahme)",
  loginSubmit: "Enter Counter Session",
  nav: {
    counter: "Counter Assistant",
    booklet: "Booklet Reader & Relay",
    patient: "Patient Explainer",
    chat: "GenUI & Voice Chat",
    canvas: "Rule Canvas & Governance",
    deck: "Pitch Deck",
  },
  topBar: {
    cantonLabel: "Swiss Canton",
    unspecifiedCanton: "No canton selected",
    cantonTooltip: "Choose a canton for local pharmacy vaccination guidance.",
    clocksTooltip:
      "Three separated regulatory clocks: Data Pack Freeze, Evaluation Date, and KLV Reform",
    packClock: "Pack: 02.12.2026",
    evalClock: "Eval: 05.12.2026",
    klvClock: "KLV: 01.01.2027",
    themeDark: "Dark Mode (Obsidian)",
    themeLight: "Light Mode (Porcelain)",
    wipeRam: "Clear this session",
    wipeRamTooltip:
      "Clear patient data from this browser session. The cloud provider manages its own retention.",
    wipedBanner: "Patient data cleared from this browser session.",
  },
  vaccines: {
    influenza: "Influenza (Seasonal)",
    covid19: "COVID-19",
    fsme: "TBE / FSME (Tick-Borne Encephalitis)",
    zoster: "Herpes Zoster (Shingles — Subunit)",
    dtpa: "Diphtheria-Tetanus-Pertussis (± IPV Polio)",
    pneumococcal: "Pneumococcal (Conjugate PCV)",
    meningococcal: "Meningococcal (MenACWY / 4CMenB)",
    rsv: "RSV (Respiratory Syncytial Virus)",
    mmr: "Measles-Mumps-Rubella (MMR · Live)",
    hepb: "Hepatitis B",
    hepa: "Hepatitis A",
    hpv: "Human Papillomavirus (HPV)",
    varicella: "Varicella (Chickenpox · Live)",
    mpox: "Mpox (Orthopoxvirus)",
  },
  dueStatus: {
    up_to_date: "Up to date",
    booster_due: "Booster due",
    catch_up: "Catch-up needed",
    info_missing: "Information missing",
    not_recommended: "Not routinely recommended",
  },
  actionVerdict: {
    pharmacy_allowed: "Allowed in this pharmacy",
    doctor_needed: "A doctor is needed for this case",
    unknown_refer_source: "I don't know — verify official source",
  },
  okpStatus: {
    okp_franchise_exempt: "OKP Covered · Franchise-Exempt (10% Co-pay)",
    okp_medical_order_required:
      "OKP Requires Doctor Prescription (Art. 4a Abs. 1bis)",
    not_okp_self_pay: "Not OKP Reimbursed (Self-pay / Supplemental)",
    not_indicated: "No OKP Indication Active",
  },
  gates: {
    pregnant: "Pregnancy",
    pregnancyWeeks: "Gestational Week (SSW)",
    immunodeficiency: "Immunodeficiency / Autoimmune",
    unknownVaccinationStatus: "Unknown Status (No Record)",
    postExposure: "Post-Exposure Case",
    lessThan3PrimaryDt: "< 3 Primary dT Doses",
    chronicRiskGroup: "Chronic Cardiopulmonary / Metabolic Risk",
    tickExposure: "Tick Exposure (FSME)",
    infantContact: "Infant < 6m Close Contact",
    outOfScopeQuery: "Out-of-Pack / Conformal Abstain Test",
  },
  followUpPrompts: {
    maternal_dtpa_every_pregnancy:
      "Is the patient currently pregnant? (Triggers maternal dTpa >=13 SSW, RSV 32–36 SSW, and prescription gate)",
    rsv_60_74_chronic_risk:
      "Does this 60–74y patient have chronic cardiopulmonary, renal, or metabolic risk? (Unlocks D05 RSV recommendation)",
    seasonal_risk_indication:
      "Any chronic medical condition or healthcare exposure justifying seasonal Influenza / COVID-19?",
    pertussis_infant_cocooning:
      "Regular contact with infants under 6 months? (Shortens pertussis booster interval to 10 years)",
  },
  counter: {
    intakeTitle: "Patient Intake & KLV Art. 4a Abs. 1bis Safety Gates",
    dobLabel: "Date of Birth",
    sexLabel: "Biological Sex",
    allergyLabel: "Documented Allergy / Note",
    pregnancyWeeksLabel: "Gestational Weeks (13–40 SSW)",
    followUpTitle: "Outcome-Changing Follow-Up Questions",
    coreMatrixTitle: "8 Core Case Vaccines — Three-Axis Cited Verdicts",
    bonusMatrixTitle: "6 Extended Swiss Plan Vaccines (Bonus)",
    axisBag: "1 · BAG Clinical Plan (D01/D05)",
    axisCanton: "2 · Cantonal Law (T01)",
    axisOkp: "3 · KLV Art. 12a OKP (01.01.2027)",
    showCalculation: "Show calculation",
    hideCalculation: "Hide calculation",
    cantonalOverrideAlert:
      "Cantonal law prevails over pharmaSuisse (both cited)",
    noIpvAlert: "Polio (IPV) excluded in this canton — use dT/dTpa without IPV",
    followUpDosesOnlyAlert: "Follow-up doses only — Dose 1 requires a doctor",
    proofFormula: "Deterministic Rule Formula",
    proofSteps: "Calendar Arithmetic vs. 05.12.2026",
    proofVerbatim: "Official Source Citation & Excerpt",
    proofOfficialLinks: "Approved Verification Links (L01–L04)",
  },
  booklet: {
    title: "Paper Vaccination Booklet Reader & Booklet Relay",
    subtitle:
      "Select fictional booklets B1–B5 or scan/upload a photo. Every edit recalculates all 3 axes deterministically in <50ms.",
    uploadLabel: "Upload or Capture Booklet Photo",
    uploadHint:
      "Upload an image for cloud text recognition, then check the text against the original.",
    analyzingScan:
      "Extracting handwritten dates, vaccine lots, and confidence regions...",
    relayTitle: "Booklet Relay — Human-in-the-Loop Ambiguity Resolver",
    relaySubtitle:
      "Resolve recopied childhood entries, oral recall ('lt. Pat.'), or antigen subtype distinctions:",
    extractedTableTitle: "Human-Verified Vaccination History",
    addDoseRow: "+ Add Documented Dose",
    colDate: "Date (ISO)",
    colVaccine: "Neutral Antigen Class",
    colRawEvidence: "Booklet Sticker / Handwritten Evidence",
    colConfidence: "OCR Conf.",
    syncToCounter: "Open in Counter Assistant",
  },
  patient: {
    title: "Part A — Plain-Language Patient Explainer",
    subtitle:
      "Brand-neutral summary of due vaccinations, expected common reactions (BAG D01), next steps, and scannable QR handout.",
    qrTitle: "Take-Home Mobile QR Summary",
    qrCaption:
      "Scan with your phone. The summary is encoded directly in this QR code.",
    printButton: "Print / Save PDF Handout",
    dueNowSection: "Recommended Next Vaccinations",
    upToDateSection: "Documented & Currently Up to Date",
    sideEffectsLabel: "Common Expected Reactions (D01)",
    nextStepPharmacy: "Can be administered directly in this pharmacy",
    nextStepDoctor:
      "Please schedule with a physician (prescription / cantonal rule)",
    nonDiagnosticNotice:
      "Informational pharmacy counseling summary — not a medical diagnosis. Fictional training sandbox.",
  },
  chat: {
    title: "Vaccine questions",
    subtitle:
      "Ask about a vaccine. If you attach a booklet, review its text before sending your question.",
    inputPlaceholder: "Type your vaccine question",
    sendButton: "Send",
    exampleQuestion: "I’m 65. Can I get the shingles vaccine?",
    requestFailed: "Tess couldn’t get an answer. Please try again.",
    loadingAnswer: "Preparing your answer…",
    reviewRequired:
      "Confirm the text of each attachment or remove it before sending.",
    retry: "Try again",
    speakerLabels: "Speaker labels",
    steerButton: "Steer Active Stream",
    steeredBadge: "Session Steered Live",
    tracesHeader: "Inline Agent & Rule Engine Traces",
    triggerHint: "Triggers: @ context · / commands · $ vaccines & cantons",
    voiceStart: "Start Live Counter Voice",
    voiceStop: "End Voice Call",
    micMute: "Mute Mic",
    micUnmute: "Unmute Mic",
    simulateNoisyTurn:
      "Simulate Noisy Pharmacy Counter Turn (S0 + S1 + S2 Interference)",
    you: "You",
    speakerPharmacist: "S0 · Pharmacist",
    speakerPatient: "S1 · Patient",
    speakerInterference: "S2 · Background Suppressed",
  },
  canvas: {
    title: "Deterministic Rule DAG Canvas & OpenClaw Governance",
    subtitle:
      "Live execution topology from Booklet Vision OCR through T01 Cantonal Law, D01 Date Math, KLV 2027, and VerifierAI.",
    governanceTitle: "OpenClaw / NemoClaw Zero-Trust Sandbox Telemetry",
    companionTitle: "Tess Bioluminescent Clinical Telemetry Core",
    runVerifierAudit: "Run Full VerifierAI Pack Audit",
  },
  deckUi: {
    prevSlide: "Previous",
    nextSlide: "Next",
    fullscreenEnter: "Fullscreen (F)",
    fullscreenExit: "Exit Fullscreen",
    backToWorkspace: "Workspace",
    videoShowcaseTitle: "Tess End-to-End Pharmacy Counter Video Showcase",
    openVimeoExternal: "Watch on Vimeo (1253006983)",
  },
};
