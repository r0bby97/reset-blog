import { useQueries } from "@tanstack/react-query";
import { Link } from "react-router";
import { getArticle } from "../api/articles";
import ArticleCard from "../components/ArticleCard";
import { useAuth } from "../contexts/AuthContext";
import { useBookmarkStore } from "../stores/bookmarkStore";

// Zeigt die gemerkten Artikel des angemeldeten Benutzers
export default function Bookmarks() {
  const { user } = useAuth();
  const bookmarks = useBookmarkStore((state) => state.bookmarks);
  const articleIds = user ? (bookmarks[user.id] ?? []) : [];

  // Laedt jeden gemerkten Artikel einzeln
  const results = useQueries({
    queries: articleIds.map((id) => ({
      queryKey: ["articles", id],
      queryFn: () => getArticle(id),
    })),
  });

  // Laesst Artikel weg, die noch laden oder die es nicht mehr gibt
  const articles = results.flatMap((result) => result.data ?? []);
  const isPending = results.some((result) => result.isPending);
  const isError = results.some((result) => result.isError);

  return (
    <>
      <h1 className="text-3xl font-bold">Merkliste</h1>

      {isPending && <p className="mt-8">Artikel werden geladen...</p>}

      {isError && (
        <p role="alert" className="mt-8 text-red-700">
          Nicht alle Artikel konnten geladen werden.
        </p>
      )}

      {articleIds.length === 0 && (
        <p className="mt-8">
          Du hast noch keine Artikel gemerkt.{" "}
          <Link to="/" className="text-green-700 underline">
            Artikel entdecken
          </Link>
        </p>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </>
  );
}
