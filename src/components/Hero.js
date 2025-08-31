import { useState, useEffect } from "react";
import { Container, Button, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import heroImg from "../assets/heroimg.jpg";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Track mouse movement for parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) / 50,
        y: (e.clientY - window.innerHeight / 2) / 50,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.3
      }
    }
  };

  const leftSideVariants = {
    hidden: { x: -100, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: { 
        duration: 0.8, 
        ease: "easeOut"
      }
    }
  };

  const rightSideVariants = {
    hidden: { x: 100, opacity: 0, scale: 0.8 },
    visible: { 
      x: 0, 
      opacity: 1,
      scale: 1,
      transition: { 
        duration: 0.8, 
        ease: "easeOut"
      }
    }
  };

  const textVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        duration: 0.6, 
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { 
        duration: 0.5, 
        ease: "backOut"
      }
    },
    hover: { 
      scale: 1.05,
      boxShadow: "0 10px 30px rgba(255, 223, 32, 0.4)",
      transition: { duration: 0.2 }
    },
    tap: { scale: 0.95 }
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        margin: "0",
        padding: "0",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Animated background elements */}
      <motion.div
        style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #FFDF20, #034F3B)",
          opacity: 0.1,
          zIndex: 0
        }}
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          rotate: 360
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      />
      
      <motion.div
        style={{
          position: "absolute",
          bottom: "15%",
          right: "10%",
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          background: "linear-gradient(45deg, #034F3B, #FFDF20)",
          opacity: 0.08,
          zIndex: 0
        }}
        animate={{
          x: -mousePosition.x,
          y: -mousePosition.y,
          rotate: -360
        }}
        transition={{ 
          duration: 25, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      />

      <Container fluid className="p-0 h-100" style={{ position: "relative", zIndex: 1 }}>
        <Row className="align-items-center g-0 h-100">
          {/* LEFT SIDE: TEXT */}
          <Col
            md={6}
            className="p-5"
            style={{ 
              background: "linear-gradient(135deg, #09090B 0%, #1a1a1d 50%, #09090B 100%)",
              color: "white",
              position: "relative",
              minHeight: "90vh",
              display: "flex",
              alignItems: "center"
            }}
          >
            {/* Decorative elements */}
            <motion.div
              style={{
                position: "absolute",
                top: "20%",
                right: "10%",
                width: "60px",
                height: "60px",
                border: "2px solid #FFDF20",
                borderRadius: "50%",
                opacity: 0.3
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />

            <motion.div
              variants={leftSideVariants}
              style={{ position: "relative", zIndex: 2, width: "100%" }}
            >
              <motion.h1
                variants={textVariants}
                style={{
                  background: "linear-gradient(45deg, #FFDF20, #FFE55C)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontWeight: "800",
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  lineHeight: "1.1",
                  marginBottom: "1.5rem",
                  textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)"
                }}
              >
                Welcome to Little Lemon 🍋
              </motion.h1>
              
              <motion.p
                variants={textVariants}
                style={{
                  fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
                  color: "#e8e8e8",
                  marginBottom: "2rem",
                  lineHeight: "1.6",
                  maxWidth: "90%"
                }}
              >
                Experience Mediterranean flavors with a modern twist. Fresh, local, 
                and unforgettable dining that brings families together.
              </motion.p>
              
              <motion.div
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <Button
                  href="#reserve"
                  style={{
                    background: "linear-gradient(135deg, #034F3B 0%, #046F4A 100%)",
                    color: "#FFDF20",
                    border: "2px solid #FFDF20",
                    padding: "15px 35px",
                    fontSize: "1.1rem",
                    fontWeight: "600",
                    borderRadius: "50px",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    boxShadow: "0 6px 20px rgba(3, 79, 59, 0.4)",
                    transition: "all 0.3s ease"
                  }}
                >
                  Reserve a Table
                </Button>
              </motion.div>
            </motion.div>
          </Col>

          {/* RIGHT SIDE: IMAGE */}
          <Col
            md={6}
            className="d-flex justify-content-center align-items-center p-5"
            style={{ 
              background: "linear-gradient(135deg, #FFDF20 0%, #FFE55C 50%, #FFDF20 100%)",
              position: "relative",
              overflow: "hidden",
              minHeight: "90vh"
            }}
          >
            {/* Decorative background pattern */}
            <motion.div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `
                  radial-gradient(circle at 20% 20%, rgba(3, 79, 59, 0.1) 0%, transparent 50%),
                  radial-gradient(circle at 80% 80%, rgba(3, 79, 59, 0.1) 0%, transparent 50%),
                  radial-gradient(circle at 40% 60%, rgba(3, 79, 59, 0.05) 0%, transparent 50%)
                `,
                zIndex: 0
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />

            <motion.div
              variants={rightSideVariants}
              style={{ position: "relative", zIndex: 2 }}
            >
              <motion.img
                src={heroImg}
                alt="Little Lemon Signature Dish"
                style={{ 
                  width: "320px", 
                  height: "320px", 
                  objectFit: "cover",
                  borderRadius: "50%",
                  border: "6px solid rgba(3, 79, 59, 0.8)",
                  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
                  filter: "contrast(1.1) saturate(1.2)"
                }}
                whileHover={{ 
                  scale: 1.05,
                  rotate: 5,
                  boxShadow: "0 25px 80px rgba(0, 0, 0, 0.4)"
                }}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  y: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  },
                  hover: { duration: 0.3 }
                }}
              />
              
              {/* Floating elements around image */}
              <motion.div
                style={{
                  position: "absolute",
                  top: "10%",
                  right: "-10%",
                  fontSize: "2rem"
                }}
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 10, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                🌿
              </motion.div>
              
              <motion.div
                style={{
                  position: "absolute",
                  bottom: "20%",
                  left: "-15%",
                  fontSize: "1.5rem"
                }}
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, -15, 0]
                }}
                transition={{ 
                  duration: 3.5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                🍅
              </motion.div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </motion.section>
  );
}