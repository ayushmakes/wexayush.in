"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [messageId, setMessageId] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setSubmitStatus("success");
        setMessageId(data.messageId);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.div
          className="ui-card"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, type: "spring" }}
          whileHover={{ boxShadow: "0 12px 40px rgba(0, 0, 0, 0.08)" }}
        >
          <div className="section-top">
            <div className="section-role">
              <span className="dot"></span>
              Hire Me
            </div>
            <motion.div
              className="badge badge-green"
              animate={{ opacity: [1, 0.6, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              Available for work
            </motion.div>
          </div>

          <div className="contact-header">
            <h2>Leave a Message</h2>
            <p>Got an idea and need AI/ML or engineering help? Reach out now.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                id="name"
                required
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                disabled={isSubmitting}
              />
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="email"
                id="email"
                required
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
            <motion.textarea
              whileFocus={{ scale: 1.01 }}
              id="message"
              rows={4}
              required
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            
            {submitStatus === "success" && (
              <div style={{ color: "var(--accent-green-text)", fontSize: "0.9rem", marginTop: "0.5rem" }}>
                ✅ Message sent successfully! (ID: {messageId})
              </div>
            )}
            
            {submitStatus === "error" && (
              <div style={{ color: "#ef4444", fontSize: "0.9rem", marginTop: "0.5rem" }}>
                ❌ Failed to send message. Please try again.
              </div>
            )}

            <motion.button
              type="submit"
              className="btn btn-black submit-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
              style={{ opacity: isSubmitting ? 0.7 : 1 }}
            >
              {isSubmitting ? "Sending..." : "Submit Inquiry"}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
