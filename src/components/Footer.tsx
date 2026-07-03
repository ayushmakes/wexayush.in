"use client";

import { FaXTwitter, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa6";
import { motion } from "framer-motion";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <motion.div 
          className="ui-card footer-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
        >
          <div className="footer-content">
            <div className="footer-left">
              <span className="dot"></span>
              <span className="footer-title">Follow Me</span>
            </div>
            
            <div className="social-links">
              <a href="https://twitter.com/wexayush" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="X (Twitter)">
                <FaXTwitter size={18} />
              </a>
              <a href="https://instagram.com/wexayush" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                <FaInstagram size={18} />
              </a>
              <a href="https://youtube.com/@WEXAYUSH" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="YouTube">
                <FaYoutube size={18} />
              </a>
              <a href="https://linkedin.com/in/wexayush" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </div>
        </motion.div>
        
        <div className="footer-copyright">
          <p>&copy; 2026 WEXAYUSH. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
