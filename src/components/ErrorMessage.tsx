// Erscheint, wenn eine Seite abstuerzt oder nicht geladen werden kann
export default function ErrorMessage() {
  return (
    <div role="alert">
      <h1 className="text-3xl font-bold">Etwas ist schiefgelaufen</h1>
      <p className="mt-4">Lade die Seite neu oder öffne eine andere Seite.</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-4 cursor-pointer text-green-700 underline"
      >
        Seite neu laden
      </button>
    </div>
  );
}
