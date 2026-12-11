import { useState } from "react";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { FiCalendar, FiCoffee } from "react-icons/fi";

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: 70vh;
  padding: 24px;
  text-align: center;
  color: #fff;
  background:
    linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)),
    url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80")
      center / cover no-repeat,
    #4a3b2f;
`;

const Title = styled.h1`
  max-width: 800px;
  margin: 0;
  font-size: clamp(2rem, 6vw, 3.5rem);
`;

const Subtitle = styled.p`
  margin: 0;
  font-size: clamp(1rem, 3vw, 1.4rem);
`;

export default function Hero() {
  const [reservado, setReservado] = useState(false);

  return (
    <Wrapper>
      <Title>Cafe Chévere — el lugar donde nace el buen humor</Title>
      <Subtitle>Café fresco, ambiente acogedor y postres favoritos</Subtitle>
      <div className="d-flex gap-3 flex-wrap justify-content-center">
        <Button variant="warning" size="lg" onClick={() => setReservado(true)}>
          <FiCalendar /> Reservar mesa
        </Button>
        <Button as={Link} to="/menu" variant="outline-light" size="lg">
          <FiCoffee /> Ver menú
        </Button>
      </div>
      {reservado && (
        <p role="status" className="mb-0">
          ¡Solicitud de reserva enviada!
        </p>
      )}
    </Wrapper>
  );
}