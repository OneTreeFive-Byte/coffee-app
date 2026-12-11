import { Button, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO title="Página no encontrada" />
      <Container className="py-5 text-center">
        <h1 className="display-4">404</h1>
        <p className="lead">La página que buscas no existe.</p>
        <Button as={Link} to="/" className="btn-cafe">
          Volver al inicio
        </Button>
      </Container>
    </>
  );
}