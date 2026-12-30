import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { deleteComment } from "../api/comments";
import { AuthProvider } from "../contexts/AuthContext";
import CommentItem from "./CommentItem";

// Ersetzt die API, damit kein Test echte Daten aendert
vi.mock("../api/comments");

const comment = {
  id: "1",
  articleId: "3",
  author: "Robert",
  text: "Guter Artikel!",
  createdAt: "2026-12-03",
};

// Zeigt den Kommentar so an, als waere der Benutzer angemeldet
function renderAs(username: string) {
  localStorage.setItem("user", JSON.stringify({ id: "1", username }));

  render(
    <QueryClientProvider client={new QueryClient()}>
      <AuthProvider>
        <CommentItem comment={comment} />
      </AuthProvider>
    </QueryClientProvider>,
  );
}

// Vergisst vor jedem Test die alten Aufrufe
beforeEach(() => {
  vi.clearAllMocks();
});

test("zeigt bei fremden Kommentaren keine Buttons", () => {
  renderAs("Hannah");

  expect(screen.getByText("Guter Artikel!")).toBeInTheDocument();
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});

test("loescht den eigenen Kommentar nach der Bestaetigung", async () => {
  vi.spyOn(window, "confirm").mockReturnValue(true);
  renderAs("Robert");

  await userEvent.click(screen.getByRole("button", { name: "Löschen" }));

  expect(deleteComment).toHaveBeenCalledWith("1");
});

test("loescht nichts, wenn man abbricht", async () => {
  vi.spyOn(window, "confirm").mockReturnValue(false);
  renderAs("Robert");

  await userEvent.click(screen.getByRole("button", { name: "Löschen" }));

  expect(deleteComment).not.toHaveBeenCalled();
});

test("zeigt eine Meldung, wenn das Loeschen fehlschlaegt", async () => {
  vi.spyOn(window, "confirm").mockReturnValue(true);
  vi.mocked(deleteComment).mockRejectedValue(
    new Error("Der Kommentar konnte nicht gelöscht werden."),
  );
  renderAs("Robert");

  await userEvent.click(screen.getByRole("button", { name: "Löschen" }));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Der Kommentar konnte nicht gelöscht werden.",
  );
});
