import type { Locale } from "@/domain/types";

const en = {
  sampleBooklets: "Sample booklets",
  addImages: "Attach booklet images",
  uploadNote:
    "Images go to the cloud service for scanning. Only the text you confirm is included with your question.",
  scanning: "Reading image…",
  reviewHint:
    "Compare the text with the image, correct any errors, then confirm it before asking a question.",
  transcription: "OCR text",
  noText:
    "No readable text found. Enter the text you can see or remove the image.",
  confirm: "Confirm text",
  confirmed: "Text confirmed",
  remove: "Remove image",
  retry: "Try again",
  ask: "Ask a question",
  preview: "View original image",
  closePreview: "Close preview",
  capture: "Take a photo",
  parseError: "This image could not be read. Try a JPEG, PNG, WebP or GIF.",
  networkError: "The scan failed. Try again.",
  tooMuchText: "Crop this page into smaller sections and attach each section.",
  tooLarge: "This image exceeds the upload limit. Select a smaller version.",
  tooMany: "The image limit has been reached. Remove a page to add another.",
};

export const bookletScanCopy = {
  en,
  es: {
    sampleBooklets: "Cartillas de ejemplo",
    addImages: "Adjuntar imágenes de la cartilla",
    uploadNote:
      "Las imágenes se envían al servicio en la nube para leer el texto. Tu pregunta solo incluye el texto que confirmes.",
    scanning: "Leyendo la imagen…",
    reviewHint:
      "Compara el texto con la imagen, corrige los errores y confirma el texto antes de hacer una pregunta.",
    transcription: "Texto OCR",
    noText:
      "No se ha detectado texto legible. Escribe lo que puedas leer o quita la imagen.",
    confirm: "Confirmar texto",
    confirmed: "Texto confirmado",
    remove: "Quitar imagen",
    retry: "Reintentar",
    ask: "Hacer una pregunta",
    preview: "Ver imagen original",
    closePreview: "Cerrar vista previa",
    capture: "Hacer una foto",
    parseError:
      "No se ha podido leer la imagen. Prueba con un archivo JPEG, PNG, WebP o GIF.",
    networkError: "No se ha podido escanear la imagen. Inténtalo de nuevo.",
    tooMuchText: "Recorta la página en secciones más pequeñas y adjunta cada sección.",
    tooLarge: "La imagen supera el tamaño máximo. Elige una versión más pequeña.",
    tooMany:
      "Has alcanzado el límite de imágenes. Quita una página para añadir otra.",
  },
  de: {
    sampleBooklets: "Musterimpfausweise",
    addImages: "Bilder des Impfausweises anhängen",
    uploadNote:
      "Die Bilder werden zur Texterkennung an den Cloud-Dienst gesendet. Ihrer Frage wird nur der von Ihnen bestätigte Text beigefügt.",
    scanning: "Bild wird gelesen…",
    reviewHint:
      "Vergleichen Sie den Text mit dem Bild, korrigieren Sie Fehler und bestätigen Sie den Text, bevor Sie eine Frage stellen.",
    transcription: "OCR-Text",
    noText:
      "Kein lesbarer Text erkannt. Geben Sie ein, was Sie lesen können, oder entfernen Sie das Bild.",
    confirm: "Text bestätigen",
    confirmed: "Text bestätigt",
    remove: "Bild entfernen",
    retry: "Erneut versuchen",
    ask: "Frage stellen",
    preview: "Originalbild anzeigen",
    closePreview: "Vorschau schliessen",
    capture: "Foto aufnehmen",
    parseError:
      "Das Bild konnte nicht gelesen werden. Versuchen Sie es mit einer JPEG-, PNG-, WebP- oder GIF-Datei.",
    networkError: "Der Scan ist fehlgeschlagen. Versuchen Sie es erneut.",
    tooMuchText: "Teilen Sie diese Seite in kleinere Bildausschnitte und hängen Sie sie einzeln an.",
    tooLarge: "Das Bild ist zu gross. Wählen Sie eine kleinere Version.",
    tooMany:
      "Die maximale Bildanzahl ist erreicht. Entfernen Sie eine Seite, um eine weitere hinzuzufügen.",
  },
  fr: {
    sampleBooklets: "Exemples de carnets",
    addImages: "Joindre des images du carnet",
    uploadNote:
      "Les images sont envoyées au service cloud pour en extraire le texte. Seul le texte que vous confirmez accompagne votre question.",
    scanning: "Lecture de l’image…",
    reviewHint:
      "Comparez le texte à l’image, corrigez les erreurs puis confirmez le texte avant de poser une question.",
    transcription: "Texte OCR",
    noText:
      "Aucun texte lisible détecté. Saisissez le texte que vous pouvez lire ou retirez l’image.",
    confirm: "Confirmer le texte",
    confirmed: "Texte confirmé",
    remove: "Retirer l’image",
    retry: "Réessayer",
    ask: "Poser une question",
    preview: "Voir l’image originale",
    closePreview: "Fermer l’aperçu",
    capture: "Prendre une photo",
    parseError:
      "Impossible de lire cette image. Essayez un fichier JPEG, PNG, WebP ou GIF.",
    networkError: "La lecture de l’image a échoué. Réessayez.",
    tooMuchText: "Découpez cette page en petites sections et joignez-les séparément.",
    tooLarge:
      "Cette image dépasse la taille maximale. Choisissez une version plus petite.",
    tooMany:
      "La limite d’images est atteinte. Retirez une page pour en ajouter une autre.",
  },
  it: {
    sampleBooklets: "Esempi di libretti",
    addImages: "Allega immagini del libretto",
    uploadNote:
      "Le immagini vengono inviate al servizio cloud per estrarne il testo. La tua domanda include solo il testo che confermi.",
    scanning: "Lettura dell’immagine…",
    reviewHint:
      "Confronta il testo con l’immagine, correggi gli errori e conferma il testo prima di fare una domanda.",
    transcription: "Testo OCR",
    noText:
      "Nessun testo leggibile rilevato. Inserisci ciò che riesci a leggere o rimuovi l’immagine.",
    confirm: "Conferma testo",
    confirmed: "Testo confermato",
    remove: "Rimuovi immagine",
    retry: "Riprova",
    ask: "Fai una domanda",
    preview: "Mostra l’immagine originale",
    closePreview: "Chiudi anteprima",
    capture: "Scatta una foto",
    parseError:
      "Impossibile leggere l’immagine. Prova con un file JPEG, PNG, WebP o GIF.",
    networkError: "La scansione non è riuscita. Riprova.",
    tooMuchText: "Ritaglia la pagina in sezioni più piccole e allegale separatamente.",
    tooLarge:
      "L’immagine supera le dimensioni consentite. Scegli una versione più piccola.",
    tooMany:
      "Hai raggiunto il limite di immagini. Rimuovi una pagina per aggiungerne un’altra.",
  },
} satisfies Record<Locale, typeof en>;
