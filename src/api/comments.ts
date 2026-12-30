import type { Comment } from "../types";
import { apiFetch } from "./apiFetch";

const API_URL = import.meta.env.VITE_API_URL;

// Laedt die Kommentare ueber den Artikel. Mit comments?articleId=1 findet
// json-server nichts, weil es die 1 in eine Zahl umwandelt
export async function getComments(articleId: string): Promise<Comment[]> {
  const response = await apiFetch(
    `${API_URL}/articles/${articleId}?_embed=comments`,
  );

  if (!response.ok) {
    throw new Error("Die Kommentare konnten nicht geladen werden.");
  }

  const article: { comments: Comment[] } = await response.json();
  return article.comments;
}

// Speichert einen neuen Kommentar.
// Die id fehlt, weil json-server sie selbst vergibt
export async function createComment(
  comment: Omit<Comment, "id">,
): Promise<Comment> {
  const response = await apiFetch(`${API_URL}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(comment),
  });

  if (!response.ok) {
    throw new Error("Der Kommentar konnte nicht gespeichert werden.");
  }

  return response.json();
}

// Speichert den geaenderten Text eines Kommentars.
// PATCH aendert nur den Text, Autor und Datum bleiben gleich
export async function updateComment(
  id: string,
  text: string,
): Promise<Comment> {
  const response = await apiFetch(`${API_URL}/comments/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    throw new Error("Der Kommentar konnte nicht gespeichert werden.");
  }

  return response.json();
}

// Loescht einen Kommentar dauerhaft
export async function deleteComment(id: string): Promise<void> {
  const response = await apiFetch(`${API_URL}/comments/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Der Kommentar konnte nicht gelöscht werden.");
  }
}
