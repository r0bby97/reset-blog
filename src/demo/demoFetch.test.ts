import {
  createComment,
  deleteComment,
  getComments,
  updateComment,
} from "../api/comments";
import { getArticle, getArticles } from "../api/articles";
import { loginUser } from "../api/users";

// Schaltet die Demo ein und beginnt immer mit den Daten aus db.json
beforeEach(() => {
  vi.stubEnv("MODE", "demo");
  localStorage.clear();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

test("teilt die Artikel auf Seiten auf, die neuesten zuerst", async () => {
  const first = await getArticles({ search: "", category: "", page: 1 });
  const second = await getArticles({ search: "", category: "", page: 2 });

  expect(first.pages).toBe(2);
  expect(first.data).toHaveLength(10);
  expect(second.data).toHaveLength(3);
  expect(first.data[0].date > second.data[0].date).toBe(true);
});

test("sucht im Titel und filtert nach Kategorie", async () => {
  const found = await getArticles({ search: "BEWEGUNG", category: "", page: 1 });
  const recipes = await getArticles({
    search: "",
    category: "Rezepte",
    page: 1,
  });

  expect(found.data.map((article) => article.id)).toEqual(["3"]);
  expect(recipes.data).toHaveLength(3);
});

test("kennt keine unbekannten Artikel und Benutzer", async () => {
  expect(await getArticle("999")).toBeNull();
  expect(await loginUser("Unbekannt", "falsch")).toBeNull();
});

test("speichert, aendert und loescht einen Kommentar", async () => {
  const before = await getComments("1");
  const comment = await createComment({
    articleId: "1",
    author: "Robert",
    text: "Neu",
    createdAt: "2026-12-30",
  });

  await updateComment(comment.id, "Geaendert");
  expect((await getComments("1")).at(-1)?.text).toBe("Geaendert");

  await deleteComment(comment.id);
  expect(await getComments("1")).toEqual(before);
});
