import { Link } from "react-router";
import type { Article } from "../types";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="rounded-lg border border-gray-200 p-5 shadow-sm">
      <p className="text-sm font-semibold text-orange-700">
        {article.category}
      </p>
      <h2 className="mt-1 text-xl font-bold">
        <Link to={`/articles/${article.id}`} className="hover:text-green-700">
          {article.title}
        </Link>
      </h2>
      <time dateTime={article.date} className="text-sm text-gray-600">
        {new Date(article.date).toLocaleDateString("de-DE")}
      </time>
      <p className="mt-3">{article.excerpt}</p>
    </article>
  );
}
