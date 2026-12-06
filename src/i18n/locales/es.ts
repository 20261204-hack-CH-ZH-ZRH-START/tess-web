import type { UiDictionary } from "@/i18n/types";

export const ES_DICTIONARY: UiDictionary = {
  locale: "es",
  localeLabel: "ES",
  brandTitle: "Tess — Navegador Confiable de Vacunación",
  brandTagline: "Orientación sobre vacunación para farmacias suizas",
  demoPharmacistBadge:
    "Dra. sc. ETH Elena Vogt · Apotheke am Paradeplatz · Entorno Ficticio",
  oneClickDemoLogin: "Acceso en 1 Clic con Cuenta Farmacéutica Demo",
  openWorkspaceCta: "Abrir Espacio de Farmacia",
  openPitchDeckCta: "Presentación Interactiva",
  heroLeadQuestion:
    "¿Cómo pueden los farmacéuticos suizos navegar vacunas, normativas y necesidades del paciente con confianza?",
  heroSubtitle:
    "Verificación determinista en menos de 30 segundos separando el plan clínico BAG 2026, las 26 leyes cantonales y la cobertura KLV Art. 12a desde el 01.01.2027.",
  kpiCounterSpeed: "<30s en Mostrador",
  kpiCantons: "26 Cantones · 208 Reglas T01",
  kpiCoreVaccines: "8 Vacunas Clave + 6 Extra",
  kpiZeroPii:
    "Datos del paciente en el almacenamiento persistente del navegador",
  loginTitle: "Autenticación de Mostrador Farmacéutico",
  loginSubtitle:
    "Inicie sesión con credenciales FPH o entre en 1 clic con la cuenta ficticia de demostración.",
  loginEmailLabel: "Correo Institucional / HIN",
  loginFphLabel: "Certificado FPH (Vacunación)",
  loginSubmit: "Iniciar Sesión",
  nav: {
    counter: "Asistente de Mostrador",
    booklet: "Lector de Carné y Relay",
    patient: "Explicación al Paciente",
    chat: "Chat GenUI y Voz IA",
    canvas: "Lienzo DAG y Gobernanza",
    deck: "Pitch Deck",
  },
  topBar: {
    cantonLabel: "Cantón suizo",
    unspecifiedCanton: "Ningún cantón seleccionado",
    cantonTooltip: "Elija un cantón para consultar las condiciones de vacunación en farmacias.",
    clocksTooltip:
      "Tres relojes regulatorios: Congelación de datos, Evaluación y Reforma KLV",
    packClock: "Pack: 02.12.2026",
    evalClock: "Eval: 05.12.2026",
    klvClock: "KLV: 01.01.2027",
    themeDark: "Modo Oscuro (Obsidiana)",
    themeLight: "Modo Claro (Porcelana)",
    wipeRam: "Borrar esta sesión",
    wipeRamTooltip:
      "Borre los datos del paciente de esta sesión del navegador. El proveedor de la nube gestiona su propia política de conservación.",
    wipedBanner:
      "Se han borrado los datos del paciente de esta sesión del navegador.",
  },
  vaccines: {
    influenza: "Gripe Estacional (Influenza)",
    covid19: "COVID-19",
    fsme: "Encefalitis por Garrapatas (FSME / TBE)",
    zoster: "Herpes Zóster (Subunidad Adyuvada)",
    dtpa: "Difteria-Tétanos-Tosferina (± Polio IPV)",
    pneumococcal: "Neumococo (Conjugada PCV)",
    meningococcal: "Meningococo (MenACWY / 4CMenB)",
    rsv: "VRS (Virus Respiratorio Sincitial)",
    mmr: "Sarampión-Paperas-Rubéola (SRP · Viva)",
    hepb: "Hepatitis B",
    hepa: "Hepatitis A",
    hpv: "Virus del Papiloma Humano (VPH)",
    varicella: "Varicela (Atenuada Viva)",
    mpox: "Mpox (Orthopoxvirus)",
  },
  dueStatus: {
    up_to_date: "Al día",
    booster_due: "Refuerzo pendiente",
    catch_up: "Pauta de rescate",
    info_missing: "Falta información",
    not_recommended: "No recomendada de rutina",
  },
  actionVerdict: {
    pharmacy_allowed: "Permitida en esta farmacia",
    doctor_needed: "Se requiere médico para este caso",
    unknown_refer_source: "No lo sé — verificar fuente oficial",
  },
  okpStatus: {
    okp_franchise_exempt: "Cubierta por OKP · Sin Franquicia (10% copago)",
    okp_medical_order_required:
      "OKP Requiere Receta Médica (Art. 4a Abs. 1bis)",
    not_okp_self_pay: "No Reembolsada por OKP (Pago propio / Complementario)",
    not_indicated: "Sin Indicación OKP Activa",
  },
  gates: {
    pregnant: "Embarazo",
    pregnancyWeeks: "Semana Gestacional (SSW)",
    immunodeficiency: "Inmunodeficiencia / Autoinmune",
    unknownVaccinationStatus: "Estado Desconocido (Sin Carné)",
    postExposure: "Pos-exposición",
    lessThan3PrimaryDt: "< 3 Dosis Primarias dT",
    chronicRiskGroup: "Riesgo Crónico Cardiopulmonar / Metabólico",
    tickExposure: "Exposición a Garrapatas (FSME)",
    infantContact: "Contacto con Lactantes < 6m",
    outOfScopeQuery: "Consulta Fuera de Alcance / Abstención",
  },
  followUpPrompts: {
    maternal_dtpa_every_pregnancy:
      "¿Está embarazada la paciente? (Activa dTpa materna >=13 SSW, VRS 32–36 SSW y receta médica)",
    rsv_60_74_chronic_risk:
      "¿Presenta este paciente de 60–74 años riesgo crónico cardiopulmonar o metabólico? (Activa VRS D05)",
    seasonal_risk_indication:
      "¿Existe patología crónica o riesgo sanitario que indique Gripe / COVID-19 estacional?",
    pertussis_infant_cocooning:
      "¿Contacto estrecho con lactantes menores de 6 meses? (Acorta intervalo de tosferina a 10 años)",
  },
  counter: {
    intakeTitle: "Admisión y Controles de Seguridad KLV Art. 4a Abs. 1bis",
    dobLabel: "Fecha de Nacimiento",
    sexLabel: "Sexo Biológico",
    allergyLabel: "Alergia / Nota Documentada",
    pregnancyWeeksLabel: "Semanas de Gestación (13–40 SSW)",
    followUpTitle: "Preguntas Clave que Cambian el Resultado",
    coreMatrixTitle: "8 Vacunas Principales — Veredicto en Tres Ejes con Citas",
    bonusMatrixTitle: "6 Vacunas Adicionales del Plan Suizo (Bonus)",
    axisBag: "1 · Plan Clínico BAG (D01/D05)",
    axisCanton: "2 · Ley Cantonal (T01)",
    axisOkp: "3 · Seguro OKP KLV Art. 12a (01.01.2027)",
    showCalculation: "Mostrar cálculo",
    hideCalculation: "Ocultar cálculo",
    cantonalOverrideAlert:
      "Prevalece el texto cantonal sobre pharmaSuisse (ambos citados)",
    noIpvAlert:
      "Polio (IPV) no permitida en este cantón — usar dT/dTpa sin IPV",
    followUpDosesOnlyAlert:
      "Solo dosis de seguimiento — 1.ª dosis requiere médico",
    proofFormula: "Fórmula Determinista",
    proofSteps: "Cálculo de Calendario vs. 05.12.2026",
    proofVerbatim: "Cita Oficial Exacta",
    proofOfficialLinks: "Enlaces Oficiales Verificados (L01–L04)",
  },
  booklet: {
    title: "Lector de Carné de Vacunación y Booklet Relay",
    subtitle:
      "Seleccione los carnés ficticios B1–B5 o suba una foto. Cada edición recalcula los 3 ejes en <50ms.",
    uploadLabel: "Subir o Capturar Foto del Carné",
    uploadHint:
      "Suba una imagen para reconocer el texto en la nube y compárelo con el original.",
    analyzingScan:
      "Extrayendo fechas manuscritas, lotes y regiones de confianza...",
    relayTitle: "Booklet Relay — Resolución Humana de Ambigüedades",
    relaySubtitle:
      "Resuelva entradas infantiles recopiadas, relato oral ('lt. Pat.') o subtipos vacunales:",
    extractedTableTitle: "Historial Vacunal Verificado",
    addDoseRow: "+ Añadir Dosis Documentada",
    colDate: "Fecha (ISO)",
    colVaccine: "Clase Antigénica Neutral",
    colRawEvidence: "Etiqueta / Texto en Carné",
    colConfidence: "Conf. OCR",
    syncToCounter: "Abrir en Asistente de Mostrador",
  },
  patient: {
    title: "Parte A — Hoja Informativa Clara para el Paciente",
    subtitle:
      "Resumen sin marcas comerciales sobre vacunas pendientes, reacciones frecuentes (D01), siguientes pasos y código QR.",
    qrTitle: "Resumen Móvil por Código QR",
    qrCaption:
      "Escanee el código con el móvil. El resumen está incluido en el propio código QR.",
    printButton: "Imprimir / Guardar PDF",
    dueNowSection: "Vacunaciones Recomendadas Ahora",
    upToDateSection: "Documentadas y al Día",
    sideEffectsLabel: "Reacciones Frecuentes Esperables (D01)",
    nextStepPharmacy: "Puede administrarse directamente en esta farmacia",
    nextStepDoctor: "Requiere consulta médica (receta / norma cantonal)",
    nonDiagnosticNotice:
      "Resumen orientativo de consejo farmacéutico — no constituye diagnóstico médico. Entorno ficticio.",
  },
  chat: {
    title: "Preguntas sobre vacunas",
    subtitle:
      "Haga una pregunta sobre una vacuna. Si adjunta una cartilla, revise el texto antes de enviar la pregunta.",
    inputPlaceholder: "Escriba su pregunta sobre vacunas",
    sendButton: "Enviar",
    exampleQuestion: "Tengo 65 años. ¿Puedo vacunarme contra el herpes zóster?",
    requestFailed: "Tess no pudo obtener una respuesta. Vuelva a intentarlo.",
    loadingAnswer: "Preparando su respuesta…",
    reviewRequired:
      "Antes de enviar la pregunta, confirme el texto de cada archivo adjunto o retire el archivo.",
    retry: "Volver a intentar",
    speakerLabels: "Identificación de hablantes",
    steerButton: "Redirigir Flujo Activo",
    steeredBadge: "Sesión Redirigida en Vivo",
    tracesHeader: "Trazas en Vivo de Agentes y Reglas",
    triggerHint: "Atajos: @ contexto · / comandos · $ vacunas y cantones",
    voiceStart: "Iniciar Voz en Mostrador",
    voiceStop: "Finalizar Llamada",
    micMute: "Silenciar Mic",
    micUnmute: "Activar Mic",
    simulateNoisyTurn: "Simular Mostrador Ruidoso (S0 + S1 + Interferencia S2)",
    you: "Tú",
    speakerPharmacist: "S0 · Farmacéutico/a",
    speakerPatient: "S1 · Paciente",
    speakerInterference: "S2 · Ruido Suprimido",
  },
  canvas: {
    title: "Lienzo DAG de Reglas y Gobernanza OpenClaw",
    subtitle:
      "Topología determinista desde OCR del carné hasta Ley Cantonal T01, Cálculo D01, KLV 2027 y VerifierAI.",
    governanceTitle: "Telemetría Sandbox Zero-Trust OpenClaw / NemoClaw",
    companionTitle: "Núcleo Bioluminiscente de Telemetría Tess",
    runVerifierAudit: "Ejecutar Auditoría VerifierAI",
  },
  deckUi: {
    prevSlide: "Anterior",
    nextSlide: "Siguiente",
    fullscreenEnter: "Pantalla Completa (F)",
    fullscreenExit: "Salir Pantalla Completa",
    backToWorkspace: "Espacio",
    videoShowcaseTitle: "Demostración en Vídeo de Tess en Farmacia",
    openVimeoExternal: "Ver en Vimeo (1253006983)",
  },
};
