import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <motion.div 
          className="footer-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="footer-text">
            <motion.h3
              whileHover={{ scale: 1.05 }}
            >
              Ravi Prakash Mishra
            </motion.h3>
            <p>Frontend Developer passionate about creating amazing web experiences</p>
          </div>
          <div className="footer-social">
            <motion.a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-link"
              whileHover={{ 
                scale: 1.2,
                rotateZ: 360,
                boxShadow: "0 0 20px rgba(99, 102, 241, 0.5)"
              }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <FaGithub />
            </motion.a>
            <motion.a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-link"
              whileHover={{ 
                scale: 1.2,
                rotateZ: 360,
                boxShadow: "0 0 20px rgba(99, 102, 241, 0.5)"
              }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <FaLinkedin />
            </motion.a>
            <motion.a 
              href="mailto:pkm20002mis@gmail.com" 
              className="footer-social-link"
              whileHover={{ 
                scale: 1.2,
                rotateZ: 360,
                boxShadow: "0 0 20px rgba(99, 102, 241, 0.5)"
              }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <FaEnvelope />
            </motion.a>
          </div>
        </motion.div>
        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p>&copy; {currentYear} Ravi Prakash Mishra. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
