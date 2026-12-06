import type { UiDictionary } from "@/i18n/types";

export const DE_DICTIONARY: UiDictionary = {
  locale: "de",
  localeLabel: "DE",
  brandTitle: "Tess — Der Vertrauenswürdige Impf-Navigator",
  brandTagline: "Impfberatung für Schweizer Apotheken",
  demoPharmacistBadge:
    "Dr. sc. ETH Elena Vogt · Apotheke am Paradeplatz · Fiktive Sandbox",
  oneClickDemoLogin: "1-Klick-Login mit Demo-Apothekerkonto",
  openWorkspaceCta: "Apotheken-Workspace öffnen",
  openPitchDeckCta: "Interaktives Pitch Deck",
  heroLeadQuestion:
    "Wie können Schweizer Apothekerinnen und Apotheker Impfungen, Regeln und Patientenbedürfnisse vertrauensvoll navigieren?",
  heroSubtitle:
    "Deterministischer Impfcheck in unter 30 Sekunden: trennt sauber BAG-Impfplan 2026, alle 26 kantonalen Apothekengesetze und KLV Art. 12a OKP-Vergütung ab 01.01.2027.",
  kpiCounterSpeed: "<30s Offizin-Entscheid",
  kpiCantons: "26 Kantone · 208 T01-Regeln",
  kpiCoreVaccines: "8 Kern- + 6 Zusatzimpfungen",
  kpiZeroPii: "Patientendaten im dauerhaften Browserspeicher",
  loginTitle: "Offizin-Authentifizierung",
  loginSubtitle:
    "Anmeldung mit FPH-Zertifikat «Impfen und Blutentnahme» oder sofortiger 1-Klick-Start im fiktiven Sandbox-Konto.",
  loginEmailLabel: "Apotheken-HIN / E-Mail",
  loginFphLabel: "FPH-Zertifikatsnummer",
  loginSubmit: "Sitzung starten",
  nav: {
    counter: "Offizin-Assistent",
    booklet: "Impfausweis-Leser & Relay",
    patient: "Patienten-Erklärung",
    chat: "GenUI- & Sprach-Chat",
    canvas: "Regel-Canvas & Governance",
    deck: "Pitch Deck",
  },
  topBar: {
    cantonLabel: "Schweizer Kanton",
    unspecifiedCanton: "Kein Kanton ausgewählt",
    cantonTooltip: "Wählen Sie einen Kanton für Informationen zu Impfungen in Apotheken.",
    clocksTooltip:
      "Drei getrennte Zeitachsen: Datenstand, Referenzdatum und KLV-Reform",
    packClock: "Datenstand: 02.12.2026",
    evalClock: "Referenz: 05.12.2026",
    klvClock: "KLV: 01.01.2027",
    themeDark: "Dunkelmodus (Obsidian)",
    themeLight: "Hellmodus (Porzellan)",
    wipeRam: "Diese Sitzung löschen",
    wipeRamTooltip:
      "Löschen Sie die Patientendaten aus dieser Browsersitzung. Der Cloud-Anbieter regelt die Aufbewahrung der an ihn gesendeten Daten selbst.",
    wipedBanner:
      "Die Patientendaten wurden aus dieser Browsersitzung gelöscht.",
  },
  vaccines: {
    influenza: "Influenza (Saisonale Grippe)",
    covid19: "COVID-19",
    fsme: "FSME (Frühsommer-Meningoenzephalitis)",
    zoster: "Herpes zoster (Gürtelrose — Subunit)",
    dtpa: "Diphtherie-Tetanus-Pertussis (± Polio IPV)",
    pneumococcal: "Pneumokokken (Konjugat PCV)",
    meningococcal: "Meningokokken (MenACWY / 4CMenB)",
    rsv: "RSV (Respiratorisches Synzytial-Virus)",
    mmr: "Masern-Mumps-Röteln (MMR · Lebendimpfstoff)",
    hepb: "Hepatitis B",
    hepa: "Hepatitis A",
    hpv: "Humane Papillomaviren (HPV)",
    varicella: "Varizellen (Windpocken · Lebendimpfstoff)",
    mpox: "Mpox (Orthopoxviren)",
  },
  dueStatus: {
    up_to_date: "Aktuell geschützt",
    booster_due: "Auffrischung fällig",
    catch_up: "Nachholimpfung nötig",
    info_missing: "Angaben unvollständig",
    not_recommended: "Nicht routinemässig empfohlen",
  },
  actionVerdict: {
    pharmacy_allowed: "In dieser Apotheke erlaubt",
    doctor_needed: "Für diesen Fall ist eine Ärztin / ein Arzt nötig",
    unknown_refer_source: "Ich weiss es nicht — offizielle Quelle prüfen",
  },
  okpStatus: {
    okp_franchise_exempt: "OKP-vergütet · Franchisebefreit (10% Selbstbehalt)",
    okp_medical_order_required:
      "OKP erfordert ärztliche Verordnung (Art. 4a Abs. 1bis)",
    not_okp_self_pay: "Keine OKP-Vergütung (Selbstzahler / Zusatzversicherung)",
    not_indicated: "Keine aktive OKP-Indikation",
  },
  gates: {
    pregnant: "Schwangerschaft",
    pregnancyWeeks: "Schwangerschaftswoche (SSW)",
    immunodeficiency: "Immundefizienz / Autoimmunerkrankung",
    unknownVaccinationStatus: "Unbekannter Impfstatus (kein Ausweis)",
    postExposure: "Postexpositionelle Impfung",
    lessThan3PrimaryDt: "< 3 dT-Grundimmunisierungsdosen",
    chronicRiskGroup: "Chronisches Herz-/Lungen-/Stoffwechselrisiko",
    tickExposure: "Zeckenexposition (FSME)",
    infantContact: "Kontakt zu Säuglingen < 6 Monate",
    outOfScopeQuery: "Ausserhalb Datenpaket / Conformal-Test",
  },
  followUpPrompts: {
    maternal_dtpa_every_pregnancy:
      "Besteht aktuell eine Schwangerschaft? (Aktiviert dTpa ab 13. SSW, RSV 32.–36. SSW sowie Rezeptpflicht)",
    rsv_60_74_chronic_risk:
      "Liegt bei dieser 60–74-jährigen Person ein chronisches Risiko vor? (Aktiviert D05 RSV-Empfehlung)",
    seasonal_risk_indication:
      "Chronische Grunderkrankung oder Gesundheitsberuf für saisonale Grippe / COVID-19?",
    pertussis_infant_cocooning:
      "Regelmässiger Kontakt zu Säuglingen unter 6 Monaten? (Verkürzt Pertussis-Intervall auf 10 Jahre)",
  },
  counter: {
    intakeTitle: "Aufnahme & KLV Art. 4a Abs. 1bis Sicherheits-Gates",
    dobLabel: "Geburtsdatum",
    sexLabel: "Geschlecht",
    allergyLabel: "Dokumentierte Allergie / Hinweis",
    pregnancyWeeksLabel: "Schwangerschaftswoche (13–40 SSW)",
    followUpTitle: "Ergebnisrelevante Rückfragen",
    coreMatrixTitle: "8 Kernimpfungen — Drei-Achsen-Entscheid mit Quellenbeleg",
    bonusMatrixTitle: "6 Weitere Impfungen nach Schweizerischem Impfplan",
    axisBag: "1 · BAG-Impfplan (D01/D05)",
    axisCanton: "2 · Kantonales Recht (T01)",
    axisOkp: "3 · KLV Art. 12a OKP (ab 01.01.2027)",
    showCalculation: "Berechnung anzeigen",
    hideCalculation: "Berechnung ausblenden",
    cantonalOverrideAlert:
      "Kantonales Recht geht pharmaSuisse vor (beide zitiert)",
    noIpvAlert:
      "Polio (IPV) in diesem Kanton nicht erlaubt — nur dT/dTpa ohne IPV",
    followUpDosesOnlyAlert:
      "Nur Folgedosen erlaubt — 1. Dosis durch Ärztin/Arzt",
    proofFormula: "Deterministische Regelformel",
    proofSteps: "Kalenderrechnung vs. 05.12.2026",
    proofVerbatim: "Wörtlicher Quellenbeleg & Version",
    proofOfficialLinks: "Geprüfte offizielle Links (L01–L04)",
  },
  booklet: {
    title: "Impfausweis-Leser & Booklet Relay (Teil B)",
    subtitle:
      "Wählen Sie die fiktiven Impfausweise B1–B5 oder laden Sie ein Foto hoch. Jede Korrektur berechnet alle 3 Achsen in <50ms neu.",
    uploadLabel: "Impfausweis-Foto hochladen oder aufnehmen",
    uploadHint:
      "Laden Sie ein Bild zur Texterkennung in der Cloud hoch und vergleichen Sie den erkannten Text mit dem Original.",
    analyzingScan:
      "Handschriftliche Daten, Chargen und Konfidenzfelder werden extrahiert...",
    relayTitle: "Booklet Relay — Mensch-in-der-Schleife Ambiguitätsprüfung",
    relaySubtitle:
      "Klären Sie übertragene Kindheitseinträge, «lt. Pat.»-Angaben oder Impfstoff-Subtypen:",
    extractedTableTitle: "Geprüfte Impfdokumentation",
    addDoseRow: "+ Dokumentierte Dosis hinzufügen",
    colDate: "Datum (ISO)",
    colVaccine: "Neutrale Antigenklasse",
    colRawEvidence: "Vignette / Handschrift im Ausweis",
    colConfidence: "OCR-Konf.",
    syncToCounter: "Im Offizin-Assistenten öffnen",
  },
  patient: {
    title: "Teil A — Leicht verständliche Patienten-Erklärung",
    subtitle:
      "Markenneutrale Übersicht zu fälligen Impfungen, häufigen Reaktionen (BAG D01), nächstem Schritt und QR-Handout.",
    qrTitle: "Mobiles QR-Handout zum Mitnehmen",
    qrCaption:
      "Scannen Sie den QR-Code mit Ihrem Smartphone. Die Zusammenfassung ist direkt im Code enthalten.",
    printButton: "Handout drucken / als PDF sichern",
    dueNowSection: "Aktuell empfohlene Impfungen",
    upToDateSection: "Dokumentiert & aktuell geschützt",
    sideEffectsLabel: "Häufige erwartbare Reaktionen (D01)",
    nextStepPharmacy: "Kann direkt in dieser Apotheke durchgeführt werden",
    nextStepDoctor:
      "Bitte ärztlichen Termin vereinbaren (Verordnung / Kantonsregel)",
    nonDiagnosticNotice:
      "Orientierende Impfberatung in der Apotheke — keine ärztliche Diagnose. Fiktive Trainings-Sandbox.",
  },
  chat: {
    title: "Fragen zu Impfungen",
    subtitle:
      "Stellen Sie eine Frage zu einer Impfung. Wenn Sie einen Impfausweis anhängen, prüfen Sie vor dem Senden den erkannten Text.",
    inputPlaceholder: "Ihre Frage zur Impfung",
    sendButton: "Senden",
    exampleQuestion: "Ich bin 65. Kann ich mich gegen Gürtelrose impfen lassen?",
    requestFailed: "Tess konnte keine Antwort abrufen. Bitte versuchen Sie es erneut.",
    loadingAnswer: "Ihre Antwort wird vorbereitet …",
    reviewRequired:
      "Bestätigen Sie vor dem Senden den Text jedes Anhangs oder entfernen Sie den Anhang.",
    retry: "Erneut versuchen",
    speakerLabels: "Sprecherzuordnung",
    steerButton: "Aktiven Lauf steuern",
    steeredBadge: "Sitzung live umgelenkt",
    tracesHeader: "Live-Agenten- & Regelwerk-Traces",
    triggerHint: "Trigger: @ Kontext · / Befehle · $ Impfstoffe & Kantone",
    voiceStart: "Live-Sprachberatung starten",
    voiceStop: "Sprachdialog beenden",
    micMute: "Mikrofon stumm",
    micUnmute: "Mikrofon aktiv",
    simulateNoisyTurn:
      "Laute Offizin-Szene simulieren (S0 + S1 + S2 Störgeräusch)",
    you: "Sie",
    speakerPharmacist: "S0 · Apotheker/in",
    speakerPatient: "S1 · Patient/in",
    speakerInterference: "S2 · Hintergrund gefiltert",
  },
  canvas: {
    title: "Deterministischer Regel-DAG & OpenClaw Governance",
    subtitle:
      "Live-Pipeline vom Impfausweis-OCR über T01 Kantonsrecht, D01 Datumslogik und KLV 2027 bis VerifierAI.",
    governanceTitle: "OpenClaw / NemoClaw Zero-Trust-Sandbox-Telemetrie",
    companionTitle: "Tess Biolumineszenter Klinik-Telemetriekern",
    runVerifierAudit: "Vollständiges VerifierAI-Audit starten",
  },
  deckUi: {
    prevSlide: "Zurück",
    nextSlide: "Weiter",
    fullscreenEnter: "Vollbild (F)",
    fullscreenExit: "Vollbild beenden",
    backToWorkspace: "Workspace",
    videoShowcaseTitle: "Tess End-to-End Offizin-Video-Showcase",
    openVimeoExternal: "Auf Vimeo öffnen (1253006983)",
  },
};
