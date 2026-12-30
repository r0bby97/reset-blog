import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Pagination from "./Pagination";

test("wechselt mit Weiter zur naechsten Seite", async () => {
  const onChange = vi.fn();
  render(<Pagination page={1} pages={2} onChange={onChange} />);

  await userEvent.click(screen.getByRole("button", { name: "Weiter" }));

  expect(onChange).toHaveBeenCalledWith(2);
});

test("sperrt Zurueck auf der ersten Seite", () => {
  render(<Pagination page={1} pages={2} onChange={vi.fn()} />);

  expect(screen.getByRole("button", { name: "Zurück" })).toBeDisabled();
});

test("zeigt bei nur einer Seite keine Buttons", () => {
  render(<Pagination page={1} pages={1} onChange={vi.fn()} />);

  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});
