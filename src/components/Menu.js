import { useState, useRef } from "react";
import { Card, Button, Container, Row, Col, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";

const menuItems = [
  { 
    id: 1, 
    name: "Greek Salad", 
    price: "$12", 
    originalPrice: "$15",
    img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
    description: "Fresh cucumbers, tomatoes, olives, and feta cheese with our signature olive oil dressing",
    category: "Salads",
    isPopular: true,
    prepTime: "5 min",
    calories: "280"
  },
  { 
    id: 2, 
    name: "Bruschetta", 
    price: "$10", 
    originalPrice: "$12",
    img: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop",
    description: "Toasted artisan bread topped with fresh garlic, tomatoes, and basil",
    category: "Appetizers",
    isPopular: false,
    prepTime: "8 min",
    calories: "220"
  },
  { 
    id: 3, 
    name: "Lemon Dessert", 
    price: "$8", 
    originalPrice: "$10",
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
    description: "Our signature sweet and tangy lemon delight with Mediterranean honey",
    category: "Desserts",
    isPopular: true,
    prepTime: "3 min",
    calories: "320"
  },
  { 
    id: 4, 
    name: "Zinger Burger", 
    price: "$16", 
    originalPrice: "$18",
    img: "https://images.unsplash.com/photo-1481070555726-e2fe8357725c?w=400&h=300&fit=crop",
    description: "Spicy chicken burger with lettuce, tomato, and our special sauce",
    category: "Mains",
    isPopular: true,
    prepTime: "12 min",
    calories: "450"
  },
  { 
    id: 5, 
    name: "Grilled Salmon", 
    price: "$22", 
    originalPrice: "$25",
    img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
    description: "Fresh Atlantic salmon grilled to perfection with lemon herbs",
    category: "Mains",
    isPopular: false,
    prepTime: "15 min",
    calories: "380"
  },
  { 
    id: 6, 
    name: "Baklava", 
    price: "$7", 
    originalPrice: "$9",
    img: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&h=300&fit=crop",
    description: "Traditional flaky pastry with honey, nuts, and Mediterranean spices",
    category: "Desserts",
    isPopular: false,
    prepTime: "2 min",
    calories: "290"
  }
];

const categories = ["All", "Appetizers", "Salads", "Mains", "Desserts"];

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [hoveredCard, setHoveredCard] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  const filteredItems = selectedCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const headerVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const categoryVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.9 },
    visible: { 
      y: 0, 
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <motion.section
      ref={ref}
      id="menu"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      style={{
        background: "linear-gradient(135deg, #ffffff 0%, #f1f8e9 30%, #e8f5e8 70%, #ffffff 100%)",
        padding: "80px 0",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Decorative background elements */}
      <motion.div
        style={{
          position: "absolute",
          top: "15%",
          left: "10%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34, 139, 34, 0.1) 0%, transparent 70%)",
          zIndex: 0
        }}
        animate={{ scale: [1, 1.2, 1], rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: "250px",
          height: "250px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(76, 175, 80, 0.1) 0%, transparent 70%)",
          zIndex: 0
        }}
        animate={{ scale: [1, 1.1, 1], rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      <Container style={{ position: "relative", zIndex: 1 }}>
        {/* SECTION HEADER */}
        <motion.div
          variants={headerVariants}
          className="text-center mb-5"
        >
          <motion.h2
            style={{
              background: "linear-gradient(45deg, #FFDF20, #FFE55C)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
              fontWeight: "800",
              marginBottom: "1rem",
              lineHeight: "1.2"
            }}
            whileHover={{ scale: 1.02 }}
          >
            Our Delicious Menu 🍽️
          </motion.h2>
          
          <motion.p
            style={{
              color: "#495057",
              fontSize: "1.3rem",
              maxWidth: "600px",
              margin: "0 auto",
              lineHeight: "1.6"
            }}
            variants={headerVariants}
          >
            Discover authentic Mediterranean flavors crafted with love and the finest ingredients
          </motion.p>
        </motion.div>

        {/* CATEGORY FILTER */}
        <motion.div
          variants={categoryVariants}
          className="text-center mb-5"
        >
          <div style={{ 
            display: "flex", 
            justifyContent: "center", 
            flexWrap: "wrap", 
            gap: "1rem",
            marginBottom: "2rem"
          }}>
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  background: selectedCategory === category 
                    ? "linear-gradient(135deg, #FFDF20, #FFE55C)"
                    : "transparent",
                  color: selectedCategory === category ? "#09090B" : "#034F3B",
                  border: selectedCategory === category 
                    ? "2px solid #FFDF20" 
                    : "2px solid rgba(3, 79, 59, 0.5)",
                  padding: "12px 24px",
                  borderRadius: "30px",
                  fontSize: "1rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: selectedCategory !== category ? "rgba(255, 223, 32, 0.1)" : undefined
                }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* MENU ITEMS GRID */}
        <Row>
          {filteredItems.map((item, index) => (
            <Col lg={4} md={6} key={item.id} className="mb-4">
              <motion.div
                variants={cardVariants}
                whileHover={{ y: -10 }}
                onHoverStart={() => setHoveredCard(item.id)}
                onHoverEnd={() => setHoveredCard(null)}
                transition={{ duration: 0.3 }}
                layout
              >
                <Card
                  style={{
                    background: hoveredCard === item.id
                      ? "linear-gradient(135deg, #034F3B, #046F4A)"
                      : "white",
                    border: "none",
                    borderRadius: "20px",
                    overflow: "hidden",
                    boxShadow: hoveredCard === item.id
                      ? "0 25px 70px rgba(3, 79, 59, 0.4)"
                      : "0 15px 45px rgba(0, 0, 0, 0.1)",
                    transition: "all 0.4s ease",
                    height: "100%"
                  }}
                >
                  {/* Image with overlay */}
                  <div style={{ position: "relative", overflow: "hidden" }}>
                    <motion.img
                      src={item.img}
                      alt={item.name}
                      style={{
                        width: "100%",
                        height: "200px",
                        objectFit: "cover",
                        transition: "transform 0.4s ease"
                      }}
                      whileHover={{ scale: 1.1 }}
                    />
                    
                    {/* Popular badge */}
                    {item.isPopular && (
                      <motion.div
                        style={{
                          position: "absolute",
                          top: "15px",
                          right: "15px"
                        }}
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Badge
                          style={{
                            background: "linear-gradient(45deg, #FFDF20, #FFE55C)",
                            color: "#09090B",
                            fontSize: "0.8rem",
                            fontWeight: "600",
                            padding: "8px 12px",
                            borderRadius: "20px"
                          }}
                        >
                          🔥 Popular
                        </Badge>
                      </motion.div>
                    )}

                    {/* Category badge */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: "10px",
                        left: "15px",
                        background: "rgba(9, 9, 11, 0.8)",
                        color: "#FFDF20",
                        padding: "6px 12px",
                        borderRadius: "15px",
                        fontSize: "0.85rem",
                        fontWeight: "500"
                      }}
                    >
                      {item.category}
                    </div>
                  </div>

                  <Card.Body style={{ 
                    padding: "1.5rem",
                    color: hoveredCard === item.id ? "white" : "#495057"
                  }}>
                    {/* Title and Price */}
                    <div style={{ 
                      display: "flex", 
                      justifyContent: "space-between", 
                      alignItems: "flex-start",
                      marginBottom: "1rem"
                    }}>
                      <Card.Title style={{
                        fontSize: "1.4rem",
                        fontWeight: "700",
                        color: hoveredCard === item.id ? "#FFDF20" : "#034F3B",
                        margin: 0,
                        flex: 1
                      }}>
                        {item.name}
                      </Card.Title>
                      
                      <div style={{ textAlign: "right" }}>
                        <div style={{
                          fontSize: "1.3rem",
                          fontWeight: "800",
                          color: hoveredCard === item.id ? "#FFDF20" : "#034F3B"
                        }}>
                          {item.price}
                        </div>
                        <div style={{
                          fontSize: "0.9rem",
                          color: "#6c757d",
                          textDecoration: "line-through"
                        }}>
                          {item.originalPrice}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <Card.Text style={{
                      color: hoveredCard === item.id ? "#e8e8e8" : "#6c757d",
                      fontSize: "1rem",
                      lineHeight: "1.6",
                      marginBottom: "1.5rem"
                    }}>
                      {item.description}
                    </Card.Text>

                    {/* Meta information */}
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "1.5rem",
                      fontSize: "0.9rem",
                      color: hoveredCard === item.id ? "#d1d1d1" : "#6c757d"
                    }}>
                      <span>⏱️ {item.prepTime}</span>
                      <span>🔥 {item.calories} cal</span>
                    </div>

                    {/* Action Button */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        as={Link} 
                        to={`/menu/${item.id}`}
                        style={{
                          background: hoveredCard === item.id
                            ? "linear-gradient(135deg, #FFDF20, #FFE55C)"
                            : "linear-gradient(135deg, #034F3B, #046F4A)",
                          color: hoveredCard === item.id ? "#09090B" : "#FFDF20",
                          border: "none",
                          padding: "12px 24px",
                          borderRadius: "25px",
                          fontWeight: "600",
                          fontSize: "1rem",
                          width: "100%",
                          transition: "all 0.3s ease",
                          boxShadow: hoveredCard === item.id
                            ? "0 8px 25px rgba(255, 223, 32, 0.4)"
                            : "0 4px 15px rgba(3, 79, 59, 0.3)"
                        }}
                      >
                        View Details & Order
                      </Button>
                    </motion.div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        {/* CHEF'S SPECIAL SECTION */}
        <motion.div
          variants={containerVariants}
          style={{
            marginTop: "5rem",
            padding: "3rem",
            background: "linear-gradient(135deg, rgba(255, 223, 32, 0.1), rgba(3, 79, 59, 0.1))",
            borderRadius: "30px",
            border: "2px solid rgba(255, 223, 32, 0.3)",
            position: "relative"
          }}
        >
          {/* Floating chef hat */}
          <motion.div
            style={{
              position: "absolute",
              top: "-20px",
              right: "30px",
              fontSize: "3rem",
              background: "linear-gradient(135deg, #FFDF20, #FFE55C)",
              borderRadius: "50%",
              width: "80px",
              height: "80px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 10px 30px rgba(255, 223, 32, 0.4)"
            }}
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          >
            👨‍🍳
          </motion.div>

          <Row className="align-items-center">
            <Col md={8}>
              <motion.h3
                variants={headerVariants}
                style={{
                  color: "#034F3B",
                  fontSize: "2.2rem",
                  fontWeight: "700",
                  marginBottom: "1rem"
                }}
              >
                Chef's Special Today
              </motion.h3>
              
              <motion.p
                variants={headerVariants}
                style={{
                  color: "#495057",
                  fontSize: "1.2rem",
                  lineHeight: "1.6",
                  marginBottom: "1.5rem"
                }}
              >
                Don't miss our daily special! Fresh Mediterranean Sea Bass with herbs, 
                roasted vegetables, and our signature lemon sauce.
              </motion.p>

              <motion.div
                style={{
                  display: "flex",
                  gap: "2rem",
                  alignItems: "center"
                }}
                variants={headerVariants}
              >
                <div>
                  <span style={{ color: "#034F3B", fontSize: "2rem", fontWeight: "800" }}>
                    $18
                  </span>
                  <span style={{ color: "#6c757d", fontSize: "1.2rem", textDecoration: "line-through", marginLeft: "0.5rem" }}>
                    $24
                  </span>
                </div>
                <Badge style={{
                  background: "linear-gradient(45deg, #FF6B6B, #FF8E53)",
                  color: "white",
                  fontSize: "1rem",
                  padding: "8px 16px",
                  borderRadius: "20px"
                }}>
                  Limited Time Only!
                </Badge>
              </motion.div>
            </Col>
            
            <Col md={4} className="text-center">
  <motion.img
    src="https://images.unsplash.com/photo-1544025162-d76694265947?w=250&h=250&fit=crop"
    alt="Fresh Mediterranean Sea Bass with herbs, roasted vegetables, and our signature lemon sauce"
    style={{
      width: "200px",
      height: "200px",
      objectFit: "cover",
      borderRadius: "50%",
      border: "4px solid #FFDF20",
      boxShadow: "0 15px 45px rgba(255, 223, 32, 0.3)"
    }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                animate={{ y: [0, -8, 0] }}
                transition={{ 
                  y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
                  hover: { duration: 0.3 }
                }}
              />
            </Col>
          </Row>
        </motion.div>

        {/* CALL TO ACTION */}
        <motion.div
          variants={headerVariants}
          className="text-center"
          style={{ marginTop: "4rem" }}
        >
          <motion.h4
            style={{
              color: "#034F3B",
              fontSize: "1.8rem",
              fontWeight: "600",
              marginBottom: "1.5rem"
            }}
          >
            Can't decide? Let us surprise you! 🎲
          </motion.h4>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              style={{
                background: "linear-gradient(135deg, #FFDF20, #FFE55C)",
                color: "#09090B",
                border: "none",
                padding: "15px 40px",
                fontSize: "1.2rem",
                fontWeight: "700",
                borderRadius: "50px",
                boxShadow: "0 10px 30px rgba(255, 223, 32, 0.4)",
                transition: "all 0.3s ease"
              }}
            >
              Chef's Choice Menu 🤞
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </motion.section>
  );
}

export { menuItems };
export default Menu;