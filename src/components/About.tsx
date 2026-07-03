"use client";

import { motion } from "framer-motion";
import { User, MapPin, Coffee, Zap } from "lucide-react";
import "./About.css";

const aboutItems = [
  {
    title: "Who I Am",
    subtitle: "AI/ML Engineering Student",
    description:
      "I'm an AI/ML Engineering student who loves turning complex problems into elegant solutions. From deep learning models to full-stack web apps, I enjoy the entire spectrum of building digital products that make an impact.",
    tags: ["Problem Solver", "Creative Thinker", "Team Player"],
    color: "#6366f1",
    icon: <User size={14} color="white" />,
  },
  {
    title: "My Story",
    subtitle: "Started coding in 2022",
    description:
      "When I'm not coding, you'll find me exploring new research papers, contributing to open source, or watching anime for \"creative inspiration.\" I believe in learning by building and sharing knowledge with the community.",
    tags: ["Open Source", "Anime", "Research"],
    color: "#14b8a6",
    icon: <Coffee size={14} color="white" />,
  },
  {
    title: "My Philosophy",
    subtitle: "Always learning something new",
    description:
      "I believe great software is built at the intersection of clean code, thoughtful design, and relentless curiosity. Every project is a chance to push boundaries and grow.",
    tags: ["Clean Code", "Design Thinking", "Curiosity"],
    color: "#f59e0b",
    icon: <Zap size={14} color="white" />,
  },
];

const stats = [
  { label: "Projects", value: "15+" },
  { label: "Technologies", value: "20+" },
  { label: "Years Coding", value: "3+" },
  { label: "Cups of Coffee", value: "∞" },
];

export default function About() {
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
    <section id="about" className="about-section">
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
              About Me
            </div>
            <div className="about-location">
              <MapPin size={14} />
              India
            </div>
          </div>

          {/* Timeline-style about items */}
          <motion.div
            className="timeline"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {aboutItems.map((item, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                variants={itemVariants}
                whileHover={{ x: 4 }}
              >
                <div className="timeline-marker">
                  <div
                    className="timeline-dot"
                    style={{ backgroundColor: item.color }}
                  />
                  {index < aboutItems.length - 1 && (
                    <div className="timeline-line" />
                  )}
                </div>

                <div className="timeline-content">
                  <div className="timeline-header">
                    <div className="timeline-title-group">
                      <h3 className="timeline-role">{item.title}</h3>
                      <span className="timeline-company">{item.subtitle}</span>
                    </div>
                  </div>
                  <p className="timeline-desc">{item.description}</p>
                  <div className="timeline-tags">
                    {item.tags.map((tag, i) => (
                      <span key={i} className="timeline-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats Row */}
          <motion.div
            className="about-stats"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-item"
                variants={itemVariants}
                whileHover={{ x: 4 }}
              >
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
