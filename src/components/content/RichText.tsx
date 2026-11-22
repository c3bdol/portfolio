import type { CSSProperties } from "react";

/**
 * Renders a copy string with `**important**` spans highlighted as <strong>.
 * The shared section copy lives in a data file (destinations.ts), so key
 * phrases are marked there with ** and expanded here for both the home
 * sections and the destination pages.
 */
export default function RichText({ text, className, style }: { text: string; className?: string; style?: CSSProperties }) {
  const parts = text.split("**");
  return (
    <p className={className} style={style}>
      {parts.map((part, i) =>
        i % 2 === 1
          ? <strong key={i}>{part}</strong>
          : part
      )}
    </p>
  );
}
