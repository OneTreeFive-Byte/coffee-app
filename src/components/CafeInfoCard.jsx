import { useState } from "react";
import { Button, Card } from "react-bootstrap";
import { FiClock, FiMapPin } from "react-icons/fi";

export default function CafeInfoCard() {
  const [pedidoEnviado, setPedidoEnviado] = useState(false);

  return (
    <Card className="shadow-sm border-0 h-100">
      <Card.Body className="text-center d-flex flex-column">
        <Card.Title className="d-flex justify-content-center align-items-center gap-2">
          Cafe Chévere
          <span className="badge bg-warning text-dark">4.8★</span>
        </Card.Title>
        <Card.Text>
          Café de especialidad, pastelería casera y buena onda todo el día.
        </Card.Text>
        <Card.Text className="text-muted small">
          <FiMapPin /> Calle Principal 123, Centro
        </Card.Text>
        <Card.Text className="text-muted small">
          <FiClock /> Lunes a sábado, 8:00 - 20:00
        </Card.Text>
        <Button
          className="btn-cafe mt-auto"
          onClick={() => setPedidoEnviado(true)}
        >
          Pedir café
        </Button>
        {pedidoEnviado && (
          <p className="mt-3 mb-0 text-success" role="status">
            ¡Gracias por tu pedido!
          </p>
        )}
      </Card.Body>
    </Card>
  );
}