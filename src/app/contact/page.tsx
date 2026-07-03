import Contact from "@/components/Contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Ayush Kumar",
  description: "Get in touch with Ayush Kumar for collaboration and AI/ML projects.",
};

export default function ContactPage() {
  return (
    <main className="page-wrapper">
      <Contact />
    </main>
  );
}
