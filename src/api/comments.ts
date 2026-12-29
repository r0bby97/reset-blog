import type { Comment } from "../types";

const API_URL = import.meta.env.VITE_API_URL;

export async function getComments(articleId: string): Promise<Comment[]> {
  const response = await fetch(
    `${API_URL}/articles/${articleId}?_embed=comments`,
  );

  if (!response.ok) {
    throw new Error("Die Kommentare konnten nicht geladen werden.");
  }

  const article: { comments: Comment[] } = await response.json();
  return article.comments;
}

export async function createComment(
  comment: Omit<Comment, "id">,
): Promise<Comment> {
  const response = await fetch(`${API_URL}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(comment),
  });

  if (!response.ok) {
    throw new Error("Der Kommentar konnte nicht gespeichert werden.");
  }

  return response.json();
}

export async function updateComment(
  id: string,
  text: string,
): Promise<Comment> {
  const response = await fetch(`${API_URL}/comments/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    throw new Error("Der Kommentar konnte nicht gespeichert werden.");
  }

  return response.json();
}
