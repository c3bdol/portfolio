import type { Metadata } from "next";
import LandingPage from "@/components/content/LandingPage";
import { getLatest } from "@/lib/content/blog";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "ABDOL — Beyond the Mask",
  description:
    "Exploring the hidden layers of technology through security research, penetration testing, and technical investigations. Junior penetration tester — web & API security.",
};

export default function Home() {
  const latestPosts = getLatest(3);
  return <LandingPage latestPosts={latestPosts} projects={PROJECTS} />;
}
