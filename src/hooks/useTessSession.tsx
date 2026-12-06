"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  type BookletId,
  bookletToPatientIntake,
  getBookletPreset,
} from "@/domain/bookletPresets";
import { evaluatePatientCounter } from "@/domain/scheduleCalculator";
import type {
  CantonCode,
  DoseRecord,
  Locale,
  PatientIntake,
  RedFlagGates,
} from "@/domain/types";
import {
  DEMO_PHARMACIST,
  EMPTY_GATES,
  type PharmacistSession,
  type TessSessionContextValue,
  type ThemeMode,
} from "@/hooks/tessSessionTypes";
import { useBookletScans } from "@/hooks/useBookletScans";
import { usePatientPassport } from "@/hooks/usePatientPassport";
import { getDictionary } from "@/i18n";

export type {
  PharmacistSession,
  TessSessionContextValue,
  ThemeMode,
} from "@/hooks/tessSessionTypes";

const TessSessionContext = createContext<TessSessionContextValue | null>(null);

export function TessSessionProvider({
  children,
}: {
  readonly children: ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [pharmacist, setPharmacist] = useState<PharmacistSession>({
    ...DEMO_PHARMACIST,
    loggedIn: false,
  });
  const [activeBookletId, setActiveBookletId] = useState<BookletId | null>(
    "B1",
  );
  const [selectedSampleId, setSelectedSampleId] = useState<BookletId | null>(
    null,
  );
  // An untouched selector allows a canton mentioned in an earlier patient question.
  // Clearing a selection explicitly requests the nationwide view.
  const [selectedCanton, setSelectedCanton] = useState<CantonCode | null>();
  const [sessionRevision, setSessionRevision] = useState(0);
  const scans = useBookletScans();
  const passport = usePatientPassport();
  const { addBookletImages, clearBookletScans } = scans;
  const { clearPassport } = passport;
  const [intake, setIntake] = useState<PatientIntake>(() =>
    bookletToPatientIntake(getBookletPreset("B1")),
  );
  const [relaySelections, setRelaySelections] = useState<
    Record<string, "A" | "B">
  >({});
  const [wipedBannerVisible, setWipedBannerVisible] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);

  const dict = useMemo(() => getDictionary(locale), [locale]);
  const evaluation = useMemo(() => evaluatePatientCounter(intake), [intake]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);
  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
    [],
  );
  const loginDemoPharmacist = useCallback(
    () => setPharmacist(DEMO_PHARMACIST),
    [],
  );
  const loginCustomPharmacist = useCallback((email: string, fphId: string) => {
    setPharmacist({
      loggedIn: true,
      fullName: email.split("@")[0] || "Pharmacist",
      pharmacyName: "Swiss Offizin Session",
      fphCertificate: fphId || "FPH Verified",
      isDemoSandbox: false,
    });
  }, []);

  const setCanton = useCallback((canton: CantonCode | null) => {
    setSelectedCanton(canton);
    if (canton) setIntake((prev) => ({ ...prev, canton }));
  }, []);

  const updatePatientMeta = useCallback(
    (
      patch: Partial<
        Pick<
          PatientIntake,
          "patientLabel" | "birthDateIso" | "sex" | "allergyNote"
        >
      >,
    ) => setIntake((prev) => ({ ...prev, ...patch })),
    [],
  );

  const toggleGate = useCallback((gateKey: keyof RedFlagGates) => {
    setIntake((prev) => {
      if (gateKey === "pregnancyWeeks") return prev;
      const nextVal = !prev.gates[gateKey];
      return {
        ...prev,
        gates: {
          ...prev.gates,
          [gateKey]: nextVal,
          pregnancyWeeks:
            gateKey === "pregnant"
              ? nextVal
                ? (prev.gates.pregnancyWeeks ?? 33)
                : null
              : prev.gates.pregnancyWeeks,
        },
      };
    });
  }, []);

  const setPregnancyWeeks = useCallback((weeks: number | null) => {
    setIntake((prev) => ({
      ...prev,
      gates: { ...prev.gates, pregnant: weeks !== null, pregnancyWeeks: weeks },
    }));
  }, []);

  const loadBookletPreset = useCallback(
    (id: BookletId) => {
      clearBookletScans();
      clearPassport();
      setSessionRevision((n) => n + 1);
      setSelectedSampleId(id);
      setSelectedCanton(undefined);
      setActiveBookletId(id);
      setIntake(bookletToPatientIntake(getBookletPreset(id)));
      setRelaySelections({});
      setWipedBannerVisible(false);
    },
    [clearBookletScans, clearPassport],
  );

  const attachBookletImages = useCallback(
    (files: readonly File[]) => {
      if (!addBookletImages(files)) return false;
      if (selectedSampleId) {
        clearPassport();
        setSelectedCanton(undefined);
        setSessionRevision((n) => n + 1);
      }
      setSelectedSampleId(null);
      setWipedBannerVisible(false);
      return true;
    },
    [addBookletImages, selectedSampleId, clearPassport],
  );

  const updateDoseRow = useCallback(
    (doseId: string, patch: Partial<DoseRecord>) => {
      setIntake((prev) => ({
        ...prev,
        doses: prev.doses.map((r) =>
          r.id === doseId ? { ...r, ...patch } : r,
        ),
      }));
    },
    [],
  );

  const addDoseRow = useCallback((row: DoseRecord) => {
    setIntake((prev) => ({ ...prev, doses: [...prev.doses, row] }));
  }, []);

  const removeDoseRow = useCallback((doseId: string) => {
    setIntake((prev) => ({
      ...prev,
      doses: prev.doses.filter((r) => r.id !== doseId),
    }));
  }, []);

  const chooseRelayHypothesis = useCallback(
    (ambiguityId: string, choice: "A" | "B", setsLessThan3Dt: boolean) => {
      setRelaySelections((prev) => ({ ...prev, [ambiguityId]: choice }));
      setIntake((prev) => ({
        ...prev,
        gates: {
          ...prev.gates,
          lessThan3PrimaryDt: setsLessThan3Dt
            ? choice === "B"
            : prev.gates.lessThan3PrimaryDt,
        },
      }));
    },
    [],
  );

  const replaceIntake = useCallback(
    (next: PatientIntake, bookletId?: BookletId | null) => {
      setIntake(next);
      if (bookletId !== undefined) setActiveBookletId(bookletId);
      setWipedBannerVisible(false);
    },
    [],
  );

  const wipeRamSession = useCallback(() => {
    clearBookletScans();
    clearPassport();
    setSessionRevision((n) => n + 1);
    setSelectedSampleId(null);
    setSelectedCanton(undefined);
    setActiveBookletId(null);
    setRelaySelections({});
    setIntake({
      patientLabel: "Anonymous Counter Walk-In",
      birthDateIso: "1988-06-15",
      sex: "f",
      canton: "ZH",
      allergyNote: "",
      gates: { ...EMPTY_GATES },
      doses: [],
    });
    setWipedBannerVisible(true);
  }, [clearBookletScans, clearPassport]);

  const value = useMemo<TessSessionContextValue>(
    () => ({
      ...passport,
      ...scans,
      addBookletImages: attachBookletImages,
      selectedSampleId,
      selectedCanton,
      sessionRevision,
      locale,
      dict,
      theme,
      pharmacist,
      activeBookletId,
      intake,
      evaluation,
      relaySelections,
      wipedBannerVisible,
      setLocale,
      toggleTheme,
      loginDemoPharmacist,
      loginCustomPharmacist,
      setCanton,
      updatePatientMeta,
      toggleGate,
      setPregnancyWeeks,
      loadBookletPreset,
      updateDoseRow,
      addDoseRow,
      removeDoseRow,
      chooseRelayHypothesis,
      replaceIntake,
      wipeRamSession,
    }),
    [
      passport,
      scans,
      attachBookletImages,
      selectedSampleId,
      selectedCanton,
      sessionRevision,
      locale,
      dict,
      theme,
      pharmacist,
      activeBookletId,
      intake,
      evaluation,
      relaySelections,
      wipedBannerVisible,
      setLocale,
      toggleTheme,
      loginDemoPharmacist,
      loginCustomPharmacist,
      setCanton,
      updatePatientMeta,
      toggleGate,
      setPregnancyWeeks,
      loadBookletPreset,
      updateDoseRow,
      addDoseRow,
      removeDoseRow,
      chooseRelayHypothesis,
      replaceIntake,
      wipeRamSession,
    ],
  );

  return (
    <TessSessionContext.Provider value={value}>
      {children}
    </TessSessionContext.Provider>
  );
}

export function useTessSession(): TessSessionContextValue {
  const ctx = useContext(TessSessionContext);
  if (!ctx) {
    throw new Error("useTessSession must be used within TessSessionProvider");
  }
  return ctx;
}
