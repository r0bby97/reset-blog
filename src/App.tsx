import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import ArticleDetail from "./pages/ArticleDetail";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

// Legt fest, welche Seite bei welcher Adresse erscheint.
// Das Layout umschliesst alle Seiten, * faengt unbekannte Adressen ab
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="articles/:id" element={<ArticleDetail />} />
        <Route path="login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
