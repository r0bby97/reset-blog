import { Link, NavLink } from "react-router";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "font-semibold text-green-700"
    : "text-gray-600 hover:text-green-700";

export default function Header() {
  return (
    <header className="border-b border-gray-200">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-bold text-green-700">
          Fit im Alltag
        </Link>
        <nav aria-label="Hauptnavigation" className="flex gap-6">
          <NavLink to="/" end className={linkClass}>
            Artikel
          </NavLink>
          <NavLink to="/login" className={linkClass}>
            Anmelden
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
