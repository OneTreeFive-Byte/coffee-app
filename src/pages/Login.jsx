import { Alert, Button, Card, Container, ListGroup } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FiTrash2 } from "react-icons/fi";
import SEO from "../components/SEO";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  return (
    <>
      <SEO title="Carrito" description="Revisa y confirma tu pedido." />
      <Container className="py-5" style={{ maxWidth: 720 }}>
        <h1 className="mb-4">Tu pedido</h1>

        {items.length === 0 ? (
          <Alert variant="info">
            Tu carrito está vacío. <Link to="/menu">Ver menú</Link>.
          </Alert>
        ) : (
          <>
            <ListGroup className="mb-4">
              {items.map((i) => (
                <CartItem key={i.id} item={i} />
              ))}
            </ListGroup>

            <Card className="shadow-sm border-0">
              <Card.Body>
                <div className="d-flex justify-content-between mb-2">
                  <span>Artículos:</span>
                  <strong>{totalItems}</strong>
                </div>
                <div className="d-flex justify-content-between mb-3 fs-5">
                  <span>Total:</span>
                  <strong>${totalPrice.toFixed(2)}</strong>
                </div>
                <div className="d-flex gap-2 flex-wrap">
                  <Button
                    className="btn-cafe"
                    onClick={() => {
                      alert(
                        `¡Pedido confirmado!\nTotal: $${totalPrice.toFixed(2)}`
                      );
                      clearCart();
                    }}
                  >
                    Finalizar pedido
                  </Button>
                  <Button variant="outline-secondary" onClick={clearCart}>
                    <FiTrash2 /> Vaciar carrito
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </>
        )}
      </Container>
    </>
  );
}