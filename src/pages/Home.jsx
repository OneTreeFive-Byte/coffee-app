import { Button, ListGroup } from "react-bootstrap";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { useCart } from "../context/CartContext";

export default function CartItem({ item }) {
  const { updateQty, removeItem } = useCart();

  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center flex-wrap gap-2">
      <div>
        <strong>{item.nombre}</strong>
        <div className="text-muted small">
          ${Number(item.precio).toFixed(2)} c/u
        </div>
      </div>
      <div className="d-flex align-items-center gap-2">
        <Button
          size="sm"
          variant="outline-secondary"
          aria-label={`Quitar ${item.nombre}`}
          onClick={() => updateQty(item.id, item.cantidad - 1)}
        >
          <FiMinus />
        </Button>
        <span style={{ minWidth: 24, textAlign: "center" }}>
          {item.cantidad}
        </span>
        <Button
          size="sm"
          variant="outline-secondary"
          aria-label={`Agregar ${item.nombre}`}
          onClick={() => updateQty(item.id, item.cantidad + 1)}
        >
          <FiPlus />
        </Button>
        <Button
          size="sm"
          variant="outline-danger"
          aria-label={`Eliminar ${item.nombre}`}
          onClick={() => removeItem(item.id)}
        >
          <FiTrash2 />
        </Button>
      </div>
    </ListGroup.Item>
  );
}