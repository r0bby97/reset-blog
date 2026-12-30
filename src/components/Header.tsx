import { Link, NavLink } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import ThemeToggle from "./ThemeToggle";

// Hebt den Link der geoeffneten Seite hervor
const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "font-semibold text-green-700"
    : "text-gray-600 hover:text-green-700";

// Kopfbereich mit Navigation, zeigt je nach Status Anmelden oder Abmelden
export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-gray-200">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="text-xl font-bold text-green-700">
          Reset
        </Link>
        <nav
          aria-label="Hauptnavigation"
          className="flex items-center gap-4 sm:gap-6"
        >
          <NavLink to="/" end className={linkClass}>
            Artikel
          </NavLink>
          {user ? (
            <button
              type="button"
              onClick={logout}
              className="cursor-pointer text-gray-600 hover:text-green-700"
            >
              {user.username} abmelden
            </button>
          ) : (
            <NavLink to="/login" className={linkClass}>
              Anmelden
            </NavLink>
          )}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
