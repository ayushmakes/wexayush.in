"use client";

import Link from "next/link";
import Image from "next/image";

import { motion } from "framer-motion";
import "./Hero.css";

export default function Hero() {
  const copyEmail = () => {
    navigator.clipboard.writeText("ayush@example.com");
    alert("Email copied to clipboard!");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 12 }
    }
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
  const defaultMessage = encodeURIComponent("Hi Ayush! I found your portfolio and I'm interested in hiring you for a project.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <motion.div 
          className="ui-card hero-card"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ boxShadow: "0 12px 40px rgba(0, 0, 0, 0.08)" }}
        >
          
          {/* Top Row: Role & Badge */}
          <motion.div className="hero-top" variants={itemVariants}>
            <div className="hero-role">
              <motion.span 
                className="dot"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              />
              AI/ML Engineering Student
            </div>
            <div className="badge badge-green">
              Available for work
            </div>
          </motion.div>

          {/* Main Content Area */}
          <div className="hero-main">
            <div className="hero-text">
              <motion.h1 className="hero-title" variants={itemVariants}>
                I&apos;m Ayush Kumar
              </motion.h1>
              <motion.p className="hero-desc" variants={itemVariants}>
                AI/ML engineering student passionate about building intelligent systems. 
                Currently forging the future of dynamic digital experiences.
              </motion.p>
              
              <motion.div className="hero-actions" variants={itemVariants}>
                <Link href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-black">
                  Hire Me
                </Link>
                <button onClick={copyEmail} className="btn btn-outline">
                  Copy Email
                </button>
              </motion.div>
            </div>

            <motion.div 
              className="hero-avatar"
              variants={itemVariants}
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <div className="avatar-circle" style={{ position: "relative", overflow: "hidden" }}>
                <Image 
                  src="/profile.png" 
                  alt="Ayush Kumar"
                  fill
                  sizes="(max-width: 768px) 120px, 180px"
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
