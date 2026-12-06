import type { UiDictionary } from "@/i18n/types";

export const FR_DICTIONARY: UiDictionary = {
  locale: "fr",
  localeLabel: "FR",
  brandTitle: "Tess — Le Navigateur Vaccinal de Confiance",
  brandTagline: "Aide à la vaccination pour les pharmacies suisses",
  demoPharmacistBadge:
    "Dre sc. ETH Elena Vogt · Apotheke am Paradeplatz · Bac à sable fictif",
  oneClickDemoLogin: "Connexion 1-Clic Compte Pharmacien Démo",
  openWorkspaceCta: "Ouvrir l'Espace Officine",
  openPitchDeckCta: "Pitch Deck Interactif",
  heroLeadQuestion:
    "Comment les pharmaciens suisses peuvent-ils naviguer entre vaccins, règles et besoins des patients en toute confiance ?",
  heroSubtitle:
    "Vérification déterministe en moins de 30 secondes séparant le plan clinique OFSP/BAG 2026, les 26 législations cantonales et le remboursement OPAS/KLV art. 12a dès le 01.01.2027.",
  kpiCounterSpeed: "<30s au Comptoir",
  kpiCantons: "26 Cantons · 208 Règles T01",
  kpiCoreVaccines: "8 Vaccins Clés + 6 Bonus",
  kpiZeroPii: "Données patient dans le stockage persistant du navigateur",
  loginTitle: "Authentification Comptoir Officinal",
  loginSubtitle:
    "Connectez-vous avec votre certificat FPH ou lancez immédiatement la session fictive en 1 clic.",
  loginEmailLabel: "Courriel HIN / Officine",
  loginFphLabel: "Certificat FPH (Vaccination et prélèvement)",
  loginSubmit: "Ouvrir la Session",
  nav: {
    counter: "Assistant Comptoir",
    booklet: "Lecteur Carnet & Relay",
    patient: "Explication Patient",
    chat: "Chat GenUI & Voix IA",
    canvas: "Canevas DAG & Gouvernance",
    deck: "Pitch Deck",
  },
  topBar: {
    cantonLabel: "Canton suisse",
    unspecifiedCanton: "Aucun canton sélectionné",
    cantonTooltip: "Choisissez un canton pour connaître les conditions de vaccination en pharmacie.",
    clocksTooltip:
      "Trois horloges réglementaires : Gel des données, Date d'évaluation et Réforme OPAS/KLV",
    packClock: "Pack : 02.12.2026",
    evalClock: "Éval : 05.12.2026",
    klvClock: "OPAS : 01.01.2027",
    themeDark: "Mode Sombre (Obsidienne)",
    themeLight: "Mode Clair (Porcelaine)",
    wipeRam: "Effacer cette session",
    wipeRamTooltip:
      "Effacez les données patient de cette session du navigateur. Le prestataire cloud applique sa propre politique de conservation.",
    wipedBanner:
      "Les données patient ont été effacées de cette session du navigateur.",
  },
  vaccines: {
    influenza: "Grippe saisonnière (Influenza)",
    covid19: "COVID-19",
    fsme: "Méningo-encéphalite à tiques (FSME / TBE)",
    zoster: "Herpès zoster (Zona — Sous-unité)",
    dtpa: "Diphtérie-Tétanos-Coqueluche (± Polio IPV)",
    pneumococcal: "Pneumocoques (Conjugué PCV)",
    meningococcal: "Méningocoques (MenACWY / 4CMenB)",
    rsv: "VRS (Virus Respiratoire Syncytial)",
    mmr: "Rougeole-Oreillons-Rubéole (ROR · Vivant)",
    hepb: "Hépatite B",
    hepa: "Hépatite A",
    hpv: "Papillomavirus humains (HPV)",
    varicella: "Varicelle (Vivant atténué)",
    mpox: "Mpox (Orthopoxvirus)",
  },
  dueStatus: {
    up_to_date: "À jour",
    booster_due: "Rappel dû",
    catch_up: "Rattrapage nécessaire",
    info_missing: "Information manquante",
    not_recommended: "Non recommandé de routine",
  },
  actionVerdict: {
    pharmacy_allowed: "Autorisé dans cette pharmacie",
    doctor_needed: "Un médecin est nécessaire pour ce cas",
    unknown_refer_source: "Je ne sais pas — vérifier la source officielle",
  },
  okpStatus: {
    okp_franchise_exempt:
      "Pris en charge AOS/OKP · Sans franchise (quote-part 10%)",
    okp_medical_order_required:
      "AOS/OKP sur ordonnance médicale (art. 4a al. 1bis)",
    not_okp_self_pay: "Non remboursé AOS/OKP (À charge / Complémentaire)",
    not_indicated: "Aucune indication AOS/OKP active",
  },
  gates: {
    pregnant: "Grossesse",
    pregnancyWeeks: "Semaine d'aménorrhée (SA/SSW)",
    immunodeficiency: "Immunodéficience / Maladie auto-immune",
    unknownVaccinationStatus: "Statut vaccinal inconnu (sans carnet)",
    postExposure: "Prophylaxie post-exposition",
    lessThan3PrimaryDt: "< 3 doses primaires dT",
    chronicRiskGroup: "Risque chronique cardiopulmonaire / métabolique",
    tickExposure: "Exposition aux tiques (FSME)",
    infantContact: "Contact nourrisson < 6 mois",
    outOfScopeQuery: "Hors périmètre / Test d'abstention",
  },
  followUpPrompts: {
    maternal_dtpa_every_pregnancy:
      "La patiente est-elle enceinte ? (Active dTpa dès 13 SA, VRS 32–36 SA et exigence d'ordonnance)",
    rsv_60_74_chronic_risk:
      "Ce patient de 60–74 ans présente-t-il un risque chronique ? (Active la recommandation VRS D05)",
    seasonal_risk_indication:
      "Condition chronique ou exposition professionnelle justifiant Grippe / COVID-19 ?",
    pertussis_infant_cocooning:
      "Contact régulier avec un nourrisson < 6 mois ? (Raccourcit le rappel coqueluche à 10 ans)",
  },
  counter: {
    intakeTitle: "Admission & Verrous de Sécurité OPAS/KLV art. 4a al. 1bis",
    dobLabel: "Date de naissance",
    sexLabel: "Sexe biologique",
    allergyLabel: "Allergie / Remarque documentée",
    pregnancyWeeksLabel: "Semaines de grossesse (13–40 SA)",
    followUpTitle: "Questions complémentaires décisives",
    coreMatrixTitle: "8 Vaccins Clés — Verdict sur Trois Axes avec Sources",
    bonusMatrixTitle: "6 Vaccins Étendus du Plan Suisse (Bonus)",
    axisBag: "1 · Plan Clinique OFSP (D01/D05)",
    axisCanton: "2 · Droit Cantonal (T01)",
    axisOkp: "3 · Assurance AOS/OKP art. 12a (01.01.2027)",
    showCalculation: "Afficher le calcul",
    hideCalculation: "Masquer le calcul",
    cantonalOverrideAlert:
      "Le texte cantonal prévaut sur pharmaSuisse (les deux cités)",
    noIpvAlert: "Polio (IPV) exclue dans ce canton — utiliser dT/dTpa sans IPV",
    followUpDosesOnlyAlert:
      "Doses de suite uniquement — 1re dose par un médecin",
    proofFormula: "Formule Déterministe",
    proofSteps: "Calcul Calendaire au 05.12.2026",
    proofVerbatim: "Extrait Officiel & Version",
    proofOfficialLinks: "Liens Officiels Approuvés (L01–L04)",
  },
  booklet: {
    title: "Lecteur de Carnet de Vaccination & Booklet Relay (Partie B)",
    subtitle:
      "Choisissez les carnets fictifs B1–B5 ou importez une photo. Chaque modification recalcule les 3 axes en <50ms.",
    uploadLabel: "Importer ou Photographier un Carnet",
    uploadHint:
      "Envoyez une image pour en extraire le texte dans le cloud, puis comparez le résultat à l’original.",
    analyzingScan:
      "Extraction des dates manuscrites, vignettes et zones de confiance...",
    relayTitle: "Booklet Relay — Résolution Humaine des Ambiguïtés",
    relaySubtitle:
      "Tranchez les entrées infantiles recopiées, mentions orales («lt. Pat.») ou sous-types vaccinaux :",
    extractedTableTitle: "Historique Vaccinal Vérifié",
    addDoseRow: "+ Ajouter une dose documentée",
    colDate: "Date (ISO)",
    colVaccine: "Classe Antigénique Neutre",
    colRawEvidence: "Vignette / Mention Manuscrite",
    colConfidence: "Conf. OCR",
    syncToCounter: "Ouvrir dans l'Assistant Comptoir",
  },
  patient: {
    title: "Partie A — Fiche Explicative Patient en Langage Clair",
    subtitle:
      "Résumé neutre sans marque des vaccins dus, réactions fréquentes (D01), prochaine étape et code QR.",
    qrTitle: "Résumé Mobile QR à Emporter",
    qrCaption:
      "Scannez ce code avec votre téléphone. Le résumé est directement encodé dans le code QR.",
    printButton: "Imprimer / Enregistrer PDF",
    dueNowSection: "Vaccinations Recommandées Maintenant",
    upToDateSection: "Documentées & Actuellement à Jour",
    sideEffectsLabel: "Réactions Fréquentes Attendues (D01)",
    nextStepPharmacy: "Réalisable directement dans cette pharmacie",
    nextStepDoctor:
      "Veuillez consulter un médecin (ordonnance / règle cantonale)",
    nonDiagnosticNotice:
      "Synthèse d'information officinale — ne constitue pas un diagnostic médical. Environnement fictif.",
  },
  chat: {
    title: "Questions sur les vaccins",
    subtitle:
      "Posez une question sur un vaccin. Si vous joignez un carnet, vérifiez le texte reconnu avant d’envoyer la question.",
    inputPlaceholder: "Écrivez votre question sur les vaccins",
    sendButton: "Envoyer",
    exampleQuestion: "J’ai 65 ans. Puis-je me faire vacciner contre le zona ?",
    requestFailed: "Tess n’a pas pu obtenir de réponse. Veuillez réessayer.",
    loadingAnswer: "Préparation de la réponse…",
    reviewRequired:
      "Avant l’envoi, confirmez le texte de chaque pièce jointe ou retirez-la.",
    retry: "Réessayer",
    speakerLabels: "Identification des voix",
    steerButton: "Piloter en Cours",
    steeredBadge: "Session Pilotée en Direct",
    tracesHeader: "Traces Temps Réel Agents & Moteur de Règles",
    triggerHint: "Raccourcis : @ contexte · / commandes · $ vaccins & cantons",
    voiceStart: "Démarrer Voix Comptoir",
    voiceStop: "Terminer l'Appel",
    micMute: "Couper Micro",
    micUnmute: "Activer Micro",
    simulateNoisyTurn: "Simuler Comptoir Bruyant (S0 + S1 + Interférence S2)",
    you: "Vous",
    speakerPharmacist: "S0 · Pharmacien(ne)",
    speakerPatient: "S1 · Patient(e)",
    speakerInterference: "S2 · Bruit Filtré",
  },
  canvas: {
    title: "Canevas DAG Déterministe & Gouvernance OpenClaw",
    subtitle:
      "Topologie d'exécution en direct : OCR Carnet -> Droit Cantonal T01 -> Calcul D01 -> OPAS 2027 -> VerifierAI.",
    governanceTitle: "Télémétrie Sandbox Zero-Trust OpenClaw / NemoClaw",
    companionTitle: "Cœur Bioluminescent de Télémétrie Tess",
    runVerifierAudit: "Exécuter l'Audit VerifierAI",
  },
  deckUi: {
    prevSlide: "Précédent",
    nextSlide: "Suivant",
    fullscreenEnter: "Plein écran (F)",
    fullscreenExit: "Quitter plein écran",
    backToWorkspace: "Officine",
    videoShowcaseTitle: "Démonstration Vidéo Tess au Comptoir",
    openVimeoExternal: "Voir sur Vimeo (1253006983)",
  },
};
