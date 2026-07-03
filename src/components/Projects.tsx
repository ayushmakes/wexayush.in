"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import "./Projects.css";

const projects = [
  {
    title: "Project Alpha",
    company: "Personal Project",
    desc: "AI-powered data visualization tool that transforms raw datasets into interactive, meaningful charts and insights.",
    tags: ["Python", "D3.js", "Machine Learning", "API"],
    color: "#6366f1",
  },
  {
    title: "Cyber Dash",
    company: "Hackathon Winner",
    desc: "Machine Learning model for predictive analysis with a real-time dashboard for monitoring model performance.",
    tags: ["TensorFlow", "Flask", "React", "AWS"],
    color: "#14b8a6",
  },
  {
    title: "Nexus API",
    company: "Open Source",
    desc: "High-performance backend service architecture designed for microservices with built-in rate limiting and caching.",
    tags: ["Node.js", "Redis", "Docker", "PostgreSQL"],
    color: "#f59e0b",
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 14 },
    },
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.div
          className="ui-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          whileHover={{ boxShadow: "0 12px 40px rgba(0, 0, 0, 0.08)" }}
        >
          <div className="section-top">
            <div className="section-role">
              <span className="dot"></span>
              Projects
            </div>
            <Link href="/projects" className="view-all">
              View All &rarr;
            </Link>
          </div>

          <motion.div
            className="timeline"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                variants={itemVariants}
                whileHover={{ x: 4 }}
              >
                <div className="timeline-marker">
                  <div
                    className="timeline-dot"
                    style={{ backgroundColor: project.color }}
                  />
                  {index < projects.length - 1 && (
                    <div className="timeline-line" />
                  )}
                </div>

                <div className="timeline-content">
                  <div className="timeline-header">
                    <div className="timeline-title-group">
                      <h3 className="timeline-role">{project.title}</h3>
                      <span className="timeline-company">{project.company}</span>
                    </div>
                    <ChevronRight size={18} className="project-arrow" />
                  </div>
                  <p className="timeline-desc">{project.desc}</p>
                  <div className="timeline-tags">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="timeline-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
