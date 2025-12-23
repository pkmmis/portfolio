import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import TypingText from './TypingText';
import UniverseScene from './UniverseScene';
import profileImg from "../assests/auto-image.png";
const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="home" className="hero">
      <div className="universe-background">
        <UniverseScene />
      </div>
      <div className="hero-container">
        
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-text" variants={itemVariants}>
            <motion.h1 
              className="hero-greeting typing-color-wrapper"
              whileHover={{ scale: 1.05 }}
              
            >
             
              Hello, I'm
            </motion.h1>
            <motion.h1 
              className="hero-name"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ 
                type: "spring", 
                stiffness: 200, 
                damping: 15,
                delay: 0.5
              }}
              whileHover={{ 
                scale: 1.05,
                textShadow: "0 0 30px rgba(255,255,255,0.5)"
              }}
            >
              <TypingText className='typing-color-wrapper' text="Ravi Prakash Mishra" speed={300} />

            </motion.h1>
            <motion.h2 
              className="hero-title"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <TypingText text="Frontend Developer" speed={80} />
            </motion.h2>
            <motion.p 
              className="hero-description"
              variants={itemVariants}
            >
              I create beautiful and functional web experiences using React and modern AI tools.
              Passionate about building user-friendly interfaces and innovative solutions.
            </motion.p>
            <motion.div 
              className="hero-buttons"
              variants={itemVariants}
            >
              <motion.a 
                href="#contact" 
                className="btn btn-primary premium-btn"
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: "0 0 30px rgba(255,255,255,0.6)",
                  rotateY: 5
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <span className="btn-text">Get In Touch</span>
                <span className="btn-shine"></span>
              </motion.a>
              <motion.a 
                href="#projects" 
                className="btn btn-secondary premium-btn"
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: "0 0 30px rgba(255,255,255,0.4)",
                  rotateY: -5
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <span className="btn-text">View My Work</span>
                <span className="btn-shine"></span>
              </motion.a>
            </motion.div>
            <motion.div 
              className="hero-social"
              variants={itemVariants}
            >
              <motion.a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-link-3d"
                whileHover={{ 
                  scale: 1.2,
                  rotateZ: 360,
                  boxShadow: "0 0 20px rgba(255,255,255,0.5)"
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
                className="social-link-3d"
                whileHover={{ 
                  scale: 1.2,
                  rotateZ: 360,
                  boxShadow: "0 0 20px rgba(255,255,255,0.5)"
                }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <FaLinkedin />
              </motion.a>
              <motion.a 
                href="mailto:pkm20002mis@gmail.com" 
                className="social-link-3d"
                whileHover={{ 
                  scale: 1.2,
                  rotateZ: 360,
                  boxShadow: "0 0 20px rgba(255,255,255,0.5)"
                }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <FaEnvelope />
              </motion.a>
            </motion.div>
          </motion.div>
          <motion.div 
            className="hero-image"
            variants={itemVariants}
          >
            {/* <motion.div 
              className="hero-avatar"
              whileHover={{ 
                scale: 1.1,
                rotateY: 15,
                rotateX: 5
              }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <motion.div 
                className="avatar-circle"
                animate={{
                  rotateY: [0, 360],
                  rotateX: [0, 10, 0]
                }}
                transition={{
                  rotateY: {
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  },
                  rotateX: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              >
                <span>RP</span>
                <div className="avatar-glow"></div>
              </motion.div> */}
            {/* </motion.div> */}
             {/* RIGHT IMAGE WITH ANIMATED BORDER */}
         <div className="hero-image">
  <div className="image-ring">
    <div className="image-wrapper">
      <img src={profileImg} alt="Profile" />
    </div>
  </div>
</div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
