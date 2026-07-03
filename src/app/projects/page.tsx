import Projects from "@/components/Projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Ayush Kumar",
  description: "View the AI/ML and software engineering projects created by Ayush Kumar.",
};

export default function ProjectsPage() {
  return (
    <main className="page-wrapper">
      <Projects />
    </main>
  );
}
