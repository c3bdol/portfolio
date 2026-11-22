import type { Metadata } from "next";
import DestinationShell from "@/components/content/DestinationShell";
import { SECTIONS } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Projects",
  description: "ForensIQ and security tooling — featured projects with real case studies.",
};

const TOOLS = [
  // PLACEHOLDER entries — replace with real, published tools + repo links
  {
    name: "Recon diff pipeline",
    kind: "Automation",
    description:
      "Scheduled passive collection + daily diff of subdomain/certificate changes, with gated active verification. REPLACE: repo link.",
  },
  {
    name: "Template curation kit",
    kind: "Automation",
    description:
      "Curated detection templates kept in version control, reviewed like code before any active scan. REPLACE: repo link.",
  },
  {
    name: "Report scaffold",
    kind: "Utility",
    description:
      "Structured report generator so findings ship with reproduction steps, evidence and fix guidance in a consistent shape. REPLACE: repo link.",
  },
];

export default function ProjectsPage() {
  const section = SECTIONS.find((s) => s.id === "projects")!;
  return (
    <DestinationShell section={section}>
      <div className="max-w-4xl mx-auto pt-2 pb-28">
        <div className="hk-rule mb-10" />

        {/* ForensIQ — real graduation project */}
        <section id="forensiq" className="hk-frame p-8 mb-10">
          <p className="region-eyebrow mb-2" style={{ color: "var(--soul)" }}>Graduation project</p>
          <h2 className="font-display text-[26px] tracking-[0.06em] mb-4">ForensIQ</h2>
          <p className="prose-hk mb-4">
            A digital-forensics platform focused on reassembling what happened: memory
            analysis, artifact correlation, incident reconstruction and timeline
            generation, wrapped in a guided investigation workflow.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              ["Memory analysis", "Examining acquired memory images for volatile artifacts and process behavior."],
              ["Artifact correlation", "Linking registry, filesystem and network artifacts into one evidence graph."],
              ["Incident reconstruction", "Ordering correlated evidence into a defensible sequence of events."],
              ["Timeline generation", "Producing readable timelines an analyst can verify step by step."],
            ].map(([h, d]) => (
              <div key={h} className="border p-4" style={{ borderColor: "var(--hairline)" }}>
                <h3 className="font-display text-[14px] tracking-[0.08em] mb-1">{h}</h3>
                <p className="prose-hk text-sm">{d}</p>
              </div>
            ))}
          </div>
          <p className="prose-hk text-sm mt-5" style={{ color: "var(--dim)" }}>
            Architecture &amp; stack: REPLACE with verified technology stack details.
          </p>
        </section>

        {/* Tools */}
        <section className="space-y-4">
          <p className="region-eyebrow">Security tooling</p>
          {TOOLS.map((t) => (
            <div key={t.name} className="hk-frame p-5 flex gap-6 items-baseline">
              <span className="font-display text-[15px] tracking-[0.08em] min-w-48" style={{ color: "var(--bone)" }}>{t.name}</span>
              <span className="text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--dim)" }}>{t.kind}</span>
              <span className="prose-hk text-sm flex-1">{t.description}</span>
            </div>
          ))}
        </section>
      </div>
    </DestinationShell>
  );
}
