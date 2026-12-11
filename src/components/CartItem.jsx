import { Pagination } from "react-bootstrap";

export default function Paginator({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <Pagination className="justify-content-center mt-4">
      <Pagination.Prev
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      />
      {pages.map((p) => (
        <Pagination.Item
          key={p}
          active={p === page}
          onClick={() => onPageChange(p)}
        >
          {p}
        </Pagination.Item>
      ))}
      <Pagination.Next
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      />
    </Pagination>
  );
}