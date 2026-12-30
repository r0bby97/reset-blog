import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthProvider } from "../contexts/AuthContext";
import { useBookmarkStore } from "../stores/bookmarkStore";
import BookmarkButton from "./BookmarkButton";

// Zeigt den Button fuer Artikel 3
function renderButton() {
  render(
    <AuthProvider>
      <BookmarkButton articleId="3" />
    </AuthProvider>,
  );
}

// Leert vor jedem Test die Merkliste und die Anmeldung
beforeEach(() => {
  useBookmarkStore.setState({ bookmarks: {} });
  localStorage.clear();
});

test("fehlt ohne Anmeldung", () => {
  renderButton();

  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});

test("merkt einen Artikel und entfernt ihn wieder", async () => {
  localStorage.setItem("user", JSON.stringify({ id: "1", username: "Robert" }));
  renderButton();

  await userEvent.click(screen.getByRole("button", { name: "Merken" }));
  expect(useBookmarkStore.getState().bookmarks).toEqual({ "1": ["3"] });

  await userEvent.click(
    screen.getByRole("button", { name: "Aus Merkliste entfernen" }),
  );
  expect(useBookmarkStore.getState().bookmarks).toEqual({ "1": [] });
});

test("beachtet nur die eigene Merkliste", () => {
  localStorage.setItem("user", JSON.stringify({ id: "1", username: "Robert" }));
  useBookmarkStore.setState({ bookmarks: { "2": ["3"] } });
  renderButton();

  expect(screen.getByRole("button", { name: "Merken" })).toBeInTheDocument();
});
