import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Container className="text-center my-5" style={{ minHeight: "60vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div>
        <h1 style={{ color: "#034F3B", fontSize: "4rem", marginBottom: "1rem" }}>404</h1>
        <h2 style={{ color: "#09090B", marginBottom: "1rem" }}>Oops! Page Not Found</h2>
        <p style={{ fontSize: "1.2rem", color: "#666", marginBottom: "2rem" }}>
          Looks like you've wandered off the menu! The page you're looking for doesn't exist.
        </p>
        <Button 
          as={Link} 
          to="/" 
          style={{ 
            backgroundColor: "#034F3B", 
            color: "#FFDF20", 
            border: "none",
            padding: "12px 30px",
            fontSize: "1.1rem"
          }}
        >
          🍋 Back to Home
        </Button>
      </div>
    </Container>
  );
}