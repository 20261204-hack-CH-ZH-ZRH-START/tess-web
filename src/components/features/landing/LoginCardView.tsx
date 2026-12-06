"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { GlassCard } from "@/components/ui/cards/GlassCard";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  ArrowRightIcon,
  CounterCrossIcon,
  OrbSparklesIcon,
} from "@/components/ui/icons";
import { TopUtilityBar } from "@/components/ui/navigation/TopUtilityBar";
import { useTessSession } from "@/hooks/useTessSession";
import styles from "./LoginCardStyles.module.css";

export function LoginCardView() {
  const router = useRouter();
  const { dict, loginDemoPharmacist, loginCustomPharmacist } = useTessSession();
  const [email, setEmail] = useState("elena.vogt@paradeplatz-apotheke.ch");
  const [fphId, setFphId] = useState("FPH-VAC-2026-8841");

  const handleInstantDemo = () => {
    loginDemoPharmacist();
    router.push("/workspace");
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    loginCustomPharmacist(email, fphId);
    router.push("/workspace");
  };

  return (
    <div className={styles.page}>
      <TopUtilityBar showWorkspaceControls={false} />
      <main className={styles.centerStage}>
        <GlassCard
          title={dict.loginTitle}
          subtitle={dict.loginSubtitle}
          medallion={<CounterCrossIcon size="md" />}
          highlight
          className={styles.cardWidth}
        >
          <div className={styles.demoBox}>
            <StatusBadge
              tone="mint"
              tooltip="Instant zero-credential hackathon sandbox access"
            >
              Recommended · Instant Counter Sandbox
            </StatusBadge>
            <p className={styles.demoIdentity}>{dict.demoPharmacistBadge}</p>
            <GlassButton
              variant="primary"
              size="lg"
              onClick={handleInstantDemo}
              className={styles.fullBtn}
            >
              <OrbSparklesIcon size="sm" />
              <span>{dict.oneClickDemoLogin}</span>
            </GlassButton>
          </div>

          <div className={styles.divider}>
            <span>FPH Offizin Session</span>
          </div>

          <form onSubmit={handleFormSubmit} className={styles.form}>
            <label className={styles.field}>
              <span>{dict.loginEmailLabel}</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
              />
            </label>

            <label className={styles.field}>
              <span>{dict.loginFphLabel}</span>
              <input
                type="text"
                required
                value={fphId}
                onChange={(e) => setFphId(e.target.value)}
                className={styles.input}
              />
            </label>

            <GlassButton
              type="submit"
              variant="secondary"
              size="md"
              className={styles.fullBtn}
            >
              <span>{dict.loginSubmit}</span>
              <ArrowRightIcon size="sm" />
            </GlassButton>
          </form>
        </GlassCard>
      </main>
    </div>
  );
}
