import Link from 'next/link';

interface PaginationControlsProps {
  page: number;
  hasNext: boolean;
}

function pageHref(page: number): string {
  return page <= 1 ? '/' : `/?page=${page}`;
}

export function PaginationControls({ page, hasNext }: PaginationControlsProps) {
  return (
    <nav className="pagination">
      {page > 1 ? (
        <Link href={pageHref(page - 1)}>&larr; Anterior</Link>
      ) : (
        <span className="disabled">&larr; Anterior</span>
      )}
      <span>Página {page}</span>
      {hasNext ? (
        <Link href={pageHref(page + 1)}>Próxima &rarr;</Link>
      ) : (
        <span className="disabled">Próxima &rarr;</span>
      )}
    </nav>
  );
}
