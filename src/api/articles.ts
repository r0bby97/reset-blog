import type { Article, ArticlePage } from "../types";
import { apiFetch } from "./apiFetch";

const API_URL = import.meta.env.VITE_API_URL;

interface ArticleFilter {
  search: string;
  category: string;
  page: number;
}

// Laedt hoechstens 10 Artikel pro Seite, die neuesten zuerst
export async function getArticles({
  search,
  category,
  page,
}: ArticleFilter): Promise<ArticlePage> {
  const params = new URLSearchParams({
    _sort: "-date",
    _page: String(page),
    _per_page: "10",
  });

  if (search) {
    // Findet den Suchbegriff auch mitten im Titel
    params.set("title:contains", search);
  }

  if (category) {
    params.set("category", category);
  }

  const response = await apiFetch(`${API_URL}/articles?${params}`);

  if (!response.ok) {
    throw new Error("Die Artikel konnten nicht geladen werden.");
  }

  return response.json();
}

// Laedt einen Artikel, null bedeutet: Diesen Artikel gibt es nicht
export async function getArticle(id: string): Promise<Article | null> {
  const response = await apiFetch(`${API_URL}/articles/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Der Artikel konnte nicht geladen werden.");
  }

  return response.json();
}
