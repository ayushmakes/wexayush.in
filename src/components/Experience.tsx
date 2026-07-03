"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import "./Experience.css";

const experiences = [
  {
    role: "AI/ML Intern",
    company: "Tech Startup",
    period: "2024 - Present",
    description:
      "Building machine learning pipelines and deploying NLP models for production. Collaborating with senior engineers on model optimization.",
    tags: ["Python", "TensorFlow", "NLP", "Docker"],
    color: "#6366f1",
    current: true,
  },
  {
    role: "Frontend Developer",
    company: "Freelance",
    period: "2023 - 2024",
    description:
      "Designed and developed responsive web applications for clients using modern frameworks. Focused on performance and user experience.",
    tags: ["Next.js", "React", "TypeScript", "CSS"],
    color: "#14b8a6",
    current: false,
  },
  {
    role: "Open Source Contributor",
    company: "Various Projects",
    period: "2022 - Present",
    description:
      "Contributing to ML libraries and web development tools. Submitted PRs to popular repositories and maintained documentation.",
    tags: ["Git", "Python", "JavaScript", "Documentation"],
    color: "#f59e0b",
    current: true,
  },
];

export default function Experience() {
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
    <section id="experience" className="experience-section">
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
              Experience
            </div>
            <div className="exp-icon-wrap">
              <Briefcase size={18} />
            </div>
          </div>

          <motion.div
            className="timeline"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                variants={itemVariants}
                whileHover={{ x: 4 }}
              >
                <div className="timeline-marker">
                  <div
                    className="timeline-dot"
                    style={{ backgroundColor: exp.color }}
                  />
                  {index < experiences.length - 1 && (
                    <div className="timeline-line" />
                  )}
                </div>

                <div className="timeline-content">
                  <div className="timeline-header">
                    <div className="timeline-title-group">
                      <h3 className="timeline-role">{exp.role}</h3>
                      <span className="timeline-company">{exp.company}</span>
                    </div>
                    <div className="timeline-period">
                      <Calendar size={13} />
                      {exp.period}
                      {exp.current && (
                        <span className="current-badge">Current</span>
                      )}
                    </div>
                  </div>
                  <p className="timeline-desc">{exp.description}</p>
                  <div className="timeline-tags">
                    {exp.tags.map((tag, i) => (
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
