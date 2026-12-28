import { useParams } from "react-router";

export default function ArticleDetail() {
  const { id } = useParams();

  return <h1 className="text-3xl font-bold">Artikel {id}</h1>;
}
