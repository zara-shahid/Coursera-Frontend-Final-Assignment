import { useState, useRef } from "react";
import { Container, Row, Col, Card, Button, Badge, Modal, Form, Alert } from "react-bootstrap";
import { motion, useInView, AnimatePresence } from "framer-motion";

export default function OrderOnline() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showOrderConfirm, setShowOrderConfirm] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    deliveryType: "delivery"
  });

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  const menuItems = [
    {
      id: 1,
      name: "Greek Salad",
      description: "Fresh cucumber, tomatoes, olives, feta cheese with olive oil dressing",
      price: 12.95,
      category: "salads",
      image: "🥗",
      popular: true
    },
    {
      id: 2,
      name: "Bruschetta",
      description: "Grilled bread with garlic, tomatoes, and fresh basil",
      price: 8.95,
      category: "appetizers",
      image: "🍞"
    },
    {
      id: 3,
      name: "Grilled Fish",
      description: "Daily catch grilled to perfection with Mediterranean herbs",
      price: 24.95,
      category: "mains",
      image: "🐟",
      popular: true
    },
    {
      id: 4,
      name: "Pasta Primavera",
      description: "Fresh seasonal vegetables with house-made pasta",
      price: 18.95,
      category: "mains",
      image: "🍝"
    },
    {
      id: 5,
      name: "Lemon Dessert",
      description: "Traditional Mediterranean lemon cake with honey drizzle",
      price: 7.95,
      category: "desserts",
      image: "🍋",
      popular: true
    },
    {
      id: 6,
      name: "Hummus Platter",
      description: "House-made hummus with fresh vegetables and pita bread",
      price: 9.95,
      category: "appetizers",
      image: "🫘"
    },
    {
      id: 7,
      name: "Mediterranean Bowl",
      description: "Quinoa, roasted vegetables, olives, and tahini dressing",
      price: 16.95,
      category: "salads",
      image: "🥙"
    },
    {
      id: 8,
      name: "Lamb Kebabs",
      description: "Tender lamb skewers with rice pilaf and yogurt sauce",
      price: 22.95,
      category: "mains",
      image: "🍢"
    }
  ];

  const categories = [
    { id: "all", name: "All Items", icon: "🍽️" },
    { id: "appetizers", name: "Appetizers", icon: "🥖" },
    { id: "salads", name: "Salads", icon: "🥗" },
    { id: "mains", name: "Main Courses", icon: "🍖" },
    { id: "desserts", name: "Desserts", icon: "🍰" }
  ];

  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const filteredItems = selectedCategory === "all" 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const handleCheckout = () => {
    setShowCart(false);
    setShowCheckout(true);
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    setShowCheckout(false);
    setShowOrderConfirm(true);
    
    // Clear cart after order
    setTimeout(() => {
      setCart([]);
      setCustomerInfo({
        name: "",
        email: "",
        phone: "",
        address: "",
        deliveryType: "delivery"
      });
      setShowOrderConfirm(false);
    }, 5000);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <>
      <motion.section
        ref={ref}
        id="order"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        style={{
          background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 25%, #1e2a1e 50%, #2d2d2d 75%, #1a1a1a 100%)",
          padding: "80px 0",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <Container>
          {/* Header */}
          <motion.div
            variants={cardVariants}
            style={{ textAlign: "center", marginBottom: "3rem" }}
          >
            <motion.h2
              style={{
                background: "linear-gradient(135deg, #FFDF20, #FFE55C)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
                fontWeight: "800",
                marginBottom: "1rem"
              }}
            >
              Order Online
            </motion.h2>
            <p style={{
              fontSize: "1.2rem",
              color: "#e9ecef",
              maxWidth: "600px",
              margin: "0 auto",
              fontWeight: "500"
            }}>
              Enjoy Little Lemon's authentic Mediterranean cuisine from the comfort of your home
            </p>
          </motion.div>

          {/* Category Filters */}
          <motion.div
            variants={cardVariants}
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "3rem"
            }}
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  background: selectedCategory === category.id
                    ? "linear-gradient(135deg, #FFDF20, #FFE55C)"
                    : "linear-gradient(135deg, #2d2d2d, #3a3a3a)",
                  border: selectedCategory === category.id
                    ? "2px solid #034F3B"
                    : "2px solid rgba(255, 223, 32, 0.3)",
                  borderRadius: "25px",
                  padding: "12px 24px",
                  fontSize: "1rem",
                  fontWeight: "600",
                  color: selectedCategory === category.id ? "#034F3B" : "#FFDF20",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: selectedCategory === category.id
                    ? "0 8px 25px rgba(255, 223, 32, 0.3)"
                    : "0 4px 15px rgba(0, 0, 0, 0.2)"
                }}
              >
                {category.icon} {category.name}
              </motion.button>
            ))}
          </motion.div>

          {/* Menu Items Grid */}
          <Row>
            <AnimatePresence mode="wait">
              {filteredItems.map((item) => (
                <Col key={item.id} md={6} lg={4} className="mb-4">
                  <motion.div
                    variants={cardVariants}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card style={{
                      border: "2px solid rgba(255, 223, 32, 0.2)",
                      borderRadius: "20px",
                      overflow: "hidden",
                      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
                      background: "linear-gradient(135deg, #2d2d2d, #3a3a3a)",
                      height: "100%",
                      position: "relative"
                    }}>
                      {item.popular && (
                        <Badge
                          style={{
                            position: "absolute",
                            top: "15px",
                            right: "15px",
                            background: "linear-gradient(135deg, #dc3545, #e74c3c)",
                            border: "none",
                            borderRadius: "15px",
                            padding: "8px 12px",
                            fontSize: "0.8rem",
                            fontWeight: "600",
                            zIndex: 2
                          }}
                        >
                          Popular
                        </Badge>
                      )}

                      <div style={{
                        background: "linear-gradient(135deg, rgba(255, 223, 32, 0.2), rgba(3, 79, 59, 0.2))",
                        padding: "2rem",
                        textAlign: "center"
                      }}>
                        <motion.div
                          style={{ fontSize: "4rem", marginBottom: "1rem" }}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          {item.image}
                        </motion.div>
                      </div>

                      <Card.Body style={{ padding: "1.5rem", background: "#2d2d2d" }}>
                        <h5 style={{
                          color: "#FFDF20",
                          fontWeight: "700",
                          marginBottom: "0.8rem",
                          fontSize: "1.3rem"
                        }}>
                          {item.name}
                        </h5>
                        
                        <p style={{
                          color: "#e9ecef",
                          fontSize: "0.95rem",
                          lineHeight: "1.5",
                          marginBottom: "1.5rem"
                        }}>
                          {item.description}
                        </p>

                        <div style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center"
                        }}>
                          <span style={{
                            fontSize: "1.5rem",
                            fontWeight: "700",
                            color: "#FFDF20"
                          }}>
                            ${item.price.toFixed(2)}
                          </span>

                          <motion.button
                            onClick={() => addToCart(item)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                              background: "linear-gradient(135deg, #FFDF20, #FFE55C)",
                              border: "none",
                              borderRadius: "12px",
                              padding: "10px 20px",
                              fontSize: "1rem",
                              fontWeight: "600",
                              color: "#034F3B",
                              cursor: "pointer",
                              boxShadow: "0 4px 15px rgba(255, 223, 32, 0.3)"
                            }}
                          >
                            Add to Cart
                          </motion.button>
                        </div>
                      </Card.Body>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </AnimatePresence>
          </Row>

          {/* Floating Cart Button */}
          {cart.length > 0 && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              style={{
                position: "fixed",
                bottom: "30px",
                right: "30px",
                zIndex: 1000
              }}
            >
              <motion.button
                onClick={() => setShowCart(true)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                animate={{ boxShadow: ["0 0 0 0 rgba(255, 223, 32, 0.7)", "0 0 0 10px rgba(255, 223, 32, 0)"] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{
                  background: "linear-gradient(135deg, #034F3B, #046F4A)",
                  color: "#FFDF20",
                  border: "none",
                  borderRadius: "50%",
                  width: "70px",
                  height: "70px",
                  fontSize: "1.5rem",
                  fontWeight: "700",
                  cursor: "pointer",
                  position: "relative",
                  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.2)"
                }}
              >
                🛒
                <Badge
                  style={{
                    position: "absolute",
                    top: "-5px",
                    right: "-5px",
                    background: "#dc3545",
                    fontSize: "0.8rem",
                    minWidth: "25px",
                    height: "25px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  {getTotalItems()}
                </Badge>
              </motion.button>
            </motion.div>
          )}
        </Container>
      </motion.section>

      {/* Cart Modal */}
      <Modal show={showCart} onHide={() => setShowCart(false)} size="lg" centered>
        <Modal.Header closeButton style={{
          background: "linear-gradient(135deg, #034F3B, #046F4A)",
          color: "#FFDF20",
          border: "none"
        }}>
          <Modal.Title style={{ fontWeight: "700", fontSize: "1.5rem" }}>
            Your Order ({getTotalItems()} items)
          </Modal.Title>
        </Modal.Header>
        
        <Modal.Body style={{ background: "#f8f9fa", maxHeight: "400px", overflowY: "auto" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2rem" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🛒</div>
              <p style={{ color: "#6c757d", fontSize: "1.1rem" }}>Your cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "1rem",
                  background: "#ffffff",
                  borderRadius: "12px",
                  marginBottom: "1rem",
                  boxShadow: "0 4px 15px rgba(0, 0, 0, 0.05)"
                }}
              >
                <div style={{ fontSize: "2rem", marginRight: "1rem" }}>
                  {item.image}
                </div>
                
                <div style={{ flex: 1 }}>
                  <h6 style={{ color: "#034F3B", fontWeight: "600", margin: 0 }}>
                    {item.name}
                  </h6>
                  <p style={{ color: "#6c757d", fontSize: "0.9rem", margin: 0 }}>
                    ${item.price.toFixed(2)} each
                  </p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    style={{ width: "30px", height: "30px", padding: 0 }}
                  >
                    -
                  </Button>
                  
                  <span style={{
                    minWidth: "30px",
                    textAlign: "center",
                    fontWeight: "600",
                    fontSize: "1.1rem"
                  }}>
                    {item.quantity}
                  </span>
                  
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    style={{ width: "30px", height: "30px", padding: 0 }}
                  >
                    +
                  </Button>
                </div>

                <div style={{
                  marginLeft: "1rem",
                  fontWeight: "700",
                  color: "#034F3B",
                  fontSize: "1.1rem",
                  minWidth: "70px",
                  textAlign: "right"
                }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => removeFromCart(item.id)}
                  style={{ marginLeft: "0.5rem" }}
                >
                  ×
                </Button>
              </motion.div>
            ))
          )}
        </Modal.Body>

        {cart.length > 0 && (
          <Modal.Footer style={{
            background: "#ffffff",
            border: "none",
            borderTop: "2px solid #e9ecef"
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%"
            }}>
              <div>
                <strong style={{ fontSize: "1.3rem", color: "#034F3B" }}>
                  Total: ${getTotalPrice().toFixed(2)}
                </strong>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#6c757d" }}>
                  + delivery fee & taxes
                </p>
              </div>
              
              <Button
                onClick={handleCheckout}
                style={{
                  background: "linear-gradient(135deg, #034F3B, #046F4A)",
                  border: "none",
                  borderRadius: "12px",
                  padding: "12px 30px",
                  fontSize: "1.1rem",
                  fontWeight: "600"
                }}
              >
                Proceed to Checkout
              </Button>
            </div>
          </Modal.Footer>
        )}
      </Modal>

      {/* Checkout Modal */}
      <Modal show={showCheckout} onHide={() => setShowCheckout(false)} size="lg" centered>
        <Modal.Header closeButton style={{
          background: "linear-gradient(135deg, #034F3B, #046F4A)",
          color: "#FFDF20",
          border: "none"
        }}>
          <Modal.Title style={{ fontWeight: "700", fontSize: "1.5rem" }}>
            Checkout
          </Modal.Title>
        </Modal.Header>
        
        <Modal.Body style={{ background: "#f8f9fa" }}>
          <Form onSubmit={handleOrderSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label style={{ color: "#034F3B", fontWeight: "600" }}>
                    Full Name *
                  </Form.Label>
                  <Form.Control
                    type="text"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                    required
                    style={{
                      borderRadius: "10px",
                      border: "2px solid rgba(3, 79, 59, 0.2)"
                    }}
                  />
                </Form.Group>
              </Col>
              
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label style={{ color: "#034F3B", fontWeight: "600" }}>
                    Phone Number *
                  </Form.Label>
                  <Form.Control
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                    required
                    style={{
                      borderRadius: "10px",
                      border: "2px solid rgba(3, 79, 59, 0.2)"
                    }}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label style={{ color: "#034F3B", fontWeight: "600" }}>
                Email Address *
              </Form.Label>
              <Form.Control
                type="email"
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                required
                style={{
                  borderRadius: "10px",
                  border: "2px solid rgba(3, 79, 59, 0.2)"
                }}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label style={{ color: "#034F3B", fontWeight: "600" }}>
                Delivery Type *
              </Form.Label>
              <Form.Control
                as="select"
                value={customerInfo.deliveryType}
                onChange={(e) => setCustomerInfo({...customerInfo, deliveryType: e.target.value})}
                style={{
                  borderRadius: "10px",
                  border: "2px solid rgba(3, 79, 59, 0.2)"
                }}
              >
                <option value="delivery">Delivery ($3.99)</option>
                <option value="pickup">Pickup (Free)</option>
              </Form.Control>
            </Form.Group>

            {customerInfo.deliveryType === "delivery" && (
              <Form.Group className="mb-3">
                <Form.Label style={{ color: "#034F3B", fontWeight: "600" }}>
                  Delivery Address *
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                  required
                  placeholder="Enter your complete address"
                  style={{
                    borderRadius: "10px",
                    border: "2px solid rgba(3, 79, 59, 0.2)"
                  }}
                />
              </Form.Group>
            )}

            {/* Order Summary */}
            <div style={{
              background: "#ffffff",
              padding: "1.5rem",
              borderRadius: "15px",
              marginBottom: "1.5rem",
              border: "2px solid rgba(3, 79, 59, 0.1)"
            }}>
              <h6 style={{ color: "#034F3B", fontWeight: "700", marginBottom: "1rem" }}>
                Order Summary
              </h6>
              {cart.map((item) => (
                <div key={item.id} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.5rem"
                }}>
                  <span>{item.name} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <hr />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Subtotal:</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              {customerInfo.deliveryType === "delivery" && (
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Delivery Fee:</span>
                  <span>$3.99</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Tax:</span>
                <span>${(getTotalPrice() * 0.08).toFixed(2)}</span>
              </div>
              <hr />
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "1.2rem",
                fontWeight: "700",
                color: "#034F3B"
              }}>
                <span>Total:</span>
                <span>
                  ${(getTotalPrice() + (customerInfo.deliveryType === "delivery" ? 3.99 : 0) + (getTotalPrice() * 0.08)).toFixed(2)}
                </span>
              </div>
            </div>

            <Button
              type="submit"
              style={{
                background: "linear-gradient(135deg, #FFDF20, #FFE55C)",
                border: "none",
                borderRadius: "12px",
                padding: "15px",
                fontSize: "1.2rem",
                fontWeight: "700",
                color: "#034F3B",
                width: "100%"
              }}
            >
              Place Order
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Order Confirmation Modal */}
      <Modal show={showOrderConfirm} onHide={() => setShowOrderConfirm(false)} centered>
        <Modal.Body style={{
          background: "linear-gradient(135deg, #ffffff, #f8f9fa)",
          textAlign: "center",
          padding: "3rem 2rem",
          borderRadius: "20px"
        }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ duration: 0.6, ease: "backOut" }}
            style={{
              width: "80px",
              height: "80px",
              background: "linear-gradient(135deg, #28a745, #20c997)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 1.5rem",
              fontSize: "2.5rem"
            }}
          >
            ✅
          </motion.div>

          <h3 style={{
            color: "#034F3B",
            fontSize: "2rem",
            fontWeight: "800",
            marginBottom: "1rem"
          }}>
            Order Confirmed!
          </h3>

          <p style={{
            color: "#495057",
            fontSize: "1.1rem",
            marginBottom: "1.5rem"
          }}>
            Thank you for your order! We'll send you a confirmation email shortly.
          </p>

          <div style={{
            background: "linear-gradient(135deg, rgba(3, 79, 59, 0.1), rgba(255, 223, 32, 0.1))",
            padding: "1rem",
            borderRadius: "10px",
            marginBottom: "1.5rem"
          }}>
            <p style={{ margin: 0, color: "#034F3B", fontWeight: "600" }}>
              Estimated {customerInfo.deliveryType === "delivery" ? "Delivery" : "Pickup"} Time: 30-45 minutes
            </p>
          </div>

          <motion.div
            initial={{ width: "100%" }}
            animate={{ width: "0%" }}
            transition={{ duration: 5, ease: "linear" }}
            style={{
              height: "4px",
              background: "linear-gradient(90deg, #FFDF20, #FFE55C)",
              borderRadius: "2px"
            }}
          />
        </Modal.Body>
      </Modal>
    </>
  );
}