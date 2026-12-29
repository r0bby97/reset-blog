import { Outlet } from "react-router";
import Footer from "./Footer";
import Header from "./Header";

// Rahmen um alle Seiten mit Header und Footer.
// Outlet ist der Platzhalter fuer die gerade geoeffnete Seite
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
