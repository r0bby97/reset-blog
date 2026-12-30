import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { AuthProvider } from "../contexts/AuthContext";
import ProtectedRoute from "./ProtectedRoute";

// Oeffnet eine geschuetzte Seite
function renderBookmarks() {
  render(
    <MemoryRouter initialEntries={["/bookmarks"]}>
      <AuthProvider>
        <Routes>
          <Route path="login" element={<p>Anmeldeseite</p>} />
          <Route element={<ProtectedRoute />}>
            <Route path="bookmarks" element={<p>Meine Merkliste</p>} />
          </Route>
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );
}

// Meldet vor jedem Test ab
beforeEach(() => {
  localStorage.clear();
});

test("schickt Besucher ohne Anmeldung zur Anmeldeseite", () => {
  renderBookmarks();

  expect(screen.getByText("Anmeldeseite")).toBeInTheDocument();
});

test("zeigt Angemeldeten die Seite", () => {
  localStorage.setItem("user", JSON.stringify({ id: "1", username: "Robert" }));
  renderBookmarks();

  expect(screen.getByText("Meine Merkliste")).toBeInTheDocument();
});
