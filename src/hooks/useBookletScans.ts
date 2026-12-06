"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MAX_OCR_CHARS, MAX_OCR_PAGES } from "@/application/bookletUpload";
import {
  BookletImageError,
  readBookletImage,
} from "@/infrastructure/bookletImage";

type ScanError = "tooLarge" | "parseError" | "tooMuchText" | "networkError";

export interface BookletScan {
  readonly id: string;
  readonly file: File;
  readonly previewUrl: string;
  readonly status: "scanning" | "error" | "review" | "confirmed";
  readonly text: string;
  readonly confirmedAt: string | null;
  readonly error: ScanError | null;
}

interface ScanResource {
  readonly file: File;
  readonly previewUrl: string;
  controller?: AbortController;
}

function releaseImage(resource: ScanResource) {
  resource.controller?.abort();
  URL.revokeObjectURL(resource.previewUrl);
}

export function useBookletScans() {
  const [bookletScans, setScans] = useState<readonly BookletScan[]>([]);
  const [tooManyImages, setTooManyImages] = useState(false);
  const resources = useRef(new Map<string, ScanResource>());

  useEffect(() => {
    const images = resources.current;
    return () => {
      for (const image of images.values()) releaseImage(image);
      images.clear();
    };
  }, []);

  const readScan = useCallback(async (id: string) => {
    const resource = resources.current.get(id);
    if (!resource) return;
    resource.controller?.abort();
    const controller = new AbortController();
    resource.controller = controller;
    setScans((pages) =>
      pages.map((p) =>
        p.id === id ? { ...p, status: "scanning", error: null } : p,
      ),
    );
    let error: ScanError = "networkError";
    try {
      const image = await readBookletImage(resource.file);
      if (controller.signal.aborted) return;
      const response = await fetch("/api/booklet/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(image),
        signal: controller.signal,
        cache: "no-store",
      });
      if (!response.ok) {
        if (response.status === 413) error = "tooLarge";
        if (response.status === 415) error = "parseError";
        if (response.status === 422) error = "tooMuchText";
        throw new Error("Scan failed");
      }
      const data: unknown = await response.json();
      if (
        !data ||
        typeof data !== "object" ||
        !("text" in data) ||
        typeof data.text !== "string" ||
        data.text.length > MAX_OCR_CHARS
      ) {
        throw new Error("Invalid transcription");
      }
      if (controller.signal.aborted) return;
      const text = data.text;
      setScans((pages) =>
        pages.map((p) =>
          p.id === id ? { ...p, text, status: "review", error: null } : p,
        ),
      );
    } catch (cause) {
      if (controller.signal.aborted) return;
      if (cause instanceof BookletImageError) error = cause.code;
      setScans((pages) =>
        pages.map((p) => (p.id === id ? { ...p, status: "error", error } : p)),
      );
    }
  }, []);

  const addBookletImages = useCallback(
    (files: readonly File[]) => {
      if (files.length === 0) return false;
      if (resources.current.size + files.length > MAX_OCR_PAGES) {
        setTooManyImages(true);
        return false;
      }
      setTooManyImages(false);
      const pages = files.map((file): BookletScan => {
        const id = crypto.getRandomValues(new Uint32Array(4)).join("-");
        const previewUrl = URL.createObjectURL(file);
        resources.current.set(id, { file, previewUrl });
        return {
          id,
          file,
          previewUrl,
          text: "",
          status: "scanning",
          confirmedAt: null,
          error: null,
        };
      });
      setScans((current) => [...current, ...pages]);
      for (const page of pages) void readScan(page.id);
      return true;
    },
    [readScan],
  );

  const editBookletText = useCallback((id: string, text: string) => {
    if (text.length > MAX_OCR_CHARS) return;
    setScans((pages) =>
      pages.map((p) =>
        p.id === id && (p.status === "review" || p.status === "confirmed")
          ? { ...p, text, status: "review", confirmedAt: null }
          : p,
      ),
    );
  }, []);

  const confirmBookletText = useCallback((id: string) => {
    const confirmedAt = new Date().toISOString();
    setScans((pages) =>
      pages.map((p) =>
        p.id === id && p.status === "review" && p.text.trim()
          ? { ...p, status: "confirmed", confirmedAt }
          : p,
      ),
    );
  }, []);

  const removeBookletImage = useCallback((id: string) => {
    const image = resources.current.get(id);
    if (!image) return;
    releaseImage(image);
    resources.current.delete(id);
    setScans((pages) => pages.filter((p) => p.id !== id));
    setTooManyImages(false);
  }, []);

  const clearBookletScans = useCallback(() => {
    for (const image of resources.current.values()) releaseImage(image);
    resources.current.clear();
    setScans([]);
    setTooManyImages(false);
  }, []);

  const reviewedOcr = useMemo(
    () =>
      bookletScans.filter((p) => p.status === "confirmed").map((p) => p.text),
    [bookletScans],
  );

  return useMemo(
    () => ({
      bookletScans,
      tooManyImages,
      reviewedOcr,
      hasUnreviewedScans: bookletScans.length !== reviewedOcr.length,
      addBookletImages,
      editBookletText,
      confirmBookletText,
      removeBookletImage,
      retryBookletImage: readScan,
      clearBookletScans,
    }),
    [
      bookletScans,
      tooManyImages,
      reviewedOcr,
      addBookletImages,
      editBookletText,
      confirmBookletText,
      removeBookletImage,
      readScan,
      clearBookletScans,
    ],
  );
}

export type BookletScanSession = ReturnType<typeof useBookletScans>;
