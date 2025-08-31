import { useState, useEffect } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const [hoveredStat, setHoveredStat] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.3
      }
    }
  };

  const imageVariants = {
    hidden: { x: -100, opacity: 0, scale: 0.8 },
    visible: { 
      x: 0, 
      opacity: 1,
      scale: 1,
      transition: { 
        duration: 1, 
        ease: "easeOut"
      }
    }
  };

  const textVariants = {
    hidden: { x: 100, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: { 
        duration: 1, 
        ease: "easeOut"
      }
    }
  };

  const statVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.8 },
    visible: { 
      y: 0, 
      opacity: 1,
      scale: 1,
      transition: { 
        duration: 0.6, 
        ease: "backOut"
      }
    }
  };

  const stats = [
    { number: "25+", label: "Years of Excellence", icon: "🏆" },
    { number: "10K+", label: "Happy Customers", icon: "😊" },
    { number: "50+", label: "Signature Dishes", icon: "🍽️" },
    { number: "5⭐", label: "Average Rating", icon: "⭐" }
  ];

  return (
    <motion.section
      ref={ref}
      id="about"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      style={{
        background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 25%, #1e3a32 50%, #2d2d2d 75%, #1a1a1a 100%)",
        padding: "80px 0",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Decorative background elements */}
      <motion.div
        style={{
          position: "absolute",
          top: "10%",
          right: "5%",
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          background: "linear-gradient(45deg, rgba(255, 223, 32, 0.15), rgba(3, 79, 59, 0.2))",
          zIndex: 0
        }}
        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        style={{
          position: "absolute",
          bottom: "20%",
          left: "3%",
          width: "150px",
          height: "150px",
          borderRadius: "30%",
          background: "linear-gradient(135deg, rgba(3, 79, 59, 0.15), rgba(255, 223, 32, 0.12))",
          zIndex: 0
        }}
        animate={{ rotate: -360, y: [0, -20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      <Container style={{ position: "relative", zIndex: 1 }}>
        <Row className="align-items-center mb-5">
          {/* IMAGE SIDE */}
          <Col lg={6} className="mb-4 mb-lg-0">
            <motion.div
              variants={imageVariants}
              className="position-relative"
            >
              {/* Main image container with hover effects */}
              <motion.div
                whileHover={{ scale: 1.02, rotate: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                  position: "relative",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)"
                }}
              >
                <motion.img
                  src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&h=400&fit=crop"
                  alt="Little Lemon Restaurant Interior"
                  style={{
                    width: "100%",
                    height: "400px",
                    objectFit: "cover",
                    filter: "brightness(1.1) contrast(1.1)"
                  }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Overlay gradient */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(45deg, rgba(3, 79, 59, 0.2), transparent, rgba(255, 223, 32, 0.2))",
                    pointerEvents: "none"
                  }}
                />
              </motion.div>

              {/* Floating decorative elements */}
              <motion.div
                style={{
                  position: "absolute",
                  top: "-10px",
                  right: "-10px",
                  width: "80px",
                  height: "80px",
                  background: "linear-gradient(135deg, #FFDF20, #FFE55C)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "2rem",
                  boxShadow: "0 10px 30px rgba(255, 223, 32, 0.4)"
                }}
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 10, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                🍋
              </motion.div>
            </motion.div>
          </Col>

          {/* TEXT SIDE */}
          <Col lg={6}>
            <motion.div
              variants={textVariants}
              style={{ paddingLeft: "2rem" }}
            >
              <motion.h2
                variants={textVariants}
                style={{
                  background: "linear-gradient(135deg, #034F3B, #046F4A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
                  fontWeight: "800",
                  marginBottom: "1.5rem",
                  lineHeight: "1.2"
                }}
              >
                Our Story
              </motion.h2>
              
              <motion.p
                variants={textVariants}
                style={{
                  fontSize: "1.2rem",
                  color: "#e9ecef",
                  lineHeight: "1.8",
                  marginBottom: "1.5rem"
                }}
              >
                Little Lemon is a family-owned Mediterranean restaurant that has been 
                serving authentic flavors with a modern twist for over two decades. 
                Our passion lies in creating memorable dining experiences using the 
                freshest local ingredients.
              </motion.p>

              <motion.p
                variants={textVariants}
                style={{
                  fontSize: "1.1rem",
                  color: "#6c757d",
                  lineHeight: "1.7",
                  marginBottom: "2rem"
                }}
              >
                From our traditional Greek recipes passed down through generations 
                to innovative contemporary dishes, every meal tells a story of 
                heritage, quality, and love for Mediterranean cuisine.
              </motion.p>

              {/* Feature highlights */}
              <motion.div
                variants={textVariants}
                style={{ marginBottom: "2rem" }}
              >
                {[
                  { icon: "🌱", text: "Fresh, Locally Sourced Ingredients" },
                  { icon: "👨‍🍳", text: "Authentic Mediterranean Recipes" },
                  { icon: "❤️", text: "Family-Owned & Operated" }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      marginBottom: "1rem",
                      fontSize: "1.1rem",
                      color: "#e9ecef"
                    }}
                    whileHover={{ x: 10, color: "#FFDF20" }}
                    transition={{ duration: 0.2 }}
                  >
                    <span style={{ marginRight: "1rem", fontSize: "1.5rem" }}>
                      {feature.icon}
                    </span>
                    {feature.text}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </Col>
        </Row>

        {/* STATISTICS SECTION */}
        <motion.div
          variants={containerVariants}
          style={{ marginTop: "4rem" }}
        >
          <motion.h3
            variants={textVariants}
            style={{
              textAlign: "center",
              color: "#FFDF20",
              fontSize: "2.5rem",
              fontWeight: "700",
              marginBottom: "3rem"
            }}
          >
            Why Choose Little Lemon?
          </motion.h3>

          <Row>
            {stats.map((stat, index) => (
              <Col lg={3} md={6} key={index} className="mb-4">
                <motion.div
                  variants={statVariants}
                  whileHover={{ scale: 1.05, y: -10 }}
                  onHoverStart={() => setHoveredStat(index)}
                  onHoverEnd={() => setHoveredStat(null)}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    style={{
                      border: "none",
                      borderRadius: "20px",
                      background: hoveredStat === index 
                        ? "linear-gradient(135deg, #034F3B, #046F4A)"
                        : "rgba(255, 255, 255, 0.1)",
                      color: hoveredStat === index ? "#FFDF20" : "#e9ecef",
                      boxShadow: hoveredStat === index
                        ? "0 20px 60px rgba(3, 79, 59, 0.3)"
                        : "0 10px 30px rgba(0, 0, 0, 0.3)",
                      transition: "all 0.3s ease",
                      height: "200px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      backdropFilter: "blur(10px)"
                    }}
                  >
                    <Card.Body className="text-center">
                      <motion.div
                        style={{ fontSize: "3rem", marginBottom: "1rem" }}
                        animate={hoveredStat === index ? { scale: [1, 1.2, 1] } : {}}
                        transition={{ duration: 0.5 }}
                      >
                        {stat.icon}
                      </motion.div>
                      
                      <motion.h4
                        style={{
                          fontSize: "2.5rem",
                          fontWeight: "800",
                          marginBottom: "0.5rem",
                          color: hoveredStat === index ? "#FFDF20" : "#FFDF20"
                        }}
                        animate={hoveredStat === index ? { scale: 1.1 } : { scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {stat.number}
                      </motion.h4>
                      
                      <p
                        style={{
                          fontSize: "1rem",
                          margin: 0,
                          fontWeight: "500",
                          color: hoveredStat === index ? "#FFE55C" : "#adb5bd"
                        }}
                      >
                        {stat.label}
                      </p>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* TESTIMONIAL SECTION */}
        <motion.div
          variants={containerVariants}
          style={{ 
            marginTop: "5rem",
            padding: "3rem 2rem",
            background: "linear-gradient(135deg, rgba(3, 79, 59, 0.15), rgba(255, 223, 32, 0.05))",
            borderRadius: "30px",
            position: "relative",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 223, 32, 0.1)"
          }}
        >
          {/* Decorative quote marks */}
          <motion.div
            style={{
              position: "absolute",
              top: "1rem",
              left: "2rem",
              fontSize: "4rem",
              color: "#FFDF20",
              opacity: 0.3,
              fontFamily: "serif"
            }}
            animate={{ rotate: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            "
          </motion.div>

          <motion.blockquote
            variants={textVariants}
            style={{
              textAlign: "center",
              fontSize: "1.4rem",
              fontStyle: "italic",
              color: "#e9ecef",
              lineHeight: "1.6",
              margin: "0 auto",
              maxWidth: "80%"
            }}
          >
            "The authentic Mediterranean flavors and warm atmosphere make Little Lemon 
            our family's favorite dining destination. Every visit feels like coming home."
          </motion.blockquote>
          
          <motion.div
            variants={textVariants}
            style={{
              textAlign: "center",
              marginTop: "1.5rem"
            }}
          >
            <strong style={{ color: "#FFDF20", fontSize: "1.1rem" }}>
              - Sarah & Mike Johnson, Regular Customers
            </strong>
          </motion.div>

          <motion.div
            style={{
              position: "absolute",
              bottom: "1rem",
              right: "2rem",
              fontSize: "4rem",
              color: "#034F3B",
              opacity: 0.3,
              fontFamily: "serif",
              transform: "rotate(180deg)"
            }}
            animate={{ rotate: [180, 185, 180] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            "
          </motion.div>
        </motion.div>

        {/* CHEF'S MESSAGE */}
        <motion.div
          variants={containerVariants}
          style={{ marginTop: "4rem" }}
        >
          <Row className="align-items-center">
            <Col md={4}>
              <motion.div
                variants={imageVariants}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&h=300&fit=crop&crop=face"
                  alt="Chef Maria - Head Chef"
                  style={{
                    width: "100%",
                    height: "300px",
                    objectFit: "cover",
                    borderRadius: "50%",
                    border: "4px solid #FFDF20",
                    boxShadow: "0 15px 45px rgba(0, 0, 0, 0.2)"
                  }}
                />
              </motion.div>
            </Col>
            
            <Col md={8}>
              <motion.div
                variants={textVariants}
                style={{ paddingLeft: "2rem" }}
              >
                <motion.h4
                  style={{
                    color: "#FFDF20",
                    fontSize: "1.8rem",
                    fontWeight: "600",
                    marginBottom: "1rem"
                  }}
                  whileHover={{ scale: 1.02 }}
                >
                  Meet Chef Maria 👩‍🍳
                </motion.h4>
                
                <motion.p
                  style={{
                    fontSize: "1.1rem",
                    color: "#e9ecef",
                    lineHeight: "1.7",
                    fontStyle: "italic"
                  }}
                  variants={textVariants}
                >
                  "Cooking is not just about following recipes - it's about creating 
                  connections, preserving traditions, and bringing joy to every table. 
                  At Little Lemon, we pour our hearts into every dish, ensuring each 
                  bite tells the story of Mediterranean hospitality."
                </motion.p>
                
                <motion.div
                  style={{
                    marginTop: "1.5rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem"
                  }}
                  variants={textVariants}
                >
                  <strong style={{ color: "#FFDF20" }}>Chef Maria Rodriguez</strong>
                  <span style={{ color: "#adb5bd" }}>Head Chef & Co-Owner</span>
                </motion.div>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </motion.section>
  );
}