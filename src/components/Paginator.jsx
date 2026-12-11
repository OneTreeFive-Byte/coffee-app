import { useState } from "react";
import { Button, Form } from "react-bootstrap";

const EMPTY = { nombre: "", precio: "", descripcion: "", imagen: "" };

export default function ProductForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState({ ...EMPTY, ...(initial || {}) });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = "El nombre es obligatorio.";
    const precio = Number(form.precio);
    if (!form.precio || isNaN(precio) || precio <= 0)
      e.precio = "El precio debe ser mayor a 0.";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    onSubmit({
      nombre: form.nombre.trim(),
      precio: Number(form.precio),
      descripcion: form.descripcion.trim(),
      imagen: form.imagen.trim(),
    });
  };

  const change = (field) => (ev) =>
    setForm((p) => ({ ...p, [field]: ev.target.value }));

  return (
    <Form noValidate onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Nombre *</Form.Label>
        <Form.Control
          value={form.nombre}
          onChange={change("nombre")}
          isInvalid={!!errors.nombre}
        />
        <Form.Control.Feedback type="invalid">{errors.nombre}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Precio *</Form.Label>
        <Form.Control
          type="number"
          step="0.01"
          value={form.precio}
          onChange={change("precio")}
          isInvalid={!!errors.precio}
        />
        <Form.Control.Feedback type="invalid">{errors.precio}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Descripción</Form.Label>
        <Form.Control
          as="textarea"
          rows={2}
          value={form.descripcion}
          onChange={change("descripcion")}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>URL de imagen</Form.Label>
        <Form.Control
          value={form.imagen}
          onChange={change("imagen")}
          placeholder="https://..."
        />
      </Form.Group>

      <div className="d-flex gap-2 justify-content-end">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <Button type="submit" className="btn-cafe">
          Guardar
        </Button>
      </div>
    </Form>
  );
}