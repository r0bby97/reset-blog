import { formatDate } from "./formatDate";

test("zeigt Tag und Monat mit zwei Ziffern", () => {
  expect(formatDate("2026-12-03")).toBe("03.12.2026");
});
