"use client";

import { Code2 } from "lucide-react";
import { motion } from "framer-motion";
import "./Skills.css";

const skillCategories = [
  {
    category: "Languages",
    description: "Core programming languages I use daily for building software and ML models.",
    items: ["Python", "TypeScript", "C++"],
    color: "#6366f1",
  },
  {
    category: "AI & Machine Learning",
    description: "Deep learning frameworks and tools for building intelligent systems.",
    items: ["Deep Learning", "TensorFlow", "PyTorch"],
    color: "#14b8a6",
  },
  {
    category: "Frameworks & Architecture",
    description: "Modern frameworks and system design patterns for scalable applications.",
    items: ["Next.js", "Backend Architecture", "System Design"],
    color: "#f59e0b",
  },
];

export default function Skills() {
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
    <section id="skills" className="skills-section">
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
              Skills & Expertise
            </div>
            <div className="skills-icon-wrap">
              <Code2 size={18} />
            </div>
          </div>

          <motion.div
            className="timeline"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {skillCategories.map((cat, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                variants={itemVariants}
                whileHover={{ x: 4 }}
              >
                <div className="timeline-marker">
                  <div
                    className="timeline-dot"
                    style={{ backgroundColor: cat.color }}
                  />
                  {index < skillCategories.length - 1 && (
                    <div className="timeline-line" />
                  )}
                </div>

                <div className="timeline-content">
                  <div className="timeline-header">
                    <div className="timeline-title-group">
                      <h3 className="timeline-role">{cat.category}</h3>
                    </div>
                  </div>
                  <p className="timeline-desc">{cat.description}</p>
                  <div className="timeline-tags">
                    {cat.items.map((skill, i) => (
                      <span key={i} className="timeline-tag">
                        {skill}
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
