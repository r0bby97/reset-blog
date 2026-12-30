import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { Outlet, useLocation } from "react-router";
import ErrorMessage from "./ErrorMessage";
import Footer from "./Footer";
import Header from "./Header";

// Rahmen um alle Seiten mit Header und Footer.
// Outlet ist der Platzhalter fuer die gerade geoeffnete Seite
export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        {/* resetKeys: Beim Wechsel der Seite verschwindet die Fehlermeldung */}
        <ErrorBoundary fallback={<ErrorMessage />} resetKeys={[pathname]}>
          <Suspense fallback={<p>Seite wird geladen...</p>}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
