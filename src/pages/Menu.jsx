import { useMemo, useState } from "react";
import { Alert, Col, Container, Row } from "react-bootstrap";
import SEO from "../components/SEO";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import Paginator from "../components/Paginator";
import { useProducts } from "../hooks/useProducts";
import { usePagination } from "../hooks/usePagination";

export default function Menu() {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    if (!s) return products;
    return products.filter(
      (p) =>
        p.nombre?.toLowerCase().includes(s) ||
        p.descripcion?.toLowerCase().includes(s)
    );
  }, [products, search]);

  const { page, totalPages, setPage, current } = usePagination(filtered, 6);

  return (
    <>
      <SEO
        title="Menú"
        description="Descubre nuestro menú de cafés y postres."
      />
      <Container className="py-5">
        <h1 className="mb-4">Menú de Cafe Chévere</h1>
        <SearchBar
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
        />

        {loading && <Loader label="Cargando productos..." />}
        {error && <Alert variant="danger">{error}</Alert>}

        {!loading && !error && products.length === 0 && (
          <Alert variant="info">
            Aún no hay productos en el catálogo. Pide al administrador que
            agregue el primero.
          </Alert>
        )}

        {!loading && !error && products.length > 0 && filtered.length === 0 && (
          <Alert variant="info">
            No hay productos que coincidan con «{search}».
          </Alert>
        )}

        {!loading && !error && filtered.length > 0 && (
          <>
            <Row className="g-4">
              {current.map((p) => (
                <Col key={p.id} xs={12} sm={6} lg={4}>
                  <ProductCard product={p} />
                </Col>
              ))}
            </Row>
            <Paginator
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </Container>
    </>
  );
}