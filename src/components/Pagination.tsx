interface PaginationProps {
  page: number;
  pages: number;
  onChange: (page: number) => void;
}

const buttonClass =
  "cursor-pointer rounded border border-gray-400 px-4 py-2 disabled:cursor-default disabled:opacity-50";

// Buttons zum Blaettern zwischen den Seiten
export default function Pagination({ page, pages, onChange }: PaginationProps) {
  // Bei nur einer Seite sind keine Buttons noetig
  if (pages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label="Seiten"
      className="mt-8 flex items-center justify-center gap-4"
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className={buttonClass}
      >
        Zurück
      </button>
      <p>
        Seite {page} von {pages}
      </p>
      <button
        type="button"
        disabled={page >= pages}
        onClick={() => onChange(page + 1)}
        className={buttonClass}
      >
        Weiter
      </button>
    </nav>
  );
}
