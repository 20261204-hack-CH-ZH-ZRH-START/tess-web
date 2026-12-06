"use client";

import { type FormEvent, useState } from "react";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import type { Locale } from "@/domain/types";
import {
  PASSPORT_NOTE_LIMIT,
  PASSPORT_TITLE_LIMIT,
  type PassportEntryDraft,
  todayIso,
  validPassportEntry,
} from "@/hooks/usePatientPassport";
import styles from "./PassportEntryFormStyles.module.css";

const labels = {
  en: {
    vaccine: "Vaccine name",
    visit: "Reason for visit",
    date: "Date (if known)",
    note: "Notes (optional)",
    save: "Save entry",
    cancel: "Cancel",
    error: "Enter a name or reason, and check the date.",
  },
  es: {
    vaccine: "Nombre de la vacuna",
    visit: "Motivo de la visita",
    date: "Fecha (si se conoce)",
    note: "Notas (opcional)",
    save: "Guardar registro",
    cancel: "Cancelar",
    error: "Introduce un nombre o motivo y comprueba la fecha.",
  },
  de: {
    vaccine: "Name des Impfstoffs",
    visit: "Anlass des Besuchs",
    date: "Datum (falls bekannt)",
    note: "Notizen (optional)",
    save: "Eintrag speichern",
    cancel: "Abbrechen",
    error: "Bitte einen Namen oder Anlass eingeben und das Datum prüfen.",
  },
  fr: {
    vaccine: "Nom du vaccin",
    visit: "Motif de la visite",
    date: "Date (si connue)",
    note: "Notes (facultatif)",
    save: "Enregistrer",
    cancel: "Annuler",
    error: "Saisissez un nom ou un motif et vérifiez la date.",
  },
  it: {
    vaccine: "Nome del vaccino",
    visit: "Motivo della visita",
    date: "Data (se nota)",
    note: "Note (facoltative)",
    save: "Salva voce",
    cancel: "Annulla",
    error: "Inserisci un nome o un motivo e verifica la data.",
  },
} as const;

interface PassportEntryFormProps {
  readonly kind: PassportEntryDraft["kind"];
  readonly onSave: (draft: PassportEntryDraft) => void;
  readonly onCancel: () => void;
  readonly locale?: Locale;
}

export function PassportEntryForm({
  kind,
  locale = "en",
  onSave,
  onCancel,
}: PassportEntryFormProps) {
  const copy = labels[locale];
  const [error, setError] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const draft = {
      kind,
      title: String(fields.get("title") ?? "").trim(),
      dateIso: String(fields.get("dateIso") ?? ""),
      note: String(fields.get("note") ?? "").trim(),
    };
    if (!validPassportEntry(draft)) {
      setError(true);
      return;
    }
    onSave(draft);
  };

  return (
    <form
      className={styles.form}
      onSubmit={submit}
      onChange={() => setError(false)}
    >
      <label className={styles.field}>
        {copy[kind]}
        <input
          name="title"
          type="text"
          required
          maxLength={PASSPORT_TITLE_LIMIT}
        />
      </label>
      <label className={styles.field}>
        {copy.date}
        <input name="dateIso" type="date" min="0001-01-01" max={todayIso()} />
      </label>
      <label className={`${styles.field} ${styles.wide}`}>
        {copy.note}
        <textarea name="note" rows={2} maxLength={PASSPORT_NOTE_LIMIT} />
      </label>
      {error && (
        <p role="alert" className={styles.error}>
          {copy.error}
        </p>
      )}
      <div className={styles.actions}>
        <GlassButton size="sm" variant="primary" type="submit">
          {copy.save}
        </GlassButton>
        <GlassButton size="sm" variant="ghost" onClick={onCancel}>
          {copy.cancel}
        </GlassButton>
      </div>
    </form>
  );
}
