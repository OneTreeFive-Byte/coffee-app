import { useState } from "react";
import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register, error } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nombre: "", email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await register(form.email, form.password, form.nombre.trim());
      navigate("/", { replace: true });
    } catch {
      /* error ya gestionado en el contexto */
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO title="Registro" />
      <Container className="py-5" style={{ maxWidth: 460 }}>
        <Card className="shadow-sm border-0">
          <Card.Body className="p-4">
            <h1 className="h3 mb-4">Crear cuenta</h1>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Nombre</Form.Label>
                <Form.Control
                  required
                  value={form.nombre}
                  onChange={(e) =>
                    setForm({ ...form, nombre: e.target.value })
                  }
                />
              </Form.Group>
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
                <Form.Label>Contraseña (mín. 6 caracteres)</Form.Label>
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
                {submitting ? "Creando cuenta..." : "Registrarme"}
              </Button>
            </Form>
            <p className="mt-3 mb-0 text-center small">
              ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
            </p>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}