import db from "../../db.json";
import type { Comment } from "../types";

const STORAGE_KEY = "demo-comments";

// Liest die Kommentare aus dem Browser, beim ersten Besuch aus db.json
function loadComments(): Comment[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : db.comments;
}

// Merkt die Kommentare im Browser, andere Besucher sehen sie nicht
function saveComments(comments: Comment[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

// Filtert und sortiert die Artikel wie json-server
function getArticlePage(params: URLSearchParams) {
  const search = (params.get("title:contains") ?? "").toLowerCase();
  const category = params.get("category");
  const perPage = Number(params.get("_per_page"));

  const articles = db.articles
    .filter((article) => article.title.toLowerCase().includes(search))
    .filter((article) => !category || article.category === category)
    .sort((a, b) => b.date.localeCompare(a.date));

  const pages = Math.max(1, Math.ceil(articles.length / perPage));
  // Zu grosse oder negative Seitenzahlen landen auf einer gueltigen Seite
  const page = Math.min(Math.max(1, Number(params.get("_page"))), pages);

  return {
    data: articles.slice((page - 1) * perPage, page * perPage),
    pages,
  };
}

// Beantwortet Anfragen zu Kommentaren: anlegen, aendern und loeschen
function changeComments(method: string, id: string, body: Partial<Comment>) {
  const comments = loadComments();

  if (method === "POST") {
    const comment = { ...body, id: crypto.randomUUID() } as Comment;
    saveComments([...comments, comment]);
    return Response.json(comment, { status: 201 });
  }

  const comment = comments.find((comment) => comment.id === id);

  if (!comment) {
    return new Response(null, { status: 404 });
  }

  if (method === "DELETE") {
    saveComments(comments.filter((comment) => comment.id !== id));
    return Response.json(comment);
  }

  const changed = { ...comment, ...body };
  saveComments(comments.map((old) => (old.id === id ? changed : old)));
  return Response.json(changed);
}

// Ersetzt json-server in der Live-Demo und antwortet im gleichen Format
export async function demoFetch(url: string, options: RequestInit = {}) {
  const { pathname, searchParams } = new URL(url);
  const [, resource, id] = pathname.split("/");

  if (resource === "comments") {
    const body = options.body ? JSON.parse(String(options.body)) : {};
    return changeComments(options.method ?? "GET", id, body);
  }

  if (resource === "users") {
    const username = searchParams.get("username");
    return Response.json(db.users.filter((user) => user.username === username));
  }

  if (!id) {
    return Response.json(getArticlePage(searchParams));
  }

  const article = db.articles.find((article) => article.id === id);

  if (!article) {
    return new Response(null, { status: 404 });
  }

  const comments = loadComments().filter((c) => c.articleId === id);
  return Response.json({ ...article, comments });
}
