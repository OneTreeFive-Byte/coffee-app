import { Card, Container } from "react-bootstrap";
import SEO from "../components/SEO";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  return (
    <>
      <SEO title="Mi perfil" />
      <Container className="py-5" style={{ maxWidth: 560 }}>
        <h1 className="mb-4">Mi perfil</h1>
        <Card className="shadow-sm border-0">
          <Card.Body>
            <p><strong>Nombre:</strong> {user.displayName || "—"}</p>
            <p><strong>Correo:</strong> {user.email}</p>
            <p className="mb-0">
              <strong>UID:</strong> <code>{user.uid}</code>
            </p>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}