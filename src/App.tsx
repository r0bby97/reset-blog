import { lazy } from "react";
import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

// lazy laedt diese Seiten erst, wenn sie geoeffnet werden
const ArticleDetail = lazy(() => import("./pages/ArticleDetail"));
const Bookmarks = lazy(() => import("./pages/Bookmarks"));
const Login = lazy(() => import("./pages/Login"));

// Legt fest, welche Seite bei welcher Adresse erscheint.
// Das Layout umschliesst alle Seiten, * faengt unbekannte Adressen ab
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="articles/:id" element={<ArticleDetail />} />
        <Route path="login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="bookmarks" element={<Bookmarks />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
