"use client";

import Link from "next/link";
import { Home, User, Folder, Briefcase, Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
  const defaultMessage = encodeURIComponent("Hi Ayush! I found your portfolio and I'm interested in hiring you for a project.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <div className="navbar-wrapper">
      <motion.nav 
        className="navbar ui-card"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="nav-links">
          <Link href="/" className="nav-icon" aria-label="Home">
            <motion.div whileHover={{ scale: 1.2, y: -2 }} whileTap={{ scale: 0.9 }}>
              <Home size={20} />
            </motion.div>
          </Link>
          <Link href="/skills" className="nav-icon" aria-label="Skills">
            <motion.div whileHover={{ scale: 1.2, y: -2 }} whileTap={{ scale: 0.9 }}>
              <User size={20} />
            </motion.div>
          </Link>
          <Link href="/projects" className="nav-icon" aria-label="Projects">
            <motion.div whileHover={{ scale: 1.2, y: -2 }} whileTap={{ scale: 0.9 }}>
              <Folder size={20} />
            </motion.div>
          </Link>
          <Link href="/contact" className="nav-icon" aria-label="Contact">
            <motion.div whileHover={{ scale: 1.2, y: -2 }} whileTap={{ scale: 0.9 }}>
              <Briefcase size={20} />
            </motion.div>
          </Link>
          
          {mounted && (
            <button 
              className="nav-icon" 
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle Dark Mode"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              <motion.div whileHover={{ scale: 1.2, rotate: 15 }} whileTap={{ scale: 0.9, rotate: -15 }}>
                {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              </motion.div>
            </button>
          )}

        </div>
        <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
          <motion.button 
            className="btn btn-black nav-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Hire Me
          </motion.button>
        </Link>
      </motion.nav>
    </div>
  );
}
