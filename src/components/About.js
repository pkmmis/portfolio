import React from 'react';
import { motion } from 'framer-motion';
import './About.css';
import AnimatedBackground from './AnimatedBackground';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const highlightVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15
      }
    }
  };

  return (
    <section id="about" className="about position-relative overflow-hidden">
      <AnimatedBackground />
      <div className="about-container container-fluid px-0">
        <div className="container">
          <motion.h2 
            className="section-title text-center fw-bold mb-5 position-relative"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ zIndex: 10 }}
          >
            About Me
          </motion.h2>
          <motion.div 
            className="row g-5 align-items-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Left Side - Cards */}
            <motion.div 
              className="col-lg-4 col-md-12"
              variants={highlightVariants}
            >
              <motion.div 
                className="about-highlights d-flex flex-column gap-4"
                variants={containerVariants}
              >
                <motion.div 
                  className="highlight-item"
                  variants={highlightVariants}
                  whileHover={{ 
                    scale: 1.1,
                    rotateY: 10,
                    boxShadow: "0 10px 30px rgba(99, 102, 241, 0.3)"
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <motion.span 
                    className="highlight-number d-block"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    2+
                  </motion.span>
                  <span className="highlight-label">Years Experience</span>
                </motion.div>
                <motion.div 
                  className="highlight-item"
                  variants={highlightVariants}
                  whileHover={{ 
                    scale: 1.1,
                    rotateY: 10,
                    boxShadow: "0 10px 30px rgba(99, 102, 241, 0.3)"
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <motion.span 
                    className="highlight-number d-block"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    10+
                  </motion.span>
                  <span className="highlight-label">Projects Completed</span>
                </motion.div>
                <motion.div 
                  className="highlight-item"
                  variants={highlightVariants}
                  whileHover={{ 
                    scale: 1.1,
                    rotateY: 10,
                    boxShadow: "0 10px 30px rgba(99, 102, 241, 0.3)"
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <motion.span 
                    className="highlight-number d-block"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    5+
                  </motion.span>
                  <span className="highlight-label">Technologies</span>
                </motion.div>
              </motion.div>
            </motion.div>
            
            {/* Right Side - Text */}
            <motion.div 
              className="col-lg-8 col-md-12"
              variants={itemVariants}
            >
              <motion.div className="about-text" variants={itemVariants}>
                <motion.p variants={itemVariants} className="mb-4">
                  Hello! I'm <strong>Ravi Prakash Mishra</strong>, a passionate Frontend Developer 
                  dedicated to creating exceptional web experiences. I specialize in building 
                  modern, responsive, and user-friendly applications using React and cutting-edge 
                  AI tools.
                </motion.p>
                <motion.p variants={itemVariants} className="mb-4">
                  My journey in web development has been driven by a love for clean code, 
                  beautiful design, and innovative solutions. I enjoy turning complex problems 
                  into simple, elegant solutions that provide great user experiences.
                </motion.p>
                <motion.p variants={itemVariants}>
                  When I'm not coding, I'm constantly learning about new technologies and 
                  exploring how AI can enhance web development workflows. I believe in writing 
                  maintainable code and following best practices to build scalable applications.
                </motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
