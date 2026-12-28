import type { Article } from "../types";

const API_URL = import.meta.env.VITE_API_URL;

// Lädt alle Artikel, die neuesten zuerst
export async function getArticles(): Promise<Article[]> {
  const response = await fetch(`${API_URL}/articles?_sort=-date`);

  if (!response.ok) {
    throw new Error("Die Artikel konnten nicht geladen werden.");
  }

  return response.json();
}

// Lädt einen Artikel, null bedeutet: Diesen Artikel gibt es nicht
export async function getArticle(id: string): Promise<Article | null> {
  const response = await fetch(`${API_URL}/articles/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Der Artikel konnte nicht geladen werden.")
  }

  return response.json();
}