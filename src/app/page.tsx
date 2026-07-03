import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Link from "next/link";

export default function Home() {
  return (
    <main className="page-wrapper">
      <Hero />
      <About />
      <Skills />

      {/* Quick link to the deeper branches */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <Link href="/skills" className="btn btn-outline">
          Deep Dive into My Skills
        </Link>
      </div>

      <Experience />
      <Education />
      <Projects />

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <Link href="/projects" className="btn btn-outline">
          View All Projects
        </Link>
      </div>

      <Testimonials />
      <Contact />
    </main>
  );
}
