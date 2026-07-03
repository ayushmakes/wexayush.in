"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import "./Education.css";

const educationData = [
  {
    degree: "B.Tech in AI & Machine Learning",
    institution: "University Name",
    period: "2022 - 2026",
    description:
      "Specializing in artificial intelligence, deep learning, and data science. Active in hackathons and technical clubs.",
    achievements: ["Dean's List — Top 10%", "Hackathon Winner — Smart India Hackathon", "Published Research Paper on NLP"],
    color: "#6366f1",
    current: true,
  },
  {
    degree: "Higher Secondary (12th)",
    institution: "School Name",
    period: "2020 - 2022",
    description:
      "Focused on Physics, Chemistry, Mathematics & Computer Science. Developed strong fundamentals in programming.",
    achievements: ["93% Overall Score", "School Topper in Computer Science"],
    color: "#14b8a6",
    current: false,
  },
];

export default function Education() {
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
    <section id="education" className="education-section">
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
              Education
            </div>
            <div className="edu-icon-wrap">
              <GraduationCap size={20} />
            </div>
          </div>

          <motion.div
            className="timeline"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                variants={itemVariants}
                whileHover={{ x: 4 }}
              >
                <div className="timeline-marker">
                  <div
                    className="timeline-dot"
                    style={{ backgroundColor: edu.color }}
                  />
                  {index < educationData.length - 1 && (
                    <div className="timeline-line" />
                  )}
                </div>

                <div className="timeline-content">
                  <div className="timeline-header">
                    <div className="timeline-title-group">
                      <h3 className="timeline-role">{edu.degree}</h3>
                      <span className="timeline-company">{edu.institution}</span>
                    </div>
                    <div className="timeline-period">
                      {edu.period}
                      {edu.current && (
                        <span className="current-badge">Ongoing</span>
                      )}
                    </div>
                  </div>
                  <p className="timeline-desc">{edu.description}</p>

                  <div className="edu-achievements">
                    {edu.achievements.map((ach, i) => (
                      <div key={i} className="achievement-item">
                        <Award size={13} />
                        <span>{ach}</span>
                      </div>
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
