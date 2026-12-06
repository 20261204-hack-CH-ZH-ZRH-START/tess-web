import { getAllCantons } from "@/domain/t01Repository";

export const CANTON_INTENTS = ["selected_canton", "change_canton", "device_location", "municipality_lookup"] as const;
export type CantonIntent = (typeof CANTON_INTENTS)[number];

function normalizeQuestion(question: string): string {
  return question.replace(/^\s*\/canton\s+/i, "").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim()
    .replace(/^(?:please |can you tell me |tell me |could you tell me )/, "")
    .replace(/ (?:please|again|right now|now|currently|here|in this (?:chat|session|app|consultation)|in the (?:app|dropdown|selector))$/, "");
}

// Match the whole question. A question about rules, previous statements or a
// printed canton on a booklet must go through the evidence-checked consultation.
const selected = [
  /^(?:in )?(?:what|whats|which) (?:swiss )?canton(?: (?:am i(?: currently)?(?: in)?|are we(?: in)?|im(?: in)?|i am(?: in)?|is (?:currently )?(?:chosen|selected|active|set)|do i have selected|have i (?:chosen|selected)|did (?:i|we) (?:choose|pick|select)|(?:are (?:we|you)|am i) using|is (?:this|it)))?$/,
  /^(?:(?:whats|what is|show(?: me)?|which is) )?(?:(?:my|our|the|this) )?(?:current(?:ly)? |active |selected )?(?:swiss )?canton(?: (?:selection|setting|set to))?$/,
  /^(?:dans )?quel(?: est (?:mon|notre|le))? canton(?: (?:suis je|sommes nous|est (?:actuellement )?(?:selectionne|choisi)|ai je (?:choisi|selectionne)|actuel))?(?: (?:maintenant|actuellement))?$/,
  /^(?:in )?welche[mrns]? kanton(?: (?:bin ich|sind wir|ist (?:gerade |aktuell )?(?:ausgewahlt|gewahlt|eingestellt)|habe ich (?:ausgewahlt|gewahlt)))(?: (?:jetzt|gerade|aktuell))?$|^(?:was ist )?mein (?:aktueller |ausgewahlter )?kanton$/,
  /^(?:in )?quale cantone (?:e (?:attualmente )?selezionato|ho (?:scelto|selezionato)|mi trovo|sono|siamo)(?: (?:adesso|ora))?$|^qual e il (?:mio )?cantone (?:attuale|selezionato)$/,
  /^(?:en )?que canton (?:estoy|estamos|tengo seleccionado|seleccione|esta (?:actualmente )?seleccionado)(?: (?:ahora|ahora mismo|actualmente))?$|^cual es (?:mi|el) canton(?: actual| seleccionado)?$/,
];

const change = [
  /^(?:how (?:do|can) i |where (?:do|can) i )(?:change|switch|choose|select|set|clear|remove) (?:my |the |a |another )?(?:swiss )?canton(?: selection)?$/,
  /^comment (?:puis je )?(?:changer|choisir|selectionner|effacer) (?:de |mon |le |un )?canton$/,
  /^wie (?:kann ich (?:meinen |den |einen )?kanton (?:andern|wechseln|auswahlen)|(?:andere|wechsle) ich (?:meinen |den )?kanton)$/,
  /^come (?:posso )?(?:cambiare|cambio|scegliere|selezionare) (?:il |il mio |un )?cantone$/,
  /^como (?:puedo )?(?:cambiar|cambio|elegir|seleccionar) (?:de |mi |el |un )?canton$/,
];

const device = [
  /^(?:where am i(?: (?:physically|located))?|(?:whats|what is|do you know|can you (?:see|detect)) my (?:actual |current |physical |gps |device )?(?:location|coordinates)|(?:which|what) canton am i (?:physically|actually) in)$/,
  /^(?:which|what) canton am i (?:physically )?in (?:according to|based on|using) (?:my |the )?(?:phones? |devices? )?(?:gps|location|coordinates)$/,
  /^(?:ou suis je(?: (?:physiquement|situe))?|quelle est ma (?:position|localisation)(?: (?:actuelle|gps))?|wo bin ich(?: (?:gerade|jetzt|tatsachlich))?|wo ist mein (?:aktueller )?standort|dove (?:sono|mi trovo)(?: (?:adesso|fisicamente))?|donde (?:estoy|me encuentro)(?: (?:ahora|fisicamente))?|cual es mi ubicacion(?: actual| gps)?)$/,
];

const cantonLabels = new Set(getAllCantons().flatMap(({ code, name }) => [normalizeQuestion(code), normalizeQuestion(name)]));

const municipality = [
  /^(?:what|which) (?:swiss )?canton (?:is|does) [a-z]+(?: [a-z]+){0,4} (?:in|belong to)$/,
  /^(?:in )?which canton is (?:the (?:town|city|municipality) of )?[a-z]+(?: [a-z]+){0,3} located$/,
  /^dans quel canton (?:se trouve|est situee?|est) [a-z]+(?: [a-z]+){0,3}$/,
  /^in welchem kanton (?:liegt|befindet sich) [a-z]+(?: [a-z]+){0,3}$/,
  /^in quale cantone si trova [a-z]+(?: [a-z]+){0,3}$/,
  /^en que canton (?:esta|se encuentra) [a-z]+(?: [a-z]+){0,3}$/,
];

export function standaloneCantonIntent(question: string): CantonIntent | undefined {
  const text = normalizeQuestion(question);
  if (selected.some((pattern) => pattern.test(text))) return "selected_canton";
  const namedSelection = /^is (.+) (?:currently )?(?:selected|chosen|active)$/.exec(text);
  if (namedSelection && cantonLabels.has(namedSelection[1])) return "selected_canton";
  if (change.some((pattern) => pattern.test(text))) return "change_canton";
  if (device.some((pattern) => pattern.test(text))) return "device_location";
  const namedLocation = /^am i (?:currently )?in (.+)$/.exec(text);
  if (namedLocation && cantonLabels.has(namedLocation[1])) return "device_location";
  // Exclude documentary/state qualifiers which can also fit a town's grammar.
  if (!/\b(?:my|our|it|that|this|selected|booklet|record|page|photo|vaccin\w*|carnet|impfausweis|cartilla|libretto|selezionato|selectionne|seleccionado)\b/.test(text)
    && municipality.some((pattern) => pattern.test(text))) return "municipality_lookup";
}

export function hasSelectionClause(question: string): boolean {
  return question.split(/[?!.;,]|\s+\b(?:and|et|und|e|y)\b\s+/i)
    .some((clause) => standaloneCantonIntent(clause.trim()) === "selected_canton");
}

export function mentionsCantonOrLocation(question: string): boolean {
  return /\b(?:canton\w*|kanton\w*|gps|location|standort|localisation|ubicacion|posizione|municipalit\w*|commune|gemeinde|comune|municipio)\b/.test(normalizeQuestion(question));
}
