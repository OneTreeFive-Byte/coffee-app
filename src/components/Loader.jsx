import { Spinner } from "react-bootstrap";

export default function Loader({ label = "Cargando..." }) {
  return (
    <div className="text-center py-5">
      <Spinner animation="border" role="status" style={{ color: "#6f4e37" }} />
      <p className="mt-2 text-muted">{label}</p>
    </div>
  );
}