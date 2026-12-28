import { useQuery } from "@tanstack/react-query";
import { getArticles } from "../api/articles";
import ArticleCard from "../components/ArticleCard";

export default function Home() {
  const {
    data: articles,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["articles"],
    queryFn: getArticles,
  });

  return (
    <>
      <h1 className="text-3xl font-bold">Fit im Alltag</h1>
      <p className="mt-2 text-gray-600">
        Training, Ernährung und Erholung einfach erklärt.
      </p>

      {isPending && <p className="mt-8">Artikel werden geladen...</p>}

      {isError && (
        <p role="alert" className="mt-8 text-red-700">
          Die Artikel konnten nicht geladen werden.
        </p>
      )}

      {articles && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </>
  );
}
