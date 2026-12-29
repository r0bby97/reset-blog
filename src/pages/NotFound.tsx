import { Link } from "react-router";

// Erscheint bei unbekannten Adressen und Artikeln
export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-bold">Seite nicht gefunden</h1>
      <Link to="/" className="mt-4 inline-block text-green-700 underline">
        Zurück zur Startseite
      </Link>
    </>
  );
}
