import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import AnimatedBackground from './AnimatedBackground';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:pkm20002mis@gmail.com?subject=Contact from ${formData.name}&body=${formData.message}`;
    setFormData({ name: '', email: '', message: '' });
  };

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="contact" className="contact position-relative overflow-hidden">
      <AnimatedBackground />
      <div className="contact-container container-fluid px-0">
        <div className="container">
          <motion.h2 
            className="section-title text-center fw-bold mb-3"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Get In Touch
          </motion.h2>
          <motion.p 
            className="section-subtitle text-center mb-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Have a project in mind? I'd love to hear from you. Send me a message and I'll respond as soon as possible.
          </motion.p>
          <motion.div 
            className="contact-content row g-5"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div className="contact-info col-lg-4" variants={itemVariants}>
              <motion.div 
                className="info-item mb-4"
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 10px 30px rgba(99, 102, 241, 0.2)"
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div 
                  className="info-icon"
                  whileHover={{ 
                    rotateZ: 360,
                    scale: 1.1
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <FaEnvelope />
                </motion.div>
                <div className="info-details">
                  <h3>Email</h3>
                  <a href="mailto:pkm20002mis@gmail.com">pkm20002mis@gmail.com</a>
                </div>
              </motion.div>
              <motion.div 
                className="info-item mb-4"
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 10px 30px rgba(99, 102, 241, 0.2)"
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div 
                  className="info-icon"
                  whileHover={{ 
                    rotateZ: 360,
                    scale: 1.1
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <FaPhone />
                </motion.div>
                <div className="info-details">
                  <h3>Phone</h3>
                  <p>Available on request</p>
                </div>
              </motion.div>
              <motion.div 
                className="info-item"
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 10px 30px rgba(99, 102, 241, 0.2)"
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div 
                  className="info-icon"
                  whileHover={{ 
                    rotateZ: 360,
                    scale: 1.1
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <FaMapMarkerAlt />
                </motion.div>
                <div className="info-details">
                  <h3>Location</h3>
                  <p>India</p>
                </div>
              </motion.div>
            </motion.div>
            <motion.form 
              className="contact-form col-lg-8" 
              onSubmit={handleSubmit}
              variants={itemVariants}
            >
              <motion.div 
                className="form-group mb-3"
                whileFocus={{ scale: 1.02 }}
              >
                <input
                  type="text"
                  className="form-control form-control-lg"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </motion.div>
              <motion.div 
                className="form-group mb-3"
                whileFocus={{ scale: 1.02 }}
              >
                <input
                  type="email"
                  className="form-control form-control-lg"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </motion.div>
              <motion.div 
                className="form-group mb-4"
                whileFocus={{ scale: 1.02 }}
              >
                <textarea
                  className="form-control form-control-lg"
                  name="message"
                  placeholder="Your Message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </motion.div>
              <motion.button 
                type="submit" 
                className="btn btn-primary btn-lg px-5 py-3 rounded-pill premium-btn"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 15px 40px rgba(99, 102, 241, 0.4)",
                  rotateY: 5
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <span className="btn-text">Send Message</span>
                <span className="btn-shine"></span>
              </motion.button>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
