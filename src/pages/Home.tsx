import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { getArticles } from "../api/articles";
import ArticleCard from "../components/ArticleCard";
import CategoryFilter from "../components/CategoryFilter";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import { useDebounce } from "../hooks/useDebounce";

// Startseite mit Suche, Kategorien, Artikelkarten und Seitenzahlen
export default function Home() {
  // Suche, Kategorie und Seite stehen in der Adresse und bleiben beim
  // Neuladen erhalten
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const page = Number(searchParams.get("page")) || 1;
  // Verhindert, dass jeder Buchstabe eine eigene Anfrage ausloest
  const debouncedSearch = useDebounce(search.trim());

  const { data, isPending, isError } = useQuery({
    queryKey: ["articles", { search: debouncedSearch, category, page }],
    queryFn: () => getArticles({ search: debouncedSearch, category, page }),
    // Zeigt die alten Karten, bis die neuen geladen sind
    placeholderData: keepPreviousData,
  });

  // Schreibt Suche oder Kategorie in die Adresse
  function changeFilter(name: "search" | "category", value: string) {
    const params = new URLSearchParams(searchParams);
    // Eine neue Suche beginnt wieder auf Seite 1
    params.delete("page");

    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }

    // replace: Sonst landet jeder Buchstabe im Browserverlauf
    setSearchParams(params, { replace: true });
  }

  // Wechselt die Seite und springt nach oben
  function changePage(newPage: number) {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(newPage));
    setSearchParams(params);
    window.scrollTo(0, 0);
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Reset</h1>
      <p className="mt-2 text-gray-600">
        Mehr Energie. Weniger Stress. Dein Reset für den Alltag.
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
