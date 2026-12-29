export interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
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

export interface ArticlePage {
  data: Article[];
  pages: number;
}