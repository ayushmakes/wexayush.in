"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Rahul S.",
    role: "Project Manager, Tech Co.",
    text: "Ayush delivered an outstanding ML pipeline that exceeded our expectations. His attention to detail and problem-solving skills are remarkable.",
    rating: 5,
  },
  {
    name: "Priya M.",
    role: "Startup Founder",
    text: "Working with Ayush was a fantastic experience. He turned our vague ideas into a polished web application with incredible animations and performance.",
    rating: 5,
  },
  {
    name: "Alex T.",
    role: "Senior Developer",
    text: "His contributions to our open-source project were invaluable. Clean code, thoughtful PRs, and always willing to help the community.",
    rating: 5,
  },
];

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 14 },
    },
  };

  return (
    <section id="testimonials" className="testimonials-section">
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
              Testimonials
            </div>
            <div className="testi-icon-wrap">
              <Quote size={18} />
            </div>
          </div>

          <motion.div
            className="testimonials-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="testimonial-card"
                variants={itemVariants}
                whileHover={{ y: -4, boxShadow: "0 8px 25px rgba(0,0,0,0.06)" }}
              >
                <div className="testi-quote-icon">
                  <Quote size={20} />
                </div>
                <p className="testi-text">{testimonial.text}</p>
                <div className="testi-stars">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <div className="testi-author">
                  <div className="testi-avatar">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="testi-info">
                    <span className="testi-name">{testimonial.name}</span>
                    <span className="testi-role">{testimonial.role}</span>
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
