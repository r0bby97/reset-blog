import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { loginUser } from "../api/users";
import { AuthProvider } from "../contexts/AuthContext";
import Login from "./Login";

// Ersetzt die API, damit der Test ohne json-server laeuft
vi.mock("../api/users");

// Zeigt die Anmeldeseite ohne angemeldeten Benutzer
function renderLogin() {
  localStorage.clear();

  render(
    <MemoryRouter>
      <AuthProvider>
        <Login />
      </AuthProvider>
    </MemoryRouter>,
  );
}

test("verlangt Benutzername und Passwort", async () => {
  renderLogin();

  await userEvent.click(screen.getByRole("button", { name: "Anmelden" }));

  expect(
    await screen.findByText("Gib deinen Benutzernamen ein."),
  ).toBeInTheDocument();
  expect(screen.getByText("Gib dein Passwort ein.")).toBeInTheDocument();
  expect(loginUser).not.toHaveBeenCalled();
});

test("meldet falsche Zugangsdaten", async () => {
  // null bedeutet: Benutzername oder Passwort ist falsch
  vi.mocked(loginUser).mockResolvedValue(null);
  renderLogin();

  await userEvent.type(screen.getByLabelText("Benutzername"), "Robert");
  await userEvent.type(screen.getByLabelText("Passwort"), "falsch");
  await userEvent.click(screen.getByRole("button", { name: "Anmelden" }));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Benutzername oder Passwort ist falsch.",
  );
});
