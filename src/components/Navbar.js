import { useState, useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import "./Navbar.css";

export default function NavigationBar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animation variants
  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        duration: 0.6, 
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  const navItems = [
    { path: "/", label: "Home", hash: "" },
    { path: "/", label: "Menu", hash: "#menu" },
    { path: "/", label: "About", hash: "#about" },
    { path: "/", label: "Reservations", hash: "#reserve" },
    { path: "/", label: "Order Online", hash: "#order" },
    { path: "/", label: "Login", hash: "#login" }
  ];

  return (
    <motion.div
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      <Navbar 
        expand="lg" 
        className={`custom-navbar ${scrolled ? 'scrolled' : ''}`}
      >
        <Container>
          <motion.div variants={itemVariants}>
            <Navbar.Brand 
              as={Link} 
              to="/" 
              className="navbar-brand-custom"
            >
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🍋 Little Lemon
              </motion.span>
            </Navbar.Brand>
          </motion.div>

          <Navbar.Toggle 
            aria-controls="nav" 
            className="navbar-toggler"
          />
          
          <Navbar.Collapse id="nav">
            <Nav className="ms-auto">
              {navItems.map((item, index) => (
                <motion.div 
                  key={item.label}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.hash ? (
                    <Nav.Link 
                      href={item.hash} 
                      className={`nav-link-custom ${
                        location.pathname === item.path && location.hash === item.hash ? 'active' : ''
                      }`}
                    >
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        {item.label}
                      </motion.span>
                    </Nav.Link>
                  ) : (
                    <Nav.Link 
                      as={Link} 
                      to={item.path} 
                      className={`nav-link-custom ${
                        location.pathname === item.path ? 'active' : ''
                      }`}
                    >
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        {item.label}
                      </motion.span>
                    </Nav.Link>
                  )}
                </motion.div>
              ))}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </motion.div>
  );
}