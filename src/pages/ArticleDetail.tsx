import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";
import { getArticle } from "../api/articles";
import ArticleContent from "../components/ArticleContent";
import Comments from "../components/Comments";
import { formatDate } from "../utils/formatDate";
import NotFound from "./NotFound";
import BookmarkButton from "../components/BookmarkButton";

// Zeigt einen ganzen Artikel mit Quelle und Kommentaren
export default function ArticleDetail() {
  const { id = "" } = useParams();
  const {
    data: article,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["articles", id],
    queryFn: () => getArticle(id),
  });

  if (isPending) {
    return <p>Artikel wird geladen...</p>;
  }

  if (isError) {
    return (
      <p role="alert" className="text-red-700">
        Der Artikel konnte nicht geladen werden.
      </p>
    );
  }

  if (!article) {
    return <NotFound />;
  }

  return (
    <article className="mx-auto max-w-2xl">
      <Link to="/" className="text-green-700 underline">
        Zurück zur Übersicht
      </Link>
      <p className="mt-6 text-sm font-semibold text-orange-700">
        {article.category}
      </p>
      <h1 className="mt-1 text-3xl font-bold">{article.title}</h1>
      <time dateTime={article.date} className="text-sm text-gray-600">
        {formatDate(article.date)}
      </time>
      <BookmarkButton articleId={article.id} />
      <ArticleContent content={article.content} />
      <p className="mt-6 text-sm text-gray-600">
        Übersetzt und bearbeitet nach:{" "}
        <a href={article.sourceUrl} className="text-green-700 underline">
          {article.sourceName}
        </a>
      </p>
      <Comments articleId={article.id} />
    </article>
  );
}
