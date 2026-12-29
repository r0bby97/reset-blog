// Zeigt ein Datum immer zweistellig an, zum Beispiel 03.12.2026
export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
