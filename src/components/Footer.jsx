import { Container } from "react-bootstrap";
import { FiCoffee } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="text-center py-4 mt-5" style={{ background: "#4a3b2f", color: "#fffaf3" }}>
      <Container>
        <p className="mb-0">
          <FiCoffee /> Cafe Chévere — {new Date().getFullYear()}
        </p>
      </Container>
    </footer>
  );
}