import { useState, useRef } from "react";
import { Container, Form, Button, Row, Col, Alert, Card } from "react-bootstrap";
import { motion, useInView } from "framer-motion";

export default function ReservationForm() {
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    date: "", 
    time: "", 
    guests: 2,
    occasion: "",
    specialRequests: ""
  });
  
  const [showSuccess, setShowSuccess] = useState(false);
  const [showReservationBox, setShowReservationBox] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  // Animation variants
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

  const formItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.6, ease: "backOut" }
    }
  };

  // Validation function
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Please enter a valid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Time is required";
    if (formData.guests < 1 || formData.guests > 20) newErrors.guests = "Guests must be between 1 and 20";
    
    // Check if date is in the past
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) newErrors.date = "Please select a future date";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({...formData, [name]: value});
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({...errors, [name]: ""});
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setShowReservationBox(true);
    
    // Hide the reservation box after 5 seconds
    setTimeout(() => {
      setShowReservationBox(false);
      setShowSuccess(true);
      
      // Reset form after another 2 seconds
      setTimeout(() => {
        setFormData({ 
          name: "", 
          email: "", 
          phone: "", 
          date: "", 
          time: "", 
          guests: 2,
          occasion: "",
          specialRequests: ""
        });
        setShowSuccess(false);
      }, 2000);
    }, 5000);
  };

  const timeSlots = [
    "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", 
    "20:00", "20:30", "21:00", "21:30", "22:00"
  ];

  const occasions = [
    "Birthday", "Anniversary", "Date Night", "Business Dinner", 
    "Family Gathering", "Celebration", "Other"
  ];

  return (
    <>
      {/* Custom CSS for consistent dull placeholder and default text */}
      <style jsx>{`
        .custom-placeholder::placeholder {
          color: #adb5bd !important;
          opacity: 0.7 !important;
        }
        .custom-placeholder::-webkit-input-placeholder {
          color: #adb5bd !important;
          opacity: 0.7 !important;
        }
        .custom-placeholder::-moz-placeholder {
          color: #adb5bd !important;
          opacity: 0.7 !important;
        }
        .custom-placeholder:-ms-input-placeholder {
          color: #adb5bd !important;
          opacity: 0.7 !important;
        }
        
        /* Dull text for default/empty states */
        .dull-text {
          color: #adb5bd !important;
        }
        .dull-text option {
          color: #212529 !important;
        }
        .dull-text option:first-child {
          color: #adb5bd !important;
        }
        
        /* Date input styling */
        input[type="date"]:invalid {
          color: #adb5bd !important;
        }
        input[type="date"]:valid {
          color: #212529 !important;
        }
        input[type="date"]:not(:focus):invalid {
          color: #adb5bd !important;
        }
      `}</style>

    <motion.section
      ref={ref}
      id="reserve"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      style={{
        background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 25%, #e8f5e8 50%, #f8f9fa 75%, #ffffff 100%)",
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
          right: "8%",
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          background: "linear-gradient(45deg, rgba(255, 223, 32, 0.2), rgba(3, 79, 59, 0.1))",
          zIndex: 0
        }}
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "5%",
          width: "120px",
          height: "120px",
          borderRadius: "30%",
          background: "linear-gradient(135deg, rgba(3, 79, 59, 0.1), rgba(255, 223, 32, 0.15))",
          zIndex: 0
        }}
        animate={{ rotate: -360, y: [0, -15, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      <Container style={{ position: "relative", zIndex: 1 }}>
        
        {/* Reservation Confirmation Box Overlay */}
        {showReservationBox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0, 0, 0, 0.7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 9999,
              backdropFilter: "blur(10px)"
            }}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0, y: 50 }}
              transition={{ duration: 0.5, ease: "backOut" }}
              style={{
                background: "linear-gradient(135deg, #ffffff, #f8f9fa)",
                padding: "3rem 2rem",
                borderRadius: "25px",
                boxShadow: "0 30px 80px rgba(0, 0, 0, 0.3)",
                textAlign: "center",
                maxWidth: "500px",
                margin: "0 2rem",
                border: "3px solid #FFDF20"
              }}
            >
              {/* Success Animation */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.6, ease: "backOut", delay: 0.2 }}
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

              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                style={{
                  color: "#034F3B",
                  fontSize: "2rem",
                  fontWeight: "800",
                  marginBottom: "1rem"
                }}
              >
                Table Reserved! 🎉
              </motion.h3>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                style={{
                  background: "linear-gradient(135deg, rgba(3, 79, 59, 0.1), rgba(255, 223, 32, 0.1))",
                  padding: "1.5rem",
                  borderRadius: "15px",
                  marginBottom: "1.5rem"
                }}
              >
                <p style={{ 
                  color: "#495057", 
                  fontSize: "1.1rem", 
                  margin: "0 0 0.5rem 0",
                  fontWeight: "600"
                }}>
                  Reservation Details:
                </p>
                <p style={{ 
                  color: "#034F3B", 
                  fontSize: "1rem", 
                  margin: 0,
                  fontWeight: "700"
                }}>
                  {formData.name} • {formData.guests} guests<br/>
                  {formData.date} at {formData.time}
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                style={{
                  color: "#6c757d",
                  fontSize: "1rem",
                  fontWeight: "500",
                  lineHeight: "1.5"
                }}
              >
                We'll send you a confirmation email shortly.<br/>
                Looking forward to serving you! 🍋
              </motion.p>

              {/* Animated countdown indicator */}
              <motion.div
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 5, ease: "linear" }}
                style={{
                  height: "4px",
                  background: "linear-gradient(90deg, #FFDF20, #FFE55C)",
                  borderRadius: "2px",
                  marginTop: "1.5rem"
                }}
              />
            </motion.div>
          </motion.div>
        )}

        <motion.div
          variants={formItemVariants}
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <motion.h2
            style={{
              background: "linear-gradient(135deg, #034F3B, #046F4A)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
              fontWeight: "800",
              marginBottom: "1rem"
            }}
          >
            Reserve Your Table
          </motion.h2>
          
          <motion.p
            style={{
              fontSize: "1.2rem",
              color: "#495057",
              maxWidth: "600px",
              margin: "0 auto",
              fontWeight: "500"
            }}
          >
            Book your perfect dining experience at Little Lemon. 
            We can't wait to serve you our authentic Mediterranean cuisine!
          </motion.p>
        </motion.div>

        <Row className="justify-content-center">
          <Col lg={8} xl={6}>
            <motion.div
              variants={formItemVariants}
              style={{
                background: "linear-gradient(135deg, #ffffff, #f8f9fa)",
                padding: "3rem",
                borderRadius: "25px",
                border: "2px solid rgba(3, 79, 59, 0.1)",
                boxShadow: "0 25px 70px rgba(0, 0, 0, 0.15)"
              }}
            >
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ marginBottom: "2rem" }}
                >
                  <Alert 
                    variant="success" 
                    style={{
                      background: "linear-gradient(135deg, #28a745, #20c997)",
                      border: "none",
                      borderRadius: "15px",
                      color: "white",
                      textAlign: "center",
                      fontWeight: "600"
                    }}
                  >
                    🎉 Reservation confirmed! We'll see you soon at Little Lemon!
                  </Alert>
                </motion.div>
              )}

              <Form onSubmit={handleSubmit}>
                <Row>
                  {/* Name Field */}
                  <Col md={6}>
                    <motion.div variants={formItemVariants}>
                      <Form.Group className="mb-3">
                        <Form.Label style={{ color: "#034F3B", fontWeight: "700", fontSize: "1.1rem" }}>
                          Full Name *
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          isInvalid={!!errors.name}
                          style={{
                            background: "#ffffff",
                            border: "2px solid rgba(3, 79, 59, 0.2)",
                            borderRadius: "12px",
                            padding: "12px 16px",
                            color: "#212529",
                            fontSize: "1rem",
                            fontWeight: "500"
                          }}
                          className="custom-placeholder"
                        />
                        <Form.Control.Feedback type="invalid" style={{ fontWeight: "600" }}>
                          {errors.name}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </motion.div>
                  </Col>

                  {/* Email Field */}
                  <Col md={6}>
                    <motion.div variants={formItemVariants}>
                      <Form.Group className="mb-3">
                        <Form.Label style={{ color: "#034F3B", fontWeight: "700", fontSize: "1.1rem" }}>
                          Email Address *
                        </Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your.email@example.com"
                          isInvalid={!!errors.email}
                          style={{
                            background: "#ffffff",
                            border: "2px solid rgba(3, 79, 59, 0.2)",
                            borderRadius: "12px",
                            padding: "12px 16px",
                            color: "#212529",
                            fontSize: "1rem",
                            fontWeight: "500"
                          }}
                          className="custom-placeholder"
                        />
                        <Form.Control.Feedback type="invalid" style={{ fontWeight: "600" }}>
                          {errors.email}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </motion.div>
                  </Col>
                </Row>

                <Row>
                  {/* Phone Field */}
                  <Col md={6}>
                    <motion.div variants={formItemVariants}>
                      <Form.Group className="mb-3">
                        <Form.Label style={{ color: "#034F3B", fontWeight: "700", fontSize: "1.1rem" }}>
                          Phone Number *
                        </Form.Label>
                        <Form.Control
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 123-4567"
                          isInvalid={!!errors.phone}
                          style={{
                            background: "#ffffff",
                            border: "2px solid rgba(3, 79, 59, 0.2)",
                            borderRadius: "12px",
                            padding: "12px 16px",
                            color: "#212529",
                            fontSize: "1rem",
                            fontWeight: "500"
                          }}
                          className="custom-placeholder"
                        />
                        <Form.Control.Feedback type="invalid" style={{ fontWeight: "600" }}>
                          {errors.phone}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </motion.div>
                  </Col>

                  {/* Guests Field */}
                  <Col md={6}>
                    <motion.div variants={formItemVariants}>
                      <Form.Group className="mb-3">
                        <Form.Label style={{ color: "#034F3B", fontWeight: "700", fontSize: "1.1rem" }}>
                          Number of Guests *
                        </Form.Label>
                        <Form.Control
                          as="select"
                          name="guests"
                          value={formData.guests}
                          onChange={handleChange}
                          isInvalid={!!errors.guests}
                          style={{
                            background: "#ffffff",
                            border: "2px solid rgba(3, 79, 59, 0.2)",
                            borderRadius: "12px",
                            padding: "12px 16px",
                            color: "#adb5bd",
                            fontSize: "1rem",
                            fontWeight: "500"
                          }}
                        >
                          {[...Array(20)].map((_, i) => (
                            <option key={i + 1} value={i + 1} style={{ background: "#ffffff", color: "#212529" }}>
                              {i + 1} {i + 1 === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </Form.Control>
                        <Form.Control.Feedback type="invalid" style={{ fontWeight: "600" }}>
                          {errors.guests}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </motion.div>
                  </Col>
                </Row>

                <Row>
                  {/* Date Field */}
                  <Col md={6}>
                    <motion.div variants={formItemVariants}>
                      <Form.Group className="mb-3">
                        <Form.Label style={{ color: "#034F3B", fontWeight: "700", fontSize: "1.1rem" }}>
                          Preferred Date *
                        </Form.Label>
                        <Form.Control
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          min={new Date().toISOString().split('T')[0]}
                          isInvalid={!!errors.date}
                          style={{
                            background: "#ffffff",
                            border: "2px solid rgba(3, 79, 59, 0.2)",
                            borderRadius: "12px",
                            padding: "12px 16px",
                            color: formData.date ? "#212529" : "#adb5bd",
                            fontSize: "1rem",
                            fontWeight: "500"
                          }}
                        />
                        <Form.Control.Feedback type="invalid" style={{ fontWeight: "600" }}>
                          {errors.date}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </motion.div>
                  </Col>

                  {/* Time Field */}
                  <Col md={6}>
                    <motion.div variants={formItemVariants}>
                      <Form.Group className="mb-3">
                        <Form.Label style={{ color: "#034F3B", fontWeight: "700", fontSize: "1.1rem" }}>
                          Preferred Time *
                        </Form.Label>
                        <Form.Control
                          as="select"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          isInvalid={!!errors.time}
                          style={{
                            background: "#ffffff",
                            border: "2px solid rgba(3, 79, 59, 0.2)",
                            borderRadius: "12px",
                            padding: "12px 16px",
                            color: formData.time ? "#212529" : "#adb5bd",
                            fontSize: "1rem",
                            fontWeight: "500"
                          }}
                        >
                          <option value="" style={{ background: "#ffffff", color: "#adb5bd" }}>
                            Select a time
                          </option>
                          {timeSlots.map((time) => (
                            <option key={time} value={time} style={{ background: "#ffffff", color: "#212529" }}>
                              {time}
                            </option>
                          ))}
                        </Form.Control>
                        <Form.Control.Feedback type="invalid" style={{ fontWeight: "600" }}>
                          {errors.time}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </motion.div>
                  </Col>
                </Row>

                {/* Occasion Field */}
                <motion.div variants={formItemVariants}>
                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: "#034F3B", fontWeight: "700", fontSize: "1.1rem" }}>
                      Special Occasion (Optional)
                    </Form.Label>
                    <Form.Control
                      as="select"
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleChange}
                      style={{
                        background: "#ffffff",
                        border: "2px solid rgba(3, 79, 59, 0.2)",
                        borderRadius: "12px",
                        padding: "12px 16px",
                        color: formData.occasion ? "#212529" : "#adb5bd",
                        fontSize: "1rem",
                        fontWeight: "500"
                      }}
                    >
                      <option value="" style={{ background: "#ffffff", color: "#adb5bd" }}>
                        Select an occasion
                      </option>
                      {occasions.map((occasion) => (
                        <option key={occasion} value={occasion} style={{ background: "#ffffff", color: "#212529" }}>
                          {occasion}
                        </option>
                      ))}
                    </Form.Control>
                  </Form.Group>
                </motion.div>

                {/* Special Requests Field */}
                <motion.div variants={formItemVariants}>
                  <Form.Group className="mb-4">
                    <Form.Label style={{ color: "#034F3B", fontWeight: "700", fontSize: "1.1rem" }}>
                      Special Requests or Dietary Requirements
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleChange}
                      placeholder="Let us know about any allergies, dietary preferences, or special requests..."
                      style={{
                        background: "#ffffff",
                        border: "2px solid rgba(3, 79, 59, 0.2)",
                        borderRadius: "12px",
                        padding: "12px 16px",
                        color: "#212529",
                        fontSize: "1rem",
                        fontWeight: "500",
                        resize: "vertical"
                      }}
                      className="custom-placeholder"
                    />
                  </Form.Group>
                </motion.div>

                {/* Submit Button */}
                <motion.div 
                  variants={buttonVariants}
                  style={{ textAlign: "center" }}
                >
                  <motion.div
                    whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(255, 223, 32, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        background: isSubmitting 
                          ? "linear-gradient(135deg, #6c757d, #495057)"
                          : "linear-gradient(135deg, #FFDF20, #FFE55C)",
                        border: "none",
                        borderRadius: "15px",
                        padding: "15px 50px",
                        fontSize: "1.2rem",
                        fontWeight: "700",
                        color: "#1a1a1a",
                        boxShadow: "0 10px 30px rgba(255, 223, 32, 0.3)",
                        position: "relative",
                        overflow: "hidden",
                        textTransform: "uppercase",
                        letterSpacing: "1px"
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            style={{ display: "inline-block", marginRight: "8px" }}
                          >
                            ⏳
                          </motion.div>
                          Processing...
                        </>
                      ) : (
                        <>
                          🍽️ Book Your Table
                        </>
                      )}
                    </Button>
                  </motion.div>

                  <motion.p
                    variants={formItemVariants}
                    style={{
                      marginTop: "1.5rem",
                      fontSize: "1rem",
                      color: "#6c757d",
                      textAlign: "center",
                      fontWeight: "600"
                    }}
                  >
                    📞 Need help? Call us at (555) 123-LEMON
                  </motion.p>
                </motion.div>
              </Form>
            </motion.div>
          </Col>
        </Row>

        {/* Additional Info Section */}
        <motion.div
          variants={containerVariants}
          style={{ 
            marginTop: "4rem",
            textAlign: "center"
          }}
        >
          <Row>
            {[
              { icon: "🕐", title: "Opening Hours", text: "Mon-Sun: 5:00 PM - 11:00 PM", color: "#dc3545" },
              { icon: "📍", title: "Location", text: "123 Mediterranean Ave, Food District", color: "#007bff" },
              { icon: "💳", title: "Payment", text: "All major cards accepted", color: "#28a745" }
            ].map((info, index) => (
              <Col md={4} key={index}>
                <motion.div
                  variants={formItemVariants}
                  whileHover={{ 
                    y: -8, 
                    boxShadow: "0 15px 40px rgba(0, 0, 0, 0.1)",
                    scale: 1.02 
                  }}
                  style={{
                    padding: "2.5rem 1.5rem",
                    background: "linear-gradient(135deg, #ffffff, #f8f9fa)",
                    borderRadius: "20px",
                    margin: "1rem 0",
                    border: "2px solid rgba(3, 79, 59, 0.1)",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
                    cursor: "pointer"
                  }}
                >
                  <motion.div 
                    style={{ 
                      fontSize: "3rem", 
                      marginBottom: "1rem",
                      filter: `hue-rotate(${index * 30}deg)`
                    }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {info.icon}
                  </motion.div>
                  <h5 style={{ 
                    color: info.color, 
                    marginBottom: "1rem", 
                    fontWeight: "700",
                    fontSize: "1.3rem" 
                  }}>
                    {info.title}
                  </h5>
                  <p style={{ 
                    color: "#495057", 
                    margin: 0, 
                    fontSize: "1rem",
                    fontWeight: "500",
                    lineHeight: "1.5" 
                  }}>
                    {info.text}
                  </p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Reservation Policy */}
        <motion.div
          variants={formItemVariants}
          style={{
            marginTop: "3rem",
            padding: "2rem",
            background: "linear-gradient(135deg, rgba(3, 79, 59, 0.05), rgba(255, 223, 32, 0.05))",
            borderRadius: "20px",
            border: "1px solid rgba(3, 79, 59, 0.1)",
            textAlign: "center"
          }}
        >
          <h6 style={{ color: "#034F3B", fontWeight: "700", marginBottom: "1rem" }}>
            📋 Reservation Policy
          </h6>
          <p style={{ 
            color: "#495057", 
            margin: 0, 
            fontSize: "0.95rem",
            fontWeight: "500",
            lineHeight: "1.6"
          }}>
            Reservations can be made up to 30 days in advance. For parties of 8 or more, 
            please call us directly. Cancellations must be made at least 2 hours before your reservation time.
          </p>
        </motion.div>
      </Container>
    </motion.section>
    </>
  );
}