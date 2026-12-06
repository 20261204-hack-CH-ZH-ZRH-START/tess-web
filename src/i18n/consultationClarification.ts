import type { Locale } from "@/domain/types";

export const CLARIFICATION_CODES = [
  "previous_doses",
  "pharmacy_canton",
  "record_holder",
  "unclear_booklet",
  "missing_authority",
  "personal_assessment",
  "clarify_question",
  "evidence_unverified",
] as const;

export type ClarificationCode = (typeof CLARIFICATION_CODES)[number];

const MESSAGES: Record<Locale, Record<ClarificationCode, string>> = {
  en: {
    previous_doses: "Have you had a dose of this vaccine before? If so, do you know the vaccine name and when you received it?",
    pharmacy_canton: "In which canton would you like to get vaccinated at a pharmacy?",
    record_holder: "Does this vaccination booklet belong to the person you’re asking about?",
    unclear_booklet: "Could you check the entry against the original booklet and confirm the wording, or upload a clearer photo?",
    missing_authority: "The available official guidance doesn't cover this situation. A pharmacist or your cantonal health authority can help you check the applicable rule.",
    personal_assessment: "A doctor or pharmacist can review your vaccination history and health details with you to assess whether this vaccine is suitable for you.",
    clarify_question: "Which vaccine or booklet entry would you like to know about?",
    evidence_unverified: "I couldn’t verify the answer against the available sources. Please try asking again.",
  },
  es: {
    previous_doses: "¿Has recibido alguna dosis de esta vacuna? Si es así, ¿recuerdas el nombre de la vacuna y cuándo te la pusieron?",
    pharmacy_canton: "¿En qué cantón te gustaría vacunarte en una farmacia?",
    record_holder: "¿La cartilla de vacunación es de la persona por la que preguntas?",
    unclear_booklet: "¿Puedes comparar la anotación con la cartilla original y confirmar qué dice, o subir una foto más nítida?",
    missing_authority: "Las indicaciones oficiales disponibles no cubren esta situación. En la farmacia o en la autoridad sanitaria de tu cantón pueden ayudarte a consultar qué norma se aplica.",
    personal_assessment: "Un médico o farmacéutico puede revisar contigo tus antecedentes de vacunación y tu estado de salud para valorar si esta vacuna es adecuada para ti.",
    clarify_question: "¿Sobre qué vacuna o anotación de la cartilla te gustaría saber más?",
    evidence_unverified: "No he podido verificar la respuesta con las fuentes disponibles. Vuelve a hacer la pregunta.",
  },
  de: {
    previous_doses: "Haben Sie bereits eine Dosis dieses Impfstoffs erhalten? Falls ja, kennen Sie den Namen des Impfstoffs und das Impfdatum?",
    pharmacy_canton: "In welchem Kanton möchten Sie sich in einer Apotheke impfen lassen?",
    record_holder: "Gehört dieser Impfausweis der Person, für die Sie fragen?",
    unclear_booklet: "Können Sie den Eintrag mit dem Original vergleichen und den Wortlaut bestätigen oder ein schärferes Foto hochladen?",
    missing_authority: "Die verfügbaren behördlichen Informationen decken diese Situation nicht ab. Ihre Apotheke oder die kantonale Gesundheitsbehörde kann Ihnen helfen, die geltende Regelung zu klären.",
    personal_assessment: "In Ihrer Arztpraxis oder Apotheke können Sie Ihre bisherigen Impfungen und Ihre gesundheitliche Situation besprechen und klären, ob dieser Impfstoff für Sie geeignet ist.",
    clarify_question: "Zu welcher Impfung oder welchem Eintrag im Impfausweis haben Sie eine Frage?",
    evidence_unverified: "Ich konnte die Antwort anhand der verfügbaren Quellen nicht überprüfen. Bitte stellen Sie Ihre Frage erneut.",
  },
  fr: {
    previous_doses: "Avez-vous déjà reçu une dose de ce vaccin ? Si oui, connaissez-vous le nom du vaccin et la date de l’injection ?",
    pharmacy_canton: "Dans quel canton souhaitez-vous vous faire vacciner en pharmacie ?",
    record_holder: "Ce carnet de vaccination appartient-il à la personne concernée par votre question ?",
    unclear_booklet: "Pouvez-vous vérifier ce qui est écrit dans le carnet original et confirmer le texte, ou ajouter une photo plus nette ?",
    missing_authority: "Les indications officielles disponibles ne couvrent pas cette situation. Votre pharmacie ou le service de la santé publique de votre canton peut vous aider à vérifier la règle applicable.",
    personal_assessment: "Votre médecin ou votre pharmacien peut examiner avec vous vos antécédents vaccinaux et votre état de santé pour déterminer si ce vaccin vous convient.",
    clarify_question: "Sur quel vaccin ou quelle inscription dans le carnet porte votre question ?",
    evidence_unverified: "Je n’ai pas pu vérifier la réponse à partir des sources disponibles. Veuillez poser à nouveau votre question.",
  },
  it: {
    previous_doses: "Hai già ricevuto una dose di questo vaccino? Se sì, ricordi il nome del vaccino e quando hai ricevuto la dose?",
    pharmacy_canton: "In quale cantone vorresti vaccinarti in farmacia?",
    record_holder: "Questo libretto di vaccinazione appartiene alla persona a cui si riferisce la tua domanda?",
    unclear_booklet: "Puoi confrontare la voce con il libretto originale e confermare il testo, oppure caricare una foto più nitida?",
    missing_authority: "Le indicazioni ufficiali disponibili non coprono questa situazione. La tua farmacia o l’autorità sanitaria del tuo cantone può aiutarti a verificare quale regola si applica.",
    personal_assessment: "Il medico o il farmacista può valutare con te le vaccinazioni che hai già ricevuto e il tuo stato di salute per capire se questo vaccino è adatto a te.",
    clarify_question: "Su quale vaccino o voce del libretto vorresti avere informazioni?",
    evidence_unverified: "Non ho potuto verificare la risposta con le fonti disponibili. Prova a ripetere la domanda.",
  },
};

export function consultationClarification(locale: Locale, code: ClarificationCode): string {
  return MESSAGES[locale][code];
}
