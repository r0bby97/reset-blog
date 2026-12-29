export interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  sourceName: string;
  sourceUrl: string;
}

export interface User {
  id: string;
  username: string;
}

export interface Comment {
  id: string;
  articleId: string;
  author: string;
  text: string;
  createdAt: string;
}

// Antwort von json-server bei Abfragen mit Seitenzahlen
export interface ArticlePage {
  data: Article[];
  pages: number;
}