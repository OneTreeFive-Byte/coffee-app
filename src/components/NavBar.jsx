import { Link, NavLink, useNavigate } from "react-router-dom";
import { Badge, Button, Container, Nav, Navbar } from "react-bootstrap";
import { FiCoffee, FiLogOut, FiShoppingCart, FiUser } from "react-icons/fi";
import styled from "styled-components";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Brand = styled(Navbar.Brand)`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
`;

export default function NavBar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <Navbar expand="lg" sticky="top" variant="dark" style={{ background: "#6f4e37" }}>
      <Container>
        <Brand as={Link} to="/">
          <FiCoffee /> Cafe Chévere
        </Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>
              Inicio
            </Nav.Link>
            <Nav.Link as={NavLink} to="/menu">
              Menú
            </Nav.Link>
            {user && (
              <Nav.Link as={NavLink} to="/admin">
                Admin
              </Nav.Link>
            )}
          </Nav>
          <Nav className="align-items-lg-center gap-2">
            <Nav.Link as={NavLink} to="/carrito" className="position-relative">
              <FiShoppingCart size={20} />
              {totalItems > 0 && (
                <Badge
                  bg="warning"
                  text="dark"
                  pill
                  style={{ position: "absolute", top: -4, right: -8 }}
                >
                  {totalItems}
                </Badge>
              )}
            </Nav.Link>
            {user ? (
              <>
                <Nav.Link as={NavLink} to="/perfil">
                  <FiUser /> {user.displayName || user.email}
                </Nav.Link>
                <Button size="sm" variant="outline-light" onClick={handleLogout}>
                  <FiLogOut /> Salir
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login">
                  Ingresar
                </Nav.Link>
                <Nav.Link as={NavLink} to="/registro">
                  Registro
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}