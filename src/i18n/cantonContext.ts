import type { CantonIntent } from "@/application/cantonQuestions";
import { getCantonMetadata } from "@/domain/t01Repository";
import type { CantonCode, Locale } from "@/domain/types";
import { getDictionary } from "@/i18n";

const copy = {
  en: {
    selected: (name: string) => `The selected canton is ${name}.`,
    change: (control: string, empty: string) => `Open “${control}” at the top of the page and choose a canton. Choose “${empty}” to clear it.`,
    device: "This chat has no access to your device location.",
    municipality: "To check a town’s canton, enter the municipality name in the Federal Statistical Office’s official register.",
  },
  fr: {
    selected: (name: string) => `Le canton sélectionné est ${name}.`,
    change: (control: string, empty: string) => `Ouvrez « ${control} » en haut de la page et choisissez un canton. Choisissez « ${empty} » pour effacer la sélection.`,
    device: "Ce chat n’a pas accès à la position de votre appareil.",
    municipality: "Pour vérifier le canton d’une localité, saisissez le nom de la commune dans le répertoire officiel de l’Office fédéral de la statistique.",
  },
  de: {
    selected: (name: string) => `Der ausgewählte Kanton ist ${name}.`,
    change: (control: string, empty: string) => `Öffnen Sie oben auf der Seite „${control}“ und wählen Sie einen Kanton. Mit „${empty}“ heben Sie die Auswahl auf.`,
    device: "Dieser Chat hat keinen Zugriff auf Ihren Gerätestandort.",
    municipality: "Um den Kanton eines Ortes zu prüfen, geben Sie den Gemeindenamen im amtlichen Verzeichnis des Bundesamts für Statistik ein.",
  },
  it: {
    selected: (name: string) => `Il cantone selezionato è ${name}.`,
    change: (control: string, empty: string) => `Apri «${control}» in cima alla pagina e scegli un cantone. Scegli «${empty}» per cancellare la selezione.`,
    device: "Questa chat non ha accesso alla posizione del tuo dispositivo.",
    municipality: "Per verificare il cantone di una località, inserisci il nome del comune nell’elenco ufficiale dell’Ufficio federale di statistica.",
  },
  es: {
    selected: (name: string) => `El cantón seleccionado es ${name}.`,
    change: (control: string, empty: string) => `Abre «${control}» en la parte superior de la página y elige un cantón. Elige «${empty}» para borrar la selección.`,
    device: "Este chat no tiene acceso a la ubicación de tu dispositivo.",
    municipality: "Para comprobar a qué cantón pertenece una localidad, introduce el nombre del municipio en el registro oficial de la Oficina Federal de Estadística.",
  },
} satisfies Record<Locale, object>;

export function cantonContextText(intent: CantonIntent, canton: CantonCode | null | undefined, locale: Locale): string {
  const message = copy[locale];
  const { cantonLabel, unspecifiedCanton } = getDictionary(locale).topBar;
  const selection = canton
    ? message.selected(`${getCantonMetadata(canton).name} (${canton})`)
    : `${unspecifiedCanton}.`;
  if (intent === "change_canton") return message.change(cantonLabel, unspecifiedCanton);
  if (intent === "municipality_lookup") return message.municipality;
  if (intent === "device_location") return `${message.device} ${selection} ${message.municipality}`;
  return canton ? selection : `${selection} ${message.change(cantonLabel, unspecifiedCanton)}`;
}
