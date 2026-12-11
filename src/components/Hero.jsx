import { useState } from "react";
import {
  Alert,
  Button,
  ButtonGroup,
  Card,
  Container,
  Modal,
  Table,
} from "react-bootstrap";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import SEO from "../components/SEO";
import Loader from "../components/Loader";
import ProductForm from "../components/ProductForm";
import ConfirmModal from "../components/ConfirmModal";
import { useProducts } from "../hooks/useProducts";

const SEED = [
  { nombre: "Espresso", precio: 2.0, descripcion: "Corto e intenso." },
  { nombre: "Capuchino", precio: 3.5, descripcion: "Espresso con leche espumada." },
  { nombre: "Latte", precio: 3.8, descripcion: "Suave y cremoso." },
  { nombre: "Cold Brew", precio: 4.0, descripcion: "Infusionado en frío." },
  { nombre: "Cheesecake", precio: 4.5, descripcion: "Con salsa de frutos rojos." },
];

export default function Admin() {
  const { products, loading, error, addProduct, updateProduct, deleteProduct } =
    useProducts();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [actionError, setActionError] = useState("");
  const [seeding, setSeeding] = useState(false);

  const handleCreate = async (data) => {
    try {
      await addProduct(data);
      setShowForm(false);
    } catch {
      setActionError("No se pudo crear el producto.");
    }
  };

  const handleUpdate = async (data) => {
    try {
      await updateProduct(editing.id, data);
      setShowForm(false);
      setEditing(null);
    } catch {
      setActionError("No se pudo actualizar el producto.");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteProduct(toDelete.id);
      setToDelete(null);
    } catch {
      setActionError("No se pudo eliminar el producto.");
    }
  };

  const seedProducts = async () => {
    setSeeding(true);
    try {
      for (const p of SEED) await addProduct(p);
    } catch {
      setActionError("No se pudieron cargar los productos de ejemplo.");
    } finally {
      setSeeding(false);
    }
  };

  return (
    <>
      <SEO title="Panel de administración" />
      <Container className="py-5">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <h1 className="mb-0">Panel de productos</h1>
          <Button
            className="btn-cafe"
            onClick={() => {
              setEditing(null);
              setShowForm(true);
            }}
          >
            <FiPlus /> Nuevo producto
          </Button>
        </div>

        {actionError && (
          <Alert variant="danger" dismissible onClose={() => setActionError("")}>
            {actionError}
          </Alert>
        )}
        {error && <Alert variant="danger">{error}</Alert>}
        {loading && <Loader label="Cargando productos..." />}

        {!loading && products.length === 0 && (
          <Alert variant="info">
            No hay productos en el catálogo.{" "}
            <Button
              size="sm"
              variant="link"
              className="p-0 align-baseline"
              onClick={seedProducts}
              disabled={seeding}
            >
              {seeding ? "Cargando..." : "Cargar productos de ejemplo"}
            </Button>
          </Alert>
        )}

        {!loading && products.length > 0 && (
          <Card className="shadow-sm border-0">
            <Table responsive hover className="mb-0 align-middle">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Descripción</th>
                  <th>Precio</th>
                  <th className="text-end">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.nombre}</td>
                    <td className="text-muted small">{p.descripcion}</td>
                    <td>${Number(p.precio).toFixed(2)}</td>
                    <td className="text-end">
                      <ButtonGroup size="sm">
                        <Button
                          variant="outline-secondary"
                          aria-label={`Editar ${p.nombre}`}
                          onClick={() => {
                            setEditing(p);
                            setShowForm(true);
                          }}
                        >
                          <FiEdit2 />
                        </Button>
                        <Button
                          variant="outline-danger"
                          aria-label={`Eliminar ${p.nombre}`}
                          onClick={() => setToDelete(p)}
                        >
                          <FiTrash2 />
                        </Button>
                      </ButtonGroup>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        )}
      </Container>

      <Modal
        show={showForm}
        onHide={() => {
          setShowForm(false);
          setEditing(null);
        }}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {editing ? "Editar producto" : "Nuevo producto"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ProductForm
            initial={editing || undefined}
            onSubmit={editing ? handleUpdate : handleCreate}
            onCancel={() => {
              setShowForm(false);
              setEditing(null);
            }}
          />
        </Modal.Body>
      </Modal>

      <ConfirmModal
        show={!!toDelete}
        title="Eliminar producto"
        message={`¿Seguro que quieres eliminar «${toDelete?.nombre}»? Esta acción no se puede deshacer.`}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
      />
    </>
  );
}