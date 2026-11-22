"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

export type BossProps = { reacting: boolean };

const loading = () => <div style={{ width: 120, height: 120 }} />;

const REGISTRY: Record<string, ComponentType<BossProps>> = {
  grimm: dynamic(() => import("@/components/bosses/Grimm"), { ssr: false, loading }),
  "dung-defender": dynamic(() => import("@/components/bosses/DungDefender"), { ssr: false, loading }),
  nosk: dynamic(() => import("@/components/bosses/Nosk"), { ssr: false, loading }),
  "broken-vessel": dynamic(() => import("@/components/bosses/BrokenVessel"), { ssr: false, loading }),
  "god-tamer": dynamic(() => import("@/components/bosses/GodTamer"), { ssr: false, loading }),
  kingsmould: dynamic(() => import("@/components/bosses/Kingsmould"), { ssr: false, loading }),
  "absolute-radiance": dynamic(() => import("@/components/bosses/AbsoluteRadiance"), { ssr: false, loading }),
  gorb: dynamic(() => import("@/components/bosses/Gorb"), { ssr: false, loading }),
  "elder-baldur": dynamic(() => import("@/components/bosses/ElderBaldur"), { ssr: false, loading }),
  "false-knight": dynamic(() => import("@/components/bosses/FalseKnight"), { ssr: false, loading }),
  "hornet-protector": dynamic(() => import("@/components/bosses/HornetProtector"), { ssr: false, loading }),
  uumuu: dynamic(() => import("@/components/bosses/Uumuu"), { ssr: false, loading }),
  "mantis-lords": dynamic(() => import("@/components/bosses/MantisLords"), { ssr: false, loading }),
  "traitor-lord": dynamic(() => import("@/components/bosses/TraitorLord"), { ssr: false, loading }),
  siblings: dynamic(() => import("@/components/bosses/Siblings"), { ssr: false, loading }),
  "hornet-sentinel": dynamic(() => import("@/components/bosses/HornetSentinel"), { ssr: false, loading }),
  "hive-knight": dynamic(() => import("@/components/bosses/HiveKnight"), { ssr: false, loading }),
  "crystal-guardian": dynamic(() => import("@/components/bosses/CrystalGuardian"), { ssr: false, loading }),
  xero: dynamic(() => import("@/components/bosses/Xero"), { ssr: false, loading }),
  "soul-master": dynamic(() => import("@/components/bosses/SoulMaster"), { ssr: false, loading }),
};

export function getBossComponent(id: string): ComponentType<BossProps> {
  return REGISTRY[id] ?? loading;
}
