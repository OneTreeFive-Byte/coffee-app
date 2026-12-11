import { Button, Card } from "react-bootstrap";
import { FiPlus } from "react-icons/fi";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <Card className="h-100 shadow-sm border-0">
      {product.imagen && (
        <Card.Img
          variant="top"
          src={product.imagen}
          alt={product.nombre}
          style={{ height: 180, objectFit: "cover" }}
        />
      )}
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.nombre}</Card.Title>
        <Card.Text className="text-muted small flex-grow-1">
          {product.descripcion}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <strong>${Number(product.precio).toFixed(2)}</strong>
          <Button size="sm" className="btn-cafe" onClick={() => addItem(product)}>
            <FiPlus /> Añadir
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}