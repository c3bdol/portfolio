export interface Project {
  id: string;
  name: string;
  kind: string;
  description: string;
  technologies: string[];
  link?: string;
  placeholder?: boolean;
}

/**
 * Featured projects. Only real work is listed; empty slots are marked
 * placeholders until the owner adds real projects (no invented history).
 */
export const PROJECTS: Project[] = [
  {
    id: "forensiq",
    name: "ForensIQ",
    kind: "Graduation project — DFIR platform",
    description:
      "A forensic investigation platform: memory analysis, artifact correlation, incident reconstruction, and timeline generation in one guided workflow.",
    technologies: ["Memory analysis", "Artifact correlation", "Timeline generation"],
    link: "/projects",
  },
  {
    id: "replace-tooling",
    name: "Security tooling",
    kind: "Automation & utilities",
    description:
      "REPLACE — add your real repository here: recon pipeline, report scaffold, diff watcher, or the tool you actually maintain.",
    technologies: ["REPLACE"],
    placeholder: true,
  },
  {
    id: "replace-writeup",
    name: "Public writeup",
    kind: "Disclosure & report",
    description:
      "REPLACE — link your published advisory or writeup here once it exists. Nothing fabricated in the meantime.",
    technologies: ["REPLACE"],
    placeholder: true,
  },
];
