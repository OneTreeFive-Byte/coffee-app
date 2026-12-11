import { useState } from "react";
import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(form.email, form.password);
      navigate(location.state?.from || "/", { replace: true });
    } catch {
      /* el mensaje ya viene del contexto */
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO title="Ingresar" />
      <Container className="py-5" style={{ maxWidth: 460 }}>
        <Card className="shadow-sm border-0">
          <Card.Body className="p-4">
            <h1 className="h3 mb-4">Ingresar</h1>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Correo</Form.Label>
                <Form.Control
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Contraseña</Form.Label>
                <Form.Control
                  type="password"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />
              </Form.Group>
              <Button
                type="submit"
                className="btn-cafe w-100"
                disabled={submitting}
              >
                {submitting ? "Ingresando..." : "Ingresar"}
              </Button>
            </Form>
            <p className="mt-3 mb-0 text-center small">
              ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
            </p>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}