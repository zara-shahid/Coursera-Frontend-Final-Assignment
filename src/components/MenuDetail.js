import { useParams, Link } from "react-router-dom";
import { Container, Button } from "react-bootstrap";

const menuItems = {
  1: { 
    name: "Greek Salad", 
    desc: "Fresh cucumbers, tomatoes, olives, and feta cheese with our signature olive oil dressing",
    price: "$12",
    originalPrice: "$15",
    img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
    prepTime: "5 min",
    calories: "280"
  },
  2: { 
    name: "Bruschetta", 
    desc: "Toasted artisan bread topped with fresh garlic, tomatoes, and basil",
    price: "$10",
    originalPrice: "$12",
    img: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop",
    prepTime: "8 min",
    calories: "220"
  },
  3: { 
    name: "Lemon Dessert", 
    desc: "Our signature sweet and tangy lemon delight with Mediterranean honey",
    price: "$8",
    originalPrice: "$10",
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
    prepTime: "3 min",
    calories: "320"
  },
  4: { 
    name: "Mediterranean Pasta", 
    desc: "Fresh pasta with sun-dried tomatoes, olives, and herbs in olive oil",
    price: "$16",
    originalPrice: "$18",
    img: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
    prepTime: "12 min",
    calories: "450"
  },
  5: { 
    name: "Grilled Salmon", 
    desc: "Fresh Atlantic salmon grilled to perfection with lemon herbs",
    price: "$22",
    originalPrice: "$25",
    img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
    prepTime: "15 min",
    calories: "380"
  },
  6: { 
    name: "Baklava", 
    desc: "Traditional flaky pastry with honey, nuts, and Mediterranean spices",
    price: "$7",
    originalPrice: "$9",
    img: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&h=300&fit=crop",
    prepTime: "2 min",
    calories: "290"
  }
};

export default function MenuDetail() {
  const { id } = useParams();
  const item = menuItems[id];

  // Safety check - if item doesn't exist
  if (!item) {
    return (
      <Container className="my-5 text-center">
        <h2>Menu Item Not Found</h2>
        <p>Sorry, the requested menu item doesn't exist.</p>
        <Button as={Link} to="/" variant="primary">
          Back to Menu
        </Button>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <div className="row">
        <div className="col-md-6">
          <img 
            src={item.img} 
            alt={item.name}
            style={{
              width: "100%",
              height: "300px",
              objectFit: "cover",
              borderRadius: "15px"
            }}
          />
        </div>
        <div className="col-md-6">
          <h2>{item.name}</h2>
          <p className="lead">{item.desc}</p>
          <div className="mb-3">
            <span className="h4 text-success">{item.price}</span>
            <span className="ms-2 text-muted text-decoration-line-through">{item.originalPrice}</span>
          </div>
          <p><strong>Prep Time:</strong> {item.prepTime}</p>
          <p><strong>Calories:</strong> {item.calories}</p>
          <Button as={Link} to="/" variant="primary" className="mt-3">
            Back to Menu
          </Button>
        </div>
      </div>
    </Container>
  );
}