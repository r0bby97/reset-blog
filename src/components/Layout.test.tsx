import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { AuthProvider } from "../contexts/AuthContext";
import Layout from "./Layout";

// Stuerzt beim Anzeigen absichtlich ab
function BrokenPage(): never {
  throw new Error("Absichtlicher Fehler");
}

test("zeigt bei einem Absturz eine Meldung und laesst andere Seiten zu", async () => {
  // React meldet den Fehler in der Konsole, das stoert hier nur
  vi.spyOn(console, "error").mockImplementation(() => {});

  render(
    <MemoryRouter initialEntries={["/broken"]}>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<p>Startseite</p>} />
            <Route path="broken" element={<BrokenPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );

  expect(screen.getByRole("alert")).toHaveTextContent(
    "Etwas ist schiefgelaufen",
  );

  await userEvent.click(screen.getByRole("link", { name: "Artikel" }));

  expect(screen.getByText("Startseite")).toBeInTheDocument();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});
