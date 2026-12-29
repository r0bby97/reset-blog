import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { getArticles } from "../api/articles";
import ArticleCard from "../components/ArticleCard";
import CategoryFilter from "../components/CategoryFilter";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import { useDebounce } from "../hooks/useDebounce";

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const page = Number(searchParams.get("page")) || 1;
  const debouncedSearch = useDebounce(search.trim());

  const { data, isPending, isError } = useQuery({
    queryKey: ["articles", { search: debouncedSearch, category, page }],
    queryFn: () => getArticles({ search: debouncedSearch, category, page }),
    placeholderData: keepPreviousData,
  });

  function changeFilter(name: "search" | "category", value: string) {
    const params = new URLSearchParams(searchParams);
    params.delete("page");

    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }

    setSearchParams(params, { replace: true });
  }

  function changePage(newPage: number) {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(newPage));
    setSearchParams(params);
    window.scrollTo(0, 0);
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Fit im Alltag</h1>
      <p className="mt-2 text-gray-600">
        Training, Ernährung und Erholung einfach erklärt.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <SearchBar
          value={search}
          onChange={(value) => changeFilter("search", value)}
        />
        <CategoryFilter
          value={category}
          onChange={(value) => changeFilter("category", value)}
        />
      </div>

      {isPending && <p className="mt-8">Artikel werden geladen...</p>}

      {isError && (
        <p role="alert" className="mt-8 text-red-700">
          Die Artikel konnten nicht geladen werden.
        </p>
      )}

      {data?.data.length === 0 && (
        <p role="status" className="mt-8">
          Keine Artikel gefunden.
        </p>
      )}

      {data && (
        <>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.data.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          <Pagination
            page={Math.min(page, data.pages)}
            pages={data.pages}
            onChange={changePage}
          />
        </>
      )}
    </>
  );
}
