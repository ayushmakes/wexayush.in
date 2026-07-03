import Skills from "@/components/Skills";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills | Ayush Kumar",
  description: "Explore the technical arsenal and AI/ML skills of Ayush Kumar.",
};

export default function SkillsPage() {
  return (
    <main className="page-wrapper">
      <Skills />
    </main>
  );
}
