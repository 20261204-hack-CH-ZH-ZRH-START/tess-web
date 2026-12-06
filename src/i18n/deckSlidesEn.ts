import type { PitchSlideSpec } from "@/i18n/deckSlides";

export const BASE_SLIDES_EN: readonly PitchSlideSpec[] = [
  {
    number: 1,
    id: "title",
    kicker: "START Hack League Zurich 2026 · GSK Pharmacy Case",
    title:
      "Tess — How Can Pharmacists Navigate Vaccines, Rules & Patient Needs With Trust?",
    subtitle:
      "Under-30-second Swiss pharmacy vaccination co-pilot uniting deterministic clinical math, 26 cantonal laws, and KLV Art. 12a 2027.",
    metricValue: "< 30s",
    metricLabel: "Cited Counter Decision Across 26 Cantons",
    bullets: [
      "Three separated axes: BAG Impfplan 2026 · T01 Cantonal Law · KLV Art. 12a OKP Insurance",
      "Users review the text from their booklet photos before including it with a question",
      "5-language parity (DE, FR, IT, EN, ES) with strict brand neutrality",
    ],
    visualKind: "hero",
  },
  {
    number: 2,
    id: "reform",
    kicker: "01.01.2027 Regulatory Inflection Point",
    title: "The Swiss KLV Art. 12a Reform Doubles Counter Complexity Overnight",
    subtitle:
      "From 1 January 2027, pharmacists vaccinate 16+ insured patients at OKP cost without a prescription — unless a cantonal or Art. 4a Abs. 1bis gate intervenes.",
    metricValue: "208",
    metricLabel: "Canton × Vaccine Rules Verified (02.12.2026 Freeze)",
    bullets: [
      "Franchise-exempt OKP billing since 2026, extended to prescription-free pharmacy delivery in 2027",
      "Cantonal lists still govern authorization (Art. 24 para. 3 HMG): you cannot bill what the canton forbids",
      "Paper vaccination booklets mix stickers, handwritten French/German notes, and recopied 1970s entries",
    ],
    visualKind: "reform",
  },
  {
    number: 3,
    id: "solution",
    kicker: "Unified 3-Part Counter Workflow",
    title:
      "One Workspace Connecting Counter Verdict, Booklet Relay & Patient Explainer",
    subtitle:
      "Designed for busy pharmacy counters on desktop or tablet with zero scrolling required for core decisions.",
    metricValue: "3-in-1",
    metricLabel: "Counter Core + Part B Booklet + Part A Handout",
    bullets: [
      "Core Counter Assistant: intake, red-flag gates, outcome-ranked follow-ups, and 3-axis matrix",
      "Part B Booklet Reader & Relay: B1–B5 scans with bounding boxes + human-in-the-loop ambiguity cards",
      "Part A Patient Explainer: plain-language handout, D01 reactions, and scannable SVG QR code",
    ],
    visualKind: "solution",
  },
  {
    number: 4,
    id: "deterministic",
    kicker: "Zero LLM Hallucination on Clinical Rules",
    title: "LLMs Parse & Explain — Only Verified Deterministic Code Decides",
    subtitle:
      "Every date interval, age-at-previous-dose threshold, and cantonal permission is computed by pure audited TypeScript/Rust logic.",
    metricValue: "0%",
    metricLabel: "Rule Hallucination Tolerance",
    bullets: [
      "Exact age-at-previous-dose logic: dTpa at age 25–64y -> +20y (B1 Meier 2037 vs B4 Furrer 2026 overdue)",
      "Subtype precision: Pneumovax 23 (PPV23) != conjugate PCV -> flags +12m PCV catch-up on B3 Zbinden",
      "Three distinct clocks enforced: Pack 02.12.2026 · Eval 05.12.2026 · KLV 01.01.2027",
    ],
    visualKind: "deterministic",
  },
  {
    number: 5,
    id: "cantons",
    kicker: "26-Canton Divergence Matrix",
    title:
      "When Cantonal Law & pharmaSuisse Disagree, Cantonal Law Prevails — Both Cited",
    subtitle:
      "Switching cantons recalculates pharmacy authority in <5ms while preserving clinical truth.",
    metricValue: "8",
    metricLabel: "Explicit NE Overrides + FR/VD/GR Nuances",
    bullets: [
      "Neuchâtel (NE): Pneumococcal & Meningococcal Not in cantonal list (Arrêté 05.09.2023 prevails over pharmaSuisse); Zoster min age 65",
      "Fribourg (FR) & Vaud (VD): Polio (IPV) excluded — warns against dTpa-IPV combinations",
      "Graubünden (GR) & Vaud (VD): 'Follow-up doses only' enforced when Dose 1 was not given by a doctor",
    ],
    visualKind: "cantons",
  },
  {
    number: 6,
    id: "booklets",
    kicker: "Part B — Paper Booklet Intelligence",
    title: "Booklet Reader & Booklet Relay Across Fictional Cases B1–B5",
    subtitle:
      "Each uploaded booklet image has an editable transcription. Compare it with the original and confirm the text before asking a question.",
    metricValue: "5 / 5",
    metricLabel: "Fictional Booklets Verified End-to-End",
    bullets: [
      "B1 Laura Meier (ZH, 34f): FSME +10y overdue by 16d; dTpa 2017 at 25y -> +20y OK until 2037",
      "B2 Rochat (NE, 67m) & B3 Zbinden (BE, 78f): '1977 recopié', '1968 lt. Pat.', PPV23 != PCV, RSV >=75y self-pay",
      "B4 Furrer (VS, 45m) & B5 Morand (VD, 19f): 2/3 FSME continuation + Bexsero 2/2 doctor referral in VD",
    ],
    visualKind: "booklets",
  },
  {
    number: 7,
    id: "conformal",
    kicker: "Transparent Math & Safe Abstention",
    title: "'Show Calculation' Proofs & Conformal 'I Don't Know' Gate",
    subtitle:
      "Pharmacists never trust a black box: every badge opens step-by-step calendar arithmetic and verbatim D01–D05 / T01 passages.",
    metricValue: "L01–L04",
    metricLabel: "Vetted Swiss Fallback Sources on Abstention",
    bullets: [
      "Displays exact formula: Last dose + rule interval = due date vs. 05.12.2026 delta in days",
      "Art. 4a Abs. 1bis KLV gates: Pregnancy, Immunodeficiency, Unknown status, Post-exposure, <3 dT doses, Live vaccines",
      "Out-of-pack queries trigger 'I don't know' and route directly to Infovac (L01) & Swissmedicinfo (L02)",
    ],
    visualKind: "conformal",
  },
  {
    number: 8,
    id: "genui_voice",
    kicker: "Multimodal Counter Experience",
    title: "Voice Consultations with Speaker Labels and Live Steering",
    subtitle:
      "Hands-free counter assistance that separates Pharmacist (S0) and Patient (S1) speech while suppressing background pharmacy chatter (S2).",
    metricValue: "3-Stream",
    metricLabel: "Speaker Separation",
    bullets: [
      "Use /canton to compare cantons, /calc to inspect a calculation, or /patient to create a handout",
      "Inline collapsible tool traces (guardrail, t01.lookup, d01.calc, klv2027, verifier_ai) + @ / $ triggers",
      "Live mid-stream session steering updates active reasoning without restarting the encounter",
    ],
    visualKind: "genui_voice",
  },
  {
    number: 9,
    id: "architecture",
    kicker: "Cloud-Native Clean Architecture",
    title: "17-Repo Rust + Python AI + OpenClaw + Next.js 16 Platform on Azure",
    subtitle:
      "Strict inward dependency inversion with stateless container microservices and sub-50ms deterministic verification.",
    metricValue: "17",
    metricLabel: "Modular Repositories · Clean Architecture",
    bullets: [
      "tess-web (Next.js 16 PWA) <-> tess-back (Rust Axum/WebSocket) <-> tess-ai-core (FastAPI)",
      "tess-ai-model-diarization labels speakers in voice consultations",
      "tess-ai-covenant (OpenClaw / NemoClaw) enforcing tool sandboxes and VerifierAI citation checks",
    ],
    visualKind: "architecture",
  },
  {
    number: 10,
    id: "privacy",
    kicker: "Swiss FADP / nDSG Privacy-by-Design",
    title: "Session Privacy and Booklet Review",
    subtitle:
      "The scanning service reads uploaded images. Confirmed text accompanies your question, and the app keeps the passport in your browser session.",
    metricValue: "0 Bytes",
    metricLabel: "API responses cached by the app’s service worker",
    bullets: [
      "Wipe Session clears the patient information in the current browser workspace",
      "Per-request cryptographic CSP nonces, HSTS, COOP/CORP, and strict schema validation at every boundary",
      "Full auditability of rule-pack version (02.12.2026) without logging patient identifiers",
    ],
    visualKind: "privacy",
  },
  {
    number: 11,
    id: "rollout",
    kicker: "Go-To-Market · January 2027",
    title: "Ready for 1,800+ Swiss Pharmacies as KLV Art. 12a Takes Effect",
    subtitle:
      "Drop-in tablet/desktop PWA requiring zero PMS migration and immediate value on day one of the 2027 reform.",
    metricValue: "01.01.2027",
    metricLabel: "Day-One KLV Art. 12a Counter Readiness",
    bullets: [
      "Phase 1 (Q1 2027): Independent & chain pharmacies across ZH, BE, GE, VD, NE, BS, TI",
      "Phase 2 (Q2 2027): Signed rule-pack hot-updates as cantonal ordinances & OKP RSV listings evolve",
      "Cuts counter verification from ~6 minutes of PDF cross-checking to <25 seconds with printed QR summary",
    ],
    visualKind: "rollout",
  },
  {
    number: 12,
    id: "video",
    kicker: "Live Product Walkthrough",
    title: "Tess End-to-End Video Showcase & Live Counter Demo",
    subtitle:
      "Watch the full workflow across Counter Assistant, Booklet Relay, Patient QR Handout, and voice consultations.",
    metricValue: "HD Demo",
    metricLabel: "Vimeo Showcase · Interactive Fallback Ready",
    bullets: [
      "Demonstrates B1–B5 booklet scanning, NE vs pharmaSuisse override, and Show Calculation drawer",
      "Live Generative UI traces, @ / $ triggers, mid-stream steering, and noisy counter voice diarization",
      "Press Fullscreen (F) or jump straight into /workspace with 1-Click Demo Pharmacist Login",
    ],
    visualKind: "video",
  },
];
