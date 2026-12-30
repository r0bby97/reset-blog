import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../contexts/AuthContext";

// Laesst nur angemeldete Benutzer durch, alle anderen landen bei der Anmeldung
export default function ProtectedRoute() {
  const { user } = useAuth();
  const { pathname } = useLocation();

  if (!user) {
    // from merkt sich die Seite, damit es nach der Anmeldung dort weitergeht
    return <Navigate to="/login" replace state={{ from: pathname }} />;
  }

  return <Outlet />;
}
