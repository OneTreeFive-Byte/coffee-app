import { Button, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Hero from "../components/Hero";
import CafeInfoCard from "../components/CafeInfoCard";

export default function Home() {
  return (
    <>
      <SEO
        title="Inicio"
        description="Café de especialidad en el corazón de la ciudad."
      />
      <Hero />
      <Container className="py-5">
        <Row className="g-4 align-items-center">
          <Col lg={7}>
            <h2 className="mb-3">Bienvenido a Cafe Chévere</h2>
            <p className="lead">
              Disfruta de nuestro café de especialidad, pastelería casera y un
              ambiente único.
            </p>
            <Button as={Link} to="/menu" className="btn-cafe">
              Ver menú
            </Button>
          </Col>
          <Col lg={5}>
            <CafeInfoCard />
          </Col>
        </Row>
      </Container>
    </>
  );
}