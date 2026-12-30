import { Link } from "react-router";
import type { Article } from "../types";
import { formatDate } from "../utils/formatDate";
import BookmarkButton from "./BookmarkButton";

interface ArticleCardProps {
  article: Article;
}

// Zeigt einen Artikel als Karte auf der Startseite und in der Merkliste
export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="rounded-lg border border-gray-200 bg-card p-5 shadow-sm">
      <p className="text-sm font-semibold text-orange-700">
        {article.category}
      </p>
      <h2 className="mt-1 text-xl font-bold">
        <Link to={`/articles/${article.id}`} className="hover:text-green-700">
          {article.title}
        </Link>
      </h2>
      <time dateTime={article.date} className="text-sm text-gray-600">
        {formatDate(article.date)}
      </time>
      <p className="mt-3">{article.excerpt}</p>
      <BookmarkButton articleId={article.id} />
    </article>
  );
}
