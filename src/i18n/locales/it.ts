import type { UiDictionary } from "@/i18n/types";

export const IT_DICTIONARY: UiDictionary = {
  locale: "it",
  localeLabel: "IT",
  brandTitle: "Tess — Il Navigatore Vaccinale di Fiducia",
  brandTagline: "Guida alla vaccinazione per le farmacie svizzere",
  demoPharmacistBadge:
    "Dr.ssa sc. ETH Elena Vogt · Apotheke am Paradeplatz · Sandbox Fittizia",
  oneClickDemoLogin: "Accesso in 1 Clic con Account Farmacista Demo",
  openWorkspaceCta: "Apri Spazio Farmacia",
  openPitchDeckCta: "Pitch Deck Interattivo",
  heroLeadQuestion:
    "Come possono i farmacisti svizzeri orientarsi tra vaccini, normative ed esigenze dei pazienti con fiducia?",
  heroSubtitle:
    "Verifica deterministica in meno di 30 secondi che separa il piano clinico UFSP/BAG 2026, le 26 leggi cantonali e il rimborso OPre/KLV art. 12a dal 01.01.2027.",
  kpiCounterSpeed: "<30s al Banco",
  kpiCantons: "26 Cantoni · 208 Regole T01",
  kpiCoreVaccines: "8 Vaccini Base + 6 Bonus",
  kpiZeroPii: "Dati del paziente nella memoria persistente del browser",
  loginTitle: "Autenticazione Banco Farmacia",
  loginSubtitle:
    "Accedi con certificato FPH o avvia subito la sessione fittizia dimostrativa con 1 clic.",
  loginEmailLabel: "Email Istituzionale / HIN",
  loginFphLabel: "Certificato FPH (Vaccinazioni)",
  loginSubmit: "Avvia Sessione",
  nav: {
    counter: "Assistente al Banco",
    booklet: "Lettore Libretto & Relay",
    patient: "Scheda Paziente",
    chat: "Chat GenUI & Voce IA",
    canvas: "Canvas DAG & Governance",
    deck: "Pitch Deck",
  },
  topBar: {
    cantonLabel: "Cantone svizzero",
    unspecifiedCanton: "Nessun cantone selezionato",
    cantonTooltip: "Scelga un cantone per conoscere le condizioni di vaccinazione in farmacia.",
    clocksTooltip:
      "Tre riferimenti temporali: Congelamento dati, Valutazione e Riforma OPre/KLV",
    packClock: "Pack: 02.12.2026",
    evalClock: "Valut: 05.12.2026",
    klvClock: "OPre: 01.01.2027",
    themeDark: "Tema Scuro (Ossidiana)",
    themeLight: "Tema Chiaro (Porcellana)",
    wipeRam: "Cancella questa sessione",
    wipeRamTooltip:
      "Cancella i dati del paziente da questa sessione del browser. Il fornitore del servizio cloud applica le proprie regole di conservazione.",
    wipedBanner:
      "I dati del paziente sono stati cancellati da questa sessione del browser.",
  },
  vaccines: {
    influenza: "Influenza stagionale",
    covid19: "COVID-19",
    fsme: "Meningoencefalite da zecche (FSME / TBE)",
    zoster: "Herpes zoster (Fuoco di Sant'Antonio — Subunità)",
    dtpa: "Difterite-Tetano-Pertosse (± Polio IPV)",
    pneumococcal: "Pneumococco (Coniugato PCV)",
    meningococcal: "Meningococco (MenACWY / 4CMenB)",
    rsv: "VRS (Virus Respiratorio Sinciziale)",
    mmr: "Morbillo-Parotite-Rosolia (MPR · Vivo)",
    hepb: "Epatite B",
    hepa: "Epatite A",
    hpv: "Papillomavirus umano (HPV)",
    varicella: "Varicella (Vivo attenuato)",
    mpox: "Mpox (Orthopoxvirus)",
  },
  dueStatus: {
    up_to_date: "In regola",
    booster_due: "Richiamo dovuto",
    catch_up: "Recupero necessario",
    info_missing: "Informazioni mancanti",
    not_recommended: "Non raccomandato di routine",
  },
  actionVerdict: {
    pharmacy_allowed: "Consentito in questa farmacia",
    doctor_needed: "È necessario un medico per questo caso",
    unknown_refer_source: "Non lo so — verificare la fonte ufficiale",
  },
  okpStatus: {
    okp_franchise_exempt: "Coperto AOMS/OKP · Esente franchigia (aliquota 10%)",
    okp_medical_order_required:
      "AOMS/OKP richiede prescrizione medica (art. 4a cpv. 1bis)",
    not_okp_self_pay: "Non rimborsato AOMS/OKP (A carico / Complementare)",
    not_indicated: "Nessuna indicazione AOMS/OKP attiva",
  },
  gates: {
    pregnant: "Gravidanza",
    pregnancyWeeks: "Settimana gestazionale (SG)",
    immunodeficiency: "Immunodeficienza / Autoimmunità",
    unknownVaccinationStatus: "Stato vaccinale ignoto (senza libretto)",
    postExposure: "Profilassi post-esposizione",
    lessThan3PrimaryDt: "< 3 dosi primarie dT",
    chronicRiskGroup: "Rischio cronico cardiopolmonare / metabolico",
    tickExposure: "Esposizione alle zecche (FSME)",
    infantContact: "Contatto con lattanti < 6 mesi",
    outOfScopeQuery: "Fuori perimetro / Test astensione",
  },
  followUpPrompts: {
    maternal_dtpa_every_pregnancy:
      "La paziente è in gravidanza? (Attiva dTpa >=13 SG, VRS 32–36 SG e obbligo di prescrizione)",
    rsv_60_74_chronic_risk:
      "Questo paziente di 60–74 anni presenta rischi cronici? (Attiva raccomandazione VRS D05)",
    seasonal_risk_indication:
      "Patologia cronica o esposizione sanitaria per Influenza / COVID-19 stagionale?",
    pertussis_infant_cocooning:
      "Contatto regolare con lattanti sotto i 6 mesi? (Riduce l'intervallo pertosse a 10 anni)",
  },
  counter: {
    intakeTitle:
      "Accettazione & Filtri di Sicurezza OPre/KLV art. 4a cpv. 1bis",
    dobLabel: "Data di nascita",
    sexLabel: "Sesso biologico",
    allergyLabel: "Allergia / Nota documentata",
    pregnancyWeeksLabel: "Settimane di gravidanza (13–40 SG)",
    followUpTitle: "Domande di approfondimento decisive",
    coreMatrixTitle: "8 Vaccini Principali — Verdetto su Tre Assi con Fonti",
    bonusMatrixTitle: "6 Vaccini Estesi del Piano Svizzero (Bonus)",
    axisBag: "1 · Piano Clinico UFSP (D01/D05)",
    axisCanton: "2 · Diritto Cantonale (T01)",
    axisOkp: "3 · Assicurazione AOMS/OKP art. 12a (01.01.2027)",
    showCalculation: "Mostra calcolo",
    hideCalculation: "Nascondi calcolo",
    cantonalOverrideAlert:
      "Il diritto cantonale prevale su pharmaSuisse (entrambi citati)",
    noIpvAlert:
      "Polio (IPV) esclusa in questo cantone — usare dT/dTpa senza IPV",
    followUpDosesOnlyAlert: "Solo dosi successive — 1a dose dal medico",
    proofFormula: "Formula Deterministica",
    proofSteps: "Calcolo di Calendario al 05.12.2026",
    proofVerbatim: "Citazione Ufficiale & Versione",
    proofOfficialLinks: "Link Ufficiali Approvati (L01–L04)",
  },
  booklet: {
    title: "Lettore Libretto Vaccinale & Booklet Relay (Parte B)",
    subtitle:
      "Seleziona i libretti fittizi B1–B5 o carica una foto. Ogni modifica ricalcola i 3 assi in <50ms.",
    uploadLabel: "Carica o Scatta Foto del Libretto",
    uploadHint:
      "Carica un’immagine per il riconoscimento del testo nel cloud e confronta il risultato con l’originale.",
    analyzingScan:
      "Estrazione di date manoscritte, lotti e aree di confidenza...",
    relayTitle: "Booklet Relay — Risoluzione Umana delle Ambiguità",
    relaySubtitle:
      "Risolvi voci infantili ricopiate, riferite dal paziente («lt. Pat.») o sottotipi vaccinali:",
    extractedTableTitle: "Storia Vaccinale Verificata",
    addDoseRow: "+ Aggiungi dose documentata",
    colDate: "Data (ISO)",
    colVaccine: "Classe Antigenica Neutra",
    colRawEvidence: "Bollino / Nota sul Libretto",
    colConfidence: "Conf. OCR",
    syncToCounter: "Apri nell'Assistente al Banco",
  },
  patient: {
    title: "Parte A — Scheda Informativa Paziente in Linguaggio Chiaro",
    subtitle:
      "Riepilogo senza marchi commerciali dei vaccini dovuti, reazioni comuni (D01), passi successivi e codice QR.",
    qrTitle: "Riepilogo Mobile QR da Portare con Sé",
    qrCaption:
      "Inquadra il codice con il telefono. Il riepilogo è contenuto direttamente nel codice QR.",
    printButton: "Stampa / Salva PDF",
    dueNowSection: "Vaccinazioni Raccomandate Ora",
    upToDateSection: "Documentate & Attualmente in Regola",
    sideEffectsLabel: "Reazioni Comuni Attese (D01)",
    nextStepPharmacy: "Somministrabile direttamente in questa farmacia",
    nextStepDoctor: "Rivolgersi a un medico (prescrizione / regola cantonale)",
    nonDiagnosticNotice:
      "Riepilogo informativo di consulenza in farmacia — non costituisce diagnosi medica. Sandbox fittizia.",
  },
  chat: {
    title: "Domande sui vaccini",
    subtitle:
      "Fai una domanda su un vaccino. Se alleghi un libretto, controlla il testo riconosciuto prima di inviare la domanda.",
    inputPlaceholder: "Scrivi la tua domanda sui vaccini",
    sendButton: "Invia",
    exampleQuestion: "Ho 65 anni. Posso vaccinarmi contro il fuoco di Sant’Antonio?",
    requestFailed: "Tess non ha ricevuto una risposta. Riprova.",
    loadingAnswer: "Preparazione della risposta…",
    reviewRequired:
      "Prima di inviare la domanda, conferma il testo di ogni allegato oppure rimuovi l’allegato.",
    retry: "Riprova",
    speakerLabels: "Identificazione delle voci",
    steerButton: "Guida Flusso Attivo",
    steeredBadge: "Sessione Guidata Live",
    tracesHeader: "Tracce Live Agenti & Motore Regole",
    triggerHint: "Scorciatoie: @ contesto · / comandi · $ vaccini & cantoni",
    voiceStart: "Avvia Voce al Banco",
    voiceStop: "Termina Chiamata",
    micMute: "Muta Mic",
    micUnmute: "Attiva Mic",
    simulateNoisyTurn: "Simula Banco Rumoroso (S0 + S1 + Interferenza S2)",
    you: "Tu",
    speakerPharmacist: "S0 · Farmacista",
    speakerPatient: "S1 · Paziente",
    speakerInterference: "S2 · Rumore Filtrato",
  },
  canvas: {
    title: "Canvas DAG Deterministico & Governance OpenClaw",
    subtitle:
      "Topologia live dall'OCR del libretto a Diritto Cantonale T01, Calcolo D01, OPre 2027 e VerifierAI.",
    governanceTitle: "Telemetria Sandbox Zero-Trust OpenClaw / NemoClaw",
    companionTitle: "Nucleo Bioluminescente di Telemetria Tess",
    runVerifierAudit: "Esegui Audit Completo VerifierAI",
  },
  deckUi: {
    prevSlide: "Precedente",
    nextSlide: "Successiva",
    fullscreenEnter: "Schermo intero (F)",
    fullscreenExit: "Esci da schermo intero",
    backToWorkspace: "Spazio",
    videoShowcaseTitle: "Video Dimostrativo Tess in Farmacia",
    openVimeoExternal: "Guarda su Vimeo (1253006983)",
  },
};
