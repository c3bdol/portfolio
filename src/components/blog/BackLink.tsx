"use client";

import { useTravel } from "@/components/world/TransitionDirector";
import { useAudio } from "@/lib/audio/AudioProvider";

/** Back into the archive — blob transition + journal sound. */
export default function BackLink() {
  const { travel } = useTravel();
  const { playSfx } = useAudio();
  return (
    <button
      onClick={() => { playSfx("journal"); travel("/blog"); }}
      className="font-display text-[12.5px] tracking-[0.18em] underline-offset-4 hover:underline"
      style={{ color: "var(--soul)" }}
    >
      ← BACK TO THE ARCHIVE
    </button>
  );
}
