import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';
import { FaReact, FaJs, FaHtml5, FaCss3Alt, FaGitAlt, FaNode } from 'react-icons/fa';
import { SiTailwindcss, SiTypescript, SiNextdotjs } from 'react-icons/si';
import { AiFillThunderbolt } from 'react-icons/ai';
import AnimatedBackground from './AnimatedBackground';

const Skills = () => {
  const skills = [
    { name: 'React', icon: <FaReact />, level: 90 },
    { name: 'JavaScript', icon: <FaJs />, level: 85 },
    { name: 'TypeScript', icon: <SiTypescript />, level: 75 },
    { name: 'HTML5', icon: <FaHtml5 />, level: 95 },
    { name: 'CSS3', icon: <FaCss3Alt />, level: 90 },
    { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 85 },
    { name: 'Next.js', icon: <SiNextdotjs />, level: 80 },
    // { name: 'Node.js', icon: <FaNode />, level: 70 },
    { name: 'Git', icon: <FaGitAlt />, level: 85 },
    { name: 'AI Tools', icon: <AiFillThunderbolt />, level: 80 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      rotateX: -15
    },
    visible: { 
      opacity: 1, 
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="skills" className="skills position-relative overflow-hidden">
      <AnimatedBackground />
      <div className="skills-container container-fluid px-0">
        <div className="container">
          <motion.h2 
            className="section-title text-center fw-bold mb-3"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Skills & Technologies
          </motion.h2>
          <motion.p 
            className="section-subtitle text-center mb-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Here are some of the technologies and tools I work with
          </motion.p>
          <motion.div 
            className="skills-grid row g-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {skills.map((skill, index) => (
              <motion.div 
                key={index} 
                className="skill-card col-lg-4 col-md-6"
                variants={cardVariants}
                whileHover={{ 
                  y: -15,
                  rotateY: 5,
                  rotateX: 5,
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(99, 102, 241, 0.4)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div 
                  className="skill-icon"
                  whileHover={{ 
                    rotateZ: 360,
                    scale: 1.2
                  }}
                  transition={{ duration: 0.6 }}
                >
                  {skill.icon}
                </motion.div>
                <h3 className="skill-name">{skill.name}</h3>
                <div className="skill-bar">
                  <motion.div 
                    className="skill-progress" 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
                  ></motion.div>
                </div>
                <span className="skill-percentage">{skill.level}%</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
