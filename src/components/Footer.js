import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const socialLinks = [
    { name: "Facebook", icon: "📘", url: "#" },
    { name: "Instagram", icon: "📸", url: "#" },
    { name: "Twitter", icon: "🐦", url: "#" }
  ];

  const quickLinks = [
    { name: "Home", url: "#home" },
    { name: "About", url: "#about" },
    { name: "Menu", url: "#menu" },
    { name: "Reserve", url: "#reserve" }
  ];

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, threshold: 0.2 }}
      variants={containerVariants}
      style={{
        background: "linear-gradient(135deg, #034F3B 0%, #023529 50%, #012019 100%)",
        color: "#ffffff",
        padding: "60px 0 20px 0",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Decorative background elements */}
      <motion.div
        style={{
          position: "absolute",
          top: "20%",
          right: "10%",
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          background: "linear-gradient(45deg, rgba(255, 223, 32, 0.1), rgba(255, 223, 32, 0.05))",
          zIndex: 0
        }}
        animate={{ rotate: 360, scale: [1, 1.3, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        style={{
          position: "absolute",
          bottom: "30%",
          left: "5%",
          width: "80px",
          height: "80px",
          borderRadius: "30%",
          background: "linear-gradient(135deg, rgba(255, 223, 32, 0.08), rgba(255, 223, 32, 0.03))",
          zIndex: 0
        }}
        animate={{ rotate: -360, y: [0, -10, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      <Container style={{ position: "relative", zIndex: 1 }}>
        <Row className="justify-content-center">
          <Col lg={10}>
            <Row>
              {/* Brand Section */}
              <Col md={4} className="mb-4">
                <motion.div variants={itemVariants}>
                  <motion.h4
                    style={{
                      background: "linear-gradient(135deg, #FFDF20, #FFE55C)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      fontSize: "2rem",
                      fontWeight: "800",
                      marginBottom: "1rem"
                    }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    Little Lemon 🍋
                  </motion.h4>
                  <p style={{
                    color: "#e9ecef",
                    fontSize: "1rem",
                    lineHeight: "1.6",
                    fontWeight: "400"
                  }}>
                    Authentic Mediterranean cuisine crafted with love and the finest ingredients. 
                    Experience the taste of tradition in every bite.
                  </p>
                </motion.div>
              </Col>

              {/* Quick Links */}
              <Col md={4} className="mb-4">
                <motion.div variants={itemVariants}>
                  <h5 style={{
                    color: "#FFDF20",
                    fontSize: "1.3rem",
                    fontWeight: "700",
                    marginBottom: "1.5rem"
                  }}>
                    Quick Links
                  </h5>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                    {quickLinks.map((link, index) => (
                      <motion.a
                        key={index}
                        href={link.url}
                        whileHover={{ x: 5, color: "#FFDF20" }}
                        transition={{ duration: 0.3 }}
                        style={{
                          color: "#e9ecef",
                          textDecoration: "none",
                          fontSize: "1rem",
                          fontWeight: "500",
                          cursor: "pointer"
                        }}
                      >
                        {link.name}
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              </Col>

              {/* Contact & Social */}
              <Col md={4} className="mb-4">
                <motion.div variants={itemVariants}>
                  <h5 style={{
                    color: "#FFDF20",
                    fontSize: "1.3rem",
                    fontWeight: "700",
                    marginBottom: "1.5rem"
                  }}>
                    Connect With Us
                  </h5>
                  
                  {/* Contact Info */}
                  <div style={{ marginBottom: "1.5rem" }}>
                    <p style={{
                      color: "#e9ecef",
                      fontSize: "1rem",
                      margin: "0.5rem 0",
                      fontWeight: "500"
                    }}>
                      📞 (555) 123-LEMON
                    </p>
                    <p style={{
                      color: "#e9ecef",
                      fontSize: "1rem",
                      margin: "0.5rem 0",
                      fontWeight: "500"
                    }}>
                      📧 info@littlelemon.com
                    </p>
                    <p style={{
                      color: "#e9ecef",
                      fontSize: "1rem",
                      margin: "0.5rem 0",
                      fontWeight: "500"
                    }}>
                      📍 123 Mediterranean Ave
                    </p>
                  </div>

                  {/* Social Media */}
                  <div style={{ display: "flex", justifyContent: "center", gap: "1rem" }}>
                    {socialLinks.map((social, index) => (
                      <motion.a
                        key={index}
                        href={social.url}
                        whileHover={{ 
                          scale: 1.2, 
                          y: -3,
                          boxShadow: "0 8px 25px rgba(255, 223, 32, 0.3)"
                        }}
                        whileTap={{ scale: 0.9 }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "50px",
                          height: "50px",
                          background: "linear-gradient(135deg, rgba(255, 223, 32, 0.2), rgba(255, 223, 32, 0.1))",
                          borderRadius: "15px",
                          fontSize: "1.5rem",
                          textDecoration: "none",
                          border: "2px solid rgba(255, 223, 32, 0.3)",
                          cursor: "pointer"
                        }}
                        title={social.name}
                      >
                        {social.icon}
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              </Col>
            </Row>

            {/* Divider */}
            <motion.hr
              variants={itemVariants}
              style={{
                border: "none",
                height: "2px",
                background: "linear-gradient(90deg, transparent, rgba(255, 223, 32, 0.5), transparent)",
                margin: "3rem 0 2rem 0"
              }}
            />

            {/* Bottom Section */}
            <motion.div
              variants={itemVariants}
              style={{
                textAlign: "center"
              }}
            >
              <Row className="align-items-center">
                <Col md={6}>
                  <p style={{
                    color: "#adb5bd",
                    fontSize: "0.95rem",
                    margin: "0.5rem 0",
                    fontWeight: "500"
                  }}>
                    © {currentYear} Little Lemon Restaurant. All rights reserved.
                  </p>
                </Col>
                <Col md={6}>
                  <div style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap" }}>
                    {["Privacy Policy", "Terms of Service", "Accessibility"].map((link, index) => (
                      <motion.a
                        key={index}
                        href="#"
                        whileHover={{ color: "#FFDF20" }}
                        style={{
                          color: "#adb5bd",
                          textDecoration: "none",
                          fontSize: "0.9rem",
                          fontWeight: "500",
                          cursor: "pointer"
                        }}
                      >
                        {link}
                      </motion.a>
                    ))}
                  </div>
                </Col>
              </Row>

              {/* Special Message */}
              <motion.div
                variants={itemVariants}
                style={{
                  marginTop: "2rem",
                  padding: "1.5rem",
                  background: "linear-gradient(135deg, rgba(255, 223, 32, 0.1), rgba(255, 223, 32, 0.05))",
                  borderRadius: "15px",
                  border: "1px solid rgba(255, 223, 32, 0.2)"
                }}
              >
                <motion.p
                  style={{
                    color: "#FFDF20",
                    fontSize: "1.1rem",
                    fontWeight: "600",
                    margin: "0",
                    fontStyle: "italic"
                  }}
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  "Where every meal is a celebration of Mediterranean flavors" 🌊
                </motion.p>
              </motion.div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </motion.footer>
  );
};

export default Footer;