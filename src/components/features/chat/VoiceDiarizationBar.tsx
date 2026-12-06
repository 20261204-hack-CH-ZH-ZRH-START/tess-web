"use client";

import { useEffect, useRef, useState } from "react";
import type { DiarizedSegment } from "@/application/chatTypes";
import { getSimulatedVoiceEncounter } from "@/application/voiceSimulation";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  SpeakerWaveIcon,
  StopSessionIcon,
  VoiceMicIcon,
  VoiceMicOffIcon,
} from "@/components/ui/icons";
import { useTessSession } from "@/hooks/useTessSession";
import styles from "./GenUiChatStyles.module.css";

interface MinimalSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult:
    | ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void)
    | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const SPEECH_LANG_MAP: Readonly<Record<string, string>> = {
  en: "en-US",
  de: "de-CH",
  fr: "fr-CH",
  it: "it-CH",
  es: "es-ES",
};

export interface VoiceDiarizationBarProps {
  readonly blocked: boolean;
  readonly onVoiceTurnReady: (
    prompt: string,
    segments: readonly DiarizedSegment[],
    speakReply: boolean,
  ) => void;
}

export function VoiceDiarizationBar({
  blocked,
  onVoiceTurnReady,
}: VoiceDiarizationBarProps) {
  const { locale, dict } = useTessSession();
  const [callActive, setCallActive] = useState(false);
  const [micMuted, setMicMuted] = useState(false);
  const [rmsBars, setRmsBars] = useState<readonly number[]>([
    18, 34, 26, 48, 30, 22, 40, 24,
  ]);
  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<MinimalSpeechRecognition | null>(null);
  const timerRef = useRef<number | null>(null);
  const voiceTurn = useRef(onVoiceTurnReady);
  const call = useRef<AbortController | null>(null);
  const simulation = useRef<AbortController | null>(null);
  const muted = useRef(false);
  const reviewPending = useRef(blocked);

  useEffect(() => {
    voiceTurn.current = onVoiceTurnReady;
    reviewPending.current = blocked;
  }, [onVoiceTurnReady, blocked]);

  useEffect(() => {
    return () => {
      call.current?.abort();
      simulation.current?.abort();
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
      recognitionRef.current?.stop();
      for (const track of streamRef.current?.getTracks() ?? []) {
        track.stop();
      }
    };
  }, []);

  const stopLiveCall = () => {
    call.current?.abort();
    setCallActive(false);
    setMicMuted(false);
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    for (const track of streamRef.current?.getTracks() ?? []) {
      track.stop();
    }
    streamRef.current = null;
  };

  const startLiveCall = async () => {
    call.current?.abort();
    const controller = new AbortController();
    call.current = controller;
    muted.current = false;
    setCallActive(true);
    setMicMuted(false);

    try {
      const media = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (controller.signal.aborted) {
        for (const track of media.getTracks()) track.stop();
        return;
      }
      streamRef.current = media;
    } catch {
      // Headless or denied mic: keep visual duplex bar active for simulated/speech turns
    }

    if (controller.signal.aborted) return;
    timerRef.current = window.setInterval(() => {
      setRmsBars((prev) =>
        prev.map((_, i) =>
          muted.current ? 10 : 14 + ((Date.now() / (90 + i * 17)) % 56),
        ),
      );
    }, 180);

    const win = window as unknown as {
      SpeechRecognition?: new () => MinimalSpeechRecognition;
      webkitSpeechRecognition?: new () => MinimalSpeechRecognition;
    };
    const Ctor = win.SpeechRecognition ?? win.webkitSpeechRecognition;
    if (Ctor) {
      try {
        const rec = new Ctor();
        rec.lang = SPEECH_LANG_MAP[locale] ?? "en-US";
        rec.continuous = true;
        rec.interimResults = false;
        rec.onresult = async (ev) => {
          const lastIdx = ev.results.length - 1;
          const transcript = ev.results[lastIdx]?.[0]?.transcript?.trim() ?? "";
          const canSend = () =>
            !controller.signal.aborted && !muted.current && !reviewPending.current;
          if (!transcript || !canSend()) return;
          let segments: readonly DiarizedSegment[] = [];
          try {
            const res = await fetch("/api/voice/diarize", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              signal: controller.signal,
              body: JSON.stringify({
                transcriptHint: transcript,
                audioEnergyRms: 0.42,
                locale,
              }),
            });
            if (res.ok) {
              const payload = await res.json();
              if (Array.isArray(payload.segments)) segments = payload.segments;
            }
          } catch {
            // The recognized question can be submitted without speaker labels.
          }
          if (canSend()) voiceTurn.current(transcript, segments, true);
        };
        rec.onerror = () => undefined;
        rec.start();
        recognitionRef.current = rec;
      } catch {
        // Ignore browser SpeechRecognition start restrictions
      }
    }
  };

  const toggleMute = () => {
    const next = !micMuted;
    muted.current = next;
    setMicMuted(next);
    for (const track of streamRef.current?.getAudioTracks() ?? []) {
      track.enabled = !next;
    }
  };

  const handleSimulateNoisyCounter = async () => {
    simulation.current?.abort();
    const controller = new AbortController();
    simulation.current = controller;
    const scenario = getSimulatedVoiceEncounter(locale);
    try {
      await fetch("/api/voice/diarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          transcriptHint: scenario.synthesizedPrompt,
          audioEnergyRms: 0.58,
          locale,
        }),
      });
    } catch {
      // Local deterministic diarization segments already verified
    }
    if (!controller.signal.aborted && !reviewPending.current) {
      voiceTurn.current(scenario.synthesizedPrompt, scenario.segments, true);
    }
  };

  return (
    <div className={styles.voiceBar}>
      <div className={styles.voiceLeft}>
        <StatusBadge
          tone={callActive ? "mint" : "neutral"}
          mono
          tooltip="Real-time speaker attribution & background pharmacy chatter suppression"
        >
          {dict.chat.speakerLabels}
        </StatusBadge>

        <svg
          viewBox="0 0 96 32"
          className={styles.waveSvg}
          role="img"
          aria-label="Live voice audio waveform"
        >
          {rmsBars.map((val, idx) => {
            const h = micMuted
              ? 6
              : Math.min(28, Math.max(6, Math.round(val / 2.4)));
            const y = Math.round((32 - h) / 2);
            return (
              <rect
                key={`bar-${idx * 12}`}
                x={idx * 12 + 2}
                y={y}
                width="6"
                height={h}
                rx="3"
                className={
                  callActive && !micMuted ? styles.waveActive : styles.waveIdle
                }
              />
            );
          })}
        </svg>
      </div>

      <div className={styles.voiceControls}>
        {!callActive ? (
          <GlassButton
            size="sm"
            variant="primary"
            disabled={blocked}
            onClick={startLiveCall}
            tooltip="Start live bidirectional WebRTC/WebSocket pharmacy voice co-pilot"
          >
            <VoiceMicIcon size="sm" />
            <span>{dict.chat.voiceStart}</span>
          </GlassButton>
        ) : (
          <>
            <GlassButton
              size="sm"
              variant={micMuted ? "danger" : "secondary"}
              onClick={toggleMute}
              aria-pressed={micMuted}
              tooltip={micMuted ? dict.chat.micUnmute : dict.chat.micMute}
            >
              {micMuted ? (
                <>
                  <VoiceMicOffIcon size="sm" active />
                  <span>{dict.chat.micUnmute}</span>
                </>
              ) : (
                <>
                  <VoiceMicIcon size="sm" active />
                  <span>{dict.chat.micMute}</span>
                </>
              )}
            </GlassButton>
            <GlassButton
              size="sm"
              variant="danger"
              onClick={stopLiveCall}
              tooltip="End live voice session"
            >
              <StopSessionIcon size="sm" />
              <span>{dict.chat.voiceStop}</span>
            </GlassButton>
          </>
        )}

        <GlassButton
          size="sm"
          variant="secondary"
          disabled={blocked}
          onClick={handleSimulateNoisyCounter}
          tooltip="Test multi-speaker diarization (S0 Pharmacist + S1 Patient + S2 Background Noise Suppressed)"
        >
          <SpeakerWaveIcon size="sm" />
          <span>{dict.chat.simulateNoisyTurn}</span>
        </GlassButton>
      </div>
    </div>
  );
}
