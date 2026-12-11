import { Form, InputGroup } from "react-bootstrap";
import { FiSearch } from "react-icons/fi";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Buscar productos...",
}) {
  return (
    <InputGroup className="mb-4">
      <InputGroup.Text>
        <FiSearch />
      </InputGroup.Text>
      <Form.Control
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Buscar productos"
      />
    </InputGroup>
  );
}